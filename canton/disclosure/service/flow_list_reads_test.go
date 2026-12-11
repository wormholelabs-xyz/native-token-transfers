package main

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"strconv"
	"strings"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// Tests of the flow-service list reads: the managerAddress filter, over_capacity, the named
// preapproval, and the participant list limit check.

// participantListLimitAtScanBound is the smallest participant list limit the service accepts.
const participantListLimitAtScanBound = "100000"

// defaultCantonParticipantListLimit is the Canton default http-list-max-elements-limit.
const defaultCantonParticipantListLimit = "1024"

func strangerManagers(b baseFixtures, count int) []string {
	return strangerEntries(tailNttManager, count, func(index int) string {
		return nttManagerArg(b.admin, b.gg, b.nttCustody, b.reserveCustodian(), b.namespace, fmt.Sprintf("%064x", index+1), b.transceiverEmitterID, b.instrumentAdmin, b.instrumentID, b.tokenConfig, b.factoryTag, b.factoryCid)
	})
}

func strangerPreapprovals(tail string, b baseFixtures, count int) []string {
	return strangerEntries(tail, count, func(index int) string {
		return preapprovalArg(fmt.Sprintf("stranger-%d%s", index, testPartyFingerprintSuffix), b.instrumentAdmin, b.instrumentID)
	})
}

func strangerEmitters(b baseFixtures, count int) []string {
	return strangerEntries(tailEmitter, count, func(index int) string {
		return emitterArg(b.gg, 1000+index)
	})
}

func preapprovalJSON(tail, contractID, owner string, b baseFixtures) string {
	return acsContractJSONWithArg("pkg:"+tail, contractID, "cHJl", "sync1", preapprovalArg(owner, b.instrumentAdmin, b.instrumentID))
}

func requestManagersWithQuery(t *testing.T, srv *server, rawQuery string) *httptest.ResponseRecorder {
	t.Helper()
	recorder := httptest.NewRecorder()
	target := "/v1/managers"
	if rawQuery != "" {
		target += "?" + rawQuery
	}
	srv.ServeHTTP(recorder, httptest.NewRequest(http.MethodGet, target, nil))
	return recorder
}

func managerAddressesOf(t *testing.T, recorder *httptest.ResponseRecorder) []string {
	t.Helper()
	var body struct {
		Managers []struct {
			ManagerAddress string `json:"managerAddress"`
		} `json:"managers"`
	}
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &body), recorder.Body.String())
	addresses := make([]string, 0, len(body.Managers))
	for _, manager := range body.Managers {
		addresses = append(addresses, manager.ManagerAddress)
	}
	return addresses
}

func requireOverCapacity(t *testing.T, recorder *httptest.ResponseRecorder) {
	t.Helper()
	require.Equal(t, http.StatusServiceUnavailable, recorder.Code, recorder.Body.String())
	var body publicErrorBody
	require.NoError(t, json.Unmarshal(recorder.Body.Bytes(), &body), recorder.Body.String())
	assert.Equal(t, "over_capacity", body.Error)
	assert.Regexp(t, requestIDPattern, body.RequestID)
}

func TestHandleManagersFiltersByManagerAddressDuringTheScan(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	managersWith := func(strangerCount int, participantListLimit string) flowFixtures {
		return flowFixtures{
			tailNttManager:                 jsonArray(append(strangerManagers(b, strangerCount), b.managerJSON())...),
			participantListLimitFixtureKey: participantListLimit,
		}
	}
	cases := []struct {
		name          string
		fixtures      flowFixtures
		rawQuery      string
		wantStatus    int
		wantAddresses []string
	}{
		{"513 managers: the filter keeps ours", managersWith(512, participantListLimitAtScanBound), "managerAddress=" + b.managerAddr, http.StatusOK, []string{b.managerAddr}},
		{"1025 managers: the filter keeps ours", managersWith(1024, participantListLimitAtScanBound), "managerAddress=" + b.managerAddr, http.StatusOK, []string{b.managerAddr}},
		{"uppercase address", managersWith(1024, participantListLimitAtScanBound), "managerAddress=" + strings.ToUpper(b.managerAddr), http.StatusBadRequest, nil},
		{"address not listed", managersWith(1024, participantListLimitAtScanBound), "managerAddress=" + strings.Repeat("ee", 32), http.StatusOK, []string{}},
		{"1025 managers above a participant limit of 1024", managersWith(1024, defaultCantonParticipantListLimit), "managerAddress=" + b.managerAddr, http.StatusServiceUnavailable, nil},
		{"unfiltered list above --max-contracts-per-template", managersWith(1024, participantListLimitAtScanBound), "", http.StatusServiceUnavailable, nil},
		{"malformed address", managersWith(0, participantListLimitAtScanBound), "managerAddress=zz", http.StatusBadRequest, nil},
		{"repeated address", managersWith(0, participantListLimitAtScanBound), "managerAddress=" + b.managerAddr + "&managerAddress=" + b.managerAddr, http.StatusBadRequest, nil},
		{"unknown parameter", managersWith(0, participantListLimitAtScanBound), "manager=" + b.managerAddr, http.StatusBadRequest, nil},
		{"empty address", managersWith(0, participantListLimitAtScanBound), "managerAddress=", http.StatusBadRequest, nil},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, tc.fixtures)
			captureServerLog(srv)
			recorder := requestManagersWithQuery(t, srv, tc.rawQuery)
			if tc.wantStatus == http.StatusServiceUnavailable {
				requireOverCapacity(t, recorder)
				return
			}
			require.Equal(t, tc.wantStatus, recorder.Code, recorder.Body.String())
			if tc.wantStatus != http.StatusOK {
				return
			}
			assert.Equal(t, tc.wantAddresses, managerAddressesOf(t, recorder))
		})
	}
}

func TestFlowListReadAtABoundIsOverCapacity(t *testing.T) {
	lockUnlock := newBaseFixtures(tokenConfigLockUnlock)
	lockUnlock.pendingAdmin = lockUnlock.gg
	burnMint := newBaseFixtures(tokenConfigBurnMint)
	potCid := "pot-cid-1"
	realDeposit := preapprovalJSON(tailDepositPreapproval, "dep-real", testRecipient, burnMint)
	mintFixtures := func(participantListLimit string, deposits ...string) flowFixtures {
		return flowFixtures{
			tailNttManager:                   jsonArray(burnMint.managerJSON()),
			tailCoreState:                    jsonArray(burnMint.coreStateJSON()),
			tailGuardianGovernanceReplayNode: jsonArray(burnMint.replayNodeJSON("")),
			tailDepositPreapproval:           jsonArray(deposits...),
			tailCoinFactory:                  jsonArray(burnMint.factoryJSON()),
			participantListLimitFixtureKey:   participantListLimit,
		}
	}
	lockUnlockFixtures := func(participantListLimit string, preapprovals []string, emitters []string) flowFixtures {
		return flowFixtures{
			tailNttManager:                   jsonArray(lockUnlock.managerJSON()),
			tailEmitter:                      jsonArray(emitters...),
			tailCoreState:                    jsonArray(lockUnlock.coreStateJSON()),
			tailGuardianGovernanceReplayNode: jsonArray(lockUnlock.replayNodeJSON("")),
			tailLockedLedger:                 jsonArray(lockUnlock.ledgerJSON(&potCid)),
			tailCoin:                         jsonArray(acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}")),
			tailCoinFactory:                  jsonArray(lockUnlock.factoryJSON()),
			tailTransferPreapproval:          jsonArray(preapprovals...),
			participantListLimitFixtureKey:   participantListLimit,
		}
	}
	ownTransferPreapprovals := []string{
		lockUnlock.transferPreapprovalJSON(lockUnlock.reserveCustodian()),
		lockUnlock.transferPreapprovalJSON(lockUnlock.nttCustody),
	}
	floodedTransferPreapprovals := append(strangerPreapprovals(tailTransferPreapproval, lockUnlock, 1024), ownTransferPreapprovals...)
	ownEmitter := []string{lockUnlock.emitterJSON()}
	floodedEmitters := append(strangerEmitters(lockUnlock, 1024), lockUnlock.emitterJSON())
	floodedDeposits := append(strangerPreapprovals(tailDepositPreapproval, burnMint, 1024), realDeposit)
	mintQuery := "manager=" + burnMint.managerAddr + "&digest=" + burnMint.digest + "&recipient=" + testRecipient
	releaseQuery := "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest + "&recipient=" + testRecipient
	acceptAdminQuery := "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest
	transferQuery := "manager=" + lockUnlock.managerAddr
	setPeerQuery := "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest

	cases := []struct {
		name        string
		fixtures    flowFixtures
		flow, query string
		wantStatus  int
	}{
		{"mint: 1025 DepositPreapproval at the scan-bound participant limit", mintFixtures(participantListLimitAtScanBound, floodedDeposits...), "mint", mintQuery, http.StatusOK},
		{"mint: 1025 DepositPreapproval above a participant limit of 1024", mintFixtures(defaultCantonParticipantListLimit, floodedDeposits...), "mint", mintQuery, http.StatusServiceUnavailable},
		{"mint: DepositPreapproval list above the scan bound", flowFixtures{
			tailNttManager:                   jsonArray(burnMint.managerJSON()),
			tailCoreState:                    jsonArray(burnMint.coreStateJSON()),
			tailGuardianGovernanceReplayNode: jsonArray(burnMint.replayNodeJSON("")),
			tailDepositPreapproval:           upstreamListAboveScanBound(),
		}, "mint", mintQuery, http.StatusServiceUnavailable},
		{"mint: nine own DepositPreapproval exceed the match cap", mintFixtures(participantListLimitAtScanBound, strangerEntries(tailDepositPreapproval, 9, func(int) string {
			return preapprovalArg(testRecipient, burnMint.instrumentAdmin, burnMint.instrumentID)
		})...), "mint", mintQuery, http.StatusServiceUnavailable},
		{"release: 1026 TransferPreapproval at the scan-bound participant limit", lockUnlockFixtures(participantListLimitAtScanBound, append(floodedTransferPreapprovals, lockUnlock.transferPreapprovalJSON(testRecipient)), ownEmitter), "release", releaseQuery, http.StatusOK},
		{"release: 1026 TransferPreapproval above a participant limit of 1024", lockUnlockFixtures(defaultCantonParticipantListLimit, floodedTransferPreapprovals, ownEmitter), "release", releaseQuery, http.StatusServiceUnavailable},
		{"transfer: 1026 TransferPreapproval at the scan-bound participant limit", lockUnlockFixtures(participantListLimitAtScanBound, floodedTransferPreapprovals, ownEmitter), "transfer", transferQuery, http.StatusOK},
		{"transfer: 1026 TransferPreapproval above a participant limit of 1024", lockUnlockFixtures(defaultCantonParticipantListLimit, floodedTransferPreapprovals, ownEmitter), "transfer", transferQuery, http.StatusServiceUnavailable},
		{"accept-admin: 1026 TransferPreapproval at the scan-bound participant limit", lockUnlockFixtures(participantListLimitAtScanBound, floodedTransferPreapprovals, ownEmitter), "accept-admin", acceptAdminQuery, http.StatusOK},
		{"accept-admin: 1026 TransferPreapproval above a participant limit of 1024", lockUnlockFixtures(defaultCantonParticipantListLimit, floodedTransferPreapprovals, ownEmitter), "accept-admin", acceptAdminQuery, http.StatusServiceUnavailable},
		{"set-peer: 1025 Emitter at the scan-bound participant limit", lockUnlockFixtures(participantListLimitAtScanBound, ownTransferPreapprovals, floodedEmitters), "set-peer", setPeerQuery, http.StatusOK},
		{"set-peer: 1025 Emitter above a participant limit of 1024", lockUnlockFixtures(defaultCantonParticipantListLimit, ownTransferPreapprovals, floodedEmitters), "set-peer", setPeerQuery, http.StatusServiceUnavailable},
		{"transfer: 1025 Emitter above a participant limit of 1024", lockUnlockFixtures(defaultCantonParticipantListLimit, ownTransferPreapprovals, floodedEmitters), "transfer", transferQuery, http.StatusServiceUnavailable},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, tc.fixtures)
			captureServerLog(srv)
			recorder := requestFlow(t, srv, tc.flow, tc.query)
			if tc.wantStatus == http.StatusServiceUnavailable {
				requireOverCapacity(t, recorder)
				return
			}
			require.Equal(t, tc.wantStatus, recorder.Code, recorder.Body.String())
			for _, disclosure := range decodeFlowResponse(t, recorder).Disclosures {
				assert.NotContains(t, disclosure.ContractID, "stranger")
			}
		})
	}
}

// namedPreapprovalCase is one flow request that names its preapproval by contract id.
type namedPreapprovalCase struct {
	name          string
	flow, query   string
	extraFixtures []string // contracts the by-id read can find, in tailCoin
	archived      []string // contract ids the by-id read finds archived
	wantStatus    int
	wantRole      string // with 200: the role that serves the named contract
	wantMissing   string // with 200: the role named missing
	wantContract  string
}

func TestFlowNamedPreapprovalIsReadByID(t *testing.T) {
	lockUnlock := newBaseFixtures(tokenConfigLockUnlock)
	lockUnlock.pendingAdmin = lockUnlock.gg
	burnMint := newBaseFixtures(tokenConfigBurnMint)
	burnMint.pendingAdmin = burnMint.gg
	burnMint.managerAddr = strings.Repeat("bc", 32)
	potCid := "pot-cid-1"

	namedDeposit := testContractID("named-deposit")
	namedRecipientPreapproval := testContractID("named-recipient")
	namedCustodianPreapproval := testContractID("named-custodian")
	namedNewCustodianPreapproval := testContractID("named-new-custodian")
	otherOwnerDeposit := testContractID("other-owner-deposit")
	otherInstrumentDeposit := testContractID("other-instrument-deposit")
	otherOwnerTransferPreapproval := testContractID("other-owner-transfer")
	otherInstrumentTransferPreapproval := testContractID("other-instrument-transfer")
	coinContract := testContractID("a-coin")
	archivedDeposit := testContractID("archived-deposit")
	archivedTransferPreapproval := testContractID("archived-transfer")
	unknownContract := testContractID("unknown")

	byIDContracts := []string{
		preapprovalJSON(tailDepositPreapproval, namedDeposit, testRecipient, burnMint),
		preapprovalJSON(tailTransferPreapproval, namedRecipientPreapproval, testRecipient, lockUnlock),
		preapprovalJSON(tailTransferPreapproval, namedCustodianPreapproval, lockUnlock.reserveCustodian(), lockUnlock),
		preapprovalJSON(tailTransferPreapproval, namedNewCustodianPreapproval, lockUnlock.nttCustody, lockUnlock),
		preapprovalJSON(tailDepositPreapproval, otherOwnerDeposit, lockUnlock.nttCustody, burnMint),
		acsContractJSONWithArg("pkg:"+tailDepositPreapproval, otherInstrumentDeposit, "cHJl", "sync1", preapprovalArg(testRecipient, burnMint.instrumentAdmin, "other-instrument")),
		preapprovalJSON(tailTransferPreapproval, otherOwnerTransferPreapproval, lockUnlock.nttCustody, lockUnlock),
		acsContractJSONWithArg("pkg:"+tailTransferPreapproval, otherInstrumentTransferPreapproval, "cHJl", "sync1", preapprovalArg(testRecipient, lockUnlock.instrumentAdmin, "other-instrument")),
		acsContractJSONWithArg("pkg:"+tailCoin, coinContract, "Y29pbg==", "sync1", "{}"),
		preapprovalJSON(tailDepositPreapproval, archivedDeposit, testRecipient, burnMint),
		preapprovalJSON(tailTransferPreapproval, archivedTransferPreapproval, testRecipient, lockUnlock),
	}
	// Every preapproval list is above the participant limit: a list read gives over_capacity.
	fixturesOf := func(b baseFixtures) flowFixtures {
		fixtures := flowFixtures{
			tailNttManager:                   jsonArray(b.managerJSON()),
			tailEmitter:                      jsonArray(b.emitterJSON()),
			tailCoreState:                    jsonArray(b.coreStateJSON()),
			tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
			tailLockedLedger:                 jsonArray(b.ledgerJSON(&potCid)),
			tailCoinFactory:                  jsonArray(b.factoryJSON()),
			tailDepositPreapproval:           jsonArray(strangerPreapprovals(tailDepositPreapproval, b, 1025)...),
			tailTransferPreapproval:          jsonArray(strangerPreapprovals(tailTransferPreapproval, b, 1025)...),
			participantListLimitFixtureKey:   defaultCantonParticipantListLimit,
			// The by-id contracts, in the tailCoin fixture.
			tailCoin: jsonArray(append([]string{acsContractJSONWithArg("pkg:"+tailCoin, potCid, "Y29pbg==", "sync1", "{}")}, byIDContracts...)...),
		}
		fixtures[archivedFixtureKey(archivedDeposit)] = ""
		fixtures[archivedFixtureKey(archivedTransferPreapproval)] = ""
		return fixtures
	}
	mintQuery := "manager=" + burnMint.managerAddr + "&digest=" + burnMint.digest + "&recipient=" + testRecipient + "&preapproval="
	releaseQuery := "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest + "&recipient=" + testRecipient + "&preapproval="
	transferQuery := "manager=" + lockUnlock.managerAddr + "&preapproval="
	acceptAdminQuery := "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest + "&preapproval="

	cases := []namedPreapprovalCase{
		{name: "mint: named DepositPreapproval", flow: "mint", query: mintQuery + namedDeposit, wantStatus: http.StatusOK, wantRole: roleDepositPreapproval, wantContract: namedDeposit},
		{name: "mint: DepositPreapproval of another owner is missing", flow: "mint", query: mintQuery + otherOwnerDeposit, wantStatus: http.StatusOK, wantMissing: roleDepositPreapproval},
		{name: "mint: DepositPreapproval of another instrument is missing", flow: "mint", query: mintQuery + otherInstrumentDeposit, wantStatus: http.StatusOK, wantMissing: roleDepositPreapproval},
		{name: "mint: a TransferPreapproval in place of a DepositPreapproval is missing", flow: "mint", query: mintQuery + namedRecipientPreapproval, wantStatus: http.StatusOK, wantMissing: roleDepositPreapproval},
		{name: "mint: a Coin in place of a DepositPreapproval is missing", flow: "mint", query: mintQuery + coinContract, wantStatus: http.StatusOK, wantMissing: roleDepositPreapproval},
		{name: "mint: archived DepositPreapproval is missing", flow: "mint", query: mintQuery + archivedDeposit, wantStatus: http.StatusOK, wantMissing: roleDepositPreapproval},
		{name: "mint: unknown contract is missing", flow: "mint", query: mintQuery + unknownContract, wantStatus: http.StatusOK, wantMissing: roleDepositPreapproval},
		{name: "mint: malformed contract id", flow: "mint", query: mintQuery + "not-hex", wantStatus: http.StatusBadRequest},
		{name: "mint: empty contract id", flow: "mint", query: mintQuery, wantStatus: http.StatusBadRequest},
		{name: "release: named recipient TransferPreapproval", flow: "release", query: releaseQuery + namedRecipientPreapproval, wantStatus: http.StatusOK, wantRole: roleRecipientTransferPreapproval, wantContract: namedRecipientPreapproval},
		{name: "release: TransferPreapproval of another owner is missing", flow: "release", query: releaseQuery + otherOwnerTransferPreapproval, wantStatus: http.StatusOK, wantMissing: roleRecipientTransferPreapproval},
		{name: "release: TransferPreapproval of another instrument is missing", flow: "release", query: releaseQuery + otherInstrumentTransferPreapproval, wantStatus: http.StatusOK, wantMissing: roleRecipientTransferPreapproval},
		{name: "release: a DepositPreapproval in place of a TransferPreapproval is missing", flow: "release", query: releaseQuery + namedDeposit, wantStatus: http.StatusOK, wantMissing: roleRecipientTransferPreapproval},
		{name: "release: archived TransferPreapproval is missing", flow: "release", query: releaseQuery + archivedTransferPreapproval, wantStatus: http.StatusOK, wantMissing: roleRecipientTransferPreapproval},
		{name: "release: preapproval without a recipient", flow: "release", query: "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest + "&preapproval=" + namedRecipientPreapproval, wantStatus: http.StatusBadRequest},
		{name: "transfer: named custodian TransferPreapproval", flow: "transfer", query: transferQuery + namedCustodianPreapproval, wantStatus: http.StatusOK, wantRole: roleCustodianTransferPreapproval, wantContract: namedCustodianPreapproval},
		{name: "transfer: TransferPreapproval of another owner is missing", flow: "transfer", query: transferQuery + otherOwnerTransferPreapproval, wantStatus: http.StatusOK, wantMissing: roleCustodianTransferPreapproval},
		{name: "transfer: a Coin in place of a TransferPreapproval is missing", flow: "transfer", query: transferQuery + coinContract, wantStatus: http.StatusOK, wantMissing: roleCustodianTransferPreapproval},
		{name: "transfer: a burn/mint deployment reads no preapproval", flow: "transfer", query: "manager=" + burnMint.managerAddr + "&preapproval=" + namedCustodianPreapproval, wantStatus: http.StatusConflict},
		{name: "accept-admin: named new custodian TransferPreapproval", flow: "accept-admin", query: acceptAdminQuery + namedNewCustodianPreapproval, wantStatus: http.StatusOK, wantRole: roleNewCustodianTransferPreapproval, wantContract: namedNewCustodianPreapproval},
		{name: "accept-admin: TransferPreapproval of another owner is missing", flow: "accept-admin", query: acceptAdminQuery + namedRecipientPreapproval, wantStatus: http.StatusOK, wantMissing: roleNewCustodianTransferPreapproval},
		{name: "accept-admin: a burn/mint deployment reads no preapproval", flow: "accept-admin", query: "manager=" + burnMint.managerAddr + "&digest=" + burnMint.digest + "&preapproval=" + namedNewCustodianPreapproval, wantStatus: http.StatusConflict},
		{name: "set-peer: takes no preapproval", flow: "set-peer", query: "manager=" + lockUnlock.managerAddr + "&digest=" + lockUnlock.digest + "&preapproval=" + namedCustodianPreapproval, wantStatus: http.StatusBadRequest},
		{name: "consolidate: takes no preapproval", flow: "consolidate", query: "manager=" + lockUnlock.managerAddr + "&preapproval=" + namedCustodianPreapproval, wantStatus: http.StatusBadRequest},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			fixtures := fixturesOf(lockUnlock)
			if strings.Contains(tc.query, burnMint.managerAddr) {
				fixtures = fixturesOf(burnMint)
			}
			srv, queried := newRecordingFlowTestServer(t, fixtures)
			captureServerLog(srv)
			recorder := requestFlow(t, srv, tc.flow, tc.query)
			require.Equal(t, tc.wantStatus, recorder.Code, recorder.Body.String())
			assert.NotContains(t, queried.tails(), tailDepositPreapproval, "a named preapproval needs no list read")
			assert.NotContains(t, queried.tails(), tailTransferPreapproval, "a named preapproval needs no list read")
			if tc.wantStatus != http.StatusOK {
				return
			}
			response := decodeFlowResponse(t, recorder)
			if tc.wantMissing != "" {
				assert.Contains(t, missingRolesOf(response.Missing), tc.wantMissing)
				assert.NotContains(t, rolesOf(response.Disclosures), tc.wantMissing)
				return
			}
			served := map[string]string{}
			for _, disclosure := range response.Disclosures {
				served[disclosure.Role] = disclosure.ContractID
			}
			assert.Equal(t, tc.wantContract, served[tc.wantRole])
		})
	}

	// A contract that is not this owner's active preapproval reads the same as an unknown id.
	mintBodyOf := func(t *testing.T, namedContract string) string {
		srv, _ := newRecordingFlowTestServer(t, fixturesOf(burnMint))
		captureServerLog(srv)
		recorder := requestFlow(t, srv, "mint", mintQuery+namedContract)
		require.Equal(t, http.StatusOK, recorder.Code, recorder.Body.String())
		return recorder.Body.String()
	}
	for _, otherContract := range []struct{ name, contractID string }{
		{"a Coin", coinContract},
		{"a TransferPreapproval", namedRecipientPreapproval},
		{"a DepositPreapproval of another owner", otherOwnerDeposit},
		{"a DepositPreapproval of another instrument", otherInstrumentDeposit},
		{"an archived DepositPreapproval", archivedDeposit},
	} {
		t.Run("mint: "+otherContract.name+" reads as an unknown contract", func(t *testing.T) {
			assert.Equal(t, mintBodyOf(t, unknownContract), mintBodyOf(t, otherContract.contractID))
		})
	}
}

// TestFlowQueryFitsTheLongestNamedPreapprovalQuery sends a release query with each value at its
// maximum length, the recipient fully percent-encoded.
func TestFlowQueryFitsTheLongestNamedPreapprovalQuery(t *testing.T) {
	longestRecipient := strings.Repeat("r", maxPartyIDBytes-len(testPartyFingerprintSuffix)) + testPartyFingerprintSuffix
	require.Len(t, longestRecipient, maxPartyIDBytes)
	encodedRecipient := strings.Builder{}
	for _, character := range []byte(longestRecipient) {
		fmt.Fprintf(&encodedRecipient, "%%%02X", character)
	}
	longestContractID := "00" + strings.Repeat("ab", 126)
	require.Len(t, longestContractID, 254)
	query := "manager=" + strings.Repeat("ab", 32) + "&digest=" + strings.Repeat("cd", 32) + "&recipient=" + encodedRecipient.String() + "&preapproval=" + longestContractID
	request, err := parseFlowRequest("release", query)
	require.NoError(t, err, "query of %d bytes", len(query))
	require.NotNil(t, request)
	_, err = parseFlowRequest("release", query+"&x=1")
	require.Error(t, err)
}

func TestParseFlagsParticipantListLimit(t *testing.T) {
	cases := []struct {
		name    string
		value   string // empty: the flag is absent
		wantErr bool
	}{
		{"absent", "", true},
		{"Canton default", "1024", true},
		{"one below the scan bound", "99999", true},
		{"zero", "0", true},
		{"negative", "-1", true},
		{"not a number", "many", true},
		{"at the scan bound", "100000", false},
		{"above the scan bound", "1000000", false},
		{"at the maximum", "2147483647", false},
		{"above the maximum", "2147483648", true},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			args := []string{"--json-api", "http://127.0.0.1:6975", "--guardian-governance-party", testGuardianGovernanceParty, "--ntt-custody-party", testNttCustodyParty, "--core-disclosure-url", testCoreDisclosureURL}
			if tc.value != "" {
				args = append(args, "--participant-list-limit", tc.value)
			}
			_, err := parseFlags(args)
			if tc.wantErr {
				require.Error(t, err)
				assert.Contains(t, err.Error(), "participant-list-limit")
				return
			}
			require.NoError(t, err)
		})
	}
}

func TestReadinessRefusesAReportedParticipantListLimitBelowTheScanBound(t *testing.T) {
	b := newBaseFixtures(tokenConfigBurnMint)
	mintFixtures := func(participantListLimit, deposits string) flowFixtures {
		return flowFixtures{
			tailNttManager:                   jsonArray(b.managerJSON()),
			tailCoreState:                    jsonArray(b.coreStateJSON()),
			tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
			tailDepositPreapproval:           deposits,
			participantListLimitFixtureKey:   participantListLimit,
		}
	}
	cases := []struct {
		name           string
		fixtures       flowFixtures
		wantReadyCode  int
		wantLoggedText string
	}{
		{"a 413 that reports a limit of 1024", mintFixtures(defaultCantonParticipantListLimit, jsonArray(strangerPreapprovals(tailDepositPreapproval, b, 1025)...)), http.StatusServiceUnavailable, "node limit (1024)"},
		{"a 413 that reports a limit at the scan bound", mintFixtures(participantListLimitAtScanBound, upstreamListAboveScanBound()), http.StatusOK, ""},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			srv := newFlowTestServer(t, tc.fixtures)
			logged := captureServerLog(srv)
			readyBefore := httptest.NewRecorder()
			srv.ServeHTTP(readyBefore, httptest.NewRequest(http.MethodGet, "/v1/readyz", nil))
			require.Equal(t, http.StatusOK, readyBefore.Code, readyBefore.Body.String())

			requireOverCapacity(t, requestFlow(t, srv, "mint", "manager="+b.managerAddr+"&digest="+b.digest+"&recipient="+testRecipient))

			srv.readiness.now = func() time.Time { return time.Now().Add(time.Hour) }
			readyAfter := httptest.NewRecorder()
			srv.ServeHTTP(readyAfter, httptest.NewRequest(http.MethodGet, "/v1/readyz", nil))
			require.Equal(t, tc.wantReadyCode, readyAfter.Code, readyAfter.Body.String())
			if tc.wantReadyCode == http.StatusOK {
				return
			}
			var body publicErrorBody
			require.NoError(t, json.Unmarshal(readyAfter.Body.Bytes(), &body))
			assert.Equal(t, "participant list limit below the scan bound", body.Error)
			assert.Contains(t, logged.String(), tc.wantLoggedText)
		})
	}
}

// TestActiveContractsAsksForOneAboveTheScanBound pins the limit query parameter: the participant
// stops one contract past the scan bound.
func TestActiveContractsAsksForOneAboveTheScanBound(t *testing.T) {
	var requestedLimits []string
	upstream, _ := newFakeJSONAPI(t, func(w http.ResponseWriter, r *http.Request) {
		_, _ = io.Copy(io.Discard, r.Body)
		requestedLimits = append(requestedLimits, r.URL.Query()["limit"]...)
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte("[]"))
	})
	client := newTestHTTPACSClient(upstream.URL, nil)
	_, err := client.ActiveContracts(t.Context(), managerQuery())
	require.NoError(t, err)
	assert.Equal(t, []string{strconv.Itoa(maxScannedContractsPerQuery + 1)}, requestedLimits)
}

func TestFlowRolesNameTheGuardianGovernanceReplayNodeTemplate(t *testing.T) {
	b := newBaseFixtures(tokenConfigLockUnlock)
	srv := newFlowTestServer(t, flowFixtures{
		tailNttManager:                   jsonArray(b.managerJSON()),
		tailCoreState:                    jsonArray(b.coreStateJSON()),
		tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
		tailLockedLedger:                 jsonArray(b.ledgerJSON(nil)),
		tailCoinFactory:                  jsonArray(b.factoryJSON()),
	})
	recorder := requestFlow(t, srv, "release", "manager="+b.managerAddr+"&digest="+b.digest)
	require.Equal(t, http.StatusOK, recorder.Code, recorder.Body.String())
	assert.Contains(t, rolesOf(decodeFlowResponse(t, recorder).Disclosures), "covering GuardianGovernanceReplayNode")

	registerFixtures := registerFlowFixtures(b.gg, testRegisterNextID, claimedRootsTreeRootJSON(b.gg), nttGovernanceTrieRootJSON(b.gg))
	registerFixtures[tailCoinFactory] = jsonArray(acsContractJSONWithArg("pkg:"+tailCoinFactory, "canon-factory-cid", "ZmFjdA==", "sync1", coinFactoryArg(b.gg)))
	registerServer := newFlowTestServer(t, registerFixtures)
	registerRecorder := requestFlow(t, registerServer, "register", testBurnMintRegisterQuery()+"&gg="+url.QueryEscape(b.gg)+"&by-vaa=true&vaa-digest="+testRegistrationVAADigestHex)
	require.Equal(t, http.StatusOK, registerRecorder.Code, registerRecorder.Body.String())
	registerRoles := rolesOf(decodeFlowResponse(t, registerRecorder).Disclosures)
	assert.Contains(t, registerRoles, "covering claimed-roots GuardianGovernanceReplayNode")
	assert.Contains(t, registerRoles, "covering NTT governance GuardianGovernanceReplayNode")
}

func TestParseReportedParticipantListLimit(t *testing.T) {
	cases := []struct {
		name      string
		body      string
		wantLimit int64
		wantFound bool
	}{
		{"Canton 413 body", participantListLimitResponse(1025, 1024), 1024, true},
		{"limit at the scan bound", participantListLimitResponse(100001, 100000), 100000, true},
		{"limit zero", participantListLimitResponse(1, 0), 0, true},
		{"no limit in the body", `{"code":"FAKE_UPSTREAM_STATUS"}`, 0, false},
		{"empty body", ``, 0, false},
		{"limit above int64", `is greater than the node limit (99999999999999999999).`, 0, false},
		{"limit with a sign", `is greater than the node limit (-5).`, 0, false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			gotLimit, gotFound := parseReportedParticipantListLimit([]byte(tc.body))
			assert.Equal(t, tc.wantFound, gotFound)
			assert.Equal(t, tc.wantLimit, gotLimit)
		})
	}
}

func TestParticipantListLimitCheckKeepsTheLowestReport(t *testing.T) {
	check := newParticipantListLimitCheck(minParticipantListLimit)
	require.NoError(t, check.checkListLimit())
	check.recordReportedLimit(minParticipantListLimit)
	require.NoError(t, check.checkListLimit())
	check.recordReportedLimit(1024)
	require.ErrorIs(t, check.checkListLimit(), errParticipantListLimitBelowScanBound)
	check.recordReportedLimit(minParticipantListLimit)
	require.ErrorIs(t, check.checkListLimit(), errParticipantListLimitBelowScanBound, "a later higher report keeps the lowest")
	require.ErrorIs(t, newParticipantListLimitCheck(1024).checkListLimit(), errParticipantListLimitBelowScanBound)
	assert.Panics(t, func() { check.recordReportedLimit(-1) })
}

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

// TestNamedPreapprovalStatusesAreTheSameInEachFlow: in each of the four flows, a named contract of
// another template or owner gives the same 200 body, with the role in missing, as an unknown id.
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
		bodyOf := func(t *testing.T, namedContract string) string {
			srv := newFlowTestServer(t, fixturesOf(flow.b))
			recorder := requestFlow(t, srv, flow.flow, flow.query+"&preapproval="+namedContract)
			require.Equal(t, http.StatusOK, recorder.Code, recorder.Body.String())
			response := decodeFlowResponse(t, recorder)
			assert.Contains(t, missingRolesOf(response.Missing), flow.role)
			assert.NotContains(t, rolesOf(response.Disclosures), flow.role)
			return recorder.Body.String()
		}
		for _, namedContract := range []struct{ name, contractID string }{
			{"another owner", flow.otherOwnerCid},
			{"another template", coinContract},
		} {
			t.Run(flow.flow+": "+namedContract.name+" reads as a contract the readers cannot see", func(t *testing.T) {
				assert.Equal(t, bodyOf(t, unknownContract), bodyOf(t, namedContract.contractID))
			})
		}
	}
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
