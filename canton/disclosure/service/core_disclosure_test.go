package main

import (
	"archive/zip"
	"bufio"
	"crypto/tls"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"sync"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// ---------------------------------------------------------------------------
// Stub core disclosure service
// ---------------------------------------------------------------------------

const (
	testCoreDisclosureURL     = "http://127.0.0.1:7600"
	testCoreActiveAtOffset    = 42
	vendoredCoreDARPath       = "../../dars/wormhole-core-bridge-0.15.0.dar"
	vendoredCoreDARMainPrefix = "wormhole-core-bridge-0.15.0-"
)

// testContractID is a valid Canton contract id that spells label in hex after the 00 version prefix.
func testContractID(label string) string {
	return "00" + hex.EncodeToString([]byte(label))
}

// testCoreTemplateID is tail in the pinned core package.
func testCoreTemplateID(tail string) string {
	return pinnedCorePackageID + ":" + tail
}

// coreServiceTemplateTails are the templates that the flows read from the core disclosure service.
var coreServiceTemplateTails = map[string]bool{
	tailCoreState:                    true,
	tailEmitterRegistry:              true,
	tailReplayRootRegistry:           true,
	tailGuardianGovernanceReplayNode: true,
}

// fixtureContract is one contract of a fixture array.
type fixtureContract struct {
	TemplateID       string
	ContractID       string
	CreatedEventBlob string
	SynchronizerID   string
	CreateArgument   json.RawMessage
}

func fixtureContractsOf(t *testing.T, fixtures flowFixtures, tail string) []fixtureContract {
	t.Helper()
	body, present := fixtures[tail]
	if !present {
		return nil
	}
	var entries []struct {
		ContractEntry struct {
			JsActiveContract *struct {
				CreatedEvent struct {
					ContractID       string          `json:"contractId"`
					TemplateID       string          `json:"templateId"`
					CreatedEventBlob string          `json:"createdEventBlob"`
					CreateArgument   json.RawMessage `json:"createArgument"`
				} `json:"createdEvent"`
				SynchronizerID string `json:"synchronizerId"`
			} `json:"JsActiveContract"`
		} `json:"contractEntry"`
	}
	require.NoError(t, json.Unmarshal([]byte(body), &entries))
	contracts := make([]fixtureContract, 0, len(entries))
	for _, entry := range entries {
		activeContract := entry.ContractEntry.JsActiveContract
		if activeContract == nil {
			continue
		}
		contracts = append(contracts, fixtureContract{
			TemplateID:       activeContract.CreatedEvent.TemplateID,
			ContractID:       activeContract.CreatedEvent.ContractID,
			CreatedEventBlob: activeContract.CreatedEvent.CreatedEventBlob,
			SynchronizerID:   activeContract.SynchronizerID,
			CreateArgument:   activeContract.CreatedEvent.CreateArgument,
		})
	}
	return contracts
}

// coreRouteRecorder records the path and query of each core service request.
type coreRouteRecorder struct {
	mu       sync.Mutex
	requests []string
}

func (recorder *coreRouteRecorder) record(request *http.Request) {
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	recorder.requests = append(recorder.requests, request.URL.Path)
}

func (recorder *coreRouteRecorder) routePaths() []string {
	recorder.mu.Lock()
	defer recorder.mu.Unlock()
	return append([]string(nil), recorder.requests...)
}

func writeCoreAnswer(w http.ResponseWriter, contract fixtureContract) {
	writeJSON(w, http.StatusOK, map[string]any{
		"templateId":       contract.TemplateID,
		"contractId":       contract.ContractID,
		"createdEventBlob": contract.CreatedEventBlob,
		"synchronizerId":   contract.SynchronizerID,
		"activeAtOffset":   testCoreActiveAtOffset,
	})
}

func writeCoreError(w http.ResponseWriter, status int, message string) {
	writeJSON(w, status, map[string]string{"error": message, "requestId": strings.Repeat("0", 32)})
}

// fixtureCoreDisclosureHandler answers the core lookup routes from fixtures, as an index of
// testGuardianGovernanceParty does: one singleton each, one covering node per digest.
func fixtureCoreDisclosureHandler(t *testing.T, fixtures flowFixtures) http.Handler {
	return fixtureCoreDisclosureHandlerOf(t, fixtures, testGuardianGovernanceParty)
}

// fixtureCoreDisclosureHandlerOf is fixtureCoreDisclosureHandler for the index of gg.
func fixtureCoreDisclosureHandlerOf(t *testing.T, fixtures flowFixtures, gg partyID) http.Handler {
	singletonTailByRoute := map[string]string{
		coreRouteCoreState:          tailCoreState,
		coreRouteEmitterRegistry:    tailEmitterRegistry,
		coreRouteReplayRootRegistry: tailReplayRootRegistry,
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			t.Errorf("stub core service: method %s, want GET", r.Method)
		}
		if tail, isSingleton := singletonTailByRoute[r.URL.Path]; isSingleton {
			require.Empty(t, r.URL.RawQuery)
			var anchored []fixtureContract
			for _, contract := range fixtureContractsOf(t, fixtures, tail) {
				var anchor daGuardianAnchor
				require.NoError(t, json.Unmarshal(contract.CreateArgument, &anchor))
				if anchor.GuardianGovernance == gg {
					anchored = append(anchored, contract)
				}
			}
			if len(anchored) != 1 {
				writeCoreError(w, http.StatusServiceUnavailable, "index not ready, retry")
				return
			}
			writeCoreAnswer(w, anchored[0])
			return
		}
		query := r.URL.Query()
		var namespace, keyHex string
		switch r.URL.Path {
		case coreRouteReplayNode:
			require.Len(t, query, 3)
			require.Equal(t, gg, partyID(query.Get("consumer")))
			namespace, keyHex = query.Get("namespace"), query.Get("digest")
		case coreRouteClaimedRootsNode:
			require.Len(t, query, 2)
			claimNamespace, err := parseReplayNamespace(query.Get("namespace"))
			require.NoError(t, err)
			namespace = claimedRootsNamespace
			keyHex = claimedRootDigest(partyID(query.Get("consumer")), claimNamespace).claimedRootDigestHexText
		default:
			writeCoreError(w, http.StatusNotFound, "not found")
			return
		}
		var covering []fixtureContract
		for _, contract := range fixtureContractsOf(t, fixtures, tailGuardianGovernanceReplayNode) {
			var node daGuardianGovernanceReplayNode
			require.NoError(t, json.Unmarshal(contract.CreateArgument, &node))
			if node.GuardianGovernance == gg && node.Namespace == namespace &&
				strings.HasPrefix(keyHex, node.Prefix.digestNibblePrefixHexText) {
				covering = append(covering, contract)
			}
		}
		switch len(covering) {
		case 0:
			writeCoreError(w, http.StatusNotFound, "no live replay node covers the digest")
		case 1:
			writeCoreAnswer(w, covering[0])
		default:
			writeCoreError(w, http.StatusInternalServerError, "internal error")
		}
	})
}

// newTestCoreDisclosureClient is the production core client for baseURL with a test timeout.
func newTestCoreDisclosureClient(baseURL string, timeout time.Duration) *coreDisclosureClient {
	tlsConfig, err := loadUpstreamTLSConfig(upstreamTLSFiles{}, time.Now())
	if err != nil {
		panic(err)
	}
	return newCoreDisclosureClient(baseURL, newDirectHTTPClient(tlsConfig, timeout))
}

// startCoreDisclosureStub serves handler as the core service of srv and records each request.
func startCoreDisclosureStub(t *testing.T, srv *server, handler http.Handler, timeout time.Duration) *coreRouteRecorder {
	t.Helper()
	recorder := &coreRouteRecorder{}
	stub := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		recorder.record(r)
		handler.ServeHTTP(w, r)
	}))
	t.Cleanup(stub.Close)
	srv.coreDisclosure = newTestCoreDisclosureClient(stub.URL, timeout)
	return recorder
}

// ---------------------------------------------------------------------------
// Flows get core contracts from the core service
// ---------------------------------------------------------------------------

// coreServiceFlowCase is one flow request and the core routes and roles that it needs.
type coreServiceFlowCase struct {
	name           string
	fixtures       flowFixtures
	flow, query    string
	wantCoreRoutes []string
	wantCoreRoles  map[string]string // role -> contract id
}

func coreServiceFlowCases() []coreServiceFlowCase {
	lockUnlock := newBaseFixtures(tokenConfigLockUnlock)
	burnMint := newBaseFixtures(tokenConfigBurnMint)
	burnMintPendingToGuardianGovernance := burnMint
	burnMintPendingToGuardianGovernance.pendingAdmin = burnMint.gg
	digestQuery := func(b baseFixtures) string { return "manager=" + b.managerAddr + "&digest=" + b.digest }
	nodeCoveringC := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-c"), "bm9kZQ==", "sync1", replayNodeArg(lockUnlock.gg, lockUnlock.namespace, "c"))
	nodeCoveringD := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-d"), "bm9kZQ==", "sync1", replayNodeArg(lockUnlock.gg, lockUnlock.namespace, "d"))
	otherNamespaceRoot := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-other"), "bm9kZQ==", "sync1", replayNodeArg(lockUnlock.gg, "other-namespace", ""))
	registerFixtures := registerFlowFixtures(testGuardianGovernanceParty, testRegisterNextID, claimedRootsTreeRootJSON(testGuardianGovernanceParty))
	return []coreServiceFlowCase{
		{
			name: "release: CoreState and the covering GuardianGovernanceReplayNode of a split trie",
			fixtures: flowFixtures{
				tailNttManager:                   jsonArray(lockUnlock.managerJSON()),
				tailCoreState:                    jsonArray(lockUnlock.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(nodeCoveringC, nodeCoveringD, otherNamespaceRoot),
				tailLockedLedger:                 jsonArray(lockUnlock.ledgerJSON(nil)),
				tailCoinFactory:                  jsonArray(lockUnlock.factoryJSON()),
			},
			flow: "release", query: digestQuery(lockUnlock),
			wantCoreRoutes: []string{coreRouteCoreState, coreRouteReplayNode},
			wantCoreRoles:  map[string]string{roleCoreState: testContractID("cs-cid-1"), roleCoveringGuardianGovernanceReplayNode: testContractID("node-c")},
		},
		{
			name: "mint",
			fixtures: flowFixtures{
				tailNttManager:                   jsonArray(burnMint.managerJSON()),
				tailCoreState:                    jsonArray(burnMint.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(burnMint.replayNodeJSON("")),
				tailDepositPreapproval:           jsonArray(acsContractJSONWithArg("pkg:"+tailDepositPreapproval, "dep-cid-1", "ZGVw", "sync1", preapprovalArg(testRecipient, burnMint.instrumentAdmin, burnMint.instrumentID))),
				tailCoinFactory:                  jsonArray(burnMint.factoryJSON()),
			},
			flow: "mint", query: digestQuery(burnMint) + "&recipient=" + testRecipient,
			wantCoreRoutes: []string{coreRouteCoreState, coreRouteReplayNode},
			wantCoreRoles:  map[string]string{roleCoreState: testContractID("cs-cid-1"), roleCoveringGuardianGovernanceReplayNode: testContractID("node-cid-1")},
		},
		{
			name: "set-peer",
			fixtures: flowFixtures{
				tailNttManager:                   jsonArray(lockUnlock.managerJSON()),
				tailCoreState:                    jsonArray(lockUnlock.coreStateJSON()),
				tailEmitter:                      jsonArray(lockUnlock.emitterJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(lockUnlock.replayNodeJSON("")),
			},
			flow: "set-peer", query: digestQuery(lockUnlock),
			wantCoreRoutes: []string{coreRouteCoreState, coreRouteReplayNode},
			wantCoreRoles:  map[string]string{roleCoreState: testContractID("cs-cid-1"), roleCoveringGuardianGovernanceReplayNode: testContractID("node-cid-1")},
		},
		{
			name: "accept-admin",
			fixtures: flowFixtures{
				tailNttManager:                   jsonArray(burnMintPendingToGuardianGovernance.managerJSON()),
				tailCoreState:                    jsonArray(burnMint.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(burnMint.replayNodeJSON("")),
			},
			flow: "accept-admin", query: digestQuery(burnMint),
			wantCoreRoutes: []string{coreRouteCoreState, coreRouteReplayNode},
			wantCoreRoles:  map[string]string{roleCoreState: testContractID("cs-cid-1"), roleCoveringGuardianGovernanceReplayNode: testContractID("node-cid-1")},
		},
		{
			name: "transfer",
			fixtures: flowFixtures{
				tailNttManager:  jsonArray(burnMint.managerJSON()),
				tailEmitter:     jsonArray(burnMint.emitterJSON()),
				tailCoreState:   jsonArray(burnMint.coreStateJSON()),
				tailCoinFactory: jsonArray(burnMint.factoryJSON()),
			},
			flow: "transfer", query: "manager=" + burnMint.managerAddr,
			wantCoreRoutes: []string{coreRouteCoreState},
			wantCoreRoles:  map[string]string{roleCoreState: testContractID("cs-cid-1")},
		},
		{
			name:     "register: the three singletons and the claimed-roots node",
			fixtures: registerFixtures,
			flow:     "register", query: testLockUnlockRegisterQuery(),
			wantCoreRoutes: []string{coreRouteEmitterRegistry, coreRouteReplayRootRegistry, coreRouteCoreState, coreRouteClaimedRootsNode},
			wantCoreRoles: map[string]string{
				roleEmitterRegistry:    testContractID("emreg-cid-9"),
				roleReplayRootRegistry: testContractID("rrreg-cid-9"),
				roleCoreState:          testContractID("cs-cid-9"),
				roleCoveringClaimedRootsGuardianGovernanceReplayNode: testContractID("claimed-root"),
			},
		},
	}
}

func TestFlowsGetCoreContractsFromCoreService(t *testing.T) {
	for _, tc := range coreServiceFlowCases() {
		t.Run(tc.name, func(t *testing.T) {
			srv, queried, coreRoutes := newRecordingFlowTestServerWithCoreRoutes(t, tc.fixtures)
			recorder := requestFlow(t, srv, tc.flow, tc.query)
			require.Equal(t, http.StatusOK, recorder.Code, recorder.Body.String())

			assert.Equal(t, tc.wantCoreRoutes, coreRoutes.routePaths())
			for _, tail := range queried.tails() {
				assert.False(t, coreServiceTemplateTails[tail], "active-contracts read of core template %s", tail)
			}

			response := decodeFlowResponse(t, recorder)
			servedCoreRoles := map[string]string{}
			for _, disclosure := range response.Disclosures {
				if _, isCoreRole := tc.wantCoreRoles[disclosure.Role]; !isCoreRole {
					continue
				}
				servedCoreRoles[disclosure.Role] = disclosure.ContractID
				assert.Equal(t, pinnedCorePackageID, strings.SplitN(disclosure.TemplateID, ":", 2)[0], disclosure.Role)
				assert.NotEmpty(t, disclosure.CreateArgument, "the participant read keeps createArgument for %s", disclosure.Role)
			}
			assert.Equal(t, tc.wantCoreRoles, servedCoreRoles)
		})
	}
}

// ---------------------------------------------------------------------------
// Rejected core service answers
// ---------------------------------------------------------------------------

// requireCorePublicErrorWithLoggedDetail checks the fixed public body of a core service failure and that only the log has wantDetail.
func requireCorePublicErrorWithLoggedDetail(t *testing.T, recorder *httptest.ResponseRecorder, logged *syncBuffer, wantStatus int, wantPublicMessage, wantDetail string) {
	t.Helper()
	require.Equal(t, wantStatus, recorder.Code, recorder.Body.String())
	var body publicErrorBody
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &body), recorder.Body.String())
	assert.Equal(t, wantPublicMessage, body.Error)
	assert.Regexp(t, requestIDPattern, body.RequestID)
	assert.NotContains(t, recorder.Body.String(), wantDetail)
	assert.Contains(t, logged.String(), body.RequestID)
	assert.Contains(t, logged.String(), wantDetail)
}

// releaseCoreFixtures is a release flow with every core contract on the participant.
func releaseCoreFixtures() (baseFixtures, flowFixtures) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	return b, flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
	}
}

// coreAnswerBody is a core-state answer with the fields of fields replaced.
func coreAnswerBody(t *testing.T, fields map[string]any) string {
	t.Helper()
	body := map[string]any{
		"templateId":       testCoreTemplateID(tailCoreState),
		"contractId":       testContractID("cs-cid-1"),
		"createdEventBlob": "Y3M=",
		"synchronizerId":   "sync1",
		"activeAtOffset":   testCoreActiveAtOffset,
	}
	for name, fieldValue := range fields {
		if fieldValue == nil {
			delete(body, name)
			continue
		}
		body[name] = fieldValue
	}
	encoded, err := json.Marshal(body)
	require.NoError(t, err)
	return string(encoded)
}

func TestFlowsRejectBadCoreServiceAnswers(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	otherGuardianGovernance := "other" + testPartyFingerprintSuffix
	otherGuardianGovernanceCoreState := acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-other-gg"), "Y3M=", "sync1", guardianAnchorArg(otherGuardianGovernance))
	otherNamespaceNode := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-other-ns"), "bm9kZQ==", "sync1", replayNodeArg(b.gg, "other-namespace", ""))
	notCoveringNode := acsContractJSONWithArg(testCoreTemplateID(tailGuardianGovernanceReplayNode), testContractID("node-ff"), "bm9kZQ==", "sync1", replayNodeArg(b.gg, b.namespace, "ff"))
	otherSynchronizerCoreState := acsContractJSONWithArg(testCoreTemplateID(tailCoreState), testContractID("cs-sync2"), "Y3M=", "sync2", guardianAnchorArg(b.gg))
	otherPackageCoreState := acsContractJSONWithArg(strings.Repeat("ab", 32)+":"+tailCoreState, testContractID("cs-other-pkg"), "Y3M=", "sync1", guardianAnchorArg(b.gg))

	coreStateAnswer := func(body string) func(http.Handler) http.Handler {
		return func(fixtureHandler http.Handler) http.Handler {
			return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.URL.Path != coreRouteCoreState {
					fixtureHandler.ServeHTTP(w, r)
					return
				}
				w.Header().Set("Content-Type", "application/json")
				_, _ = w.Write([]byte(body))
			})
		}
	}
	coreStateStatus := func(status int) func(http.Handler) http.Handler {
		return func(fixtureHandler http.Handler) http.Handler {
			return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.URL.Path != coreRouteCoreState {
					fixtureHandler.ServeHTTP(w, r)
					return
				}
				writeCoreError(w, status, "fixed error")
			})
		}
	}
	replayNodeAnswerOf := func(contractJSON string) func(http.Handler) http.Handler {
		return func(fixtureHandler http.Handler) http.Handler {
			return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.URL.Path != coreRouteReplayNode {
					fixtureHandler.ServeHTTP(w, r)
					return
				}
				writeCoreAnswer(w, fixtureContractsOf(t, flowFixtures{tailGuardianGovernanceReplayNode: jsonArray(contractJSON)}, tailGuardianGovernanceReplayNode)[0])
			})
		}
	}
	coreStateAnswerOf := func(contractJSON string) func(http.Handler) http.Handler {
		return func(fixtureHandler http.Handler) http.Handler {
			return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				if r.URL.Path != coreRouteCoreState {
					fixtureHandler.ServeHTTP(w, r)
					return
				}
				writeCoreAnswer(w, fixtureContractsOf(t, flowFixtures{tailCoreState: jsonArray(contractJSON)}, tailCoreState)[0])
			})
		}
	}
	withFixture := func(tail string, contracts ...string) flowFixtures {
		changed := flowFixtures{}
		for key, body := range fixtures {
			changed[key] = body
		}
		changed[tail] = jsonArray(contracts...)
		return changed
	}

	cases := []struct {
		name          string
		fixtures      flowFixtures
		coreHandler   func(fixtureHandler http.Handler) http.Handler
		coreTimeout   time.Duration
		wantStatus    int
		wantPublicMsg string
		wantLogged    string
	}{
		{name: "core service 500", coreHandler: coreStateStatus(http.StatusInternalServerError), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "HTTP 500"},
		{name: "core service 503", coreHandler: coreStateStatus(http.StatusServiceUnavailable), wantStatus: http.StatusServiceUnavailable, wantPublicMsg: publicMessageCoreDisclosureUnavailable, wantLogged: "HTTP 503"},
		{name: "core service 404", coreHandler: coreStateStatus(http.StatusNotFound), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "HTTP 404"},
		{name: "core service 400", coreHandler: coreStateStatus(http.StatusBadRequest), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "HTTP 400"},
		{
			name: "core service timeout",
			coreHandler: func(http.Handler) http.Handler {
				return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
					select {
					case <-r.Context().Done():
					case <-time.After(5 * time.Second):
					}
				})
			},
			coreTimeout: 100 * time.Millisecond, wantStatus: http.StatusGatewayTimeout, wantPublicMsg: publicMessageCoreDisclosureTimeout, wantLogged: roleCoreState,
		},
		{name: "malformed JSON", coreHandler: coreStateAnswer(`{"templateId":`), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "decode"},
		{name: "JSON array", coreHandler: coreStateAnswer(`[]`), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "decode"},
		{name: "unknown field", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"role": "CoreState"})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "unknown field"},
		{name: "data after the object", coreHandler: coreStateAnswer(coreAnswerBody(t, nil) + `{}`), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "data after"},
		{name: "template of another entity", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"templateId": testCoreTemplateID(tailEmitterRegistry)})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "expected template"},
		{name: "template of another package", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"templateId": strings.Repeat("ab", 32) + ":" + tailCoreState})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "pinned core package"},
		{name: "template by package name", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"templateId": "#wormhole-core-bridge:" + tailCoreState})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "pinned core package"},
		{name: "template without a package", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"templateId": tailCoreState})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "packageId:Module:Entity"},
		{name: "contract id not hex", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"contractId": "cs-cid-1"})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "contractId"},
		{name: "contract id without a version prefix", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"contractId": "02aa"})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "version prefix"},
		{name: "contract id over the length limit", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"contractId": "00" + strings.Repeat("a", maxCantonContractIDHexLength)})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "contractId has"},
		{name: "blob not base64", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"createdEventBlob": "not base64!"})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "base64"},
		{name: "empty blob", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"createdEventBlob": ""})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "createdEventBlob is empty"},
		{name: "empty synchronizer", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"synchronizerId": ""})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "synchronizerId"},
		{name: "missing contract id", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"contractId": nil})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "absent"},
		{name: "missing offset", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"activeAtOffset": nil})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "activeAtOffset is absent"},
		{name: "zero offset", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"activeAtOffset": 0})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "not positive"},
		{name: "negative offset", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"activeAtOffset": -1})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "not positive"},
		{name: "fractional offset", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"activeAtOffset": 1.5})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "decode"},
		{name: "body over the byte limit", coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"createdEventBlob": strings.Repeat("A", maxCoreDisclosureResponseBytes)})), wantStatus: http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "more than"},
		{
			name:        "CoreState of another gg",
			fixtures:    withFixture(tailCoreState, b.coreStateJSON(), otherGuardianGovernanceCoreState),
			coreHandler: coreStateAnswerOf(otherGuardianGovernanceCoreState),
			wantStatus:  http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "guardianGovernance is",
		},
		{
			name:        "GuardianGovernanceReplayNode of another namespace",
			fixtures:    withFixture(tailGuardianGovernanceReplayNode, b.replayNodeJSON(""), otherNamespaceNode),
			coreHandler: replayNodeAnswerOf(otherNamespaceNode),
			wantStatus:  http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "namespace is",
		},
		{
			name:        "GuardianGovernanceReplayNode that does not cover the digest",
			fixtures:    withFixture(tailGuardianGovernanceReplayNode, b.replayNodeJSON(""), notCoveringNode),
			coreHandler: replayNodeAnswerOf(notCoveringNode),
			wantStatus:  http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "does not cover",
		},
		{
			name:        "CoreState on another synchronizer than the participant reports",
			fixtures:    withFixture(tailCoreState, otherSynchronizerCoreState),
			coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"contractId": testContractID("cs-sync2")})),
			wantStatus:  http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "synchronizer",
		},
		{
			name:        "participant reports another package than the core service",
			fixtures:    withFixture(tailCoreState, otherPackageCoreState),
			coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"contractId": testContractID("cs-other-pkg")})),
			wantStatus:  http.StatusBadGateway, wantPublicMsg: publicMessageCoreDisclosureError, wantLogged: "participant template",
		},
		{
			name:        "stale: the contract is archived on the participant",
			fixtures:    withFixture(archivedFixtureKey(testContractID("cs-cid-1")), b.coreStateJSON()),
			coreHandler: func(fixtureHandler http.Handler) http.Handler { return fixtureHandler },
			wantStatus:  http.StatusServiceUnavailable, wantPublicMsg: publicMessageCoreContractNotActive, wantLogged: "is not active for the reader parties",
		},
		{
			name:        "missing: the participant does not know the contract",
			coreHandler: coreStateAnswer(coreAnswerBody(t, map[string]any{"contractId": testContractID("unknown")})),
			wantStatus:  http.StatusServiceUnavailable, wantPublicMsg: publicMessageCoreContractNotActive, wantLogged: "is not active for the reader parties",
		},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			caseFixtures := tc.fixtures
			if caseFixtures == nil {
				caseFixtures = fixtures
			}
			srv, queried := newRecordingFlowTestServer(t, caseFixtures)
			timeout := tc.coreTimeout
			if timeout == 0 {
				timeout = coreDisclosureRequestTimeout
			}
			startCoreDisclosureStub(t, srv, tc.coreHandler(fixtureCoreDisclosureHandler(t, caseFixtures)), timeout)
			logged := captureServerLog(srv)
			recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
			requireCorePublicErrorWithLoggedDetail(t, recorder, logged, tc.wantStatus, tc.wantPublicMsg, tc.wantLogged)
			for _, tail := range queried.tails() {
				assert.False(t, coreServiceTemplateTails[tail], "active-contracts read of core template %s", tail)
			}
		})
	}
}

func TestFlowsFailWhenCoreServiceIsDown(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	srv := newFlowTestServer(t, fixtures)
	closedStub := httptest.NewServer(http.NotFoundHandler())
	closedURL := closedStub.URL
	closedStub.Close()
	srv.coreDisclosure = newTestCoreDisclosureClient(closedURL, coreDisclosureRequestTimeout)
	logged := captureServerLog(srv)
	recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	requireCorePublicErrorWithLoggedDetail(t, recorder, logged, http.StatusBadGateway, publicMessageCoreDisclosureError, coreRouteCoreState)
}

func TestFlowsWithoutCoreClientFailClosed(t *testing.T) {
	b, fixtures := releaseCoreFixtures()
	srv := newFlowTestServer(t, fixtures)
	srv.coreDisclosure = nil
	recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	assert.Equal(t, http.StatusInternalServerError, recorder.Code)
}

func TestCoreLookupSendsTheRequestedKey(t *testing.T) {
	gg := partyID(testGuardianGovernanceParty)
	claimNamespace, err := parseReplayNamespace("ntt:a&b=c")
	require.NoError(t, err)
	digest := vaaDigestHex{vaaDigestHexText: strings.Repeat("cd", 32)}
	cases := []struct {
		name      string
		lookup    coreContractLookup
		wantPath  string
		wantQuery map[string][]string
	}{
		{"core state", coreStateLookup(), "/base" + coreRouteCoreState, map[string][]string{}},
		{"emitter registry", emitterRegistryLookup(), "/base" + coreRouteEmitterRegistry, map[string][]string{}},
		{"replay root registry", replayRootRegistryLookup(), "/base" + coreRouteReplayRootRegistry, map[string][]string{}},
		{"replay node", coveringGuardianGovernanceReplayNodeLookup(gg, "ntt:x y", digest), "/base" + coreRouteReplayNode, map[string][]string{"consumer": {string(gg)}, "namespace": {"ntt:x y"}, "digest": {digest.vaaDigestHexText}}},
		{"claimed-roots node", claimedRootsNodeLookup(gg, claimNamespace), "/base" + coreRouteClaimedRootsNode, map[string][]string{"consumer": {string(gg)}, "namespace": {"ntt:a&b=c"}}},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			var gotPath string
			var gotQuery map[string][]string
			stub := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
				gotPath, gotQuery = r.URL.Path, r.URL.Query()
				writeCoreError(w, http.StatusServiceUnavailable, "index not ready, retry")
			}))
			t.Cleanup(stub.Close)
			client := newTestCoreDisclosureClient(stub.URL+"/base", time.Second)
			_, err := client.lookupCoreContract(t.Context(), tc.lookup)
			requireFlowErrorStatus(t, err, http.StatusServiceUnavailable)
			assert.Equal(t, tc.wantPath, gotPath)
			assert.Equal(t, tc.wantQuery, gotQuery)
		})
	}
}

// ---------------------------------------------------------------------------
// Pure checks
// ---------------------------------------------------------------------------

func TestCheckGuardianGovernanceReplayNodeCovers(t *testing.T) {
	const gg = partyID(testGuardianGovernanceParty)
	const other = partyID("other" + testPartyFingerprintSuffix)
	digest := vaaDigestHex{vaaDigestHexText: strings.Repeat("cd", 32)}
	nodeOf := func(guardianGovernance partyID, namespace, prefix string) daGuardianGovernanceReplayNode {
		return daGuardianGovernanceReplayNode{GuardianGovernance: guardianGovernance, Namespace: namespace, Prefix: digestNibblePrefixValue{digestNibblePrefixHexText: prefix}}
	}
	cases := []struct {
		name      string
		node      daGuardianGovernanceReplayNode
		wantError string
	}{
		{"root covers", nodeOf(gg, "ns", ""), ""},
		{"one nibble covers", nodeOf(gg, "ns", "c"), ""},
		{"63 nibbles cover", nodeOf(gg, "ns", digest.vaaDigestHexText[:63]), ""},
		{"other nibble", nodeOf(gg, "ns", "d"), "does not cover"},
		{"other gg", nodeOf(other, "ns", ""), "guardianGovernance"},
		{"other namespace", nodeOf(gg, "ns2", ""), "namespace"},
		{"namespace prefix only", nodeOf(gg, "n", ""), "namespace"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			err := checkGuardianGovernanceReplayNodeCovers(tc.node, gg, "ns", digest)
			if tc.wantError == "" {
				assert.NoError(t, err)
				return
			}
			require.Error(t, err)
			assert.Contains(t, err.Error(), tc.wantError)
		})
	}
	assert.Panics(t, func() {
		_ = checkGuardianGovernanceReplayNodeCovers(nodeOf(gg, "ns", ""), gg, "ns", vaaDigestHex{vaaDigestHexText: "cd"})
	})
}

func TestCheckGuardianAnchorIs(t *testing.T) {
	const gg = partyID(testGuardianGovernanceParty)
	assert.NoError(t, checkGuardianAnchorIs(daGuardianAnchor{GuardianGovernance: gg}, gg))
	assert.Error(t, checkGuardianAnchorIs(daGuardianAnchor{GuardianGovernance: "other" + testPartyFingerprintSuffix}, gg))
	assert.Error(t, checkGuardianAnchorIs(daGuardianAnchor{}, gg))
	assert.Panics(t, func() { _ = checkGuardianAnchorIs(daGuardianAnchor{GuardianGovernance: gg}, "") })
}

func TestParseCoreTemplateID(t *testing.T) {
	cases := []struct {
		name          string
		rawTemplateID string
		wantError     bool
	}{
		{"pinned package and tail", testCoreTemplateID(tailCoreState), false},
		{"other tail", testCoreTemplateID(tailEmitterRegistry), true},
		{"other package", strings.Repeat("00", 32) + ":" + tailCoreState, true},
		{"upper-case pinned package", strings.ToUpper(pinnedCorePackageID) + ":" + tailCoreState, true},
		{"package name", "#wormhole-core-bridge:" + tailCoreState, true},
		{"no package", tailCoreState, true},
		{"four parts", testCoreTemplateID(tailCoreState) + ":Extra", true},
		{"empty", "", true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			parsed, err := parseCoreTemplateID(tc.rawTemplateID, tailCoreState)
			if tc.wantError {
				assert.Error(t, err)
				assert.Equal(t, coreTemplateID{}, parsed)
				return
			}
			require.NoError(t, err)
			assert.Equal(t, tc.rawTemplateID, parsed.coreTemplateIDText)
		})
	}
}

func TestParseCoreContractID(t *testing.T) {
	cases := []struct {
		name          string
		rawContractID string
		wantError     bool
	}{
		{"version 00", "00" + strings.Repeat("ab", 33), false},
		{"version 01", "01" + strings.Repeat("ab", 33), false},
		{"at the length limit", "00" + strings.Repeat("a", maxCantonContractIDHexLength-2), false},
		{"one pair over the length limit", "00" + strings.Repeat("a", maxCantonContractIDHexLength), true},
		{"prefix only", "00", true},
		{"empty", "", true},
		{"odd length", "00a", true},
		{"version 02", "02ab", true},
		{"upper-case hex", "00AB", true},
		{"not hex", "00zz", true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			parsed, err := parseCantonContractID(tc.rawContractID)
			if tc.wantError {
				assert.Error(t, err)
				assert.Empty(t, parsed)
				return
			}
			require.NoError(t, err)
			assert.Equal(t, contractID(tc.rawContractID), parsed)
		})
	}
}

func TestCheckCoreDisclosureURL(t *testing.T) {
	cases := []struct {
		name      string
		rawURL    string
		wantError string
	}{
		{"https remote", "https://core-disclosure.example", ""},
		{"https remote with a path", "https://core-disclosure.example/wormhole/", ""},
		{"http to IPv4 loopback", "http://127.0.0.1:7600", ""},
		{"http to IPv6 loopback", "http://[::1]:7600", ""},
		{"http remote", "http://core-disclosure.example", "must be https"},
		{"http to localhost by name", "http://localhost:7600", "must be https"},
		{"other scheme", "ftp://core-disclosure.example", "must be https"},
		{"relative", "/v1", "absolute"},
		{"no host", "https://", "absolute"},
		{"user information", "https://user:secret@core-disclosure.example", "user information"},
		{"query", "https://core-disclosure.example?a=b", "query"},
		{"empty query", "https://core-disclosure.example?", "query"},
		{"fragment", "https://core-disclosure.example#a", "fragment"},
		{"not a URL", "https://core disclosure", "core-disclosure-url"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			err := checkCoreDisclosureURL(tc.rawURL)
			if tc.wantError == "" {
				assert.NoError(t, err)
				return
			}
			require.Error(t, err)
			assert.Contains(t, err.Error(), tc.wantError)
			assert.NotContains(t, err.Error(), "secret")
		})
	}
}

func TestParseFlagsCoreDisclosureURL(t *testing.T) {
	withoutCoreURL := append([]string{"--json-api", "http://127.0.0.1:6975", "--participant-list-limit", "100000"}, testRequiredFlags[:4]...)
	_, err := parseFlags(withoutCoreURL)
	require.Error(t, err)
	assert.Contains(t, err.Error(), "--core-disclosure-url is required")

	_, err = parseFlags(append(append([]string{}, withoutCoreURL...), "--core-disclosure-url", "http://core-disclosure.example"))
	require.Error(t, err)
	assert.Contains(t, err.Error(), "must be https")

	opts, err := parseFlags(append(append([]string{}, withoutCoreURL...), "--core-disclosure-url", "https://core-disclosure.example"))
	require.NoError(t, err)
	assert.Equal(t, "https://core-disclosure.example", opts.coreDisclosureURL)
}

func TestNewCoreDisclosureClientRejectsInvalidInput(t *testing.T) {
	client := newDirectHTTPClient(&tls.Config{MinVersion: tls.VersionTLS12}, time.Second)
	assert.Panics(t, func() { newCoreDisclosureClient("http://core-disclosure.example", client) })
	assert.Panics(t, func() { newCoreDisclosureClient(testCoreDisclosureURL, nil) })
	assert.Equal(t, int64(maxCoreDisclosureResponseBytes), newCoreDisclosureClient(testCoreDisclosureURL, client).maxResponseBytes)
}

// TestPinnedCorePackageIDIsTheVendoredDAR ties the pin to the main dalf of the vendored core DAR.
func TestPinnedCorePackageIDIsTheVendoredDAR(t *testing.T) {
	archive, err := zip.OpenReader(filepath.FromSlash(vendoredCoreDARPath))
	require.NoError(t, err)
	t.Cleanup(func() { _ = archive.Close() })
	var mainDalfPackageIDs []string
	for _, archiveFile := range archive.File {
		if archiveFile.Name != "META-INF/MANIFEST.MF" {
			continue
		}
		manifest, err := archiveFile.Open()
		require.NoError(t, err)
		mainDalf := ""
		inMainDalf := false
		scanner := bufio.NewScanner(manifest)
		for scanner.Scan() {
			line := strings.TrimRight(scanner.Text(), "\r")
			switch {
			case strings.HasPrefix(line, "Main-Dalf: "):
				mainDalf, inMainDalf = strings.TrimPrefix(line, "Main-Dalf: "), true
			case inMainDalf && strings.HasPrefix(line, " "):
				mainDalf += strings.TrimPrefix(line, " ")
			default:
				inMainDalf = false
			}
		}
		require.NoError(t, scanner.Err())
		require.NoError(t, manifest.Close())
		directory, _, found := strings.Cut(mainDalf, "/")
		require.True(t, found, mainDalf)
		mainDalfPackageIDs = append(mainDalfPackageIDs, strings.TrimPrefix(directory, vendoredCoreDARMainPrefix))
	}
	require.Len(t, mainDalfPackageIDs, 1)
	assert.Equal(t, pinnedCorePackageID, mainDalfPackageIDs[0])
	assert.Len(t, pinnedCorePackageID, 64)
	assert.True(t, isLowercaseHex(pinnedCorePackageID))
}

func TestCoreDisclosurePublicMessages(t *testing.T) {
	cases := []struct {
		status int
		cause  error
		want   string
	}{
		{http.StatusBadGateway, errCoreDisclosureAnswerRejected, publicMessageCoreDisclosureError},
		{http.StatusServiceUnavailable, errCoreDisclosureUnavailable, publicMessageCoreDisclosureUnavailable},
		{http.StatusServiceUnavailable, errCoreContractNotActive, publicMessageCoreContractNotActive},
		{http.StatusGatewayTimeout, errCoreDisclosureTimeout, publicMessageCoreDisclosureTimeout},
		{http.StatusBadGateway, errCoreDisclosureTimeout, publicMessageForStatus(http.StatusBadGateway)},
		{http.StatusInternalServerError, errCoreDisclosureAnswerRejected, publicMessageForStatus(http.StatusInternalServerError)},
	}
	for _, tc := range cases {
		t.Run(fmt.Sprintf("%d %v", tc.status, tc.cause), func(t *testing.T) {
			assert.Equal(t, tc.want, publicMessageFor(tc.status, fmt.Errorf("wrapped: %w", tc.cause)))
		})
	}
}
