package main

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"
	"time"
)

// Lookup routes of the core disclosure service (guardiand canton-disclosure-service).
const (
	coreRouteCoreState          = "/v1/core-state"
	coreRouteEmitterRegistry    = "/v1/emitter-registry"
	coreRouteReplayRootRegistry = "/v1/replay-root-registry"
	coreRouteReplayNode         = "/v1/replay-node"
	coreRouteClaimedRootsNode   = "/v1/claimed-roots-node"
)

const (
	// coreDisclosureRequestTimeout bounds one request to one source.
	coreDisclosureRequestTimeout = 10 * time.Second
	// coreDisclosureTotalDeadline bounds one lookup over every source.
	coreDisclosureTotalDeadline = 30 * time.Second
	minCoreDisclosureSources    = 1
	maxCoreDisclosureSources    = 16
	// maxCoreDisclosureResponseBytes bounds one core answer: one base64 blob and four short fields.
	maxCoreDisclosureResponseBytes = 1 << 20
	// maxCantonContractIDHexLength is the cantonclient.ParseContractID limit.
	maxCantonContractIDHexLength = 254
)

// Compile-time: coreDisclosureRequestTimeout < coreDisclosureTotalDeadline < inboundRequestDeadline.
const (
	_ = uint(coreDisclosureTotalDeadline - coreDisclosureRequestTimeout - 1)
	_ = uint(inboundRequestDeadline - coreDisclosureTotalDeadline - 1)
	_ = uint(maxCoreDisclosureSources - minCoreDisclosureSources)
)

// pinnedCorePackageID is the main package id of canton/dars/wormhole-core-0.15.0.dar.
const pinnedCorePackageID = "1c9e2ffadec1637c8f908688643948a71527a58c00a41964fb0ca650acfb0225"

var (
	errCoreDisclosureAnswerRejected = errors.New("disclosure-service: core disclosure service answer rejected")
	errCoreDisclosureUnavailable    = errors.New("disclosure-service: core disclosure service unavailable")
	errCoreDisclosureTimeout        = errors.New("disclosure-service: core disclosure service timeout")
	errCoreContractNotActive        = errors.New("disclosure-service: core contract is not active on the participant")
	errCoreDisclosureNotFound       = fmt.Errorf("%w: no such contract", errCoreDisclosureAnswerRejected)
)

// checkCoreDisclosureSourceCount requires minCoreDisclosureSources to maxCoreDisclosureSources sources.
func checkCoreDisclosureSourceCount(sourceCount int) error {
	if sourceCount < minCoreDisclosureSources {
		return fmt.Errorf("disclosure-service: --core-disclosure-url is required (base URL of the core disclosure service, e.g. https://core-disclosure.example)")
	}
	if sourceCount > maxCoreDisclosureSources {
		return fmt.Errorf("disclosure-service: --core-disclosure-url is given %d times, at most %d", sourceCount, maxCoreDisclosureSources)
	}
	return nil
}

// checkCoreDisclosureURLs applies checkCoreDisclosureSourceCount and checkCoreDisclosureURL to each source.
func checkCoreDisclosureURLs(rawSourceURLs []string) error {
	if err := checkCoreDisclosureSourceCount(len(rawSourceURLs)); err != nil {
		return err
	}
	for _, rawSourceURL := range rawSourceURLs {
		if err := checkCoreDisclosureURL(rawSourceURL); err != nil {
			return err
		}
	}
	return nil
}

// coreDisclosureURLList is the repeatable --core-disclosure-url flag, in the order given.
type coreDisclosureURLList struct{ rawSourceURLs []string }

func (list *coreDisclosureURLList) String() string {
	if list == nil {
		return ""
	}
	return strings.Join(list.rawSourceURLs, ",")
}

// Set refuses a value past maxCoreDisclosureSources, so the list stays bounded.
func (list *coreDisclosureURLList) Set(rawSourceURL string) error {
	if len(list.rawSourceURLs) >= maxCoreDisclosureSources {
		return fmt.Errorf("--core-disclosure-url is given more than %d times, at most %d", maxCoreDisclosureSources, maxCoreDisclosureSources)
	}
	list.rawSourceURLs = append(list.rawSourceURLs, rawSourceURL)
	return nil
}

// checkCoreDisclosureURL requires an absolute http(s) URL with a host and no userinfo, query, or
// fragment. http is accepted only to a loopback IP address.
func checkCoreDisclosureURL(rawURL string) error {
	coreURL, err := url.Parse(rawURL)
	if err != nil {
		return fmt.Errorf("disclosure-service: --core-disclosure-url %q: %w", rawURL, err)
	}
	if !coreURL.IsAbs() || coreURL.Hostname() == "" {
		return fmt.Errorf("disclosure-service: --core-disclosure-url %q must be an absolute URL with a host", rawURL)
	}
	if coreURL.User != nil {
		return fmt.Errorf("disclosure-service: --core-disclosure-url must not hold user information")
	}
	if coreURL.RawQuery != "" || coreURL.ForceQuery {
		return fmt.Errorf("disclosure-service: --core-disclosure-url %q must not hold a query", rawURL)
	}
	if coreURL.Fragment != "" || coreURL.RawFragment != "" {
		return fmt.Errorf("disclosure-service: --core-disclosure-url %q must not hold a fragment", rawURL)
	}
	switch coreURL.Scheme {
	case "https":
		return nil
	case "http":
		//SECURITY: an http answer from a remote host can be changed on the network path.
		if !isLoopbackIPAddress(coreURL.Hostname()) {
			return fmt.Errorf("disclosure-service: --core-disclosure-url %q: must be https (http only to a loopback IP address)", rawURL)
		}
		return nil
	default:
		return fmt.Errorf("disclosure-service: --core-disclosure-url %q: must be https", rawURL)
	}
}

// coreContractLookup is one lookup route of the core disclosure service and the template that it answers.
type coreContractLookup struct {
	routePath    string
	query        url.Values
	templateTail string
	role         string
}

func coreStateLookup() coreContractLookup {
	return coreContractLookup{routePath: coreRouteCoreState, templateTail: tailCoreState, role: roleCoreState}
}

func emitterRegistryLookup() coreContractLookup {
	return coreContractLookup{routePath: coreRouteEmitterRegistry, templateTail: tailEmitterRegistry, role: roleEmitterRegistry}
}

func replayRootRegistryLookup() coreContractLookup {
	return coreContractLookup{routePath: coreRouteReplayRootRegistry, templateTail: tailReplayRootRegistry, role: roleReplayRootRegistry}
}

func coveringGuardianGovernanceReplayNodeLookup(consumer partyID, namespace string, digest vaaDigestHex) coreContractLookup {
	return coreContractLookup{
		routePath:    coreRouteReplayNode,
		query:        url.Values{"consumer": {string(consumer)}, "namespace": {namespace}, "digest": {digest.vaaDigestHexText}},
		templateTail: tailGuardianGovernanceReplayNode,
		role:         roleCoveringGuardianGovernanceReplayNode,
	}
}

func claimedRootsNodeLookup(consumer partyID, claimNamespace replayNamespace) coreContractLookup {
	return coreContractLookup{
		routePath:    coreRouteClaimedRootsNode,
		query:        url.Values{"consumer": {string(consumer)}, "namespace": {claimNamespace.replayNamespaceText}},
		templateTail: tailGuardianGovernanceReplayNode,
		role:         roleCoveringClaimedRootsGuardianGovernanceReplayNode,
	}
}

// coreTemplateID is "<pinnedCorePackageID>:Module:Entity". Only parseCoreTemplateID builds one.
type coreTemplateID struct{ coreTemplateIDText string }

// parseCoreTemplateID requires the pinned core package id and the Module:Entity of wantTail.
func parseCoreTemplateID(rawTemplateID, wantTail string) (coreTemplateID, error) {
	templateParts := strings.Split(rawTemplateID, ":")
	if len(templateParts) != 3 {
		return coreTemplateID{}, fmt.Errorf("templateId %q is not packageId:Module:Entity", rawTemplateID)
	}
	if templateParts[0] != pinnedCorePackageID {
		return coreTemplateID{}, fmt.Errorf("templateId %q has package %q, expected the pinned core package %s", rawTemplateID, templateParts[0], pinnedCorePackageID)
	}
	if templateParts[1]+":"+templateParts[2] != wantTail {
		return coreTemplateID{}, fmt.Errorf("templateId %q, expected template %s", rawTemplateID, wantTail)
	}
	return coreTemplateID{coreTemplateIDText: rawTemplateID}, nil
}

// parseCantonContractID mirrors cantonclient.ParseContractID: a 00 or 01 version prefix, then
// lowercase hex of even length, at most maxCantonContractIDHexLength characters.
func parseCantonContractID(rawContractID string) (contractID, error) {
	if len(rawContractID) <= 2 {
		return "", fmt.Errorf("contractId %q is too short", rawContractID)
	}
	if len(rawContractID) > maxCantonContractIDHexLength {
		return "", fmt.Errorf("contractId has %d characters, more than %d", len(rawContractID), maxCantonContractIDHexLength)
	}
	if len(rawContractID)%2 != 0 {
		return "", fmt.Errorf("contractId %q has an odd length", rawContractID)
	}
	if !strings.HasPrefix(rawContractID, "00") && !strings.HasPrefix(rawContractID, "01") {
		return "", fmt.Errorf("contractId %q has no 00 or 01 version prefix", rawContractID)
	}
	if !isLowercaseHex(rawContractID) {
		return "", fmt.Errorf("contractId %q is not lowercase hex", rawContractID)
	}
	return contractID(rawContractID), nil
}

// coreContractDisclosure is one parsed answer of a core lookup route.
type coreContractDisclosure struct {
	templateID     coreTemplateID
	contractID     contractID
	synchronizerID string
	activeAtOffset int64
}

// coreContractDisclosureBody is the wire body of a core lookup route. A nil field is absent.
type coreContractDisclosureBody struct {
	TemplateID       *string `json:"templateId"`
	ContractID       *string `json:"contractId"`
	CreatedEventBlob *string `json:"createdEventBlob"`
	SynchronizerID   *string `json:"synchronizerId"`
	ActiveAtOffset   *int64  `json:"activeAtOffset"`
}

// parseCoreContractDisclosure requires exactly the five fields of the core answer, each valid,
// and one JSON object with no data after it.
func parseCoreContractDisclosure(body []byte, wantTail string) (coreContractDisclosure, error) {
	decoder := json.NewDecoder(bytes.NewReader(body))
	decoder.DisallowUnknownFields()
	var wireBody coreContractDisclosureBody
	if err := decoder.Decode(&wireBody); err != nil {
		return coreContractDisclosure{}, fmt.Errorf("decode: %w", err)
	}
	if _, err := decoder.Token(); !errors.Is(err, io.EOF) {
		return coreContractDisclosure{}, errors.New("data after the JSON object")
	}
	if wireBody.TemplateID == nil || wireBody.ContractID == nil || wireBody.CreatedEventBlob == nil || wireBody.SynchronizerID == nil {
		return coreContractDisclosure{}, errors.New("templateId, contractId, createdEventBlob or synchronizerId is absent")
	}
	if wireBody.ActiveAtOffset == nil {
		return coreContractDisclosure{}, errors.New("activeAtOffset is absent")
	}
	if *wireBody.ActiveAtOffset < 1 {
		return coreContractDisclosure{}, fmt.Errorf("activeAtOffset %d is not positive", *wireBody.ActiveAtOffset)
	}
	templateID, err := parseCoreTemplateID(*wireBody.TemplateID, wantTail)
	if err != nil {
		return coreContractDisclosure{}, err
	}
	parsedContractID, err := parseCantonContractID(*wireBody.ContractID)
	if err != nil {
		return coreContractDisclosure{}, err
	}
	blobBytes, err := base64.StdEncoding.Strict().DecodeString(*wireBody.CreatedEventBlob)
	if err != nil {
		return coreContractDisclosure{}, fmt.Errorf("createdEventBlob is not base64: %w", err)
	}
	if len(blobBytes) == 0 {
		return coreContractDisclosure{}, errors.New("createdEventBlob is empty")
	}
	if *wireBody.SynchronizerID == "" || len(*wireBody.SynchronizerID) > maxSynchronizerIDBytes {
		return coreContractDisclosure{}, fmt.Errorf("synchronizerId has %d bytes, expected 1 to %d", len(*wireBody.SynchronizerID), maxSynchronizerIDBytes)
	}
	return coreContractDisclosure{
		templateID:     templateID,
		contractID:     parsedContractID,
		synchronizerID: *wireBody.SynchronizerID,
		activeAtOffset: *wireBody.ActiveAtOffset,
	}, nil
}

// coreDisclosureClient reads core contract ids from an ordered list of core disclosure sources.
//
// SECURITY: each source is untrusted. The caller reads each named contract on its own participant.
type coreDisclosureClient struct {
	sourceBaseURLs   []*url.URL
	httpClient       *http.Client
	maxResponseBytes int64
	totalDeadline    time.Duration
}

// newCoreDisclosureClient panics when rawSourceBaseURLs breaks checkCoreDisclosureURLs; parseFlags checks it first.
func newCoreDisclosureClient(rawSourceBaseURLs []string, httpClient *http.Client) *coreDisclosureClient {
	if httpClient == nil {
		panic("disclosure-service: newCoreDisclosureClient: nil http client")
	}
	if err := checkCoreDisclosureURLs(rawSourceBaseURLs); err != nil {
		panic(err.Error())
	}
	sourceBaseURLs := make([]*url.URL, 0, len(rawSourceBaseURLs))
	for _, rawSourceBaseURL := range rawSourceBaseURLs {
		sourceBaseURL, err := url.Parse(rawSourceBaseURL)
		if err != nil {
			panic(err.Error())
		}
		sourceBaseURLs = append(sourceBaseURLs, sourceBaseURL)
	}
	if len(sourceBaseURLs) != len(rawSourceBaseURLs) {
		panic("disclosure-service: newCoreDisclosureClient: source count changed while parsing")
	}
	return &coreDisclosureClient{
		sourceBaseURLs:   sourceBaseURLs,
		httpClient:       httpClient,
		maxResponseBytes: maxCoreDisclosureResponseBytes,
		totalDeadline:    coreDisclosureTotalDeadline,
	}
}

// coreLookupRouteShape is the template and the query parameters of one core lookup route.
type coreLookupRouteShape struct {
	templateTail    string
	queryParameters []string
}

var coreLookupRouteShapes = map[string]coreLookupRouteShape{
	coreRouteCoreState:          {templateTail: tailCoreState},
	coreRouteEmitterRegistry:    {templateTail: tailEmitterRegistry},
	coreRouteReplayRootRegistry: {templateTail: tailReplayRootRegistry},
	coreRouteReplayNode:         {templateTail: tailGuardianGovernanceReplayNode, queryParameters: []string{"consumer", "namespace", "digest"}},
	coreRouteClaimedRootsNode:   {templateTail: tailGuardianGovernanceReplayNode, queryParameters: []string{"consumer", "namespace"}},
}

// checkCoreContractLookupIsWellFormed requires the route, template and query values that a core source accepts.
func checkCoreContractLookupIsWellFormed(lookup coreContractLookup) error {
	routeShape, isCoreRoute := coreLookupRouteShapes[lookup.routePath]
	if !isCoreRoute {
		return fmt.Errorf("route %q is not a core lookup route", truncateForError(lookup.routePath))
	}
	if lookup.templateTail != routeShape.templateTail {
		return fmt.Errorf("template %s, expected %s for the route", lookup.templateTail, routeShape.templateTail)
	}
	if len(lookup.query) != len(routeShape.queryParameters) {
		return fmt.Errorf("query has %d parameters, expected %d", len(lookup.query), len(routeShape.queryParameters))
	}
	for _, parameterName := range routeShape.queryParameters {
		if len(lookup.query[parameterName]) != 1 {
			return fmt.Errorf("query parameter %s has %d values, expected 1", parameterName, len(lookup.query[parameterName]))
		}
	}
	if len(routeShape.queryParameters) == 0 {
		return nil
	}
	if _, err := parseRequestPartyID(lookup.query.Get("consumer"), "consumer"); err != nil {
		return err
	}
	if _, err := parseReplayNamespace(lookup.query.Get("namespace")); err != nil {
		return err
	}
	if lookup.routePath != coreRouteReplayNode {
		return nil
	}
	if _, err := parseHex64(lookup.query.Get("digest"), "digest"); err != nil {
		return err
	}
	return nil
}

// coreDisclosureFlowError is a flowError with status and a cause that names the core service.
func coreDisclosureFlowError(status int, cause error, lookup coreContractLookup, detail error) error {
	return &flowError{
		status: status,
		msg:    fmt.Sprintf("disclosure-service: core disclosure service %s (%s): %v", lookup.routePath, lookup.role, detail),
		cause:  cause,
	}
}

// transportErrorStatus separates a timeout (504) from any other transport failure (502).
func transportErrorStatus(err error) (int, error) {
	var netErr net.Error
	if errors.Is(err, context.DeadlineExceeded) || (errors.As(err, &netErr) && netErr.Timeout()) {
		return http.StatusGatewayTimeout, errCoreDisclosureTimeout
	}
	return http.StatusBadGateway, errCoreDisclosureAnswerRejected
}

// lookupCoreContract sends one GET to the lookup route of one source and parses the answer. A 503
// of the source is a 503; any other failure is a 502, or a 504 on a timeout. A 404 has the cause
// errCoreDisclosureNotFound.
func (client *coreDisclosureClient) lookupCoreContract(ctx context.Context, sourceBaseURL *url.URL, lookup coreContractLookup) (coreContractDisclosure, error) {
	if lookup.routePath == "" || lookup.templateTail == "" {
		panic("disclosure-service: core lookup without a route or a template")
	}
	if sourceBaseURL == nil {
		panic("disclosure-service: core lookup without a source")
	}
	lookupURL := sourceBaseURL.JoinPath(lookup.routePath)
	lookupURL.RawQuery = lookup.query.Encode()
	request, err := http.NewRequestWithContext(ctx, http.MethodGet, lookupURL.String(), nil)
	if err != nil {
		return coreContractDisclosure{}, coreDisclosureFlowError(http.StatusInternalServerError, err, lookup, err)
	}
	request.Header.Set("Accept", "application/json")
	response, err := client.httpClient.Do(request)
	if err != nil {
		status, cause := transportErrorStatus(err)
		return coreContractDisclosure{}, coreDisclosureFlowError(status, cause, lookup, err)
	}
	defer response.Body.Close()
	if response.StatusCode != http.StatusOK {
		statusErr := newUpstreamHTTPError("core "+lookup.routePath, response)
		switch response.StatusCode {
		case http.StatusServiceUnavailable:
			return coreContractDisclosure{}, coreDisclosureFlowError(http.StatusServiceUnavailable, errCoreDisclosureUnavailable, lookup, statusErr)
		case http.StatusNotFound:
			return coreContractDisclosure{}, coreDisclosureFlowError(http.StatusBadGateway, errCoreDisclosureNotFound, lookup, statusErr)
		}
		return coreContractDisclosure{}, coreDisclosureFlowError(http.StatusBadGateway, errCoreDisclosureAnswerRejected, lookup, statusErr)
	}
	body, err := readAtMost(response.Body, client.maxResponseBytes)
	if err != nil {
		if !errors.Is(err, errReadLimitExceeded) {
			status, cause := transportErrorStatus(err)
			return coreContractDisclosure{}, coreDisclosureFlowError(status, cause, lookup, err)
		}
		return coreContractDisclosure{}, coreDisclosureFlowError(http.StatusBadGateway, errCoreDisclosureAnswerRejected, lookup, err)
	}
	disclosure, err := parseCoreContractDisclosure(body, lookup.templateTail)
	if err != nil {
		return coreContractDisclosure{}, coreDisclosureFlowError(http.StatusBadGateway, errCoreDisclosureAnswerRejected, lookup, err)
	}
	if disclosure.contractID == "" || disclosure.activeAtOffset < 1 {
		panic("disclosure-service: parsed core disclosure without a contract id or an offset")
	}
	return disclosure, nil
}
