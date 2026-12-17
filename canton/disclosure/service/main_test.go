package main

import (
	"bytes"
	"context"
	"crypto/tls"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// ---------------------------------------------------------------------------
// parseFlags
// ---------------------------------------------------------------------------

// testRequiredFlags are the required reader-party flags with the test parties, the core service URL and the participant list limit.
var testRequiredFlags = []string{"--guardian-governance-party", testGuardianGovernanceParty, "--ntt-custody-party", testNttCustodyParty, "--core-disclosure-url", testCoreDisclosureURL, "--participant-list-limit", "100000"}

func TestParseFlags_Defaults(t *testing.T) {
	opts, err := parseFlags(append([]string{"--json-api", "http://127.0.0.1:6975"}, testRequiredFlags...))
	require.NoError(t, err)
	assert.Equal(t, "127.0.0.1:7599", opts.listen)
	assert.Equal(t, "http://127.0.0.1:6975", opts.jsonAPIBaseURL)
	assert.Equal(t, readerPartiesByRole{guardianGovernance: testGuardianGovernanceParty, nttCustody: testNttCustodyParty}, opts.readerParties)
	assert.Equal(t, upstreamAuthNone{}, opts.upstreamAuth)
	assert.Equal(t, 1000, opts.maxContractsPerTemplate)
	assert.False(t, opts.verbose)
}

func TestParseFlags_MaxContractsPerTemplate(t *testing.T) {
	opts, err := parseFlags(append([]string{"--json-api", "http://127.0.0.1:6975", "--max-contracts-per-template", "5000"}, testRequiredFlags...))
	require.NoError(t, err)
	assert.Equal(t, 5000, opts.maxContractsPerTemplate)

	srv := newServer(opts, nil, nil)
	assert.Equal(t, 5000, srv.maxContracts)
}

func TestActiveContracts_MultiPartyFilter(t *testing.T) {
	const template = "#wormhole-ntt-manager:Wormhole.Ntt.Manager:NttManager"
	var gotBody []byte
	upstream, _ := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {
		gotBody, _ = io.ReadAll(r.Body)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("[]"))
	})

	client := newTestHTTPACSClient(upstream.URL, nil)
	_, err := client.ActiveContracts(context.Background(), activeContractsQuery{readerParties: []partyID{"Alice", "Bob"}, template: template, activeAtOffset: 42, maxMatches: maxMatchingContractsPerQuery})
	require.NoError(t, err)

	var req activeContractsRequest
	require.NoError(t, json.Unmarshal(gotBody, &req))
	require.Len(t, req.EventFormat.FiltersByParty, 2)
	for _, party := range []string{"Alice", "Bob"} {
		filter, ok := req.EventFormat.FiltersByParty[party]
		require.True(t, ok, "missing filter for %s", party)
		require.Len(t, filter.Cumulative, 1)
		assert.Equal(t, template, filter.Cumulative[0].IdentifierFilter.TemplateFilter.Value.TemplateID)
		assert.True(t, filter.Cumulative[0].IdentifierFilter.TemplateFilter.Value.IncludeCreatedEventBlob)
	}
}

// TestActiveContracts_DedupsSharedContracts pins the union-view invariant: a contract visible
// to more than one disclosing party is served once.
func TestActiveContracts_DedupsSharedContracts(t *testing.T) {
	const template = "#wormhole-ntt-manager:Wormhole.Ntt.Manager:NttManager"
	shared := acsContractJSON("pkg:Wormhole.Ntt.Manager:NttManager", "00shared", "AAA=", "sync")
	only := acsContractJSON("pkg:Wormhole.Ntt.Manager:NttManager", "00only", "BBB=", "sync")
	upstream, _ := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("[" + shared + "," + shared + "," + only + "]"))
	})

	client := newTestHTTPACSClient(upstream.URL, nil)
	entries, err := client.ActiveContracts(context.Background(), activeContractsQuery{readerParties: []partyID{"Alice", "Bob"}, template: template, activeAtOffset: 42, maxMatches: maxMatchingContractsPerQuery})
	require.NoError(t, err)
	require.Len(t, entries, 2)
	assert.Equal(t, "00shared", entries[0].ContractID)
	assert.Equal(t, "00only", entries[1].ContractID)
}

func TestParseFlags_MissingRequired(t *testing.T) {
	cases := []struct {
		name       string
		args       []string
		wantErrSub string
	}{
		{"missing json-api", testRequiredFlags, "--json-api"},
		{"missing parties", []string{"--json-api", "http://127.0.0.1:6975"}, "--guardian-governance-party"},
		{"missing everything", []string{}, "--json-api"},
		{"missing core disclosure url", append([]string{"--json-api", "http://127.0.0.1:6975"}, testRequiredFlags[:4]...), "--core-disclosure-url"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			_, err := parseFlags(tc.args)
			require.Error(t, err)
			assert.Contains(t, err.Error(), tc.wantErrSub)
		})
	}
}

// ---------------------------------------------------------------------------
// checkUpstreamTemplate
// ---------------------------------------------------------------------------

func TestCheckUpstreamTemplate(t *testing.T) {
	const requested = "#wormhole-ntt-manager:Wormhole.Ntt.Manager:NttManager"
	cases := []struct {
		name               string
		returnedPackage    string
		returnedTemplateID string
		wantErr            bool
	}{
		{"right name and tail, package-id qualified", "wormhole-ntt-manager", "0123abcd:Wormhole.Ntt.Manager:NttManager", false},
		{"right name and tail, name qualified", "wormhole-ntt-manager", "#wormhole-ntt-manager:Wormhole.Ntt.Manager:NttManager", false},
		{"right tail, packageName ntt-evil", "ntt-evil", "0123abcd:Wormhole.Ntt.Manager:NttManager", true},
		{"packageName missing", "", "0123abcd:Wormhole.Ntt.Manager:NttManager", true},
		{"right name, wrong entity", "wormhole-ntt-manager", "0123abcd:Wormhole.Ntt.Manager:Peer", true},
		{"right name, wrong module", "wormhole-ntt-manager", "0123abcd:Wormhole.Ntt.Ledger:NttManager", true},
		{"template id with no package qualifier", "wormhole-ntt-manager", "Wormhole.Ntt.Manager:NttManager", true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			err := checkUpstreamTemplate(requested, tc.returnedPackage, tc.returnedTemplateID)
			if tc.wantErr {
				assert.ErrorIs(t, err, errUpstreamTemplateMismatch)
				return
			}
			assert.NoError(t, err)
		})
	}
}

func TestFlowRejectsWrongPackageName(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	wrongPackageManager := strings.Replace(b.managerJSON(), `"packageName":"wormhole-ntt-manager"`, `"packageName":"ntt-evil"`, 1)
	require.NotEqual(t, b.managerJSON(), wrongPackageManager)
	srv := newFlowTestServer(t, flowFixtures{tailNttManager: jsonArray(wrongPackageManager)})
	logged := captureServerLog(srv)
	recorder := requestFlow(t, srv, "transfer", "manager="+b.managerAddr)
	requirePublicErrorWithLoggedDetail(t, recorder, logged, http.StatusBadGateway, "ntt-evil")
}

// ---------------------------------------------------------------------------
// Fake upstream JSON Ledger API v2
// ---------------------------------------------------------------------------

// newTestUpstreamHTTPClient is the production upstream client with default TLS files.
func newTestUpstreamHTTPClient(t *testing.T) *http.Client {
	t.Helper()
	tlsConfig, err := loadUpstreamTLSConfig(upstreamTLSFiles{}, time.Now())
	require.NoError(t, err)
	return newUpstreamHTTPClient(tlsConfig)
}

// newTestHTTPACSClient is an ACS client with the default TLS config and the given token source.
func newTestHTTPACSClient(baseURL string, tokens bearerTokenSource) *httpACSClient {
	return newHTTPACSClient(baseURL, newUpstreamHTTPClient(&tls.Config{MinVersion: tls.VersionTLS12}), tokens)
}

// newFakeJSONAPI starts an httptest server that stands in for the JSON Ledger API v2. It answers
// /v2/state/ledger-end with a fixed offset and routes /v2/state/active-contracts to acHandler.
// The returned capture holds the most recent Authorization header from both endpoints, for the
// bearer-token test.
func newFakeJSONAPI(t *testing.T, acHandler http.HandlerFunc) (*httptest.Server, *authCapture) {
	t.Helper()
	return newFakeJSONAPIWithEvents(t, acHandler, func(w http.ResponseWriter, r *http.Request) {
		http.Error(w, `{"code":"CONTRACT_EVENTS_NOT_FOUND"}`, http.StatusNotFound)
	})
}

// newFakeJSONAPIWithEvents is newFakeJSONAPI plus /v2/events/events-by-contract-id, routed to eventsHandler.
func newFakeJSONAPIWithEvents(t *testing.T, acHandler, eventsHandler http.HandlerFunc) (*httptest.Server, *authCapture) {
	t.Helper()
	capture := &authCapture{}
	mux := http.NewServeMux()
	mux.HandleFunc("/v2/state/ledger-end", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			t.Errorf("fake json-api: ledger-end: got method %s, want GET", r.Method)
		}
		capture.set(r.Header.Get("Authorization"))
		writeJSON(w, http.StatusOK, map[string]int64{"offset": 42})
	})
	mux.HandleFunc("/v2/state/active-contracts", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			t.Errorf("fake json-api: active-contracts: got method %s, want POST", r.Method)
		}
		capture.set(r.Header.Get("Authorization"))

		// Real participant behavior: unqualified "Module:Entity" template filters get HTTP
		// 400. Only "#name:Module:Entity" or "packageId:Module:Entity" are accepted.
		// Re-buffer the body so acHandler can decode it too.
		body, err := io.ReadAll(r.Body)
		require.NoError(t, err)
		r.Body = io.NopCloser(bytes.NewReader(body))
		var req activeContractsRequest
		require.NoError(t, json.Unmarshal(body, &req))
		for _, pf := range req.EventFormat.FiltersByParty {
			for _, cf := range pf.Cumulative {
				tmpl := cf.IdentifierFilter.TemplateFilter.Value.TemplateID
				if strings.Count(tmpl, ":") != 2 {
					http.Error(w, fmt.Sprintf("fake json-api: unqualified templateId %q", tmpl), http.StatusBadRequest)
					return
				}
			}
		}

		acHandler(w, r)
	})
	mux.HandleFunc("/v2/events/events-by-contract-id", func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodPost {
			t.Errorf("fake json-api: events-by-contract-id: got method %s, want POST", r.Method)
		}
		capture.set(r.Header.Get("Authorization"))
		eventsHandler(w, r)
	})
	srv := httptest.NewServer(mux)
	t.Cleanup(srv.Close)
	return srv, capture
}

type authCapture struct {
	mu   sync.Mutex
	last string
}

func (a *authCapture) set(v string) {
	a.mu.Lock()
	defer a.mu.Unlock()
	a.last = v
}

func (a *authCapture) get() string {
	a.mu.Lock()
	defer a.mu.Unlock()
	return a.last
}

// decodeRequestedTemplate returns the reader parties and the one templateId of an
// active-contracts request body. Every party filter must name the same template.
func decodeRequestedTemplate(t *testing.T, r *http.Request) (parties []partyID, template string) {
	t.Helper()
	body, err := io.ReadAll(r.Body)
	require.NoError(t, err)
	var req activeContractsRequest
	require.NoError(t, json.Unmarshal(body, &req))
	require.NotEmpty(t, req.EventFormat.FiltersByParty, "expected at least one party filter")
	for party, partyFilter := range req.EventFormat.FiltersByParty {
		parties = append(parties, partyID(party))
		require.Len(t, partyFilter.Cumulative, 1, "expected exactly one cumulative filter")
		partyTemplate := partyFilter.Cumulative[0].IdentifierFilter.TemplateFilter.Value.TemplateID
		// The registry Coin totals read omits blobs; every other read includes them.
		wantCreatedEventBlob := templateTail(partyTemplate) != tailCoin
		require.Equal(t, wantCreatedEventBlob, partyFilter.Cumulative[0].IdentifierFilter.TemplateFilter.Value.IncludeCreatedEventBlob)
		if template != "" {
			require.Equal(t, template, partyTemplate, "party filters name different templates")
		}
		template = partyTemplate
	}
	return parties, template
}

// acsContractJSON renders one active-contracts response element in the JSON Ledger API v2 wire
// shape (contractEntry.JsActiveContract{createdEvent, synchronizerId, ...}). It is independent
// of main.go's internal decode types, so the test pins the actual wire contract as ground truth.
// synchronizerId sits beside createdEvent, at the same level.
func acsContractJSON(templateID, contractID, blob, synchronizerID string) string {
	return fmt.Sprintf(
		`{"contractEntry":{"JsActiveContract":{"createdEvent":{"contractId":%q,"templateId":%q,"packageName":%q,"createdEventBlob":%q},"synchronizerId":%q}}}`,
		contractID, templateID, testPackageName(templateID), blob, synchronizerID,
	)
}

// testPackageName is the package name of the flow template with templateID's tail.
func testPackageName(templateID string) string {
	qualifiedTemplate, known := flowTemplateByTail[templateTail(templateID)]
	if !known {
		qualifiedTemplate, known = custodyPotHoldingTemplateByTail[templateTail(templateID)]
	}
	if !known {
		qualifiedTemplate, known = registryTemplateByTail[templateTail(templateID)]
	}
	if !known {
		return "unknown-package"
	}
	return strings.TrimPrefix(strings.SplitN(qualifiedTemplate, ":", 2)[0], "#")
}

// ---------------------------------------------------------------------------
// Test servers
// ---------------------------------------------------------------------------

// testPartyFingerprintSuffix is a well-formed "::1220" namespace fingerprint for test party ids.
const testPartyFingerprintSuffix = "::1220" + "7d1a8b3c5e9f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3e5f7a9b"

const (
	testGuardianGovernanceParty = "gg" + testPartyFingerprintSuffix
	testNttCustodyParty         = "nttCustody" + testPartyFingerprintSuffix
)

// testReaderParties holds the two test reader parties.
func testReaderParties() readerPartiesByRole {
	return readerPartiesByRole{guardianGovernance: testGuardianGovernanceParty, nttCustody: testNttCustodyParty}
}

func newTestServer(t *testing.T, upstream *httptest.Server) *server {
	t.Helper()
	participantACS := newTestHTTPACSClient(upstream.URL, nil)
	srv := newTestServerWithClient(t, participantACS)
	participantACS.participantListLimitReports = srv.participantListLimit
	return srv
}

// newTestServerWithClient builds a server over acs with testReaderParties.
func newTestServerWithClient(t *testing.T, acs acsClient) *server {
	t.Helper()
	opts := &options{readerParties: testReaderParties(), maxContractsPerTemplate: defaultMaxContractsPerTemplate, participantListLimit: minParticipantListLimit}
	return newServer(opts, acs, nil)
}

func TestUnknownPathReturns404(t *testing.T) {
	upstream, _ := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {})
	srv := newTestServer(t, upstream)

	rr := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/v1/nonsense", nil)
	srv.ServeHTTP(rr, req)

	assert.Equal(t, http.StatusNotFound, rr.Code)
}

// ---------------------------------------------------------------------------
// Bearer token forwarding
// ---------------------------------------------------------------------------

func TestBearerTokenFromFileForwardedUpstream(t *testing.T) {
	dir := t.TempDir()
	tokenPath := filepath.Join(dir, "token")
	require.NoError(t, os.WriteFile(tokenPath, []byte("secret-token-value\n"), 0o600))

	token, err := readAccessToken(tokenPath)
	require.NoError(t, err)
	assert.Equal(t, "secret-token-value", token) // trimmed

	const template = "#wormhole-ntt-manager:Wormhole.Ntt.Manager:NttManager"
	upstream, capture := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("[]"))
	})

	client := newTestHTTPACSClient(upstream.URL, fileBearerTokenSource{path: tokenPath})
	_, err = client.ActiveContracts(context.Background(), testQuery(template, 42))
	require.NoError(t, err)
	assert.Equal(t, "Bearer secret-token-value", capture.get())
}

// TestBearerTokenRereadOnEveryRequest pins the rotation behavior: each upstream request reads
// the token file fresh, so a rotated token takes effect on the next request.
func TestBearerTokenRereadOnEveryRequest(t *testing.T) {
	dir := t.TempDir()
	tokenPath := filepath.Join(dir, "token")
	require.NoError(t, os.WriteFile(tokenPath, []byte("first-token\n"), 0o600))

	const template = "#wormhole-ntt-manager:Wormhole.Ntt.Manager:NttManager"
	upstream, capture := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("[]"))
	})

	client := newTestHTTPACSClient(upstream.URL, fileBearerTokenSource{path: tokenPath})
	_, err := client.ActiveContracts(context.Background(), testQuery(template, 42))
	require.NoError(t, err)
	assert.Equal(t, "Bearer first-token", capture.get())

	require.NoError(t, os.WriteFile(tokenPath, []byte("second-token\n"), 0o600))

	_, err = client.ActiveContracts(context.Background(), testQuery(template, 42))
	require.NoError(t, err)
	assert.Equal(t, "Bearer second-token", capture.get())
}

// ---------------------------------------------------------------------------
// run(): banner + graceful shutdown
// ---------------------------------------------------------------------------

type syncBuffer struct {
	mu  sync.Mutex
	buf bytes.Buffer
}

func (s *syncBuffer) Write(p []byte) (int, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.buf.Write(p)
}

func (s *syncBuffer) String() string {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.buf.String()
}

// listeningURL scans stderr output for the banner's final line and returns the URL it names. It
// returns "" until that line appears.
func listeningURL(s string) string {
	const prefix = "disclosure-service: listening on "
	for _, line := range strings.Split(s, "\n") {
		if strings.HasPrefix(line, prefix) {
			return strings.TrimPrefix(line, prefix)
		}
	}
	return ""
}

func TestRun_BannerHealthzAndGracefulShutdown(t *testing.T) {
	upstream, _ := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("[]"))
	})

	opts := &options{
		listen:                  "127.0.0.1:0",
		coreDisclosureURL:       testCoreDisclosureURL,
		upstreamAuth:            upstreamAuthNone{},
		jsonAPIBaseURL:          upstream.URL,
		readerParties:           testReaderParties(),
		maxContractsPerTemplate: defaultMaxContractsPerTemplate,
		maxUpstreamConcurrency:  defaultMaxUpstreamConcurrency,
		participantListLimit:    minParticipantListLimit,
	}

	var out syncBuffer
	ctx, cancel := context.WithCancel(context.Background())
	done := make(chan error, 1)
	go func() { done <- run(ctx, opts, &out) }()

	var addr string
	deadline := time.Now().Add(3 * time.Second)
	for time.Now().Before(deadline) {
		if u := listeningURL(out.String()); u != "" {
			addr = u
			break
		}
		time.Sleep(5 * time.Millisecond)
	}
	require.NotEmpty(t, addr, "run() never printed a listening banner; stderr so far:\n%s", out.String())

	banner := out.String()
	assert.Contains(t, banner, testGuardianGovernanceParty)
	assert.Contains(t, banner, "put an edge proxy (TLS, rate limit, WAF) in front")
	assert.NotContains(t, banner, "non-loopback") // 127.0.0.1 is loopback

	resp, err := http.Get(addr + "/v1/healthz")
	require.NoError(t, err)
	defer resp.Body.Close()
	assert.Equal(t, http.StatusOK, resp.StatusCode)

	cancel()
	select {
	case runErr := <-done:
		assert.NoError(t, runErr)
	case <-time.After(3 * time.Second):
		t.Fatal("run() did not return within 3s of context cancellation")
	}
}

// ---------------------------------------------------------------------------
// /v1/flows/{flow}: fixtures
// ---------------------------------------------------------------------------

const testRecipient = "recipient" + testPartyFingerprintSuffix

// acsContractJSONWithArg is acsContractJSON plus a createArgument payload (raw JSON).
func acsContractJSONWithArg(templateID, contractID, blob, synchronizerID, createArgument string) string {
	return fmt.Sprintf(
		`{"contractEntry":{"JsActiveContract":{"createdEvent":{"contractId":%q,"templateId":%q,"packageName":%q,"createdEventBlob":%q,"createArgument":%s},"synchronizerId":%q}}}`,
		contractID, templateID, testPackageName(templateID), blob, createArgument, synchronizerID,
	)
}

func jsonArray(items ...string) string {
	return "[" + strings.Join(items, ",") + "]"
}

// testNttManagerID is the NttManager fixture managerId, as the JSON Ledger API writes a Daml Int.
const testNttManagerID = "5"

// testConfigEpoch is the configEpoch of the NttManager fixture.
const testConfigEpoch = "1"

func nttManagerArg(admin, gg, nttCustody, reserveCustodian, namespace, managerAddress string, transceiverEmitterID int, instrumentAdmin, instrumentID, tokenConfig, factoryTag, factoryCid string) string {
	return fmt.Sprintf(
		`{"admin":%q,"guardianGovernance":%q,"nttCustody":%q,"reserveCustodian":%q,"namespace":%q,"managerAddress":{"tag":"NttManagerAddress","value":%q},"managerId":"`+testNttManagerID+`","transceiverEmitterId":%d,"instrumentId":{"admin":%q,"id":%q},"tokenConfig":%q,"factory":{"tag":%q,"value":%q},"configEpoch":"`+testConfigEpoch+`"}`,
		admin, gg, nttCustody, reserveCustodian, namespace, managerAddress, transceiverEmitterID, instrumentAdmin, instrumentID, tokenConfig, factoryTag, factoryCid,
	)
}

// nttManagerArgBeforeNtt040 is an NttManager payload with no nttCustody and no reserveCustodian.
func nttManagerArgBeforeNtt040(admin, gg, managerAddress, tokenConfig, factoryTag, factoryCid string) string {
	return fmt.Sprintf(
		`{"admin":%q,"guardianGovernance":%q,"namespace":"ns","managerAddress":{"tag":"NttManagerAddress","value":%q},"managerId":"`+testNttManagerID+`","transceiverEmitterId":7,"instrumentId":{"admin":%q,"id":"instrument-1"},"tokenConfig":%q,"factory":{"tag":%q,"value":%q}}`,
		admin, gg, managerAddress, gg, tokenConfig, factoryTag, factoryCid,
	)
}

// ledgerArg is a LockedLedger that tracks the custody holding potCid, or none when nil.
func ledgerArg(managerAddress string, potCid *string) string {
	tracked := "[]"
	if potCid != nil {
		tracked = fmt.Sprintf("[%q]", *potCid)
	}
	return fmt.Sprintf(`{"managerAddress":{"tag":"NttManagerAddress","value":%q},"custodyHoldingCids":%s}`, managerAddress, tracked)
}

// replayNodeArg is a GuardianGovernanceReplayNode of an NTT trie of gg.
func replayNodeArg(gg, namespace, prefix string) string {
	return fmt.Sprintf(`{"guardianGovernance":%q,"namespace":%q,"prefix":{"tag":"DigestNibblePrefix","value":%q}}`, gg, namespace, prefix)
}

func guardianAnchorArg(gg string) string {
	return fmt.Sprintf(`{"guardianGovernance":%q}`, gg)
}

func emitterArg(owner string, emitterID int) string {
	return fmt.Sprintf(`{"owner":%q,"emitterId":%d}`, owner, emitterID)
}

func preapprovalArg(owner, instrumentAdmin, instrumentID string) string {
	return fmt.Sprintf(`{"owner":%q,"instrumentId":{"admin":%q,"id":%q}}`, owner, instrumentAdmin, instrumentID)
}

// withPendingAdmin adds the pendingAdmin field to an NttManager createArgument: null when
// pendingAdmin is empty.
func withPendingAdmin(managerArg, pendingAdmin string) string {
	pendingAdminJSON := "null"
	if pendingAdmin != "" {
		pendingAdminJSON = fmt.Sprintf("%q", pendingAdmin)
	}
	return strings.TrimSuffix(managerArg, "}") + `,"pendingAdmin":` + pendingAdminJSON + "}"
}

func coinFactoryArg(admin string) string {
	return fmt.Sprintf(`{"admin":%q}`, admin)
}

// baseFixtures holds one deployment's identity fields, reused across a flow test's per-template
// fixtures so every fixture agrees on the same manager, namespace, and factory.
type baseFixtures struct {
	admin, gg, nttCustody, namespace, managerAddr, digest, instrumentAdmin, instrumentID string
	transceiverEmitterID                                                                 int
	tokenConfig, factoryTag, factoryCid                                                  string
	pendingAdmin                                                                         string // empty: none
}

// newBaseFixturesAdminedBy is newBaseFixtures with the admin role held by admin.
func newBaseFixturesAdminedBy(tokenConfig, admin string) baseFixtures {
	b := newBaseFixtures(tokenConfig)
	b.admin = admin
	return b
}

func newBaseFixtures(tokenConfig string) baseFixtures {
	factoryTag := factoryTagTransfer
	if tokenConfig == tokenConfigBurnMint {
		factoryTag = factoryTagBurnMint
	}
	return baseFixtures{
		admin:                testRecipient, // distinct from gg, so custodian-vs-recipient preapproval owners differ
		gg:                   testGuardianGovernanceParty,
		nttCustody:           testNttCustodyParty,
		namespace:            "ntt:test-namespace",
		managerAddr:          strings.Repeat("ab", 32),
		digest:               strings.Repeat("cd", 32),
		instrumentAdmin:      testGuardianGovernanceParty,
		instrumentID:         "wormhole-ntt:instrument-1",
		transceiverEmitterID: 7,
		tokenConfig:          tokenConfig,
		factoryTag:           factoryTag,
		factoryCid:           "factory-cid-1",
	}
}

func (b baseFixtures) reserveCustodian() string {
	return string(reserveCustodianFor(partyID(b.gg), partyID(b.nttCustody), partyID(b.admin)))
}

func (b baseFixtures) managerJSON() string {
	return acsContractJSONWithArg("pkg:"+tailNttManager, "mgr-cid-1", "bWdy", "sync1",
		withPendingAdmin(nttManagerArg(b.admin, b.gg, b.nttCustody, b.reserveCustodian(), b.namespace, b.managerAddr, b.transceiverEmitterID, b.instrumentAdmin, b.instrumentID, b.tokenConfig, b.factoryTag, b.factoryCid), b.pendingAdmin))
}

// transferPreapprovalJSON is owner's TransferPreapproval for the deployment's instrument, with
// contract id "pre-" + owner.
func (b baseFixtures) transferPreapprovalJSON(owner string) string {
	return acsContractJSONWithArg("pkg:"+tailTransferPreapproval, "pre-"+owner, "cHJl", "sync1", preapprovalArg(owner, b.instrumentAdmin, b.instrumentID))
}

func (b baseFixtures) coreStateJSON() string {
	return acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-cid-1"), "Y3M=", "sync1", guardianAnchorArg(b.gg))
}

func (b baseFixtures) replayNodeJSON(prefix string) string {
	return acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-cid-1"), "bm9kZQ==", "sync1", replayNodeArg(b.gg, b.namespace, prefix))
}

func (b baseFixtures) factoryJSON() string {
	return acsContractJSONWithArg("pkg:"+tailCoinFactory, b.factoryCid, "ZmFjdA==", "sync1", coinFactoryArg(b.gg))
}

func (b baseFixtures) ledgerJSON(potCid *string) string {
	return acsContractJSONWithArg("pkg:"+tailLockedLedger, "ledger-cid-1", "bGVkZ2Vy", "sync1", ledgerArg(b.managerAddr, potCid))
}

func (b baseFixtures) emitterJSON() string {
	return acsContractJSONWithArg("pkg:"+tailEmitter, "emitter-cid-1", "ZW1pdA==", "sync1", emitterArg(b.gg, b.transceiverEmitterID))
}

// flowFixtures maps a template's "Module:Entity" tail to the JSON array body the fake upstream
// returns when queried for that template. A tail with no entry answers "[]".
type flowFixtures map[string]string

func newFlowTestServer(t *testing.T, fixtures flowFixtures) *server {
	t.Helper()
	srv, _ := newRecordingFlowTestServer(t, fixtures)
	return srv
}

// archivedFixtureKey marks contractID as archived for the events-by-contract-id fake.
func archivedFixtureKey(contractID string) string { return "archived:" + contractID }

// upstreamStatusFixtureKey makes the active-contracts fake answer tail with the HTTP status in
// the fixture value, for example "413".
func upstreamStatusFixtureKey(tail string) string { return "upstream-status:" + tail }

// participantListLimitFixtureKey makes the active-contracts fake answer 413 for a template with
// more contracts than the decimal limit in the fixture value, with the Canton error body.
const participantListLimitFixtureKey = "participant-list-limit"

// isFixtureMarkerKey reports a fixture key that holds no contract list.
func isFixtureMarkerKey(key string) bool {
	return strings.HasPrefix(key, "archived:") || strings.HasPrefix(key, "upstream-status:") || key == participantListLimitFixtureKey
}

// participantListLimitResponse is the 413 body of a Canton JSON Ledger API list above its limit.
func participantListLimitResponse(contractCount, listLimit int) string {
	return fmt.Sprintf(`{"code":"JSON_API_MAXIMUM_LIST_ELEMENTS_NUMBER_REACHED","cause":"The number of matching elements (%d) is greater than the node limit (%d).","context":{},"errorCategory":2}`, contractCount, listLimit)
}

// queriedTemplateRecorder records the template tail of each active-contracts query, and the
// reader parties of each upstream read by tail.
type queriedTemplateRecorder struct {
	mu            sync.Mutex
	recordedTails []string
	readersByTail map[string][]partyID
}

func (recorder *queriedTemplateRecorder) record(tail string) {
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	recorder.recordedTails = append(recorder.recordedTails, tail)
}

func (recorder *queriedTemplateRecorder) recordReaders(tail string, parties []partyID) {
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	if recorder.readersByTail == nil {
		recorder.readersByTail = map[string][]partyID{}
	}
	recorder.readersByTail[tail] = append(recorder.readersByTail[tail], parties...)
}

func (recorder *queriedTemplateRecorder) readerPartiesByTail() map[string][]partyID {
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	copied := make(map[string][]partyID, len(recorder.readersByTail))
	for tail, parties := range recorder.readersByTail {
		copied[tail] = append([]partyID(nil), parties...)
	}
	return copied
}

func (recorder *queriedTemplateRecorder) tails() []string {
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	return append([]string(nil), recorder.recordedTails...)
}

// newRecordingFlowTestServer serves fixtures for active-contracts queries. The
// events-by-contract-id fake answers with the fixture contract of that id, or a 404. A stub core
// disclosure service answers the core lookups from the same fixtures.
func newRecordingFlowTestServer(t *testing.T, fixtures flowFixtures) (*server, *queriedTemplateRecorder) {
	t.Helper()
	srv, recorder, _ := newRecordingFlowTestServerWithCoreRoutes(t, fixtures)
	return srv, recorder
}

// newRecordingFlowTestServerWithCoreRoutes is newRecordingFlowTestServer plus the core service requests.
func newRecordingFlowTestServerWithCoreRoutes(t *testing.T, fixtures flowFixtures) (*server, *queriedTemplateRecorder, *coreRouteRecorder) {
	t.Helper()
	recorder := &queriedTemplateRecorder{}
	upstream, _ := newFakeJSONAPIWithEvents(t, func(w http.ResponseWriter, r *http.Request) {
		parties, tmpl := decodeRequestedTemplate(t, r)
		if coreServiceTemplateTails[templateTail(tmpl)] {
			t.Errorf("fake json-api: active-contracts read of core template %s", tmpl)
		}
		recorder.record(templateTail(tmpl))
		recorder.recordReaders(templateTail(tmpl), parties)
		if statusText, hasStatus := fixtures[upstreamStatusFixtureKey(templateTail(tmpl))]; hasStatus {
			statusCode, err := strconv.Atoi(statusText)
			require.NoError(t, err)
			http.Error(w, `{"code":"FAKE_UPSTREAM_STATUS"}`, statusCode)
			return
		}
		body, ok := fixtures[templateTail(tmpl)]
		if !ok {
			body = "[]"
		}
		if limitText, hasLimit := fixtures[participantListLimitFixtureKey]; hasLimit {
			listLimit, err := strconv.Atoi(limitText)
			require.NoError(t, err)
			var elements []json.RawMessage
			require.NoError(t, json.Unmarshal([]byte(body), &elements))
			if len(elements) > listLimit {
				w.Header().Set("Content-Type", "application/json")
				w.WriteHeader(http.StatusRequestEntityTooLarge)
				_, _ = w.Write([]byte(participantListLimitResponse(len(elements), listLimit)))
				return
			}
		}
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(body))
	}, func(w http.ResponseWriter, r *http.Request) {
		var request eventsByContractIDRequest
		require.NoError(t, json.NewDecoder(r.Body).Decode(&request))
		created, found := findFixtureContract(t, fixtures, request.ContractID)
		readerParties := make([]partyID, 0, len(request.EventFormat.FiltersByParty))
		for party := range request.EventFormat.FiltersByParty {
			readerParties = append(readerParties, partyID(party))
		}
		if found {
			var createdContract struct {
				CreatedEvent struct {
					TemplateID string `json:"templateId"`
				} `json:"createdEvent"`
			}
			require.NoError(t, json.Unmarshal([]byte(created), &createdContract))
			recorder.recordReaders(templateTail(createdContract.CreatedEvent.TemplateID), readerParties)
		}
		if !found {
			http.Error(w, `{"code":"CONTRACT_EVENTS_NOT_FOUND"}`, http.StatusNotFound)
			return
		}
		response := `{"created":` + created
		if _, archived := fixtures[archivedFixtureKey(request.ContractID)]; archived {
			response += fmt.Sprintf(`,"archived":{"archivedEvent":{"contractId":%q},"synchronizerId":"sync1"}`, request.ContractID)
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(response + "}"))
	})
	srv := newTestServer(t, upstream)
	coreRoutes := startCoreDisclosureStub(t, srv, fixtureCoreDisclosureHandler(t, fixtures), coreDisclosureRequestTimeout)
	return srv, recorder, coreRoutes
}

// findFixtureContract returns the JsActiveContract JSON of contractID from any fixture array.
func findFixtureContract(t *testing.T, fixtures flowFixtures, contractID string) (string, bool) {
	t.Helper()
	for key, body := range fixtures {
		if isFixtureMarkerKey(key) {
			continue
		}
		var entries []struct {
			ContractEntry struct {
				JsActiveContract json.RawMessage `json:"JsActiveContract"`
			} `json:"contractEntry"`
		}
		require.NoError(t, json.Unmarshal([]byte(body), &entries))
		for _, entry := range entries {
			if len(entry.ContractEntry.JsActiveContract) == 0 {
				continue
			}
			var activeContract struct {
				CreatedEvent struct {
					ContractID string `json:"contractId"`
				} `json:"createdEvent"`
			}
			require.NoError(t, json.Unmarshal(entry.ContractEntry.JsActiveContract, &activeContract))
			if activeContract.CreatedEvent.ContractID == contractID {
				return string(entry.ContractEntry.JsActiveContract), true
			}
		}
	}
	return "", false
}

func requestFlow(t *testing.T, srv *server, flow, query string) *httptest.ResponseRecorder {
	t.Helper()
	rr := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodGet, "/v1/flows/"+flow+"?"+query, nil)
	srv.ServeHTTP(rr, req)
	return rr
}

// decodedFlowResponse is a flow response body. Register tests read managerId with decodeRegisterClaimResponse.
type decodedFlowResponse struct {
	Flow           string                `json:"flow"`
	Disclosures    []flowDisclosureEntry `json:"disclosures"`
	Missing        []flowMissingEntry    `json:"missing"`
	ClaimNamespace string                `json:"claimNamespace"`
}

func decodeFlowResponse(t *testing.T, rr *httptest.ResponseRecorder) decodedFlowResponse {
	t.Helper()
	var resp decodedFlowResponse
	require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &resp))
	return resp
}

func rolesOf(entries []flowDisclosureEntry) []string {
	out := make([]string, len(entries))
	for i, e := range entries {
		out[i] = e.Role
	}
	return out
}

func missingRolesOf(entries []flowMissingEntry) []string {
	out := make([]string, len(entries))
	for i, e := range entries {
		out[i] = e.Role
	}
	return out
}

func requireFlowErrorStatus(t *testing.T, err error, want int) {
	t.Helper()
	var fe *flowError
	require.ErrorAs(t, err, &fe)
	assert.Equal(t, want, fe.status)
}

// ---------------------------------------------------------------------------
// /v1/flows/{flow}: pure selector unit tests
// ---------------------------------------------------------------------------

func TestParseHex64(t *testing.T) {
	valid := strings.Repeat("ab", 32)
	cases := []struct {
		name    string
		raw     string
		want    string
		wantErr bool
	}{
		{"valid lowercase", valid, valid, false},
		{"uppercase is refused", strings.ToUpper(valid), "", true},
		{"mixed case", "AB" + valid[2:], "", true},
		{"too short", "abcd", "", true},
		{"too long", valid + "ab", "", true},
		{"non-hex characters", strings.Repeat("zz", 32), "", true},
		{"leading space", " " + valid, "", true},
		{"trailing space", valid + " ", "", true},
		{"trailing newline", valid + "\n", "", true},
		{"0x prefix", "0x" + valid[2:], "", true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			manager, managerErr := parseManagerAddressHex(tc.raw)
			digest, digestErr := parseVAADigestHex(tc.raw)
			if tc.wantErr {
				requireFlowErrorStatus(t, managerErr, http.StatusBadRequest)
				requireFlowErrorStatus(t, digestErr, http.StatusBadRequest)
				return
			}
			require.NoError(t, managerErr)
			require.NoError(t, digestErr)
			assert.Equal(t, tc.want, manager.managerAddressHexText)
			assert.Equal(t, tc.want, digest.vaaDigestHexText)
		})
	}
	_, err := parseFlowRequest("register", testBurnMintRegisterQuery()+"&gg="+testGuardianGovernanceParty+"&by-vaa=true&vaa-digest="+strings.ToUpper(testRegistrationVAADigestHex))
	requireFlowErrorStatus(t, err, http.StatusBadRequest)
}

func TestParseByVAA(t *testing.T) {
	cases := []struct {
		name    string
		raw     string
		present bool
		want    bool
		wantErr bool
	}{
		{"absent defaults to false", "", false, false, false},
		{"true", "true", true, true, false},
		{"false", "false", true, false, false},
		{"not a bool", "yes", true, false, true},
		{"present and empty", "", true, false, true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			got, err := parseByVAA(tc.raw, tc.present)
			if tc.wantErr {
				requireFlowErrorStatus(t, err, http.StatusBadRequest)
				return
			}
			require.NoError(t, err)
			assert.Equal(t, tc.want, got)
		})
	}
}

func TestFindManager(t *testing.T) {
	managerAt := func(addr string) decodedEntry[daNttManager] {
		return decodedEntry[daNttManager]{entry: acsEntry{ContractID: "cid-" + addr}, value: daNttManager{ManagerAddress: nttManagerAddressValue{nttManagerAddressHexText: addr}}}
	}
	addrA := strings.Repeat("aa", 32)
	addrB := strings.Repeat("bb", 32)

	t.Run("found", func(t *testing.T) {
		match, err := findManager([]decodedEntry[daNttManager]{managerAt(addrA), managerAt(addrB)}, managerAddressHex{managerAddressHexText: addrA})
		require.NoError(t, err)
		assert.Equal(t, "cid-"+addrA, match.entry.ContractID)
	})
	t.Run("not found is 404", func(t *testing.T) {
		_, err := findManager([]decodedEntry[daNttManager]{managerAt(addrA)}, managerAddressHex{managerAddressHexText: addrB})
		requireFlowErrorStatus(t, err, http.StatusNotFound)
	})
	t.Run("duplicate is 500", func(t *testing.T) {
		_, err := findManager([]decodedEntry[daNttManager]{managerAt(addrA), managerAt(addrA)}, managerAddressHex{managerAddressHexText: addrA})
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
}

func TestFindGuardianAnchor(t *testing.T) {
	anchorOf := func(gg string) decodedEntry[daGuardianAnchor] {
		return decodedEntry[daGuardianAnchor]{entry: acsEntry{ContractID: "cid-" + gg}, value: daGuardianAnchor{GuardianGovernance: partyID(gg)}}
	}
	t.Run("gg given, exactly one match", func(t *testing.T) {
		match, err := findGuardianAnchor([]decodedEntry[daGuardianAnchor]{anchorOf("gg1"), anchorOf("gg2")}, "gg1", "CoreState")
		require.NoError(t, err)
		assert.Equal(t, "cid-gg1", match.entry.ContractID)
	})
	t.Run("gg given, zero matches is 404", func(t *testing.T) {
		_, err := findGuardianAnchor([]decodedEntry[daGuardianAnchor]{anchorOf("gg2")}, "gg1", "CoreState")
		requireFlowErrorStatus(t, err, http.StatusNotFound)
	})
	t.Run("gg empty, sole entry", func(t *testing.T) {
		match, err := findGuardianAnchor([]decodedEntry[daGuardianAnchor]{anchorOf("gg1")}, "", "CoreState")
		require.NoError(t, err)
		assert.Equal(t, "cid-gg1", match.entry.ContractID)
	})
	t.Run("gg empty, zero entries is 500", func(t *testing.T) {
		_, err := findGuardianAnchor[daGuardianAnchor](nil, "", "CoreState")
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
	t.Run("gg empty, two entries is 409", func(t *testing.T) {
		_, err := findGuardianAnchor([]decodedEntry[daGuardianAnchor]{anchorOf("gg1"), anchorOf("gg2")}, "", "CoreState")
		requireFlowErrorStatus(t, err, http.StatusConflict)
	})
}

func TestFindLockedLedger(t *testing.T) {
	addr := strings.Repeat("aa", 32)
	manager := managerAddressHex{managerAddressHexText: addr}
	ledgerOfManager := func() decodedEntry[daLockedLedger] {
		return decodedEntry[daLockedLedger]{entry: acsEntry{ContractID: "cid-" + addr}, value: daLockedLedger{ManagerAddress: nttManagerAddressValue{nttManagerAddressHexText: addr}}}
	}
	t.Run("found", func(t *testing.T) {
		match, err := findLockedLedger([]decodedEntry[daLockedLedger]{ledgerOfManager()}, manager)
		require.NoError(t, err)
		assert.Equal(t, "cid-"+addr, match.entry.ContractID)
	})
	t.Run("not found is 500", func(t *testing.T) {
		_, err := findLockedLedger(nil, manager)
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
	t.Run("duplicate is 500", func(t *testing.T) {
		_, err := findLockedLedger([]decodedEntry[daLockedLedger]{ledgerOfManager(), ledgerOfManager()}, manager)
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
}

func TestFindTransceiverEmitter(t *testing.T) {
	emitterOf := func(owner string, id json.Number) decodedEntry[daEmitter] {
		return decodedEntry[daEmitter]{entry: acsEntry{ContractID: "emitter-cid"}, value: daEmitter{Owner: partyID(owner), EmitterId: id}}
	}
	t.Run("found, numeric emitterId", func(t *testing.T) {
		match, err := findTransceiverEmitter([]decodedEntry[daEmitter]{emitterOf("gg1", json.Number("7"))}, json.Number("7"), "gg1")
		require.NoError(t, err)
		assert.Equal(t, "emitter-cid", match.entry.ContractID)
	})
	t.Run("found, string emitterId", func(t *testing.T) {
		_, err := findTransceiverEmitter([]decodedEntry[daEmitter]{emitterOf("gg1", json.Number("7"))}, json.Number("7"), "gg1")
		require.NoError(t, err)
	})
	t.Run("owner mismatch is 500", func(t *testing.T) {
		_, err := findTransceiverEmitter([]decodedEntry[daEmitter]{emitterOf("gg2", json.Number("7"))}, json.Number("7"), "gg1")
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
	t.Run("id mismatch is 500", func(t *testing.T) {
		_, err := findTransceiverEmitter([]decodedEntry[daEmitter]{emitterOf("gg1", json.Number("8"))}, json.Number("7"), "gg1")
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
}

func TestFindCanonicalCoinFactory(t *testing.T) {
	factoryAdminedBy := func(admin string) decodedEntry[daCoinFactory] {
		return decodedEntry[daCoinFactory]{entry: acsEntry{ContractID: "cid-" + admin}, value: daCoinFactory{Admin: partyID(admin)}}
	}
	t.Run("found", func(t *testing.T) {
		match, err := findCanonicalCoinFactory([]decodedEntry[daCoinFactory]{factoryAdminedBy("gg1")}, "gg1")
		require.NoError(t, err)
		assert.Equal(t, "cid-gg1", match.entry.ContractID)
	})
	t.Run("not found is 500", func(t *testing.T) {
		_, err := findCanonicalCoinFactory([]decodedEntry[daCoinFactory]{factoryAdminedBy("gg2")}, "gg1")
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
}

func TestRequireFactoryTag(t *testing.T) {
	require.NoError(t, requireFactoryTag(daNttFactory{Tag: factoryTagTransfer}, factoryTagTransfer))
	err := requireFactoryTag(daNttFactory{Tag: factoryTagBurnMint}, factoryTagTransfer)
	requireFlowErrorStatus(t, err, http.StatusConflict)
}

func TestRequireTokenConfig(t *testing.T) {
	require.NoError(t, requireTokenConfig(daNttManager{TokenConfig: tokenConfigLockUnlock}, tokenConfigLockUnlock, "release"))
	err := requireTokenConfig(daNttManager{TokenConfig: tokenConfigBurnMint}, tokenConfigLockUnlock, "release")
	requireFlowErrorStatus(t, err, http.StatusConflict)
	assert.Contains(t, err.Error(), "BurnMint")
}

func TestFindPreapproval(t *testing.T) {
	inst := daInstrumentId{Admin: "gg1", Id: "instr-1"}
	preapprovalOf := func(owner string) decodedEntry[daPreapproval] {
		return decodedEntry[daPreapproval]{entry: acsEntry{ContractID: "cid-" + owner}, value: daPreapproval{Owner: partyID(owner), InstrumentId: inst}}
	}
	t.Run("found", func(t *testing.T) {
		match, found, err := findPreapproval([]decodedEntry[daPreapproval]{preapprovalOf("alice")}, "alice", inst, "TransferPreapproval")
		require.NoError(t, err)
		assert.True(t, found)
		assert.Equal(t, "cid-alice", match.entry.ContractID)
	})
	t.Run("absent is not an error", func(t *testing.T) {
		_, found, err := findPreapproval(nil, "alice", inst, "TransferPreapproval")
		require.NoError(t, err)
		assert.False(t, found)
	})
	t.Run("duplicate is 500", func(t *testing.T) {
		_, _, err := findPreapproval([]decodedEntry[daPreapproval]{preapprovalOf("alice"), preapprovalOf("alice")}, "alice", inst, "TransferPreapproval")
		requireFlowErrorStatus(t, err, http.StatusInternalServerError)
	})
}

func TestPendingAdminIsGuardianGovernance(t *testing.T) {
	guardianGovernance := partyID("gg::1")
	stranger := partyID("stranger::1")
	cases := []struct {
		name         string
		pendingAdmin *partyID
		want         bool
	}{
		{"guardianGovernance", &guardianGovernance, true},
		{"another party", &stranger, false},
		{"none", nil, false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			manager := daNttManager{Admin: "admin::1", GuardianGovernance: guardianGovernance, PendingAdmin: tc.pendingAdmin}
			assert.Equal(t, tc.want, pendingAdminIsGuardianGovernance(manager))
		})
	}
}

// ---------------------------------------------------------------------------
// /v1/flows/release
// ---------------------------------------------------------------------------

func TestHandleFlows_Release_HappyPath_NoPotNoRecipient(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)

	rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t, "release", resp.Flow)
	assert.Equal(t,
		[]string{roleNttManager, roleCoreState, roleCoveringGuardianGovernanceReplayNode, roleLockedLedger, roleCommittedTransferFactory},
		rolesOf(resp.Disclosures))
	assert.Empty(t, resp.Missing)
}

func TestHandleFlows_Release_HappyPath_WithPotAndRecipient(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	potCid := "pot-cid-1"
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(&potCid)),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
		tailCoin:                         jsonArray(acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}")),
		tailTransferPreapproval:          jsonArray(acsContractJSONWithArg("pkg:"+tailTransferPreapproval, "pre-cid-1", "cHJl", "sync1", preapprovalArg(testRecipient, b.instrumentAdmin, b.instrumentID))),
	}
	srv := newFlowTestServer(t, fixtures)

	rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest+"&recipient="+testRecipient)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleCoreState, roleCoveringGuardianGovernanceReplayNode, roleLockedLedger, roleTrackedCustodyHolding(0), roleCommittedTransferFactory, roleRecipientTransferPreapproval},
		rolesOf(resp.Disclosures))
	assert.Empty(t, resp.Missing)
}

func TestHandleFlows_Release_DisclosesEveryTrackedCustodyHolding(t *testing.T) {
	trackedLedgerJSON := func(b baseFixtures, holdingCids []string) string {
		quoted := make([]string, len(holdingCids))
		for index, holdingCid := range holdingCids {
			quoted[index] = fmt.Sprintf("%q", holdingCid)
		}
		argument := fmt.Sprintf(`{"managerAddress":{"tag":"NttManagerAddress","value":%q},"custodyHoldingCids":[%s]}`, b.managerAddr, strings.Join(quoted, ","))
		return acsContractJSONWithArg("pkg:"+tailLockedLedger, "ledger-cid-1", "bGVkZ2Vy", "sync1", argument)
	}
	holdingCidsOf := func(count int) []string {
		holdingCids := make([]string, count)
		for index := range holdingCids {
			holdingCids[index] = fmt.Sprintf("tracked-cid-%d", index)
		}
		return holdingCids
	}
	cases := []struct {
		name        string
		tracked     []string
		visible     []string
		wantStatus  int
		wantServed  []string
		wantMissing []string
	}{
		{"two tracked, both visible", holdingCidsOf(2), holdingCidsOf(2), http.StatusOK, []string{roleTrackedCustodyHolding(0), roleTrackedCustodyHolding(1)}, nil},
		{"two tracked, the second invisible", holdingCidsOf(2), holdingCidsOf(1), http.StatusOK, []string{roleTrackedCustodyHolding(0)}, []string{roleTrackedCustodyHolding(1)}},
		{"none tracked", nil, nil, http.StatusOK, nil, nil},
		{"the bound", holdingCidsOf(maxTrackedCustodyHoldings), holdingCidsOf(maxTrackedCustodyHoldings), http.StatusOK, nil, nil},
		{"one past the bound", holdingCidsOf(maxTrackedCustodyHoldings + 1), holdingCidsOf(maxTrackedCustodyHoldings + 1), http.StatusBadGateway, nil, nil},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			b := newBaseFixtures(tokenConfigLockUnlock)
			coins := make([]string, len(tc.visible))
			for index, holdingCid := range tc.visible {
				coins[index] = acsContractJSONWithArg("pkg:"+tailCoin, holdingCid, "Y29pbg==", "sync1", "{}")
			}
			srv := newFlowTestServer(t, flowFixtures{
				tailNttManager:                   jsonArray(b.managerJSON()),
				tailCoreState:                    jsonArray(b.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
				tailLockedLedger:                 jsonArray(trackedLedgerJSON(b, tc.tracked)),
				tailCoinFactory:                  jsonArray(b.factoryJSON()),
				tailCoin:                         jsonArray(coins...),
			})
			rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
			require.Equal(t, tc.wantStatus, rr.Code, rr.Body.String())
			if tc.wantStatus != http.StatusOK {
				return
			}
			resp := decodeFlowResponse(t, rr)
			served := make([]string, 0)
			for _, role := range rolesOf(resp.Disclosures) {
				if strings.HasPrefix(role, "tracked custody Holding ") {
					served = append(served, role)
				}
			}
			if tc.wantServed != nil {
				assert.Equal(t, tc.wantServed, served)
			} else {
				assert.Len(t, served, len(tc.tracked))
			}
			for _, role := range tc.wantMissing {
				assert.Contains(t, missingRolesOf(resp.Missing), role)
			}
		})
	}
}

func TestHandleFlows_Release_PotHintedNotVisible_Missing(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	potCid := "pot-cid-missing"
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(&potCid)),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)

	rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Contains(t, missingRolesOf(resp.Missing), roleTrackedCustodyHolding(0))
}

func TestHandleFlows_Release_RecipientPreapprovalAbsent_Missing(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)

	rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest+"&recipient="+testRecipient)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Contains(t, missingRolesOf(resp.Missing), roleRecipientTransferPreapproval)
}

func TestHandleFlows_Release_UnknownManager_404(t *testing.T) {
	srv := newFlowTestServer(t, flowFixtures{tailNttManager: "[]"})
	rr := requestFlow(t, srv, "release", "manager="+strings.Repeat("11", 32)+"&digest="+strings.Repeat("22", 32))
	assert.Equal(t, http.StatusNotFound, rr.Code)
}

func TestHandleFlows_Release_WrongMode_409(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	srv := newFlowTestServer(t, flowFixtures{tailNttManager: jsonArray(b.managerJSON())})
	rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	assert.Equal(t, http.StatusConflict, rr.Code)
	assert.Contains(t, rr.Body.String(), "BurnMint")
}

func TestHandleFlows_CoveringNode_ZeroMatches_502(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:   jsonArray(b.managerJSON()),
		tailCoreState:    jsonArray(b.coreStateJSON()),
		tailLockedLedger: jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	logged := captureServerLog(srv)
	rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	requireCorePublicErrorWithLoggedDetail(t, rr, logged, http.StatusBadGateway, publicMessageCoreDisclosureError, roleCoveringGuardianGovernanceReplayNode)
}

func TestHandleFlows_CoveringNode_TwoMatches_502(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager: jsonArray(b.managerJSON()),
		tailCoreState:  jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(
			b.replayNodeJSON(""),
			acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-cid-2"), "bm9kZQ==", "sync1", replayNodeArg(b.gg, b.namespace, "")),
		),
		tailLockedLedger: jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	assert.Equal(t, http.StatusBadGateway, rr.Code)
}

// ---------------------------------------------------------------------------
// /v1/flows/mint
// ---------------------------------------------------------------------------

func TestHandleFlows_Mint_HappyPath(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailDepositPreapproval:           jsonArray(acsContractJSONWithArg("pkg:"+tailDepositPreapproval, "dep-cid-1", "ZGVw", "sync1", preapprovalArg(testRecipient, b.instrumentAdmin, b.instrumentID))),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "mint", "manager="+b.managerAddr+"&digest="+b.digest+"&recipient="+testRecipient)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleCoreState, roleCoveringGuardianGovernanceReplayNode, roleDepositPreapproval, roleCommittedCanonicalCoinFactory},
		rolesOf(resp.Disclosures))
}

func TestHandleFlows_Mint_DepositPreapprovalAbsent_Error(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "mint", "manager="+b.managerAddr+"&digest="+b.digest+"&recipient="+testRecipient)
	assert.Equal(t, http.StatusNotFound, rr.Code)
	assert.Contains(t, rr.Body.String(), roleDepositPreapproval)
}

func TestHandleFlows_Mint_MissingRecipientParam_400(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	srv := newFlowTestServer(t, flowFixtures{tailNttManager: jsonArray(b.managerJSON())})
	rr := requestFlow(t, srv, "mint", "manager="+b.managerAddr+"&digest="+b.digest)
	assert.Equal(t, http.StatusBadRequest, rr.Code)
}

func TestHandleFlows_Mint_WrongMode_409(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	srv := newFlowTestServer(t, flowFixtures{tailNttManager: jsonArray(b.managerJSON())})
	rr := requestFlow(t, srv, "mint", "manager="+b.managerAddr+"&digest="+b.digest+"&recipient="+testRecipient)
	assert.Equal(t, http.StatusConflict, rr.Code)
}

// ---------------------------------------------------------------------------
// /v1/flows/set-peer
// ---------------------------------------------------------------------------

func TestHandleFlows_SetPeer_HappyPath(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailEmitter:                      jsonArray(b.emitterJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "set-peer", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleCoreState, roleTransceiverEmitter, roleCoveringGuardianGovernanceReplayNode},
		rolesOf(resp.Disclosures))
}

func TestHandleFlows_SetPeer_EmitterAbsent_500(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "set-peer", "manager="+b.managerAddr+"&digest="+b.digest)
	assert.Equal(t, http.StatusInternalServerError, rr.Code)
}

// ---------------------------------------------------------------------------
// /v1/flows/accept-admin
// ---------------------------------------------------------------------------

func TestHandleFlows_AcceptAdmin_LockUnlock_WithPot(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	b.pendingAdmin = b.gg
	potCid := "pot-cid-2"
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(&potCid)),
		tailCoin:                         jsonArray(acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}")),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
		tailTransferPreapproval:          jsonArray(b.transferPreapprovalJSON(b.admin), b.transferPreapprovalJSON(b.gg), b.transferPreapprovalJSON(b.nttCustody)),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "accept-admin", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleCoreState, roleCoveringGuardianGovernanceReplayNode, roleLockedLedger, roleTrackedCustodyHolding(0), roleCommittedTransferFactory, roleNewCustodianTransferPreapproval},
		rolesOf(resp.Disclosures))
	assert.Equal(t, "pre-"+b.nttCustody, resp.Disclosures[len(resp.Disclosures)-1].ContractID)
	assert.Empty(t, resp.Missing)
}

func TestHandleFlows_AcceptAdmin_LockUnlock_NewCustodianPreapprovalAbsent_Missing(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	b.pendingAdmin = b.gg
	potCid := "pot-cid-4"
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(&potCid)),
		tailCoin:                         jsonArray(acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}")),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
		tailTransferPreapproval:          jsonArray(b.transferPreapprovalJSON(b.gg)),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "accept-admin", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.NotContains(t, rolesOf(resp.Disclosures), roleNewCustodianTransferPreapproval)
	assert.Equal(t, []string{roleNewCustodianTransferPreapproval}, missingRolesOf(resp.Missing))
}

func TestHandleFlows_AcceptAdmin_LockUnlock_EmptyPot_NoNewCustodianPreapproval(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	b.pendingAdmin = b.gg
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(nil)),
		tailTransferPreapproval:          jsonArray(b.transferPreapprovalJSON(b.nttCustody)),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "accept-admin", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleCoreState, roleCoveringGuardianGovernanceReplayNode, roleLockedLedger},
		rolesOf(resp.Disclosures))
	assert.Empty(t, resp.Missing)
}

func TestHandleFlows_AcceptAdmin_BurnMint_NoLedger(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	b.pendingAdmin = b.gg
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "accept-admin", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleCoreState, roleCoveringGuardianGovernanceReplayNode},
		rolesOf(resp.Disclosures))
}

func TestHandleFlows_AcceptAdmin(t *testing.T) {
	cases := []struct {
		name                 string
		admin                string
		pendingAdmin         string
		wantStatus           int
		wantMessageSubstring string
	}{
		{"admin is already guardianGovernance", testGuardianGovernanceParty, "", http.StatusConflict, "already guardianGovernance"},
		{"no pending admin", testRecipient, "", http.StatusConflict, "pending admin is not guardianGovernance"},
		{"pending admin is another party", testRecipient, "stranger::1", http.StatusConflict, "pending admin is not guardianGovernance"},
		{"pending admin is guardianGovernance", testRecipient, testGuardianGovernanceParty, http.StatusOK, ""},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			b := newBaseFixturesAdminedBy(tokenConfigBurnMint, tc.admin)
			b.pendingAdmin = tc.pendingAdmin
			fixtures := flowFixtures{
				tailNttManager:                   jsonArray(b.managerJSON()),
				tailCoreState:                    jsonArray(b.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
			}
			srv := newFlowTestServer(t, fixtures)
			recorder := requestFlow(t, srv, "accept-admin", "manager="+b.managerAddr+"&digest="+b.digest)
			require.Equal(t, tc.wantStatus, recorder.Code, recorder.Body.String())
			assert.Contains(t, recorder.Body.String(), tc.wantMessageSubstring)
		})
	}
}

// ---------------------------------------------------------------------------
// /v1/flows/transfer
// ---------------------------------------------------------------------------

func TestHandleFlows_Transfer_LockUnlock(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	potCid := "pot-cid-3"
	fixtures := flowFixtures{
		tailNttManager:          jsonArray(b.managerJSON()),
		tailEmitter:             jsonArray(b.emitterJSON()),
		tailCoreState:           jsonArray(b.coreStateJSON()),
		tailLockedLedger:        jsonArray(b.ledgerJSON(&potCid)),
		tailCoin:                jsonArray(acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}")),
		tailCoinFactory:         jsonArray(b.factoryJSON()),
		tailTransferPreapproval: jsonArray(b.transferPreapprovalJSON(b.reserveCustodian())),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "transfer", "manager="+b.managerAddr)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleTransceiverEmitter, roleCoreState, roleLockedLedger, roleTrackedCustodyHolding(0), roleCommittedTransferFactory, roleCustodianTransferPreapproval},
		rolesOf(resp.Disclosures))
	assert.Empty(t, resp.Missing)
}

func TestHandleFlows_Transfer_LockUnlock_CustodianPreapprovalAbsent_Missing(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:   jsonArray(b.managerJSON()),
		tailEmitter:      jsonArray(b.emitterJSON()),
		tailCoreState:    jsonArray(b.coreStateJSON()),
		tailLockedLedger: jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "transfer", "manager="+b.managerAddr)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Contains(t, missingRolesOf(resp.Missing), roleCustodianTransferPreapproval)
}

func TestHandleFlows_Transfer_BurnMint(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	fixtures := flowFixtures{
		tailNttManager:  jsonArray(b.managerJSON()),
		tailEmitter:     jsonArray(b.emitterJSON()),
		tailCoreState:   jsonArray(b.coreStateJSON()),
		tailCoinFactory: jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "transfer", "manager="+b.managerAddr)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleTransceiverEmitter, roleCoreState, roleCommittedCanonicalCoinFactory},
		rolesOf(resp.Disclosures))
}

// ---------------------------------------------------------------------------
// /v1/flows/register
// ---------------------------------------------------------------------------

// testRegisterNextID is the fixture NttGovernance nextId. testRegisterClaimNamespace is Daml
// nttLockUnlockNamespaceFromText gg "wormhole-ntt:instrument-1" testRecipient 3.
// testBurnMintRegisterClaimNamespace is Daml nttBurnMintNamespaceFromText gg "wormhole-ntt:instrument-1".
const (
	testRegisterNextID                 = "3"
	testRegisterClaimNamespace         = "ntt:25b59dd39b839b423b20c3898dd7d4641e1df2b3503e6108ae4d38114bd4a99a"
	testBurnMintRegisterClaimNamespace = "ntt:decdff282c3d6815eed8de12eef96a072227cca31f2c3a5042701b2cae380d4a"
)

// testNttGovernanceRootIdentityHex is the root identity of each NttGovernance fixture.
const testNttGovernanceRootIdentityHex = "1111111111111111111111111111111111111111111111111111111111111111"

// testRegistrationVAADigestHex is the registration VAA digest of each by-vaa register request.
const testRegistrationVAADigestHex = "c0ffee0000000000000000000000000000000000000000000000000000000000"

func nttGovernanceArg(gg, nextID string) string {
	return fmt.Sprintf(`{"guardianGovernance":%q,"nextId":%q,"rootIdentity":{"tag":"NttGovernanceRootIdentity","value":%q}}`,
		gg, nextID, testNttGovernanceRootIdentityHex)
}

// nttGovernanceTrieRootJSON is the unsplit governance replay trie of the NttGovernance fixture of gg.
func nttGovernanceTrieRootJSON(gg string) string {
	return acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("ntt-governance-root"), "Z292bm9kZQ==", "sync1",
		replayNodeArg(gg, nttGovernanceReplayNamespacePrefix+testNttGovernanceRootIdentityHex, ""))
}

func claimedRootsNodeArg(guardianGovernance, namespace, prefix string) string {
	return fmt.Sprintf(`{"guardianGovernance":%q,"namespace":%q,"prefix":{"tag":"DigestNibblePrefix","value":%q}}`,
		guardianGovernance, namespace, prefix)
}

// claimedRootsNodeJSON is a GuardianGovernanceReplayNode with contract id testContractID("claimed-" + contractIDSuffix).
func claimedRootsNodeJSON(contractIDSuffix, guardianGovernance, namespace, prefix string) string {
	return acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("claimed-"+contractIDSuffix), "Y2xhaW1lZA==", "sync1",
		claimedRootsNodeArg(guardianGovernance, namespace, prefix))
}

// registerFlowFixtures is gg's four register anchors, NttGovernance with nextID, and replayNodes.
func registerFlowFixtures(gg, nextID string, replayNodes ...string) flowFixtures {
	return flowFixtures{
		tailNttGovernance:                jsonArray(acsContractJSONWithArg("pkg:"+tailNttGovernance, "gov-cid-9", "Z292", "sync1", nttGovernanceArg(gg, nextID))),
		tailEmitterRegistry:              jsonArray(acsContractJSONWithArg(testCoreTemplateID(tailEmitterRegistry), testContractID("emreg-cid-9"), "ZW1yZWc=", "sync1", guardianAnchorArg(gg))),
		tailReplayRootRegistry:           jsonArray(acsContractJSONWithArg(testCoreTemplateID(tailReplayRootRegistry), testContractID("rrreg-cid-9"), "cnJyZWc=", "sync1", guardianAnchorArg(gg))),
		tailCoreState:                    jsonArray(acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-cid-9"), "Y3M=", "sync1", guardianAnchorArg(gg))),
		tailGuardianGovernanceReplayNode: jsonArray(replayNodes...),
	}
}

// claimedRootsTreeRootJSON is the unsplit claimed-roots tree of gg.
func claimedRootsTreeRootJSON(gg string) string {
	return claimedRootsNodeJSON("root", gg, claimedRootsNamespace, "")
}

// registerClaimResponse decodes the register-only fields of a flow response.
type registerClaimResponse struct {
	ClaimNamespace *string `json:"claimNamespace"`
	ManagerID      *string `json:"managerId"`
}

func decodeRegisterClaimResponse(t *testing.T, rr *httptest.ResponseRecorder) registerClaimResponse {
	t.Helper()
	var claim registerClaimResponse
	require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &claim))
	return claim
}

func TestHandleFlows_Register_Basic(t *testing.T) {
	const gg = testGuardianGovernanceParty
	srv := newFlowTestServer(t, registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg)))
	rr := requestFlow(t, srv, "register", testLockUnlockRegisterQuery())
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttGovernance, roleEmitterRegistry, roleReplayRootRegistry, roleCoreState, roleCoveringClaimedRootsGuardianGovernanceReplayNode},
		rolesOf(resp.Disclosures))
	assert.Equal(t, []string{}, missingRolesOf(resp.Missing))
	claim := decodeRegisterClaimResponse(t, rr)
	require.NotNil(t, claim.ClaimNamespace)
	require.NotNil(t, claim.ManagerID)
	assert.Equal(t, testRegisterClaimNamespace, *claim.ClaimNamespace)
	assert.Equal(t, testRegisterNextID, *claim.ManagerID)
	assert.Equal(t, testRegisterNextID, decodeManagerIDJSONValue(t, rr.Body.Bytes()))
}

// decodeManagerIDJSONValue is the managerId of a JSON object, decoded without a target type.
func decodeManagerIDJSONValue(t *testing.T, body []byte) any {
	t.Helper()
	var object map[string]any
	require.NoError(t, json.Unmarshal(body, &object))
	managerIDValue, present := object["managerId"]
	require.True(t, present, string(body))
	return managerIDValue
}

func TestHandleFlows_Register_ByVaa(t *testing.T) {
	const gg = testGuardianGovernanceParty
	fixtures := registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg), nttGovernanceTrieRootJSON(gg))
	fixtures[tailCoinFactory] = jsonArray(acsContractJSONWithArg("pkg:"+tailCoinFactory, "canon-factory-cid", "ZmFjdA==", "sync1", coinFactoryArg(gg)))
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "register", testBurnMintRegisterQuery()+"&gg="+gg+"&by-vaa=true&vaa-digest="+testRegistrationVAADigestHex)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttGovernance, roleEmitterRegistry, roleReplayRootRegistry, roleCoreState, roleCanonicalCoinFactory,
			roleCoveringClaimedRootsGuardianGovernanceReplayNode, roleCoveringNttGovernanceGuardianGovernanceReplayNode},
		rolesOf(resp.Disclosures))
	assert.Equal(t, []string{}, missingRolesOf(resp.Missing))
}

// Without a node of the NTT governance trie of the root, the by-vaa register flow fails.
func TestHandleFlows_Register_ByVaaWithoutTheGovernanceTrie(t *testing.T) {
	const gg = testGuardianGovernanceParty
	otherRootTrie := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("other-root-governance"), "Z292bm9kZQ==", "sync1",
		replayNodeArg(gg, nttGovernanceReplayNamespacePrefix+strings.Repeat("2", 64), ""))
	fixtures := registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg), otherRootTrie)
	fixtures[tailCoinFactory] = jsonArray(acsContractJSONWithArg("pkg:"+tailCoinFactory, "canon-factory-cid", "ZmFjdA==", "sync1", coinFactoryArg(gg)))
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "register", testBurnMintRegisterQuery()+"&gg="+gg+"&by-vaa=true&vaa-digest="+testRegistrationVAADigestHex)
	assert.NotEqual(t, http.StatusOK, rr.Code, rr.Body.String())
}

func TestHandleFlows_Register_ClaimedRootsNode(t *testing.T) {
	const gg = testGuardianGovernanceParty
	const rogueGuardianGovernance = "rogue" + testPartyFingerprintSuffix
	derivedNamespace, err := parseReplayNamespace(testRegisterClaimNamespace)
	require.NoError(t, err)
	pairDigest := claimedRootDigest(gg, derivedNamespace)
	coveringNibble := pairDigest.claimedRootDigestHexText[:1]
	splitChildren := make([]string, 0, 16)
	for _, nibble := range "0123456789abcdef" {
		splitChildren = append(splitChildren, claimedRootsNodeJSON("child-"+string(nibble), gg, claimedRootsNamespace, string(nibble)))
	}
	nextIDFour, err := parseNttManagerID("4", "NttGovernance nextId")
	require.NoError(t, err)
	namespaceOfNextIDFour := nttLockUnlockNamespace(gg, testLockUnlockRegisterRequest().instrumentID, testRecipient, nextIDFour)
	require.NotEqual(t, derivedNamespace, namespaceOfNextIDFour)
	nibbleOfNextIDFour := claimedRootDigest(gg, namespaceOfNextIDFour).claimedRootDigestHexText[:1]
	anchorRoles := []string{roleNttGovernance, roleEmitterRegistry, roleReplayRootRegistry, roleCoreState}
	cases := []struct {
		name                 string
		query                string
		fixtures             flowFixtures
		wantStatus           int
		wantClaimedRootsNode string
		wantManagerID        string
	}{
		{
			name:                 "root of the tree, gg given",
			query:                testLockUnlockRegisterQuery() + "&gg=" + gg,
			fixtures:             registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg)),
			wantStatus:           http.StatusOK,
			wantClaimedRootsNode: testContractID("claimed-root"),
			wantManagerID:        testRegisterNextID,
		},
		{
			name:                 "root of the tree, gg of the NttGovernance",
			query:                testLockUnlockRegisterQuery(),
			fixtures:             registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg)),
			wantStatus:           http.StatusOK,
			wantClaimedRootsNode: testContractID("claimed-root"),
			wantManagerID:        testRegisterNextID,
		},
		{
			name:                 "split tree serves the child that covers the derived pair digest",
			query:                testLockUnlockRegisterQuery(),
			fixtures:             registerFlowFixtures(gg, testRegisterNextID, splitChildren...),
			wantStatus:           http.StatusOK,
			wantClaimedRootsNode: testContractID("claimed-child-" + coveringNibble),
			wantManagerID:        testRegisterNextID,
		},
		{
			name:                 "the namespace follows nextId",
			query:                testLockUnlockRegisterQuery(),
			fixtures:             registerFlowFixtures(gg, "4", splitChildren...),
			wantStatus:           http.StatusOK,
			wantClaimedRootsNode: testContractID("claimed-child-" + nibbleOfNextIDFour),
			wantManagerID:        "4",
		},
		{
			name:  "nodes outside the tree are ignored",
			query: testLockUnlockRegisterQuery(),
			fixtures: registerFlowFixtures(gg, testRegisterNextID,
				claimedRootsTreeRootJSON(gg),
				claimedRootsNodeJSON("deployment-trie", gg, testRegisterClaimNamespace, ""),
				claimedRootsNodeJSON("rogue-anchor", rogueGuardianGovernance, claimedRootsNamespace, ""),
			),
			wantStatus:           http.StatusOK,
			wantClaimedRootsNode: testContractID("claimed-root"),
			wantManagerID:        testRegisterNextID,
		},
		{
			name:  "two trees of one gg are a fork",
			query: testLockUnlockRegisterQuery(),
			fixtures: registerFlowFixtures(gg, testRegisterNextID,
				claimedRootsNodeJSON("first-tree", gg, claimedRootsNamespace, ""),
				claimedRootsNodeJSON("second-tree", gg, claimedRootsNamespace, ""),
			),
			wantStatus: http.StatusBadGateway,
		},
		{
			name:       "no tree",
			query:      testLockUnlockRegisterQuery(),
			fixtures:   registerFlowFixtures(gg, testRegisterNextID),
			wantStatus: http.StatusBadGateway,
		},
		{
			name:       "negative nextId",
			query:      testLockUnlockRegisterQuery(),
			fixtures:   registerFlowFixtures(gg, "-1", claimedRootsTreeRootJSON(gg)),
			wantStatus: http.StatusInternalServerError,
		},
		{
			name:       "nextId above 2^63-1",
			query:      testLockUnlockRegisterQuery(),
			fixtures:   registerFlowFixtures(gg, "9223372036854775808", claimedRootsTreeRootJSON(gg)),
			wantStatus: http.StatusInternalServerError,
		},
		{
			name:       "fractional nextId",
			query:      testLockUnlockRegisterQuery(),
			fixtures:   registerFlowFixtures(gg, "1.5", claimedRootsTreeRootJSON(gg)),
			wantStatus: http.StatusInternalServerError,
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, tc.fixtures)
			rr := requestFlow(t, srv, "register", tc.query)
			require.Equal(t, tc.wantStatus, rr.Code, rr.Body.String())
			if tc.wantStatus != http.StatusOK {
				return
			}
			resp := decodeFlowResponse(t, rr)
			assert.Equal(t, append(append([]string{}, anchorRoles...), roleCoveringClaimedRootsGuardianGovernanceReplayNode), rolesOf(resp.Disclosures))
			assert.Equal(t, tc.wantClaimedRootsNode, resp.Disclosures[len(resp.Disclosures)-1].ContractID)
			assert.Equal(t, []string{}, missingRolesOf(resp.Missing))
			claim := decodeRegisterClaimResponse(t, rr)
			require.NotNil(t, claim.ManagerID)
			assert.Equal(t, tc.wantManagerID, *claim.ManagerID)
			assert.Equal(t, tc.wantManagerID, decodeManagerIDJSONValue(t, rr.Body.Bytes()))
		})
	}
}

// A burn/mint registration claims the namespace of its instrument: one namespace for every
// nextId and every registering admin, so a second registration of the instrument gets the
// covering node of a digest the first one consumed.
func TestHandleFlows_Register_BurnMintClaimsTheInstrumentNamespace(t *testing.T) {
	const gg = testGuardianGovernanceParty
	const otherAdmin = "other" + testPartyFingerprintSuffix
	burnMintNamespace, err := parseReplayNamespace(testBurnMintRegisterClaimNamespace)
	require.NoError(t, err)
	lockUnlockNamespace, err := parseReplayNamespace(testRegisterClaimNamespace)
	require.NoError(t, err)
	burnMintNibble := claimedRootDigest(gg, burnMintNamespace).claimedRootDigestHexText[:1]
	lockUnlockNibble := claimedRootDigest(gg, lockUnlockNamespace).claimedRootDigestHexText[:1]
	require.NotEqual(t, burnMintNibble, lockUnlockNibble, "the fixtures need two covering children")
	splitChildren := make([]string, 0, 16)
	for _, nibble := range "0123456789abcdef" {
		splitChildren = append(splitChildren, claimedRootsNodeJSON("child-"+string(nibble), gg, claimedRootsNamespace, string(nibble)))
	}
	burnMintQueryOfAdmin := func(admin string) string {
		return "admin=" + admin + "&instrument-admin=" + gg + "&instrument-id=" + url.QueryEscape(testRegisterInstrumentID) + "&token-config=BurnMint"
	}
	cases := []struct {
		name                 string
		nextID               string
		query                string
		wantClaimNamespace   string
		wantClaimedRootsNode string
	}{
		{"burn/mint at nextId 3", testRegisterNextID, testBurnMintRegisterQuery(), testBurnMintRegisterClaimNamespace, testContractID("claimed-child-" + burnMintNibble)},
		{"burn/mint at nextId 4", "4", testBurnMintRegisterQuery(), testBurnMintRegisterClaimNamespace, testContractID("claimed-child-" + burnMintNibble)},
		{"burn/mint by another admin", testRegisterNextID, burnMintQueryOfAdmin(otherAdmin), testBurnMintRegisterClaimNamespace, testContractID("claimed-child-" + burnMintNibble)},
		{"lock/unlock of the same instrument", testRegisterNextID, testLockUnlockRegisterQuery(), testRegisterClaimNamespace, testContractID("claimed-child-" + lockUnlockNibble)},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, registerFlowFixtures(gg, tc.nextID, splitChildren...))
			rr := requestFlow(t, srv, "register", tc.query)
			require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
			resp := decodeFlowResponse(t, rr)
			assert.Equal(t,
				[]string{roleNttGovernance, roleEmitterRegistry, roleReplayRootRegistry, roleCoreState, roleCoveringClaimedRootsGuardianGovernanceReplayNode},
				rolesOf(resp.Disclosures))
			assert.Equal(t, tc.wantClaimedRootsNode, resp.Disclosures[len(resp.Disclosures)-1].ContractID)
			claim := decodeRegisterClaimResponse(t, rr)
			require.NotNil(t, claim.ClaimNamespace)
			assert.Equal(t, tc.wantClaimNamespace, *claim.ClaimNamespace)
			require.NotNil(t, claim.ManagerID)
			assert.Equal(t, tc.nextID, *claim.ManagerID)
		})
	}
}

// RegisterManager checks that gg administers a burn/mint instrument. Without a gg parameter the
// flow compares instrument-admin with the gg of the NttGovernance it reads.
func TestHandleFlows_Register_BurnMintInstrumentAdminIsTheAnchorGuardianGovernance(t *testing.T) {
	const gg = testGuardianGovernanceParty
	srv := newFlowTestServer(t, registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg)))
	foreignInstrumentQuery := "admin=" + testRecipient + "&instrument-admin=" + testRecipient + "&instrument-id=" +
		url.QueryEscape(testRegisterInstrumentID) + "&token-config=BurnMint"
	rr := requestFlow(t, srv, "register", foreignInstrumentQuery)
	assert.Equal(t, http.StatusBadRequest, rr.Code, rr.Body.String())
	assert.Contains(t, rr.Body.String(), "instrument-admin must be gg with token-config=BurnMint")
	lockUnlockQuery := "admin=" + testRecipient + "&instrument-admin=" + testRecipient + "&instrument-id=" +
		url.QueryEscape(testRegisterInstrumentID) + "&token-config=LockUnlock"
	rr = requestFlow(t, srv, "register", lockUnlockQuery)
	assert.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
}

func TestHandleFlows_Register_ByVaaWithoutGG_400(t *testing.T) {
	srv := newFlowTestServer(t, flowFixtures{})
	rr := requestFlow(t, srv, "register", testBurnMintRegisterQuery()+"&by-vaa=true")
	assert.Equal(t, http.StatusBadRequest, rr.Code)
}

func TestHandleFlows_Register_AnchorSelection(t *testing.T) {
	const gg = testGuardianGovernanceParty
	const otherGuardianGovernance = "other" + testPartyFingerprintSuffix
	twoNttGovernances := registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg))
	twoNttGovernances[tailNttGovernance] = jsonArray(
		acsContractJSONWithArg("pkg:"+tailNttGovernance, "gov-cid-3", "Z292", "sync1", nttGovernanceArg(gg, testRegisterNextID)),
		acsContractJSONWithArg("pkg:"+tailNttGovernance, "gov-cid-4", "Z292", "sync1", nttGovernanceArg(otherGuardianGovernance, testRegisterNextID)),
	)
	twoCoreStates := registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg))
	twoCoreStates[tailCoreState] = jsonArray(
		acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-cid-4"), "Y3M=", "sync1", guardianAnchorArg(gg)),
		acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-cid-5"), "Y3M=", "sync1", guardianAnchorArg(gg)),
	)
	otherAnchor := registerFlowFixtures(gg, testRegisterNextID, claimedRootsTreeRootJSON(gg))
	otherAnchor[tailNttGovernance] = jsonArray(acsContractJSONWithArg("pkg:"+tailNttGovernance, "gov-cid-5", "Z292", "sync1", nttGovernanceArg(otherGuardianGovernance, testRegisterNextID)))
	cases := []struct {
		name         string
		fixtures     flowFixtures
		wantStatus   int
		wantBodyText string
	}{
		{"two NttGovernance and no gg param", twoNttGovernances, http.StatusConflict, roleNttGovernance},
		{"core service sees two CoreState", twoCoreStates, http.StatusServiceUnavailable, publicMessageCoreDisclosureUnavailable},
		{"NttGovernance of another gg than the core singletons", otherAnchor, http.StatusBadGateway, publicMessageCoreDisclosureError},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, tc.fixtures)
			rr := requestFlow(t, srv, "register", testLockUnlockRegisterQuery())
			assert.Equal(t, tc.wantStatus, rr.Code, rr.Body.String())
			assert.Contains(t, rr.Body.String(), tc.wantBodyText)
		})
	}
}

func TestHandleFlows_OtherFlowsOmitRegisterClaimFields(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:   jsonArray(b.managerJSON()),
		tailLockedLedger: jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "consolidate", "manager="+b.managerAddr)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	// The createArgument of the NttManager entry has its own managerId, so check the top level only.
	var topLevelFields map[string]json.RawMessage
	require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &topLevelFields))
	assert.NotContains(t, topLevelFields, "claimNamespace")
	assert.NotContains(t, topLevelFields, "managerId")
}

// ---------------------------------------------------------------------------
// /v1/flows/consolidate
// ---------------------------------------------------------------------------

func TestHandleFlows_Consolidate_HappyPath(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager:   jsonArray(b.managerJSON()),
		tailLockedLedger: jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "consolidate", "manager="+b.managerAddr)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	resp := decodeFlowResponse(t, rr)
	assert.Equal(t,
		[]string{roleNttManager, roleLockedLedger, roleCommittedTransferFactory},
		rolesOf(resp.Disclosures))
}

func TestHandleFlows_Consolidate_WrongMode_409(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	srv := newFlowTestServer(t, flowFixtures{tailNttManager: jsonArray(b.managerJSON())})
	rr := requestFlow(t, srv, "consolidate", "manager="+b.managerAddr)
	assert.Equal(t, http.StatusConflict, rr.Code)
}

func TestHandleFlows_Consolidate_LedgerAbsent_500(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	srv := newFlowTestServer(t, flowFixtures{tailNttManager: jsonArray(b.managerJSON())})
	logged := captureServerLog(srv)
	rr := requestFlow(t, srv, "consolidate", "manager="+b.managerAddr)
	requirePublicErrorWithLoggedDetail(t, rr, logged, http.StatusInternalServerError, roleLockedLedger)
}

func TestHandleFlows_Consolidate_FactoryNotVisible_Missing(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	b.instrumentAdmin = "dso::1"
	fixtures := flowFixtures{
		tailNttManager:   jsonArray(b.managerJSON()),
		tailLockedLedger: jsonArray(b.ledgerJSON(nil)),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "consolidate", "manager="+b.managerAddr)
	require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
	assert.Equal(t, []string{roleCommittedTransferFactory}, missingRolesOf(decodeFlowResponse(t, rr).Missing))
}

func TestHandleFlows_Consolidate_WrongFactoryTag_409(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	b.factoryTag = factoryTagBurnMint
	fixtures := flowFixtures{
		tailNttManager:   jsonArray(b.managerJSON()),
		tailLockedLedger: jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:  jsonArray(b.factoryJSON()),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := requestFlow(t, srv, "consolidate", "manager="+b.managerAddr)
	assert.Equal(t, http.StatusConflict, rr.Code, rr.Body.String())
}

// ---------------------------------------------------------------------------
// /v1/flows/{flow}: cross-cutting
// ---------------------------------------------------------------------------

func TestHandleFlows_UnknownFlow_404(t *testing.T) {
	srv := newFlowTestServer(t, flowFixtures{})
	rr := requestFlow(t, srv, "not-a-flow", "manager=x")
	assert.Equal(t, http.StatusNotFound, rr.Code)
}

func TestHandleFlows_MethodNotAllowed(t *testing.T) {
	srv := newFlowTestServer(t, flowFixtures{})
	rr := httptest.NewRecorder()
	req := httptest.NewRequest(http.MethodPost, "/v1/flows/release", nil)
	srv.ServeHTTP(rr, req)
	assert.Equal(t, http.StatusMethodNotAllowed, rr.Code)
}

func TestHandleFlows_MissingManagerParam_400(t *testing.T) {
	srv := newFlowTestServer(t, flowFixtures{})
	rr := requestFlow(t, srv, "release", "digest="+strings.Repeat("11", 32))
	assert.Equal(t, http.StatusBadRequest, rr.Code)
}

func TestHandleFlows_BadHexParam_400(t *testing.T) {
	validHex := strings.Repeat("11", 32)
	cases := []struct {
		name  string
		query string
	}{
		{"manager wrong length", "manager=abcd&digest=" + validHex},
		{"manager non-hex characters", "manager=" + strings.Repeat("zz", 32) + "&digest=" + validHex},
		{"digest wrong length", "manager=" + validHex + "&digest=abcd"},
		{"digest non-hex characters", "manager=" + validHex + "&digest=" + strings.Repeat("zz", 32)},
	}
	srv := newFlowTestServer(t, flowFixtures{})
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			rr := requestFlow(t, srv, "release", tc.query)
			assert.Equal(t, http.StatusBadRequest, rr.Code)
		})
	}
}

func TestHandleIndexListsRegistryRoutesOnlyWhenRegistryIsOn(t *testing.T) {
	flowPaths := []string{"/v1", "/v1/healthz", "/v1/readyz", "/v1/managers", "/v1/flows/{flow}"}
	registryPaths := []string{
		"/registry/metadata/v1/info",
		"/registry/metadata/v1/instruments",
		"/registry/metadata/v1/instruments/{instrumentId}",
		"/registry/transfer-instruction/v1/transfer-factory",
		"/registry/transfer-instruction/v1/{transferInstructionId}/choice-contexts/{accept|reject|withdraw}",
		"/registry/allocation-instruction/v1/allocation-factory",
		"/registry/allocations/v1/{allocationId}/choice-contexts/{execute-transfer|withdraw|cancel}",
	}
	cases := []struct {
		name        string
		registry    *registryConfig
		wantPaths   []string
		absentPaths []string
	}{
		{"registry off", nil, flowPaths, registryPaths},
		{"registry on", newRegistryConfig(registryTestGG, registryTestDisplay()), append(append([]string{}, flowPaths...), registryPaths...), nil},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newServer(&options{readerParties: testReaderParties(), maxContractsPerTemplate: 10}, nil, nil)
			srv.registry = tc.registry
			rr := httptest.NewRecorder()
			srv.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/v1", nil))
			require.Equal(t, http.StatusOK, rr.Code)
			var index struct {
				Service   string `json:"service"`
				Endpoints []struct {
					Path string `json:"path"`
				} `json:"endpoints"`
			}
			require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &index))
			assert.Equal(t, "disclosure-service", index.Service)
			gotPaths := make([]string, 0, len(index.Endpoints))
			for _, endpoint := range index.Endpoints {
				gotPaths = append(gotPaths, endpoint.Path)
			}
			assert.Equal(t, tc.wantPaths, gotPaths)
			for _, absent := range tc.absentPaths {
				assert.NotContains(t, gotPaths, absent)
			}
			assert.Contains(t, rr.Body.String(), "accept-admin")
			assert.NotContains(t, rr.Body.String(), "/v1/disclosures")
		})
	}
}

func TestHandleIndexFlowParamsMatchFlowParamNames(t *testing.T) {
	wantFlowParams := map[string][]string{
		"release":      {"manager", "digest", "recipient (optional)", "preapproval (optional, with recipient)"},
		"mint":         {"manager", "digest", "recipient", "preapproval (optional)"},
		"set-peer":     {"manager", "digest"},
		"accept-admin": {"manager", "digest", "preapproval (optional)"},
		"transfer":     {"manager", "preapproval (optional)", "omit-preapproval (optional bool, not with preapproval)"},
		"register": {"admin", "instrument-admin", "instrument-id", "token-config (BurnMint or LockUnlock)", "gg (optional)",
			"by-vaa (optional bool, with token-config=BurnMint)", "vaa-digest (with by-vaa)"},
		"consolidate": {"manager"},
	}
	srv := newServer(&options{readerParties: testReaderParties(), maxContractsPerTemplate: 10}, nil, nil)
	rr := httptest.NewRecorder()
	srv.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/v1", nil))
	require.Equal(t, http.StatusOK, rr.Code)
	var index struct {
		Endpoints []struct {
			Path  string              `json:"path"`
			Flows map[string][]string `json:"flows"`
		} `json:"endpoints"`
	}
	require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &index))
	var gotFlowParams map[string][]string
	flowEndpointCount := 0
	for _, endpoint := range index.Endpoints {
		if endpoint.Path == "/v1/flows/{flow}" {
			gotFlowParams = endpoint.Flows
			flowEndpointCount++
		}
	}
	require.Equal(t, 1, flowEndpointCount)
	assert.Equal(t, wantFlowParams, gotFlowParams)

	indexFlowNames := make([]string, 0, len(gotFlowParams))
	for flowName := range gotFlowParams {
		indexFlowNames = append(indexFlowNames, flowName)
	}
	parserFlowNames := make([]string, 0, len(flowParamNames))
	for flowName := range flowParamNames {
		parserFlowNames = append(parserFlowNames, flowName)
	}
	sort.Strings(indexFlowNames)
	sort.Strings(parserFlowNames)
	require.Equal(t, parserFlowNames, indexFlowNames)
	for flowName, indexParams := range gotFlowParams {
		indexParamNames := make([]string, 0, len(indexParams))
		for _, indexParam := range indexParams {
			paramName, _, _ := strings.Cut(indexParam, " (")
			indexParamNames = append(indexParamNames, paramName)
		}
		parserParamNames := append([]string{}, flowParamNames[flowName]...)
		sort.Strings(indexParamNames)
		sort.Strings(parserParamNames)
		assert.Equal(t, parserParamNames, indexParamNames, flowName)
	}
}

func TestHandleManagers(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	second := acsContractJSONWithArg("pkg:"+tailNttManager, "mgr-cid-2", "bWdy", "sync1",
		nttManagerArg(b.gg, b.gg, b.nttCustody, b.nttCustody, "ns2", strings.Repeat("b", 64), 8, b.gg, "otherCoin", tokenConfigBurnMint, factoryTagBurnMint, "cid-f2"))
	fixtures := map[string]string{
		tailNttManager: jsonArray(b.managerJSON(), second),
	}
	srv := newFlowTestServer(t, fixtures)
	rr := httptest.NewRecorder()
	srv.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/v1/managers", nil))
	require.Equal(t, http.StatusOK, rr.Code)
	var got struct {
		Managers []struct {
			ManagerAddress   string         `json:"managerAddress"`
			TokenConfig      string         `json:"tokenConfig"`
			InstrumentId     daInstrumentId `json:"instrumentId"`
			ReserveCustodian partyID        `json:"reserveCustodian"`
		} `json:"managers"`
	}
	require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &got))
	require.Len(t, got.Managers, 2)
	assert.Equal(t, b.managerAddr, got.Managers[0].ManagerAddress)
	assert.Equal(t, strings.Repeat("b", 64), got.Managers[1].ManagerAddress)
	assert.Equal(t, tokenConfigBurnMint, got.Managers[1].TokenConfig)
	assert.Equal(t, "otherCoin", got.Managers[1].InstrumentId.Id)
	assert.Equal(t, partyID(b.admin), got.Managers[0].ReserveCustodian)
	assert.Equal(t, partyID(b.nttCustody), got.Managers[1].ReserveCustodian)
	var gotJSONValues struct {
		Managers []json.RawMessage `json:"managers"`
	}
	require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &gotJSONValues))
	require.Len(t, gotJSONValues.Managers, 2)
	for _, managerJSON := range gotJSONValues.Managers {
		assert.Equal(t, testNttManagerID, decodeManagerIDJSONValue(t, managerJSON))
	}
}

func TestHandleManagers_ManagerIDEncoding(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	const fixtureManagerIDField = `"managerId":"` + testNttManagerID + `"`
	require.Contains(t, b.managerJSON(), fixtureManagerIDField)
	const decoderRejectionDetail = "createArgument"
	const parserRejectionDetail = "NttManager managerId"
	cases := []struct {
		name                string
		managerIDField      string
		wantStatus          int
		wantManagerIDString string
		wantLoggedDetail    string
	}{
		{"canonical string", `"managerId":"7"`, http.StatusOK, "7", ""},
		{"canonical number", `"managerId":7`, http.StatusOK, "7", ""},
		{"2^63-1", `"managerId":"9223372036854775807"`, http.StatusOK, "9223372036854775807", ""},
		{"leading zero rejected by the JSON decoder", `"managerId":"07"`, http.StatusInternalServerError, "", decoderRejectionDetail},
		{"negative zero", `"managerId":"-0"`, http.StatusInternalServerError, "", parserRejectionDetail},
		{"negative", `"managerId":"-1"`, http.StatusInternalServerError, "", parserRejectionDetail},
		{"2^63", `"managerId":"9223372036854775808"`, http.StatusInternalServerError, "", parserRejectionDetail},
		{"fractional", `"managerId":"1.5"`, http.StatusInternalServerError, "", parserRejectionDetail},
		{"absent", `"managerIdAbsent":"7"`, http.StatusInternalServerError, "", parserRejectionDetail},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			managerJSON := strings.Replace(b.managerJSON(), fixtureManagerIDField, tc.managerIDField, 1)
			srv := newFlowTestServer(t, flowFixtures{tailNttManager: jsonArray(managerJSON)})
			logged := captureServerLog(srv)
			rr := httptest.NewRecorder()
			srv.ServeHTTP(rr, httptest.NewRequest(http.MethodGet, "/v1/managers", nil))
			require.Equal(t, tc.wantStatus, rr.Code, rr.Body.String())
			if tc.wantStatus != http.StatusOK {
				requirePublicErrorWithLoggedDetail(t, rr, logged, tc.wantStatus, tc.wantLoggedDetail)
				assert.NotContains(t, rr.Body.String(), "managers")
				return
			}
			require.Empty(t, tc.wantLoggedDetail)
			var got struct {
				Managers []json.RawMessage `json:"managers"`
			}
			require.NoError(t, json.Unmarshal(rr.Body.Bytes(), &got))
			require.Len(t, got.Managers, 1)
			assert.Equal(t, tc.wantManagerIDString, decodeManagerIDJSONValue(t, got.Managers[0]))
		})
	}
}

// ---------------------------------------------------------------------------
// reserveCustodian, nttCustody, canonical CoinFactory
// ---------------------------------------------------------------------------

func TestReserveCustodianFor(t *testing.T) {
	cases := []struct {
		name        string
		admin, want partyID
	}{
		{"third-party admin keeps its reserve", "admin::1", "admin::1"},
		{"gg admin hands the reserve to nttCustody", "gg::1", "nttCustody::1"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			assert.Equal(t, tc.want, reserveCustodianFor("gg::1", "nttCustody::1", tc.admin))
		})
	}
}

func TestCheckReserveCustodianFollowsAdmin(t *testing.T) {
	valid := daNttManager{Admin: "admin::1", GuardianGovernance: "gg::1", NttCustody: "nttCustody::1", ReserveCustodian: "admin::1"}
	cases := []struct {
		name      string
		mutate    func(*daNttManager)
		wantError string
	}{
		{"third-party admin", func(*daNttManager) {}, ""},
		{"gg admin with nttCustody reserve", func(m *daNttManager) { m.Admin, m.ReserveCustodian = "gg::1", "nttCustody::1" }, ""},
		{"payload without nttCustody", func(m *daNttManager) { m.NttCustody, m.ReserveCustodian = "", "" }, "no nttCustody"},
		{"reserveCustodian absent", func(m *daNttManager) { m.ReserveCustodian = "" }, "no reserveCustodian"},
		{"reserveCustodian is not the admin", func(m *daNttManager) { m.ReserveCustodian = "nttCustody::1" }, "expected admin::1"},
		{"gg admin keeps a gg reserve", func(m *daNttManager) { m.Admin, m.ReserveCustodian = "gg::1", "gg::1" }, "expected nttCustody::1"},
		{"admin is nttCustody", func(m *daNttManager) { m.Admin, m.ReserveCustodian = "nttCustody::1", "nttCustody::1" }, "admin is nttCustody"},
		{"nttCustody is gg", func(m *daNttManager) { m.NttCustody = "gg::1" }, "nttCustody is guardianGovernance"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			mgr := valid
			tc.mutate(&mgr)
			err := checkReserveCustodianFollowsAdmin(mgr)
			if tc.wantError == "" {
				require.NoError(t, err)
				return
			}
			requireFlowErrorStatus(t, err, http.StatusInternalServerError)
			assert.Contains(t, err.Error(), tc.wantError)
		})
	}
}

func TestHandleFlows_Transfer_LockUnlock_CustodianPreapprovalIsReserveCustodians(t *testing.T) {
	cases := []struct {
		name               string
		admin              string
		wantPreapprovalCid string
	}{
		{"third-party admin", testRecipient, "pre-" + testRecipient},
		{"gg admin", testGuardianGovernanceParty, "pre-" + testNttCustodyParty},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			b := newBaseFixturesAdminedBy(tokenConfigLockUnlock, tc.admin)
			fixtures := flowFixtures{
				tailNttManager:          jsonArray(b.managerJSON()),
				tailEmitter:             jsonArray(b.emitterJSON()),
				tailCoreState:           jsonArray(b.coreStateJSON()),
				tailLockedLedger:        jsonArray(b.ledgerJSON(nil)),
				tailCoinFactory:         jsonArray(b.factoryJSON()),
				tailTransferPreapproval: jsonArray(b.transferPreapprovalJSON(testRecipient), b.transferPreapprovalJSON(b.gg), b.transferPreapprovalJSON(b.nttCustody)),
			}
			srv := newFlowTestServer(t, fixtures)
			rr := requestFlow(t, srv, "transfer", "manager="+b.managerAddr)
			require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
			resp := decodeFlowResponse(t, rr)
			last := resp.Disclosures[len(resp.Disclosures)-1]
			assert.Equal(t, roleCustodianTransferPreapproval, last.Role)
			assert.Equal(t, tc.wantPreapprovalCid, last.ContractID)
			assert.NotEqual(t, "pre-"+b.gg, last.ContractID)
		})
	}
}

func TestHandleFlows_BurnMint_CommittedFactoryNotGuardianGovernance_500(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	fixtures := flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailEmitter:                      jsonArray(b.emitterJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailDepositPreapproval:           jsonArray(acsContractJSONWithArg("pkg:"+tailDepositPreapproval, "dep-cid-2", "ZGVw", "sync1", preapprovalArg(testRecipient, b.instrumentAdmin, b.instrumentID))),
		tailCoinFactory:                  jsonArray(acsContractJSONWithArg("pkg:"+tailCoinFactory, b.factoryCid, "ZmFjdA==", "sync1", coinFactoryArg("external-minter::1"))),
	}
	cases := []struct {
		flow, query string
	}{
		{"mint", "manager=" + b.managerAddr + "&digest=" + b.digest + "&recipient=" + testRecipient},
		{"transfer", "manager=" + b.managerAddr},
	}
	srv := newFlowTestServer(t, fixtures)
	for _, tc := range cases {
		t.Run(tc.flow, func(t *testing.T) {
			logged := captureServerLog(srv)
			rr := requestFlow(t, srv, tc.flow, tc.query)
			requirePublicErrorWithLoggedDetail(t, rr, logged, http.StatusInternalServerError, "expected guardianGovernance")
		})
	}
}

func TestHandleFlows_ManagerPayloadBeforeNtt040_500(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	fixtures := flowFixtures{
		tailNttManager: jsonArray(acsContractJSONWithArg("pkg:"+tailNttManager, "mgr-cid-old", "bWdy", "sync1",
			nttManagerArgBeforeNtt040(b.admin, b.gg, b.managerAddr, tokenConfigLockUnlock, factoryTagTransfer, b.factoryCid))),
	}
	cases := []struct {
		flow, query string
	}{
		{"release", "manager=" + b.managerAddr + "&digest=" + b.digest},
		{"set-peer", "manager=" + b.managerAddr + "&digest=" + b.digest},
		{"accept-admin", "manager=" + b.managerAddr + "&digest=" + b.digest},
		{"transfer", "manager=" + b.managerAddr},
		{"consolidate", "manager=" + b.managerAddr},
	}
	srv := newFlowTestServer(t, fixtures)
	for _, tc := range cases {
		t.Run(tc.flow, func(t *testing.T) {
			logged := captureServerLog(srv)
			rr := requestFlow(t, srv, tc.flow, tc.query)
			requirePublicErrorWithLoggedDetail(t, rr, logged, http.StatusInternalServerError, "the contract is not of a supported ntt version")
		})
	}
}

// ---------------------------------------------------------------------------
// Canton Coin (Amulet) lock/unlock: the registry TransferFactory is a DSO contract the disclosing
// parties cannot see; the reserve pot is an Amulet owned by the reserve custodian.
// ---------------------------------------------------------------------------

func TestHandleFlows_AmuletLockUnlock(t *testing.T) {
	b := newBaseFixturesAdminedBy(tokenConfigLockUnlock, "gg::1")
	b.instrumentAdmin = "dso::1"
	b.instrumentID = "Amulet"
	b.factoryCid = "amulet-external-party-rules-cid"
	potCid := "amulet-pot-cid"
	amuletPot := acsContractJSONWithArg("pkg:"+tailAmulet, potCid, "YW11bGV0", "sync1", "{}")
	cases := []struct {
		name            string
		flow, query     string
		wantDisclosures []string
		wantMissing     []string
	}{
		{
			name:            "release",
			flow:            "release",
			query:           "manager=" + b.managerAddr + "&digest=" + b.digest + "&recipient=" + testRecipient,
			wantDisclosures: []string{roleNttManager, roleCoreState, roleCoveringGuardianGovernanceReplayNode, roleLockedLedger, roleTrackedCustodyHolding(0)},
			wantMissing:     []string{roleCommittedTransferFactory, roleRecipientTransferPreapproval},
		},
		{
			name:            "transfer",
			flow:            "transfer",
			query:           "manager=" + b.managerAddr,
			wantDisclosures: []string{roleNttManager, roleTransceiverEmitter, roleCoreState, roleLockedLedger, roleTrackedCustodyHolding(0)},
			wantMissing:     []string{roleCommittedTransferFactory, roleCustodianTransferPreapproval},
		},
		{
			name:            "consolidate",
			flow:            "consolidate",
			query:           "manager=" + b.managerAddr,
			wantDisclosures: []string{roleNttManager, roleLockedLedger},
			wantMissing:     []string{roleCommittedTransferFactory},
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			fixtures := flowFixtures{
				tailNttManager:                   jsonArray(b.managerJSON()),
				tailEmitter:                      jsonArray(b.emitterJSON()),
				tailCoreState:                    jsonArray(b.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
				tailLockedLedger:                 jsonArray(b.ledgerJSON(&potCid)),
				tailAmulet:                       jsonArray(amuletPot),
			}
			srv := newFlowTestServer(t, fixtures)
			rr := requestFlow(t, srv, tc.flow, tc.query)
			require.Equal(t, http.StatusOK, rr.Code, rr.Body.String())
			resp := decodeFlowResponse(t, rr)
			assert.Equal(t, tc.wantDisclosures, rolesOf(resp.Disclosures))
			assert.Equal(t, tc.wantMissing, missingRolesOf(resp.Missing))
			for _, d := range resp.Disclosures {
				if d.Role == roleTrackedCustodyHolding(0) {
					assert.Equal(t, potCid, d.ContractID)
				}
			}
		})
	}
}

func TestHandleFlows_BurnMint_CanonicalCoinFactoryNotVisible_500(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	cases := []struct {
		flow, query string
	}{
		{"mint", "manager=" + b.managerAddr + "&digest=" + b.digest + "&recipient=" + testRecipient},
		{"transfer", "manager=" + b.managerAddr},
	}
	for _, tc := range cases {
		t.Run(tc.flow, func(t *testing.T) {
			fixtures := flowFixtures{
				tailNttManager:                   jsonArray(b.managerJSON()),
				tailEmitter:                      jsonArray(b.emitterJSON()),
				tailCoreState:                    jsonArray(b.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
				tailDepositPreapproval:           jsonArray(acsContractJSONWithArg("pkg:"+tailDepositPreapproval, "dep-cid-1", "ZGVw", "sync1", preapprovalArg(testRecipient, b.instrumentAdmin, b.instrumentID))),
			}
			srv := newFlowTestServer(t, fixtures)
			rr := requestFlow(t, srv, tc.flow, tc.query)
			assert.Equal(t, http.StatusInternalServerError, rr.Code, rr.Body.String())
		})
	}
}
