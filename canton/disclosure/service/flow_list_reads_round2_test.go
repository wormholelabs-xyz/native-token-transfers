package main

import (
	"context"
	"encoding/json"
	"net/http"
	"strconv"
	"strings"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// Review fixes of PR #134: the transfer flow without the custodian preapproval, the Coin totals
// read at the participant list limit, strict hex parameters, 422 for a named preapproval that
// another contract answers, and the 413 body parser.

func TestTransferFlowOmitsTheCustodianPreapproval(t *testing.T) {
	lockUnlock := newBaseFixtures(tokenConfigLockUnlock)
	burnMint := newBaseFixtures(tokenConfigBurnMint)
	burnMint.managerAddr = strings.Repeat("bc", 32)
	potCid := "pot-cid-1"
	floodedFixtures := func(b baseFixtures) flowFixtures {
		return flowFixtures{
			tailNttManager:                 jsonArray(b.managerJSON()),
			tailEmitter:                    jsonArray(b.emitterJSON()),
			tailCoreState:                  jsonArray(b.coreStateJSON()),
			tailLockedLedger:               jsonArray(b.ledgerJSON(&potCid)),
			tailCoin:                       jsonArray(acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}")),
			tailCoinFactory:                jsonArray(b.factoryJSON()),
			tailTransferPreapproval:        jsonArray(strangerPreapprovals(tailTransferPreapproval, b, 1025)...),
			participantListLimitFixtureKey: defaultCantonParticipantListLimit,
		}
	}
	cases := []struct {
		name        string
		b           baseFixtures
		query       string
		wantStatus  int
		wantRoles   []string
		wantMissing []string
	}{
		{"lock/unlock: omitted", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=true", http.StatusOK,
			[]string{roleNttManager, roleTransceiverEmitter, roleCoreState, roleLockedLedger, roleTrackedCustodyHolding(0), roleCommittedTransferFactory}, []string{}},
		{"burn/mint: omitted", burnMint, "manager=" + burnMint.managerAddr + "&omit-preapproval=true", http.StatusOK,
			[]string{roleNttManager, roleTransceiverEmitter, roleCoreState, roleCommittedCanonicalCoinFactory}, []string{}},
		{"lock/unlock: omit-preapproval=false reads the list", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=false", http.StatusServiceUnavailable, nil, nil},
		{"omit-preapproval with a named preapproval", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=true&preapproval=" + testContractID("x"), http.StatusBadRequest, nil, nil},
		{"omit-preapproval is not a bool", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=yes", http.StatusBadRequest, nil, nil},
		{"omit-preapproval=1", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=1", http.StatusBadRequest, nil, nil},
		{"omit-preapproval=t", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=t", http.StatusBadRequest, nil, nil},
		{"omit-preapproval=TRUE", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=TRUE", http.StatusBadRequest, nil, nil},
		{"omit-preapproval=True", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=True", http.StatusBadRequest, nil, nil},
		{"omit-preapproval=0", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=0", http.StatusBadRequest, nil, nil},
		{"omit-preapproval is empty", lockUnlock, "manager=" + lockUnlock.managerAddr + "&omit-preapproval=", http.StatusBadRequest, nil, nil},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv, queried := newRecordingFlowTestServer(t, floodedFixtures(tc.b))
			captureServerLog(srv)
			recorder := requestFlow(t, srv, "transfer", tc.query)
			if tc.wantStatus == http.StatusServiceUnavailable {
				requireOverCapacity(t, recorder)
				return
			}
			require.Equal(t, tc.wantStatus, recorder.Code, recorder.Body.String())
			if tc.wantStatus != http.StatusOK {
				return
			}
			response := decodeFlowResponse(t, recorder)
			assert.Equal(t, tc.wantRoles, rolesOf(response.Disclosures))
			assert.Equal(t, tc.wantMissing, missingRolesOf(response.Missing))
			assert.NotContains(t, queried.tails(), tailTransferPreapproval)
		})
	}
	for _, flow := range []string{"release", "mint", "accept-admin", "set-peer", "consolidate"} {
		t.Run(flow+" takes no omit-preapproval", func(t *testing.T) {
			srv := newFlowTestServer(t, floodedFixtures(lockUnlock))
			recorder := requestFlow(t, srv, flow, "manager="+lockUnlock.managerAddr+"&digest="+lockUnlock.digest+"&recipient="+testRecipient+"&omit-preapproval=true")
			require.Equal(t, http.StatusBadRequest, recorder.Code, recorder.Body.String())
		})
	}
}

// TestNamedPreapprovalStatusesAreTheSameInEachFlow pins 422 for a named contract of another
// template, owner or instrument, and the same 200 with the role in missing for a named contract
// that the reader parties cannot see, in each of the four flows.
func TestNamedPreapprovalStatusesAreTheSameInEachFlow(t *testing.T) {
	lockUnlock := newBaseFixtures(tokenConfigLockUnlock)
	lockUnlock.pendingAdmin = lockUnlock.gg
	burnMint := newBaseFixtures(tokenConfigBurnMint)
	burnMint.managerAddr = strings.Repeat("bc", 32)
	potCid := "pot-cid-1"
	otherOwner := testContractID("other-owner")
	otherOwnerDeposit := testContractID("other-owner-deposit")
	coinContract := testContractID("a-coin")
	unknownContract := testContractID("unknown")
	byIDContracts := []string{
		acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}"),
		preapprovalJSON(tailTransferPreapproval, otherOwner, "stranger"+testPartyFingerprintSuffix, lockUnlock),
		preapprovalJSON(tailDepositPreapproval, otherOwnerDeposit, "stranger"+testPartyFingerprintSuffix, burnMint),
		acsContractJSONWithArg("pkg:"+tailCoin, coinContract, "Y29pbg==", "sync1", "{}"),
	}
	fixturesOf := func(b baseFixtures) flowFixtures {
		return flowFixtures{
			tailNttManager:                   jsonArray(b.managerJSON()),
			tailEmitter:                      jsonArray(b.emitterJSON()),
			tailCoreState:                    jsonArray(b.coreStateJSON()),
			tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
			tailLockedLedger:                 jsonArray(b.ledgerJSON(&potCid)),
			tailCoinFactory:                  jsonArray(b.factoryJSON()),
			tailCoin:                         jsonArray(byIDContracts...),
		}
	}
	flows := []struct {
		flow, query, role string
		b                 baseFixtures
		otherOwnerCid     string
	}{
		{"mint", "manager=" + burnMint.managerAddr + "&digest=" + burnMint.digest + "&recipient=" + testRecipient, roleDepositPreapproval, burnMint, otherOwnerDeposit},
		{"release", "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest + "&recipient=" + testRecipient, roleRecipientTransferPreapproval, lockUnlock, otherOwner},
		{"transfer", "manager=" + lockUnlock.managerAddr, roleCustodianTransferPreapproval, lockUnlock, otherOwner},
		{"accept-admin", "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest, roleNewCustodianTransferPreapproval, lockUnlock, otherOwner},
	}
	for _, flow := range flows {
		t.Run(flow.flow+": another owner is 422", func(t *testing.T) {
			srv := newFlowTestServer(t, fixturesOf(flow.b))
			recorder := requestFlow(t, srv, flow.flow, flow.query+"&preapproval="+flow.otherOwnerCid)
			require.Equal(t, http.StatusUnprocessableEntity, recorder.Code, recorder.Body.String())
		})
		t.Run(flow.flow+": another template is 422", func(t *testing.T) {
			srv := newFlowTestServer(t, fixturesOf(flow.b))
			recorder := requestFlow(t, srv, flow.flow, flow.query+"&preapproval="+coinContract)
			require.Equal(t, http.StatusUnprocessableEntity, recorder.Code, recorder.Body.String())
		})
		t.Run(flow.flow+": a contract the readers cannot see is missing", func(t *testing.T) {
			srv := newFlowTestServer(t, fixturesOf(flow.b))
			recorder := requestFlow(t, srv, flow.flow, flow.query+"&preapproval="+unknownContract)
			require.Equal(t, http.StatusOK, recorder.Code, recorder.Body.String())
			response := decodeFlowResponse(t, recorder)
			assert.Contains(t, missingRolesOf(response.Missing), flow.role)
			assert.NotContains(t, rolesOf(response.Disclosures), flow.role)
		})
	}
}

func TestParseHex64RefusesNonCanonicalInput(t *testing.T) {
	valid := strings.Repeat("ab", 32)
	cases := []struct {
		name    string
		raw     string
		wantErr bool
	}{
		{"lowercase", valid, false},
		{"uppercase", strings.ToUpper(valid), true},
		{"mixed case", "AB" + valid[2:], true},
		{"leading space", " " + valid, true},
		{"trailing space", valid + " ", true},
		{"trailing newline", valid + "\n", true},
		{"0x prefix", "0x" + valid[2:], true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			_, managerErr := parseManagerAddressHex(tc.raw)
			_, digestErr := parseVAADigestHex(tc.raw)
			if tc.wantErr {
				requireFlowErrorStatus(t, managerErr, http.StatusBadRequest)
				requireFlowErrorStatus(t, digestErr, http.StatusBadRequest)
				return
			}
			require.NoError(t, managerErr)
			require.NoError(t, digestErr)
		})
	}
	_, err := parseFlowRequest("register", testBurnMintRegisterQuery()+"&gg="+testGuardianGovernanceParty+"&by-vaa=true&vaa-digest="+strings.ToUpper(testRegistrationVAADigestHex))
	requireFlowErrorStatus(t, err, http.StatusBadRequest)
}

func TestAmountTotalsSendsTheScanLimitAndReportsA413Limit(t *testing.T) {
	var requestedLimits []string
	upstream, _ := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {
		requestedLimits = append(requestedLimits, r.URL.Query()["limit"]...)
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusRequestEntityTooLarge)
		_, _ = w.Write([]byte(participantListLimitResponse(1025, 1024)))
	})
	client := newTestHTTPACSClient(upstream.URL, nil)
	check := newParticipantListLimitCheck(minParticipantListLimit)
	client.participantListLimitReports = check
	query := amountTotalsQuery{
		contracts: activeContractsQuery{
			readerParties:  []partyID{registryTestGG},
			template:       registryQualifiedTemplate(tailCoin),
			activeAtOffset: 42,
			maxMatches:     maxMatchingContractsPerQuery,
		},
		groupFieldPath:  []string{"instrumentId", "id"},
		amountFieldPath: []string{"amount"},
		maxGroups:       maxRegistryInstruments,
	}
	_, err := client.ActiveContractAmountTotals(context.Background(), query)
	require.ErrorIs(t, err, errUpstreamListLimitExceeded)
	assert.Equal(t, []string{strconv.Itoa(maxScannedContractsPerQuery + 1)}, requestedLimits)
	require.ErrorIs(t, check.checkListLimit(), errParticipantListLimitBelowScanBound)
}

// TestParticipantListLimitIsReadFromALongErrorBody puts the cause after 4 KiB of context.
func TestParticipantListLimitIsReadFromALongErrorBody(t *testing.T) {
	longContext, err := json.Marshal(map[string]string{"padding": strings.Repeat("p", 4096)})
	require.NoError(t, err)
	body := `{"code":"JSON_API_MAXIMUM_LIST_ELEMENTS_NUMBER_REACHED","context":` + string(longContext) + `,"cause":"The number of matching elements (1025) is greater than the node limit (1024)."}`
	upstream, _ := newFakeJSONAPI(t, func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusRequestEntityTooLarge)
		_, _ = w.Write([]byte(body))
	})
	client := newTestHTTPACSClient(upstream.URL, nil)
	check := newParticipantListLimitCheck(minParticipantListLimit)
	client.participantListLimitReports = check
	_, err = client.ActiveContracts(context.Background(), managerQuery())
	require.ErrorIs(t, err, errUpstreamListLimitExceeded)
	require.ErrorIs(t, check.checkListLimit(), errParticipantListLimitBelowScanBound)
	var httpError *upstreamHTTPError
	require.ErrorAs(t, err, &httpError)
	assert.LessOrEqual(t, len(httpError.bodyExcerpt), maxLoggedUpstreamBodyBytes, "the log keeps a bounded excerpt")
}
