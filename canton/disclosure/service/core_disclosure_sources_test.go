package main

import (
	"crypto/tls"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// ---------------------------------------------------------------------------
// Ordered core disclosure sources: test seams
// ---------------------------------------------------------------------------

// newTestCoreDisclosureClientOfSources is the production core client for sourceBaseURLs with a test per-source timeout.
func newTestCoreDisclosureClientOfSources(sourceBaseURLs []string, perSourceTimeout time.Duration) *coreDisclosureClient {
	tlsConfig, err := loadUpstreamTLSConfig(upstreamTLSFiles{}, time.Now())
	if err != nil {
		panic(err)
	}
	return newCoreDisclosureClient(sourceBaseURLs, newDirectHTTPClient(tlsConfig, perSourceTimeout))
}

// startCoreDisclosureSources serves each handler as one core source of srv, in order, and records each request.
func startCoreDisclosureSources(t *testing.T, srv *server, perSourceTimeout time.Duration, handlers ...http.Handler) []*coreRouteRecorder {
	t.Helper()
	recorders := make([]*coreRouteRecorder, 0, len(handlers))
	sourceBaseURLs := make([]string, 0, len(handlers))
	for _, handler := range handlers {
		recorder := &coreRouteRecorder{}
		sourceHandler := handler
		stub := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			recorder.record(r)
			sourceHandler.ServeHTTP(w, r)
		}))
		t.Cleanup(stub.Close)
		recorders = append(recorders, recorder)
		sourceBaseURLs = append(sourceBaseURLs, stub.URL)
	}
	srv.coreDisclosure = newTestCoreDisclosureClientOfSources(sourceBaseURLs, perSourceTimeout)
	return recorders
}

// answerCoreRoute serves route with routeAnswer and every other route with fixtureHandler.
func answerCoreRoute(route string, routeAnswer http.HandlerFunc) func(fixtureHandler http.Handler) http.Handler {
	return func(fixtureHandler http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if r.URL.Path != route {
				fixtureHandler.ServeHTTP(w, r)
				return
			}
			routeAnswer(w, r)
		})
	}
}

func writeCoreStatusAnswer(status int) http.HandlerFunc {
	return func(w http.ResponseWriter, _ *http.Request) { writeCoreError(w, status, "fixed error") }
}

func writeCoreBodyAnswer(body string) http.HandlerFunc {
	return func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(body))
	}
}

func writeCoreContractAnswer(t *testing.T, tail, contractJSON string) http.HandlerFunc {
	return func(w http.ResponseWriter, _ *http.Request) {
		writeCoreAnswer(w, fixtureContractsOf(t, flowFixtures{tail: jsonArray(contractJSON)}, tail)[0])
	}
}

// waitUntilCoreRequestCanceled holds the request until the client gives up.
func waitUntilCoreRequestCanceled(_ http.ResponseWriter, r *http.Request) {
	select {
	case <-r.Context().Done():
	case <-time.After(10 * time.Second):
	}
}

// closeCoreConnectionWithoutAnswer drops the connection before any status line.
func closeCoreConnectionWithoutAnswer(w http.ResponseWriter, _ *http.Request) {
	hijacker, isHijacker := w.(http.Hijacker)
	if !isHijacker {
		panic("test: response writer is not an http.Hijacker")
	}
	connection, _, err := hijacker.Hijack()
	if err != nil {
		panic(err)
	}
	_ = connection.Close()
}

// copyFlowFixturesWith is fixtures with extra keys added or replaced.
func copyFlowFixturesWith(fixtures flowFixtures, extra flowFixtures) flowFixtures {
	changed := flowFixtures{}
	for key, body := range fixtures {
		changed[key] = body
	}
	for key, body := range extra {
		changed[key] = body
	}
	return changed
}

// ---------------------------------------------------------------------------
// Fall-through to the next source
// ---------------------------------------------------------------------------

func TestFlowsFallThroughToTheNextCoreSource(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	otherGuardianGovernance := "other" + testPartyFingerprintSuffix
	otherGuardianGovernanceCoreState := acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-other-gg"), "Y3M=", "sync1", guardianAnchorArg(otherGuardianGovernance))
	archivedCoreState := acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-archived"), "Y3M=", "sync1", guardianAnchorArg(b.gg))
	otherNamespaceNode := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-other-ns"), "bm9kZQ==", "sync1", replayNodeArg(b.gg, "other-namespace", ""))
	otherGuardianGovernanceNode := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-other-gg"), "bm9kZQ==", "sync1", replayNodeArg(otherGuardianGovernance, b.namespace, ""))
	notCoveringNode := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-ff"), "bm9kZQ==", "sync1", replayNodeArg(b.gg, b.namespace, "ff"))

	cases := []struct {
		name             string
		extraFixtures    flowFixtures
		firstSource      func(fixtureHandler http.Handler) http.Handler
		failedRoute      string
		perSourceTimeout time.Duration
	}{
		{name: "503", firstSource: answerCoreRoute(coreRouteCoreState, writeCoreStatusAnswer(http.StatusServiceUnavailable)), failedRoute: coreRouteCoreState},
		{name: "404", firstSource: answerCoreRoute(coreRouteReplayNode, writeCoreStatusAnswer(http.StatusNotFound)), failedRoute: coreRouteReplayNode},
		{name: "400", firstSource: answerCoreRoute(coreRouteReplayNode, writeCoreStatusAnswer(http.StatusBadRequest)), failedRoute: coreRouteReplayNode},
		{name: "414", firstSource: answerCoreRoute(coreRouteReplayNode, writeCoreStatusAnswer(http.StatusRequestURITooLong)), failedRoute: coreRouteReplayNode},
		{name: "429", firstSource: answerCoreRoute(coreRouteCoreState, writeCoreStatusAnswer(http.StatusTooManyRequests)), failedRoute: coreRouteCoreState},
		{name: "500", firstSource: answerCoreRoute(coreRouteCoreState, writeCoreStatusAnswer(http.StatusInternalServerError)), failedRoute: coreRouteCoreState},
		{name: "502", firstSource: answerCoreRoute(coreRouteCoreState, writeCoreStatusAnswer(http.StatusBadGateway)), failedRoute: coreRouteCoreState},
		{name: "timeout", firstSource: answerCoreRoute(coreRouteCoreState, waitUntilCoreRequestCanceled), failedRoute: coreRouteCoreState, perSourceTimeout: 200 * time.Millisecond},
		{name: "connection closed without an answer", firstSource: answerCoreRoute(coreRouteCoreState, closeCoreConnectionWithoutAnswer), failedRoute: coreRouteCoreState},
		{name: "malformed answer", firstSource: answerCoreRoute(coreRouteCoreState, writeCoreBodyAnswer(`{"templateId":`)), failedRoute: coreRouteCoreState},
		{
			name:        "stale id: the participant does not know the contract",
			firstSource: answerCoreRoute(coreRouteCoreState, writeCoreBodyAnswer(coreAnswerBody(t, map[string]any{"contractId": testContractID("cs-unknown")}))),
			failedRoute: coreRouteCoreState,
		},
		{
			name:          "stale id: the contract is archived on the participant",
			extraFixtures: flowFixtures{"stale-core-state": jsonArray(archivedCoreState), archivedFixtureKey(testContractID("cs-archived")): jsonArray(archivedCoreState)},
			firstSource:   answerCoreRoute(coreRouteCoreState, writeCoreContractAnswer(t, tailCoreState, archivedCoreState)),
			failedRoute:   coreRouteCoreState,
		},
		{
			name:        "wrong template",
			firstSource: answerCoreRoute(coreRouteCoreState, writeCoreBodyAnswer(coreAnswerBody(t, map[string]any{"templateId": testCoreTemplateID(tailEmitterRegistry)}))),
			failedRoute: coreRouteCoreState,
		},
		{
			name:        "wrong package",
			firstSource: answerCoreRoute(coreRouteCoreState, writeCoreBodyAnswer(coreAnswerBody(t, map[string]any{"templateId": strings.Repeat("ab", 32) + ":" + tailCoreState}))),
			failedRoute: coreRouteCoreState,
		},
		{
			name:        "wrong synchronizer",
			firstSource: answerCoreRoute(coreRouteCoreState, writeCoreBodyAnswer(coreAnswerBody(t, map[string]any{"synchronizerId": "sync2"}))),
			failedRoute: coreRouteCoreState,
		},
		{
			name:          "CoreState of another guardianGovernance",
			extraFixtures: flowFixtures{tailCoreState: jsonArray(b.coreStateJSON(), otherGuardianGovernanceCoreState)},
			firstSource:   answerCoreRoute(coreRouteCoreState, writeCoreContractAnswer(t, tailCoreState, otherGuardianGovernanceCoreState)),
			failedRoute:   coreRouteCoreState,
		},
		{
			name:          "GuardianGovernanceReplayNode of another guardianGovernance",
			extraFixtures: flowFixtures{tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON(""), otherGuardianGovernanceNode)},
			firstSource:   answerCoreRoute(coreRouteReplayNode, writeCoreContractAnswer(t, tailGuardianGovernanceReplayNode, otherGuardianGovernanceNode)),
			failedRoute:   coreRouteReplayNode,
		},
		{
			name:          "GuardianGovernanceReplayNode of another namespace",
			extraFixtures: flowFixtures{tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON(""), otherNamespaceNode)},
			firstSource:   answerCoreRoute(coreRouteReplayNode, writeCoreContractAnswer(t, tailGuardianGovernanceReplayNode, otherNamespaceNode)),
			failedRoute:   coreRouteReplayNode,
		},
		{
			name:          "GuardianGovernanceReplayNode with a prefix that does not cover the digest",
			extraFixtures: flowFixtures{tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON(""), notCoveringNode)},
			firstSource:   answerCoreRoute(coreRouteReplayNode, writeCoreContractAnswer(t, tailGuardianGovernanceReplayNode, notCoveringNode)),
			failedRoute:   coreRouteReplayNode,
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			caseFixtures := copyFlowFixturesWith(fixtures, tc.extraFixtures)
			srv := newFlowTestServer(t, caseFixtures)
			perSourceTimeout := tc.perSourceTimeout
			if perSourceTimeout == 0 {
				perSourceTimeout = coreDisclosureRequestTimeout
			}
			fixtureHandler := fixtureCoreDisclosureHandler(t, caseFixtures)
			sourceRecorders := startCoreDisclosureSources(t, srv, perSourceTimeout, tc.firstSource(fixtureHandler), fixtureHandler)

			recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
			require.Equal(t, http.StatusOK, recorder.Code, recorder.Body.String())

			assert.Contains(t, sourceRecorders[0].routePaths(), tc.failedRoute)
			assert.Contains(t, sourceRecorders[1].routePaths(), tc.failedRoute)
			servedCoreRoles := map[string]string{}
			for _, disclosure := range decodeFlowResponse(t, recorder).Disclosures {
				if disclosure.Role == roleCoreState || disclosure.Role == roleCoveringGuardianGovernanceReplayNode {
					servedCoreRoles[disclosure.Role] = disclosure.ContractID
				}
			}
			assert.Equal(t, map[string]string{
				roleCoreState:                            testContractID("cs-cid-1"),
				roleCoveringGuardianGovernanceReplayNode: testContractID("node-cid-1"),
			}, servedCoreRoles)
		})
	}
}

func TestFlowsSkipLaterCoreSourcesAfterAVerifiedAnswer(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	srv := newFlowTestServer(t, fixtures)
	fixtureHandler := fixtureCoreDisclosureHandler(t, fixtures)
	sourceRecorders := startCoreDisclosureSources(t, srv, coreDisclosureRequestTimeout, fixtureHandler, fixtureHandler)

	recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, recorder.Code, recorder.Body.String())
	assert.Equal(t, []string{coreRouteCoreState, coreRouteReplayNode}, sourceRecorders[0].routePaths())
	assert.Empty(t, sourceRecorders[1].routePaths())
}

// ---------------------------------------------------------------------------
// Aggregate status when no source gives a verified answer
// ---------------------------------------------------------------------------

func TestFlowsReturnNotFoundOnlyWhenEveryCoreSourceAnswersNotFound(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	replayNodeStatus := func(status int) func(http.Handler) http.Handler {
		return answerCoreRoute(coreRouteReplayNode, writeCoreStatusAnswer(status))
	}
	cases := []struct {
		name       string
		sources    []func(http.Handler) http.Handler
		wantStatus int
	}{
		{"one source, 404", []func(http.Handler) http.Handler{replayNodeStatus(http.StatusNotFound)}, http.StatusNotFound},
		{"three sources, each 404", []func(http.Handler) http.Handler{replayNodeStatus(http.StatusNotFound), replayNodeStatus(http.StatusNotFound), replayNodeStatus(http.StatusNotFound)}, http.StatusNotFound},
		{"404, then 503", []func(http.Handler) http.Handler{replayNodeStatus(http.StatusNotFound), replayNodeStatus(http.StatusServiceUnavailable)}, http.StatusServiceUnavailable},
		{"503, then 404", []func(http.Handler) http.Handler{replayNodeStatus(http.StatusServiceUnavailable), replayNodeStatus(http.StatusNotFound)}, http.StatusServiceUnavailable},
		{"404, then 400", []func(http.Handler) http.Handler{replayNodeStatus(http.StatusNotFound), replayNodeStatus(http.StatusBadRequest)}, http.StatusServiceUnavailable},
		{"one source, 400", []func(http.Handler) http.Handler{replayNodeStatus(http.StatusBadRequest)}, http.StatusServiceUnavailable},
		{
			"404, then an answer that fails verification",
			[]func(http.Handler) http.Handler{
				replayNodeStatus(http.StatusNotFound),
				answerCoreRoute(coreRouteReplayNode, writeCoreBodyAnswer(coreAnswerBody(t, map[string]any{"templateId": testCoreTemplateID(tailCoreState)}))),
			},
			http.StatusServiceUnavailable,
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, fixtures)
			fixtureHandler := fixtureCoreDisclosureHandler(t, fixtures)
			handlers := make([]http.Handler, 0, len(tc.sources))
			for _, source := range tc.sources {
				handlers = append(handlers, source(fixtureHandler))
			}
			sourceRecorders := startCoreDisclosureSources(t, srv, coreDisclosureRequestTimeout, handlers...)
			logged := captureServerLog(srv)

			recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
			for _, sourceRecorder := range sourceRecorders {
				assert.Contains(t, sourceRecorder.routePaths(), coreRouteReplayNode)
			}
			if tc.wantStatus == http.StatusNotFound {
				require.Equal(t, http.StatusNotFound, recorder.Code, recorder.Body.String())
				var body publicErrorBody
				require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &body))
				assert.Contains(t, body.Error, roleCoveringGuardianGovernanceReplayNode)
				assert.Contains(t, body.Error, "not found")
				assert.NotContains(t, body.Error, "127.0.0.1")
				return
			}
			requireCorePublicErrorWithLoggedDetail(t, recorder, logged, http.StatusServiceUnavailable, publicMessageCoreDisclosureUnavailable, fmt.Sprintf("source %d of %d", len(tc.sources), len(tc.sources)))
		})
	}
}

func TestFlowsListEachCoreSourceFailure(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	srv := newFlowTestServer(t, fixtures)
	fixtureHandler := fixtureCoreDisclosureHandler(t, fixtures)
	startCoreDisclosureSources(t, srv, coreDisclosureRequestTimeout,
		answerCoreRoute(coreRouteCoreState, writeCoreStatusAnswer(http.StatusServiceUnavailable))(fixtureHandler),
		answerCoreRoute(coreRouteCoreState, writeCoreStatusAnswer(http.StatusNotFound))(fixtureHandler),
		answerCoreRoute(coreRouteCoreState, writeCoreBodyAnswer(coreAnswerBody(t, map[string]any{"templateId": testCoreTemplateID(tailEmitterRegistry)})))(fixtureHandler),
		answerCoreRoute(coreRouteCoreState, writeCoreBodyAnswer(coreAnswerBody(t, map[string]any{"contractId": testContractID("cs-unknown")})))(fixtureHandler),
		answerCoreRoute(coreRouteCoreState, closeCoreConnectionWithoutAnswer)(fixtureHandler),
	)
	logged := captureServerLog(srv)

	recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	requireCorePublicErrorWithLoggedDetail(t, recorder, logged, http.StatusServiceUnavailable, publicMessageCoreDisclosureUnavailable, "source 1 of 5")
	for _, wantDetail := range []string{
		"source 1 of 5", "HTTP 503",
		"source 2 of 5", "HTTP 404",
		"source 3 of 5", "expected template",
		"source 4 of 5", "is not active for the reader parties",
		"source 5 of 5",
	} {
		assert.Contains(t, logged.String(), wantDetail)
	}
}

func TestFlowsStopAtTheTotalCoreDeadline(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	srv := newFlowTestServer(t, fixtures)
	hangingSource := http.HandlerFunc(waitUntilCoreRequestCanceled)
	sourceRecorders := startCoreDisclosureSources(t, srv, 5*time.Second, hangingSource, hangingSource, hangingSource)
	srv.coreDisclosure.totalDeadline = 300 * time.Millisecond
	logged := captureServerLog(srv)

	started := time.Now()
	recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	assert.Less(t, time.Since(started), 3*time.Second)
	requireCorePublicErrorWithLoggedDetail(t, recorder, logged, http.StatusServiceUnavailable, publicMessageCoreDisclosureUnavailable, "source 2 of 3: not tried")
	assert.Contains(t, logged.String(), "source 3 of 3: not tried")
	assert.Equal(t, []string{coreRouteCoreState}, sourceRecorders[0].routePaths())
	assert.Empty(t, sourceRecorders[1].routePaths())
	assert.Empty(t, sourceRecorders[2].routePaths())
}

// ---------------------------------------------------------------------------
// Local request check before any source
// ---------------------------------------------------------------------------

func TestFetchCoreContractChecksTheLookupBeforeAnySource(t *testing.T) {
	gg := partyID(testGuardianGovernanceParty)
	digest := vaaDigestHex{vaaDigestHexText: strings.Repeat("cd", 32)}
	claimNamespace, err := parseReplayNamespace("ntt:claim")
	require.NoError(t, err)
	replayNodeLookupWithQuery := func(query map[string][]string) coreContractLookup {
		lookup := coveringGuardianGovernanceReplayNodeLookup(gg, "ntt:x", digest)
		lookup.query = query
		return lookup
	}
	coreStateWithQuery := coreStateLookup()
	coreStateWithQuery.query = map[string][]string{"consumer": {string(gg)}}
	replayNodeWithOtherTemplate := coveringGuardianGovernanceReplayNodeLookup(gg, "ntt:x", digest)
	replayNodeWithOtherTemplate.templateTail = tailCoreState
	unknownRoute := coreStateLookup()
	unknownRoute.routePath = "/v1/other"

	cases := []struct {
		name       string
		lookup     coreContractLookup
		wantStatus int
	}{
		{"valid replay node lookup reaches the source", coveringGuardianGovernanceReplayNodeLookup(gg, "ntt:x", digest), http.StatusServiceUnavailable},
		{"valid claimed-roots lookup reaches the source", claimedRootsNodeLookup(gg, claimNamespace), http.StatusServiceUnavailable},
		{"valid singleton lookup reaches the source", coreStateLookup(), http.StatusServiceUnavailable},
		{"empty namespace", coveringGuardianGovernanceReplayNodeLookup(gg, "", digest), http.StatusBadRequest},
		{"namespace over 128 characters", coveringGuardianGovernanceReplayNodeLookup(gg, strings.Repeat("n", replayNamespaceMaxLength+1), digest), http.StatusBadRequest},
		{"namespace not UTF-8", coveringGuardianGovernanceReplayNodeLookup(gg, "ntt:\xff", digest), http.StatusBadRequest},
		{"namespace reserved for the core", coveringGuardianGovernanceReplayNodeLookup(gg, claimedRootsNamespace, digest), http.StatusBadRequest},
		{"consumer is not a party id", coveringGuardianGovernanceReplayNodeLookup("gg", "ntt:x", digest), http.StatusBadRequest},
		{"digest is upper-case", coveringGuardianGovernanceReplayNodeLookup(gg, "ntt:x", vaaDigestHex{vaaDigestHexText: strings.Repeat("CD", 32)}), http.StatusBadRequest},
		{"digest has 62 characters", coveringGuardianGovernanceReplayNodeLookup(gg, "ntt:x", vaaDigestHex{vaaDigestHexText: strings.Repeat("cd", 31)}), http.StatusBadRequest},
		{"claimed-roots consumer is not a party id", claimedRootsNodeLookup("gg", claimNamespace), http.StatusBadRequest},
		{"claimed-roots namespace is absent", claimedRootsNodeLookup(gg, replayNamespace{}), http.StatusBadRequest},
		{"replay node without a digest", replayNodeLookupWithQuery(map[string][]string{"consumer": {string(gg)}, "namespace": {"ntt:x"}}), http.StatusBadRequest},
		{"replay node with an extra parameter", replayNodeLookupWithQuery(map[string][]string{"consumer": {string(gg)}, "namespace": {"ntt:x"}, "digest": {digest.vaaDigestHexText}, "extra": {"1"}}), http.StatusBadRequest},
		{"replay node with a repeated parameter", replayNodeLookupWithQuery(map[string][]string{"consumer": {string(gg)}, "namespace": {"ntt:x", "ntt:y"}, "digest": {digest.vaaDigestHexText}}), http.StatusBadRequest},
		{"singleton with a query", coreStateWithQuery, http.StatusBadRequest},
		{"route with the template of another route", replayNodeWithOtherTemplate, http.StatusBadRequest},
		{"unknown route", unknownRoute, http.StatusBadRequest},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, flowFixtures{})
			sourceRecorders := startCoreDisclosureSources(t, srv, time.Second, http.HandlerFunc(writeCoreStatusAnswer(http.StatusServiceUnavailable)))
			_, err := fetchCoreContract(t.Context(), srv, tc.lookup, func(daGuardianGovernanceReplayNode) error { return nil })
			requireFlowErrorStatus(t, err, tc.wantStatus)
			if tc.wantStatus == http.StatusBadRequest {
				assert.Empty(t, sourceRecorders[0].routePaths())
				return
			}
			assert.Equal(t, []string{tc.lookup.routePath}, sourceRecorders[0].routePaths())
		})
	}
}

// ---------------------------------------------------------------------------
// Repeatable --core-disclosure-url
// ---------------------------------------------------------------------------

func TestParseFlagsCoreDisclosureURLList(t *testing.T) {
	withoutCoreURL := append([]string{"--json-api", "http://127.0.0.1:6975", "--participant-list-limit", "100000"}, testRequiredFlags[:4]...)
	sourceURLs := func(count int) []string {
		urls := make([]string, 0, count)
		for sourceNumber := 1; sourceNumber <= count; sourceNumber++ {
			urls = append(urls, fmt.Sprintf("https://core-%d.example", sourceNumber))
		}
		return urls
	}
	argsWith := func(urls []string) []string {
		args := append([]string{}, withoutCoreURL...)
		for _, sourceURL := range urls {
			args = append(args, "--core-disclosure-url", sourceURL)
		}
		return args
	}
	cases := []struct {
		name      string
		urls      []string
		wantError string
	}{
		{"0 sources", nil, "--core-disclosure-url is required"},
		{"1 source", sourceURLs(1), ""},
		{"2 sources", sourceURLs(2), ""},
		{"16 sources", sourceURLs(maxCoreDisclosureSources), ""},
		{"17 sources", sourceURLs(maxCoreDisclosureSources + 1), "at most 16"},
		{"second source is not https", []string{"https://core-1.example", "http://core-2.example"}, "must be https"},
		{"second source has a query", []string{"https://core-1.example", "https://core-2.example?a=b"}, "query"},
		{"empty source", []string{"https://core-1.example", ""}, "core-disclosure-url"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			opts, err := parseFlags(argsWith(tc.urls))
			if tc.wantError != "" {
				require.Error(t, err)
				assert.Contains(t, err.Error(), tc.wantError)
				assert.Nil(t, opts)
				return
			}
			require.NoError(t, err)
			assert.Equal(t, tc.urls, opts.coreDisclosureURLs)
		})
	}
}

func TestNewCoreDisclosureClientChecksTheSourceList(t *testing.T) {
	httpClient := newDirectHTTPClient(&tls.Config{MinVersion: tls.VersionTLS12}, time.Second)
	sourceURLs := func(count int) []string {
		urls := make([]string, 0, count)
		for sourceNumber := 1; sourceNumber <= count; sourceNumber++ {
			urls = append(urls, fmt.Sprintf("https://core-%d.example", sourceNumber))
		}
		return urls
	}
	assert.Panics(t, func() { newCoreDisclosureClient(nil, httpClient) })
	assert.Panics(t, func() { newCoreDisclosureClient(sourceURLs(maxCoreDisclosureSources+1), httpClient) })
	assert.Panics(t, func() {
		newCoreDisclosureClient([]string{"https://core-1.example", "http://core-2.example"}, httpClient)
	})

	client := newCoreDisclosureClient(sourceURLs(maxCoreDisclosureSources), httpClient)
	require.Len(t, client.sourceBaseURLs, maxCoreDisclosureSources)
	for sourceIndex, sourceBaseURL := range client.sourceBaseURLs {
		assert.Equal(t, fmt.Sprintf("https://core-%d.example", sourceIndex+1), sourceBaseURL.String())
	}
	assert.Equal(t, coreDisclosureTotalDeadline, client.totalDeadline)
}

func TestCoreDisclosureDeadlinesAreOrdered(t *testing.T) {
	assert.Less(t, coreDisclosureRequestTimeout, coreDisclosureTotalDeadline)
	assert.Less(t, coreDisclosureTotalDeadline, inboundRequestDeadline)
}
