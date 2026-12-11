package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"slices"
	"sort"
	"strings"
)

// ---------------------------------------------------------------------------
// Per-flow disclosure sets
// ---------------------------------------------------------------------------
//
// /v1/flows/{flow} assembles one NTT flow's disclosure set natively in Go, selecting over
// decoded createArgument payloads. Each set is derived from its choice body in
// canton/ntt/daml/Wormhole/Ntt/Manager.daml: the set holds exactly the contracts the choice
// fetches that a non-stakeholder submitter cannot see. Update the flow's assembler when a
// choice body gains or loses a fetch.

// Template tails this handler fetches. Each is a key of flowTemplateByTail.
const (
	tailNttManager                   = "Wormhole.Ntt.Manager:NttManager"
	tailLockedLedger                 = "Wormhole.Ntt.Ledger:LockedLedger"
	tailDepositPreapproval           = "Wormhole.Ntt.Deposit:DepositPreapproval"
	tailNttGovernance                = "Wormhole.Ntt.Governance:NttGovernance"
	tailCoreState                    = "Wormhole.Core.State:CoreState"
	tailEmitter                      = "Wormhole.Core.State:Emitter"
	tailEmitterRegistry              = "Wormhole.Core.State:EmitterRegistry"
	tailReplayRootRegistry           = "Wormhole.Core.State:ReplayRootRegistry"
	tailGuardianGovernanceReplayNode = "Wormhole.Core.Replay:GuardianGovernanceReplayNode"
	tailCoinFactory                  = "Token.CIP0056.CoinFactory:CoinFactory"
	tailCoin                         = "Token.CIP0056.Coin:Coin"
	tailTransferPreapproval          = "Token.CIP0056.CoinTransfer:TransferPreapproval"
	tailAmulet                       = "Splice.Amulet:Amulet"
)

// Role labels: one per set member, served to clients on each disclosure entry.
const (
	roleNttManager                                        = "NttManager"
	roleCoreState                                         = "CoreState"
	roleCoveringGuardianGovernanceReplayNode              = "covering GuardianGovernanceReplayNode"
	roleLockedLedger                                      = "LockedLedger"
	roleCommittedTransferFactory                          = "committed TransferFactory"
	roleCommittedCanonicalCoinFactory                     = "committed canonical CoinFactory"
	roleRecipientTransferPreapproval                      = "recipient TransferPreapproval"
	roleCustodianTransferPreapproval                      = "custodian TransferPreapproval"
	roleNewCustodianTransferPreapproval                   = "new custodian TransferPreapproval"
	roleDepositPreapproval                                = "DepositPreapproval"
	roleTransceiverEmitter                                = "transceiver Emitter"
	roleNttGovernance                                     = "NttGovernance"
	roleEmitterRegistry                                   = "EmitterRegistry"
	roleReplayRootRegistry                                = "ReplayRootRegistry"
	roleCanonicalCoinFactory                              = "canonical CoinFactory"
	roleCoveringClaimedRootsGuardianGovernanceReplayNode  = "covering claimed-roots GuardianGovernanceReplayNode"
	roleCoveringNttGovernanceGuardianGovernanceReplayNode = "covering NTT governance GuardianGovernanceReplayNode"
)

// NttTokenConfig's two constructors, decoded as plain strings.
const (
	tokenConfigLockUnlock = "LockUnlock"
	tokenConfigBurnMint   = "BurnMint"
)

// NttFactory's two variant tags.
const (
	factoryTagTransfer = "TransferFactoryCid"
	factoryTagBurnMint = "BurnMintFactoryCid"
)

// reasonNotVisible is every "missing" entry's reason: no reader party is a stakeholder of that
// contract, so the client must supply it.
const reasonNotVisible = "no matching contract visible to the reader parties"

// --- Decode shapes: the prefix "da" marks a template's Daml-JSON createArgument payload ---

// daInstrumentId decodes Splice.Api.Token.HoldingV1.InstrumentId.
type daInstrumentId struct {
	Admin partyID `json:"admin"`
	Id    string  `json:"id"`
}

// daNttFactory decodes NttFactory's variant encoding: {"tag": "...Cid", "value": "<contractId>"}.
type daNttFactory struct {
	Tag   string `json:"tag"`
	Value string `json:"value"`
}

type daNttManager struct {
	Admin                partyID                `json:"admin"`
	GuardianGovernance   partyID                `json:"guardianGovernance"`
	NttCustody           partyID                `json:"nttCustody"`
	ReserveCustodian     partyID                `json:"reserveCustodian"`
	Namespace            string                 `json:"namespace"`
	ManagerAddress       nttManagerAddressValue `json:"managerAddress"`
	ChainId              json.Number            `json:"chainId"`
	ManagerID            json.Number            `json:"managerId"`
	TransceiverEmitterId json.Number            `json:"transceiverEmitterId"`
	InstrumentId         daInstrumentId         `json:"instrumentId"`
	TokenConfig          string                 `json:"tokenConfig"`
	TokenDecimals        json.Number            `json:"tokenDecimals"`
	Factory              daNttFactory           `json:"factory"`
	Paused               bool                   `json:"paused"`
	ConfigEpoch          json.Number            `json:"configEpoch"`
	PendingAdmin         *partyID               `json:"pendingAdmin"`
}

type daLockedLedger struct {
	ManagerAddress     nttManagerAddressValue `json:"managerAddress"`
	CustodyHoldingCids []string               `json:"custodyHoldingCids"`
}

type daGuardianGovernanceReplayNode struct {
	GuardianGovernance partyID                 `json:"guardianGovernance"`
	Namespace          string                  `json:"namespace"`
	Prefix             digestNibblePrefixValue `json:"prefix"`
}

// daGuardianAnchor decodes the guardianGovernance field shared by CoreState, NttGovernance,
// EmitterRegistry, and ReplayRootRegistry.
type daGuardianAnchor struct {
	GuardianGovernance partyID `json:"guardianGovernance"`
}

// daNttGovernance decodes the NttGovernance fields the register flow reads.
type daNttGovernance struct {
	GuardianGovernance partyID                        `json:"guardianGovernance"`
	NextID             json.Number                    `json:"nextId"`
	RootIdentity       nttGovernanceRootIdentityValue `json:"rootIdentity"`
}

// nttGovernanceReplayNamespacePrefix is Daml Wormhole.Ntt.Governance.nttGovernanceReplayNamespacePrefix.
const nttGovernanceReplayNamespacePrefix = "ntt-governance:"

// nttGovernanceReplayNamespaceFor is Daml Wormhole.Ntt.Governance.nttGovernanceReplayNamespaceFor.
func nttGovernanceReplayNamespaceFor(rootIdentity nttGovernanceRootIdentityValue) string {
	return nttGovernanceReplayNamespacePrefix + rootIdentity.nttGovernanceRootIdentityHexText
}

// guardianAnchored is a decode shape with a guardianGovernance field.
type guardianAnchored interface {
	guardianGovernanceParty() partyID
}

func (anchor daGuardianAnchor) guardianGovernanceParty() partyID { return anchor.GuardianGovernance }
func (governance daNttGovernance) guardianGovernanceParty() partyID {
	return governance.GuardianGovernance
}

type daEmitter struct {
	Owner     partyID     `json:"owner"`
	EmitterId json.Number `json:"emitterId"`
}

// daPreapproval decodes both DepositPreapproval and TransferPreapproval: identical shape.
type daPreapproval struct {
	Owner        partyID        `json:"owner"`
	InstrumentId daInstrumentId `json:"instrumentId"`
}

type daCoinFactory struct {
	Admin partyID `json:"admin"`
}

// --- Wire response ---

// flowDisclosureEntry is one served, role-labeled contract, over the wire.
//
// CreateArgument is the contract's createArgument as the participant's JSON Ledger API returned
// it (verbose, with field labels), passed through as raw JSON. It is absent when the upstream
// read returned none.
type flowDisclosureEntry struct {
	Role             string          `json:"role"`
	TemplateID       string          `json:"templateId"`
	ContractID       string          `json:"contractId"`
	CreatedEventBlob string          `json:"createdEventBlob"`
	SynchronizerID   string          `json:"synchronizerId,omitempty"`
	CreateArgument   json.RawMessage `json:"createArgument,omitempty"`
}

// flowMissingEntry names a set member no reader party can see; the client supplies it.
type flowMissingEntry struct {
	Role   string `json:"role"`
	Reason string `json:"reason"`
}

type flowResponse struct {
	Flow        string                `json:"flow"`
	Disclosures []flowDisclosureEntry `json:"disclosures"`
	Missing     []flowMissingEntry    `json:"missing"`
	// Register only: the replay namespace and managerId the registration claims at this offset.
	ClaimNamespace string        `json:"claimNamespace,omitempty"`
	ManagerID      *nttManagerID `json:"managerId,omitempty"`
}

func discloseAs(role string, entry acsEntry) flowDisclosureEntry {
	return flowDisclosureEntry{
		Role:             role,
		TemplateID:       entry.TemplateID,
		ContractID:       entry.ContractID,
		CreatedEventBlob: entry.CreatedEventBlob,
		SynchronizerID:   entry.SynchronizerID,
		CreateArgument:   servedCreateArgument(entry.CreateArgument),
	}
}

// servedCreateArgument returns createArgument unchanged, or nil for an absent or null value, so
// the entry omits the field.
func servedCreateArgument(createArgument json.RawMessage) json.RawMessage {
	trimmed := bytes.TrimSpace(createArgument)
	if len(trimmed) == 0 || bytes.Equal(trimmed, []byte("null")) {
		return nil
	}
	return createArgument
}

func missingEntry(role string) flowMissingEntry {
	return flowMissingEntry{Role: role, Reason: reasonNotVisible}
}

// --- flowError: an error that names its own HTTP status ---

// flowError pairs an HTTP status with a message, so each selector names the exact status its
// violation deserves: 400 for a bad param, 404 for an unresolvable manager, 409 for a mode or
// ambiguity conflict, 500 for a uniqueness invariant the ledger's own data violated.
type flowError struct {
	status int
	msg    string
	cause  error // nil, or the upstream error behind a 5xx
}

func (flowErr *flowError) Error() string { return flowErr.msg }

func (flowErr *flowError) Unwrap() error { return flowErr.cause }

func newFlowError(status int, format string, args ...any) error {
	return &flowError{status: status, msg: "disclosure-service: " + fmt.Sprintf(format, args...)}
}

// errFlowListReadOverCapacity marks a flow list read that reached a bound. The client can name its
// preapproval by contract id (the preapproval parameter) to skip that list read.
var errFlowListReadOverCapacity = errors.New("disclosure-service: over_capacity: a flow list read reached a bound")

// isFlowListReadBoundError reports a list read that stopped at the participant list limit (413),
// the scan bound, the response byte limit or the match cap.
func isFlowListReadBoundError(err error) bool {
	return isUpstreamReadBoundError(err) || errors.Is(err, errMatchCapExceeded)
}

// flowListBoundAsOverCapacity turns a list read bound into a 503 over_capacity; it keeps every other error.
func flowListBoundAsOverCapacity(err error) error {
	if !isFlowListReadBoundError(err) {
		return err
	}
	return &flowError{status: http.StatusServiceUnavailable, msg: err.Error(), cause: errors.Join(errFlowListReadOverCapacity, err)}
}

// --- Generic decode + match helpers (pure once entries are in hand) ---

// decodedEntry pairs one ACS entry with its decoded createArgument.
type decodedEntry[T any] struct {
	entry acsEntry
	value T
}

// matchOne counts and returns the first entry satisfying pred.
func matchOne[T any](entries []decodedEntry[T], pred func(decodedEntry[T]) bool) (decodedEntry[T], int) {
	var match decodedEntry[T]
	count := 0
	for _, entry := range entries {
		if pred(entry) {
			count++
			if count == 1 {
				match = entry
			}
		}
	}
	return match, count
}

// exactlyOne requires exactly one match; both zero and multiple matches are the same class of
// invariant violation for a selection-critical role.
func exactlyOne[T any](entries []decodedEntry[T], label string, pred func(decodedEntry[T]) bool) (decodedEntry[T], error) {
	match, matchCount := matchOne(entries, pred)
	if matchCount != 1 {
		return decodedEntry[T]{}, newFlowError(http.StatusInternalServerError, "found %d %s, expected exactly 1", matchCount, label)
	}
	return match, nil
}

// exactFieldMatch requires the createArgument field at fieldPath to equal wantValue.
func exactFieldMatch(wantValue string, fieldPath ...string) createArgumentFieldMatch {
	return createArgumentFieldMatch{fieldPath: fieldPath, wantValues: []string{wantValue}}
}

// partyFieldMatch requires the party field at fieldPath to equal wantParty.
func partyFieldMatch(wantParty partyID, fieldPath ...string) createArgumentFieldMatch {
	return exactFieldMatch(string(wantParty), fieldPath...)
}

// hexFieldMatch is exactFieldMatch with both sides lowercased.
func hexFieldMatch(wantHex string, fieldPath ...string) createArgumentFieldMatch {
	return createArgumentFieldMatch{fieldPath: fieldPath, wantValues: []string{wantHex}, compareHex: true}
}

// replayTrieKey is a 64-hex-character key of a replay trie: a VAA digest or a claimed-root digest.
type replayTrieKey interface {
	replayTrieKeyHex() string
}

func (digest vaaDigestHex) replayTrieKeyHex() string         { return digest.vaaDigestHexText }
func (digest claimedRootDigestHex) replayTrieKeyHex() string { return digest.claimedRootDigestHexText }

// flowQuery builds a query for tail at offset, capped at maxMatchingContractsPerQuery.
func (srv *server) flowQuery(tail string, offset int64, fieldMatches ...createArgumentFieldMatch) (activeContractsQuery, error) {
	template, ok := flowTemplateByTail[tail]
	if !ok {
		return activeContractsQuery{}, newFlowError(http.StatusInternalServerError, "template %q is not a flow template", tail)
	}
	return activeContractsQuery{
		readerParties:  srv.readersFor(tail),
		template:       template,
		activeAtOffset: offset,
		fieldMatches:   fieldMatches,
		maxMatches:     maxMatchingContractsPerQuery,
	}, nil
}

// fetchDecoded runs flowQuery(tail, offset, fieldMatches...) and decodes each createArgument into T.
func fetchDecoded[T any](ctx context.Context, srv *server, tail string, offset int64, fieldMatches ...createArgumentFieldMatch) ([]decodedEntry[T], error) {
	query, err := srv.flowQuery(tail, offset, fieldMatches...)
	if err != nil {
		return nil, err
	}
	return fetchDecodedQuery[T](ctx, srv, query)
}

func fetchDecodedQuery[T any](ctx context.Context, srv *server, query activeContractsQuery) ([]decodedEntry[T], error) {
	entries, err := srv.fetchEntries(ctx, query)
	if err != nil {
		return nil, err
	}
	out := make([]decodedEntry[T], 0, len(entries))
	for _, entry := range entries {
		var decodedValue T
		if err := json.Unmarshal(entry.CreateArgument, &decodedValue); err != nil {
			return nil, newFlowError(http.StatusInternalServerError, "decode %s createArgument for contract %s: %v", query.template, entry.ContractID, err)
		}
		out = append(out, decodedEntry[T]{entry: entry, value: decodedValue})
	}
	return out, nil
}

// fetchEntries runs query and checks each returned template id.
func (srv *server) fetchEntries(ctx context.Context, query activeContractsQuery) ([]acsEntry, error) {
	entries, err := srv.acs.ActiveContracts(ctx, query)
	if err != nil {
		return nil, &flowError{status: upstreamErrorStatus(err), msg: fmt.Sprintf("disclosure-service: query %s: %v", query.template, err), cause: err}
	}
	if len(entries) > query.maxMatches {
		return nil, newFlowError(http.StatusBadGateway, "query %s: %d contracts, cap %d", query.template, len(entries), query.maxMatches)
	}
	for _, entry := range entries {
		if err := checkUpstreamTemplate(query.template, entry.PackageName, entry.TemplateID); err != nil {
			return nil, newFlowError(http.StatusBadGateway, "query %s: %v", query.template, err)
		}
	}
	return entries, nil
}

// reserveCustodianFor mirrors Manager.daml's reserveCustodianFor: nttCustody while gg holds the
// admin role, else admin.
func reserveCustodianFor(guardianGovernance, nttCustody, admin partyID) partyID {
	if admin == guardianGovernance {
		return nttCustody
	}
	return admin
}

// checkReserveCustodianFollowsAdmin mirrors the NttManager template's ensure clause.
func checkReserveCustodianFollowsAdmin(manager daNttManager) error {
	if manager.NttCustody == "" {
		return newFlowError(http.StatusInternalServerError, "NttManager %s has no nttCustody: the contract is not of a supported ntt version", manager.ManagerAddress)
	}
	if manager.ReserveCustodian == "" {
		return newFlowError(http.StatusInternalServerError, "NttManager %s has no reserveCustodian: the contract is not of a supported ntt version", manager.ManagerAddress)
	}
	if want := reserveCustodianFor(manager.GuardianGovernance, manager.NttCustody, manager.Admin); manager.ReserveCustodian != want {
		return newFlowError(http.StatusInternalServerError, "NttManager %s reserveCustodian is %s, expected %s", manager.ManagerAddress, manager.ReserveCustodian, want)
	}
	if manager.ReserveCustodian == manager.GuardianGovernance {
		return newFlowError(http.StatusInternalServerError, "NttManager %s reserveCustodian is guardianGovernance", manager.ManagerAddress)
	}
	if manager.Admin == manager.NttCustody {
		return newFlowError(http.StatusInternalServerError, "NttManager %s admin is nttCustody", manager.ManagerAddress)
	}
	if manager.NttCustody == manager.GuardianGovernance {
		return newFlowError(http.StatusInternalServerError, "NttManager %s nttCustody is guardianGovernance", manager.ManagerAddress)
	}
	return nil
}

// --- Role selectors: one per set member ---

// findManager returns the NttManager whose managerAddress equals manager (already normalized:
// lowercase, 64 hex chars). Zero matches is a 404: the client named an unknown deployment. Two
// or more is a 500: managerAddress is meant to be unique per deployment.
func findManager(entries []decodedEntry[daNttManager], manager managerAddressHex) (decodedEntry[daNttManager], error) {
	match, matchCount := matchOne(entries, func(entry decodedEntry[daNttManager]) bool {
		return entry.value.ManagerAddress.nttManagerAddressHexText == manager.managerAddressHexText
	})
	switch {
	case matchCount == 0:
		return decodedEntry[daNttManager]{}, newFlowError(http.StatusNotFound, "no NttManager found for managerAddress %s", manager)
	case matchCount > 1:
		return decodedEntry[daNttManager]{}, newFlowError(http.StatusInternalServerError, "%d NttManager contracts found for managerAddress %s, expected exactly 1", matchCount, manager)
	default:
		return match, nil
	}
}

// findGuardianAnchor selects the entry whose guardianGovernance equals gg. When gg is empty
// (the register flow's optional param), it instead requires the fetched set to hold exactly one
// entry; an ambiguous set without gg is a 409, because the client resolves it by supplying gg.
func findGuardianAnchor[T guardianAnchored](entries []decodedEntry[T], guardianGovernance partyID, label string) (decodedEntry[T], error) {
	if guardianGovernance != "" {
		match, matchCount := matchOne(entries, func(entry decodedEntry[T]) bool {
			return entry.value.guardianGovernanceParty() == guardianGovernance
		})
		switch {
		case matchCount == 1:
			return match, nil
		case matchCount == 0:
			return decodedEntry[T]{}, newFlowError(http.StatusNotFound, "no %s for gg %s", label, guardianGovernance)
		default:
			return decodedEntry[T]{}, newFlowError(http.StatusInternalServerError, "found %d %s for gg %s, expected exactly 1", matchCount, label, guardianGovernance)
		}
	}
	match, matchCount := matchOne(entries, func(decodedEntry[T]) bool { return true })
	switch {
	case matchCount == 1:
		return match, nil
	case matchCount == 0:
		return decodedEntry[T]{}, newFlowError(http.StatusInternalServerError, "found 0 %s, expected exactly 1", label)
	default:
		return decodedEntry[T]{}, newFlowError(http.StatusConflict, "found %d %s and no gg param to disambiguate", matchCount, label)
	}
}

// checkGuardianGovernanceReplayNodeCovers requires node to be the node of the namespace trie of gg whose prefix covers key.
func checkGuardianGovernanceReplayNodeCovers(node daGuardianGovernanceReplayNode, guardianGovernance partyID, namespace string, key replayTrieKey) error {
	keyHex := key.replayTrieKeyHex()
	if len(keyHex) != 64 {
		panic(fmt.Sprintf("disclosure-service: replay trie key has %d characters, expected 64", len(keyHex)))
	}
	if node.GuardianGovernance != guardianGovernance {
		return fmt.Errorf("GuardianGovernanceReplayNode guardianGovernance is %s, expected %s", node.GuardianGovernance, guardianGovernance)
	}
	if node.Namespace != namespace {
		return fmt.Errorf("GuardianGovernanceReplayNode namespace is %q, expected %q", node.Namespace, namespace)
	}
	if !strings.HasPrefix(keyHex, node.Prefix.digestNibblePrefixHexText) {
		return fmt.Errorf("GuardianGovernanceReplayNode prefix %q does not cover %s", node.Prefix.digestNibblePrefixHexText, keyHex)
	}
	return nil
}

// checkGuardianAnchorIs requires the guardianGovernance of a core singleton to be gg.
func checkGuardianAnchorIs(anchor daGuardianAnchor, guardianGovernance partyID) error {
	if guardianGovernance == "" {
		panic("disclosure-service: core singleton check without a guardianGovernance party")
	}
	if anchor.GuardianGovernance != guardianGovernance {
		return fmt.Errorf("guardianGovernance is %s, expected %s", anchor.GuardianGovernance, guardianGovernance)
	}
	return nil
}

func findLockedLedger(entries []decodedEntry[daLockedLedger], manager managerAddressHex) (decodedEntry[daLockedLedger], error) {
	return exactlyOne(entries, roleLockedLedger, func(entry decodedEntry[daLockedLedger]) bool {
		return entry.value.ManagerAddress.nttManagerAddressHexText == manager.managerAddressHexText
	})
}

// findTransceiverEmitter matches emitterId (Int, decoded via json.Number since the JSON API may
// emit either a number or a numeric string) and owner.
func findTransceiverEmitter(entries []decodedEntry[daEmitter], emitterID json.Number, owner partyID) (decodedEntry[daEmitter], error) {
	want, err := emitterID.Int64()
	if err != nil {
		return decodedEntry[daEmitter]{}, newFlowError(http.StatusInternalServerError, "manager transceiverEmitterId %q is not an integer: %v", emitterID, err)
	}
	return exactlyOne(entries, roleTransceiverEmitter, func(entry decodedEntry[daEmitter]) bool {
		got, err := entry.value.EmitterId.Int64()
		return err == nil && got == want && entry.value.Owner == owner
	})
}

// checkCoinFactoryAdminIsGuardianGovernance mirrors requireCanonicalFactory's admin check.
func checkCoinFactoryAdminIsGuardianGovernance(factory decodedEntry[daCoinFactory], guardianGovernance partyID) error {
	if partyID(factory.value.Admin) != guardianGovernance {
		return newFlowError(http.StatusInternalServerError, "committed CoinFactory %s has admin %s, expected guardianGovernance %s", factory.entry.ContractID, factory.value.Admin, guardianGovernance)
	}
	return nil
}

func findCanonicalCoinFactory(entries []decodedEntry[daCoinFactory], guardianGovernance partyID) (decodedEntry[daCoinFactory], error) {
	return exactlyOne(entries, roleCanonicalCoinFactory, func(entry decodedEntry[daCoinFactory]) bool {
		return partyID(entry.value.Admin) == guardianGovernance
	})
}

// requireFactoryTag checks factory's variant tag against wantTag, mirroring
// requireTransferFactoryCid/requireBurnMintFactoryCid: the committed factory's type must match
// the flow's mode.
func requireFactoryTag(factory daNttFactory, wantTag string) error {
	if factory.Tag != wantTag {
		return newFlowError(http.StatusConflict, "committed factory is %q, this flow requires %q", factory.Tag, wantTag)
	}
	return nil
}

// requireTokenConfig checks mgr's tokenConfig against want, mirroring the Daml module's own
// per-flow mode assert (e.g. releaseDisclosures requires LockUnlock).
func requireTokenConfig(manager daNttManager, want, flow string) error {
	if manager.TokenConfig != want {
		return newFlowError(http.StatusConflict, "flow %s requires a %s deployment, this deployment is %s", flow, want, manager.TokenConfig)
	}
	return nil
}

// findPreapproval matches owner and instrumentId, serving both DepositPreapproval and
// TransferPreapproval (identical decode shape). Zero matches reports !found, and the caller
// decides whether that is selection-critical (DepositPreapproval) or a "missing" entry
// (TransferPreapproval). Two or more is always a 500: ambiguous which contract applies.
func findPreapproval(entries []decodedEntry[daPreapproval], owner partyID, instrumentID daInstrumentId, label string) (decodedEntry[daPreapproval], bool, error) {
	match, matchCount := matchOne(entries, func(entry decodedEntry[daPreapproval]) bool {
		return partyID(entry.value.Owner) == owner && entry.value.InstrumentId == instrumentID
	})
	switch {
	case matchCount == 0:
		return decodedEntry[daPreapproval]{}, false, nil
	case matchCount > 1:
		return decodedEntry[daPreapproval]{}, false, newFlowError(http.StatusInternalServerError, "%d %s contracts found for owner %s, expected at most 1", matchCount, label, owner)
	default:
		return match, true, nil
	}
}

// pendingAdminIsGuardianGovernance mirrors AcceptAdminTransferByVaa's pendingAdmin assert.
func pendingAdminIsGuardianGovernance(manager daNttManager) bool {
	return manager.PendingAdmin != nil && *manager.PendingAdmin == manager.GuardianGovernance
}

// --- Fetch wrappers: one upstream query plus the matching selector ---

func (srv *server) fetchManager(ctx context.Context, manager managerAddressHex, offset int64) (decodedEntry[daNttManager], error) {
	entries, err := fetchDecoded[daNttManager](ctx, srv, tailNttManager, offset, hexFieldMatch(manager.managerAddressHexText, "managerAddress", "value"))
	if err != nil {
		return decodedEntry[daNttManager]{}, err
	}
	managerContract, err := findManager(entries, manager)
	if err != nil {
		return decodedEntry[daNttManager]{}, err
	}
	if err := checkReserveCustodianFollowsAdmin(managerContract.value); err != nil {
		return decodedEntry[daNttManager]{}, err
	}
	return managerContract, nil
}

// fetchGuardianAnchored filters on guardianGovernance when gg is set.
func fetchGuardianAnchored[T guardianAnchored](ctx context.Context, srv *server, tail string, guardianGovernance partyID, label string, offset int64) (decodedEntry[T], error) {
	var fieldMatches []createArgumentFieldMatch
	if guardianGovernance != "" {
		fieldMatches = append(fieldMatches, partyFieldMatch(guardianGovernance, "guardianGovernance"))
	}
	entries, err := fetchDecoded[T](ctx, srv, tail, offset, fieldMatches...)
	if err != nil {
		return decodedEntry[T]{}, err
	}
	return findGuardianAnchor(entries, guardianGovernance, label)
}

// fetchCoreContract tries the core disclosure sources in order and serves the first answer that
// passes fetchCoreContractFromSource. 404 only when every source answered 404; else 503.
//
// SECURITY: each source is untrusted; the participant read is the source of each served field.
func fetchCoreContract[T any](ctx context.Context, srv *server, lookup coreContractLookup, checkRequestedKey func(T) error) (decodedEntry[T], error) {
	if srv.coreDisclosure == nil {
		return decodedEntry[T]{}, newFlowError(http.StatusInternalServerError, "no core disclosure client for %s", lookup.role)
	}
	if err := checkCoreContractLookupIsWellFormed(lookup); err != nil {
		return decodedEntry[T]{}, newFlowError(http.StatusBadRequest, "core lookup %s (%s) is malformed: %v", lookup.routePath, lookup.role, err)
	}
	sourceBaseURLs := srv.coreDisclosure.sourceBaseURLs
	if len(sourceBaseURLs) < minCoreDisclosureSources || len(sourceBaseURLs) > maxCoreDisclosureSources {
		panic(fmt.Sprintf("disclosure-service: %d core disclosure sources, expected %d to %d", len(sourceBaseURLs), minCoreDisclosureSources, maxCoreDisclosureSources))
	}
	totalDeadline := srv.coreDisclosure.totalDeadline
	if totalDeadline <= 0 || totalDeadline > coreDisclosureTotalDeadline {
		panic(fmt.Sprintf("disclosure-service: core disclosure total deadline %s, expected above 0 and at most %s", totalDeadline, coreDisclosureTotalDeadline))
	}
	lookupCtx, cancel := context.WithTimeout(ctx, totalDeadline)
	defer cancel()

	sourceFailures := make([]error, 0, len(sourceBaseURLs))
	for sourceIndex, sourceBaseURL := range sourceBaseURLs {
		sourceLabel := fmt.Sprintf("source %d of %d", sourceIndex+1, len(sourceBaseURLs))
		if lookupCtx.Err() != nil {
			sourceFailures = append(sourceFailures, fmt.Errorf("%s: not tried: %w", sourceLabel, errors.Join(errCoreDisclosureTimeout, lookupCtx.Err())))
			continue
		}
		fetched, err := fetchCoreContractFromSource(lookupCtx, srv, sourceBaseURL, lookup, checkRequestedKey)
		if err == nil {
			return fetched, nil
		}
		sourceFailures = append(sourceFailures, fmt.Errorf("%s: %w", sourceLabel, err))
	}
	return decodedEntry[T]{}, coreDisclosureSourcesFailedError(lookup, sourceFailures)
}

// coreDisclosureSourcesFailedError is 404 when every source answered 404, else 503 with each source's cause.
func coreDisclosureSourcesFailedError(lookup coreContractLookup, sourceFailures []error) error {
	if len(sourceFailures) < minCoreDisclosureSources || len(sourceFailures) > maxCoreDisclosureSources {
		panic(fmt.Sprintf("disclosure-service: %d core source failures, expected %d to %d", len(sourceFailures), minCoreDisclosureSources, maxCoreDisclosureSources))
	}
	everySourceAnsweredNotFound := true
	failureTexts := make([]string, 0, len(sourceFailures))
	for _, sourceFailure := range sourceFailures {
		if sourceFailure == nil {
			panic("disclosure-service: nil core source failure")
		}
		everySourceAnsweredNotFound = everySourceAnsweredNotFound && errors.Is(sourceFailure, errCoreDisclosureNotFound)
		failureTexts = append(failureTexts, sourceFailure.Error())
	}
	if everySourceAnsweredNotFound {
		return &flowError{
			status: http.StatusNotFound,
			msg:    fmt.Sprintf("disclosure-service: %s not found: each of %d core disclosure source(s) answered 404 on %s", lookup.role, len(sourceFailures), lookup.routePath),
			cause:  errors.Join(sourceFailures...),
		}
	}
	return &flowError{
		status: http.StatusServiceUnavailable,
		msg:    fmt.Sprintf("disclosure-service: core disclosure %s (%s): no source gave a verified answer: %s", lookup.routePath, lookup.role, strings.Join(failureTexts, "; ")),
		cause:  errors.Join(append([]error{errCoreDisclosureUnavailable}, sourceFailures...)...),
	}
}

// fetchCoreContractFromSource gets the contract id of lookup from one source, then reads that
// contract by id on the participant. It serves the participant's copy after it checks the
// template, the synchronizer and checkRequestedKey against the source answer.
func fetchCoreContractFromSource[T any](ctx context.Context, srv *server, sourceBaseURL *url.URL, lookup coreContractLookup, checkRequestedKey func(T) error) (decodedEntry[T], error) {
	disclosure, err := srv.coreDisclosure.lookupCoreContract(ctx, sourceBaseURL, lookup)
	if err != nil {
		return decodedEntry[T]{}, err
	}
	entry, found, err := srv.acs.ActiveContractByID(ctx, srv.readersFor(lookup.templateTail), disclosure.contractID)
	if err != nil {
		return decodedEntry[T]{}, &flowError{status: upstreamErrorStatus(err), msg: fmt.Sprintf("disclosure-service: read %s %s: %v", lookup.role, disclosure.contractID, err), cause: err}
	}
	if !found {
		return decodedEntry[T]{}, coreDisclosureFlowError(http.StatusServiceUnavailable, errCoreContractNotActive, lookup, fmt.Errorf("contract %s is not active for the reader parties", disclosure.contractID))
	}
	rejectAnswer := func(detail error) error {
		return coreDisclosureFlowError(http.StatusBadGateway, errCoreDisclosureAnswerRejected, lookup, fmt.Errorf("contract %s: %w", disclosure.contractID, detail))
	}
	if contractID(entry.ContractID) != disclosure.contractID {
		return decodedEntry[T]{}, newFlowError(http.StatusBadGateway, "read %s %s returned contract %s", lookup.role, disclosure.contractID, entry.ContractID)
	}
	if err := checkUpstreamTemplate(flowTemplateByTail[lookup.templateTail], entry.PackageName, entry.TemplateID); err != nil {
		return decodedEntry[T]{}, rejectAnswer(err)
	}
	if entry.TemplateID != disclosure.templateID.coreTemplateIDText {
		return decodedEntry[T]{}, rejectAnswer(fmt.Errorf("participant template %s, core service template %s", entry.TemplateID, disclosure.templateID.coreTemplateIDText))
	}
	if entry.SynchronizerID != disclosure.synchronizerID {
		return decodedEntry[T]{}, rejectAnswer(fmt.Errorf("participant synchronizer %q, core service synchronizer %q", entry.SynchronizerID, disclosure.synchronizerID))
	}
	var decodedValue T
	if err := json.Unmarshal(entry.CreateArgument, &decodedValue); err != nil {
		return decodedEntry[T]{}, newFlowError(http.StatusInternalServerError, "decode %s createArgument for contract %s: %v", lookup.role, entry.ContractID, err)
	}
	if err := checkRequestedKey(decodedValue); err != nil {
		return decodedEntry[T]{}, rejectAnswer(err)
	}
	return decodedEntry[T]{entry: entry, value: decodedValue}, nil
}

func (srv *server) fetchCoreSingleton(ctx context.Context, lookup coreContractLookup, guardianGovernance partyID) (decodedEntry[daGuardianAnchor], error) {
	return fetchCoreContract(ctx, srv, lookup, func(anchor daGuardianAnchor) error { return checkGuardianAnchorIs(anchor, guardianGovernance) })
}

func (srv *server) fetchCoreState(ctx context.Context, guardianGovernance partyID) (decodedEntry[daGuardianAnchor], error) {
	return srv.fetchCoreSingleton(ctx, coreStateLookup(), guardianGovernance)
}

// fetchCoveringNode reads the node of the gg namespace trie that covers digest.
func (srv *server) fetchCoveringNode(ctx context.Context, guardianGovernance partyID, namespace string, digest vaaDigestHex) (decodedEntry[daGuardianGovernanceReplayNode], error) {
	return fetchCoreContract(ctx, srv, coveringGuardianGovernanceReplayNodeLookup(guardianGovernance, namespace, digest), func(node daGuardianGovernanceReplayNode) error {
		return checkGuardianGovernanceReplayNodeCovers(node, guardianGovernance, namespace, digest)
	})
}

// fetchCoveringClaimedRootsNode reads the node of the gg claimed-roots tree that covers the (gg, claimNamespace) digest.
func (srv *server) fetchCoveringClaimedRootsNode(ctx context.Context, guardianGovernance partyID, claimNamespace replayNamespace) (decodedEntry[daGuardianGovernanceReplayNode], error) {
	pairDigest := claimedRootDigest(guardianGovernance, claimNamespace)
	return fetchCoreContract(ctx, srv, claimedRootsNodeLookup(guardianGovernance, claimNamespace), func(node daGuardianGovernanceReplayNode) error {
		return checkGuardianGovernanceReplayNodeCovers(node, guardianGovernance, claimedRootsNamespace, pairDigest)
	})
}

func (srv *server) fetchLedger(ctx context.Context, manager managerAddressHex, offset int64) (decodedEntry[daLockedLedger], error) {
	entries, err := fetchDecoded[daLockedLedger](ctx, srv, tailLockedLedger, offset, hexFieldMatch(manager.managerAddressHexText, "managerAddress", "value"))
	if err != nil {
		return decodedEntry[daLockedLedger]{}, err
	}
	return findLockedLedger(entries, manager)
}

// fetchCommittedFactory checks factory's tag against wantTag, then reads the CoinFactory that
// backs it by contract id.
func (srv *server) fetchCommittedFactory(ctx context.Context, factory daNttFactory, wantTag string) (decodedEntry[daCoinFactory], error) {
	factoryEntry, found, err := srv.fetchCommittedFactoryIfVisible(ctx, factory, wantTag)
	if err != nil {
		return decodedEntry[daCoinFactory]{}, err
	}
	if !found {
		return decodedEntry[daCoinFactory]{}, newFlowError(http.StatusInternalServerError, "no CoinFactory found for committed factory contractId %s", factory.Value)
	}
	return factoryEntry, nil
}

// fetchCommittedFactoryIfVisible reads the committed factory by contract id. found is false when
// no reader party can see it.
func (srv *server) fetchCommittedFactoryIfVisible(ctx context.Context, factory daNttFactory, wantTag string) (decodedEntry[daCoinFactory], bool, error) {
	if err := requireFactoryTag(factory, wantTag); err != nil {
		return decodedEntry[daCoinFactory]{}, false, err
	}
	factoryEntry, found, err := srv.acs.ActiveContractByID(ctx, srv.readersFor(tailCoinFactory), contractID(factory.Value))
	if err != nil {
		return decodedEntry[daCoinFactory]{}, false, newFlowError(upstreamErrorStatus(err), "read committed factory %s: %v", factory.Value, err)
	}
	if !found {
		return decodedEntry[daCoinFactory]{}, false, nil
	}
	if err := checkUpstreamTemplate(flowTemplateByTail[tailCoinFactory], factoryEntry.PackageName, factoryEntry.TemplateID); err != nil {
		return decodedEntry[daCoinFactory]{}, false, newFlowError(http.StatusInternalServerError, "committed factory %s: %v", factory.Value, err)
	}
	var coinFactory daCoinFactory
	if err := json.Unmarshal(factoryEntry.CreateArgument, &coinFactory); err != nil {
		return decodedEntry[daCoinFactory]{}, false, newFlowError(http.StatusInternalServerError, "decode committed factory %s createArgument: %v", factory.Value, err)
	}
	return decodedEntry[daCoinFactory]{entry: factoryEntry, value: coinFactory}, true, nil
}

// fetchCommittedCanonicalCoinFactory resolves a burn/mint deployment's committed factory and
// checks that gg administers it.
func (srv *server) fetchCommittedCanonicalCoinFactory(ctx context.Context, manager daNttManager, offset int64) (decodedEntry[daCoinFactory], error) {
	factoryEntry, err := srv.fetchCommittedFactory(ctx, manager.Factory, factoryTagBurnMint)
	if err != nil {
		return decodedEntry[daCoinFactory]{}, err
	}
	if err := checkCoinFactoryAdminIsGuardianGovernance(factoryEntry, partyID(manager.GuardianGovernance)); err != nil {
		return decodedEntry[daCoinFactory]{}, err
	}
	return factoryEntry, nil
}

// appendTransferPreapprovalOrMissing adds owner's TransferPreapproval for the deployment's instrument
// under role, or names role as missing when its reader parties cannot see it. A named preapproval
// is read by contract id; otherwise the service reads the TransferPreapproval list.
func (srv *server) appendTransferPreapprovalOrMissing(ctx context.Context, owner partyID, instrumentID daInstrumentId, role string, namedPreapproval *preapprovalContractID, offset int64, disclosures []flowDisclosureEntry, missing []flowMissingEntry) ([]flowDisclosureEntry, []flowMissingEntry, error) {
	preapproval, found, err := srv.fetchPreapproval(ctx, tailTransferPreapproval, owner, instrumentID, role, namedPreapproval, offset)
	if err != nil {
		return nil, nil, err
	}
	if found {
		return append(disclosures, discloseAs(role, preapproval.entry)), missing, nil
	}
	return disclosures, append(missing, missingEntry(role)), nil
}

// fetchPreapproval reads owner's preapproval of tail for instrumentID: by contract id when the
// client names it, else from the list. found is false when the reader parties see none.
func (srv *server) fetchPreapproval(ctx context.Context, tail string, owner partyID, instrumentID daInstrumentId, role string, namedPreapproval *preapprovalContractID, offset int64) (decodedEntry[daPreapproval], bool, error) {
	if namedPreapproval != nil {
		return srv.fetchNamedPreapproval(ctx, tail, *namedPreapproval, owner, instrumentID, role)
	}
	preapprovals, err := fetchDecoded[daPreapproval](ctx, srv, tail, offset, preapprovalFieldMatches(owner, instrumentID)...)
	if err != nil {
		return decodedEntry[daPreapproval]{}, false, err
	}
	return findPreapproval(preapprovals, owner, instrumentID, role)
}

// fetchNamedPreapproval reads the named contract by id, at the current ledger state (not at the
// response offset). found is true only for an active contract of tail with owner and instrumentID.
//
// SECURITY: the client names the contract; the template, owner and instrument checks select it.
// Every other contract reads as not found, the same as an unknown id: the public route must not
// tell the template, owner or activity of a contract that the reader parties can see. The read
// skips the cache for the same reason.
func (srv *server) fetchNamedPreapproval(ctx context.Context, tail string, namedPreapproval preapprovalContractID, owner partyID, instrumentID daInstrumentId, role string) (decodedEntry[daPreapproval], bool, error) {
	if tail != tailDepositPreapproval && tail != tailTransferPreapproval {
		panic(fmt.Sprintf("disclosure-service: %s is not a preapproval template", tail))
	}
	entry, found, err := srv.untrustedContractIDACS.ActiveContractByID(ctx, srv.readersFor(tail), namedPreapproval.preapprovalContractIDValue)
	if err != nil {
		return decodedEntry[daPreapproval]{}, false, &flowError{status: upstreamErrorStatus(err), msg: fmt.Sprintf("disclosure-service: read %s %s: %v", role, namedPreapproval, err), cause: err}
	}
	if !found {
		return decodedEntry[daPreapproval]{}, false, nil
	}
	if contractID(entry.ContractID) != namedPreapproval.preapprovalContractIDValue {
		return decodedEntry[daPreapproval]{}, false, newFlowError(http.StatusBadGateway, "read %s %s returned contract %s", role, namedPreapproval, entry.ContractID)
	}
	if checkUpstreamTemplate(flowTemplateByTail[tail], entry.PackageName, entry.TemplateID) != nil {
		return decodedEntry[daPreapproval]{}, false, nil
	}
	var preapproval daPreapproval
	if err := json.Unmarshal(entry.CreateArgument, &preapproval); err != nil {
		return decodedEntry[daPreapproval]{}, false, newFlowError(http.StatusInternalServerError, "decode %s %s createArgument: %v", role, namedPreapproval, err)
	}
	if preapproval.Owner != owner {
		return decodedEntry[daPreapproval]{}, false, nil
	}
	if preapproval.InstrumentId != instrumentID {
		return decodedEntry[daPreapproval]{}, false, nil
	}
	return decodedEntry[daPreapproval]{entry: entry, value: preapproval}, true, nil
}

// refuseNamedPreapproval refuses a named preapproval for a flow that reads none.
func refuseNamedPreapproval(namedPreapproval *preapprovalContractID, reason string) error {
	if namedPreapproval == nil {
		return nil
	}
	return newFlowError(http.StatusConflict, "preapproval: %s", reason)
}

// isCustodyPotHoldingTemplate reports whether pot has the package name and template of a custody holding.
func isCustodyPotHoldingTemplate(pot acsEntry) bool {
	qualifiedTemplate, isHoldingTail := custodyPotHoldingTemplateByTail[templateTail(pot.TemplateID)]
	return isHoldingTail && checkUpstreamTemplate(qualifiedTemplate, pot.PackageName, pot.TemplateID) == nil
}

// maxTrackedCustodyHoldings is Wormhole.Ntt.Ledger.maxTrackedCustodyHoldings.
const maxTrackedCustodyHoldings = 8

// roleTrackedCustodyHolding is the role of the index-th holding a LockedLedger tracks.
func roleTrackedCustodyHolding(index int) string {
	return fmt.Sprintf("tracked custody Holding %d", index)
}

// appendTrackedCustodyHoldingsOrMissing discloses each holding the LockedLedger tracks, in list
// order; one the service cannot read goes to the missing list.
func (srv *server) appendTrackedCustodyHoldingsOrMissing(ctx context.Context, ledger daLockedLedger, disclosures []flowDisclosureEntry, missing []flowMissingEntry) ([]flowDisclosureEntry, []flowMissingEntry, error) {
	if len(ledger.CustodyHoldingCids) > maxTrackedCustodyHoldings {
		return nil, nil, newFlowError(http.StatusBadGateway, "LockedLedger tracks %d custody holdings, at most %d", len(ledger.CustodyHoldingCids), maxTrackedCustodyHoldings)
	}
	for index, holdingCid := range ledger.CustodyHoldingCids {
		holding, found, err := srv.fetchPotHolding(ctx, contractID(holdingCid))
		if err != nil {
			return nil, nil, err
		}
		if found {
			disclosures = append(disclosures, discloseAs(roleTrackedCustodyHolding(index), holding))
		} else {
			missing = append(missing, missingEntry(roleTrackedCustodyHolding(index)))
		}
	}
	return disclosures, missing, nil
}

// fetchPotHolding reads a tracked custody holding (a CIP-56 Coin or a Canton Coin Amulet) by the
// contract id its LockedLedger names, at the latest ledger state; an archived holding gives a
// failed submission and a retry.
func (srv *server) fetchPotHolding(ctx context.Context, potContractID contractID) (acsEntry, bool, error) {
	pot, found, err := srv.acs.ActiveContractByID(ctx, srv.readersFor(tailCoin), potContractID)
	if err != nil {
		return acsEntry{}, false, newFlowError(upstreamErrorStatus(err), "read custody pot %s: %v", potContractID, err)
	}
	if !found {
		return acsEntry{}, false, nil
	}
	//SECURITY: the ledger names the pot; its template must be a custody holding template.
	if !isCustodyPotHoldingTemplate(pot) {
		return acsEntry{}, false, newFlowError(http.StatusBadGateway, "custody pot %s has package %q and template %s, expected a custody holding", potContractID, pot.PackageName, pot.TemplateID)
	}
	return pot, true, nil
}

// preapprovalFieldMatches selects the DepositPreapproval or TransferPreapproval of owner for instrumentID.
func preapprovalFieldMatches(owner partyID, instrumentID daInstrumentId) []createArgumentFieldMatch {
	return []createArgumentFieldMatch{
		partyFieldMatch(owner, "owner"),
		partyFieldMatch(instrumentID.Admin, "instrumentId", "admin"),
		exactFieldMatch(instrumentID.Id, "instrumentId", "id"),
	}
}

// fetchTransceiverEmitter selects the manager's transceiver Emitter, owned by gg.
func (srv *server) fetchTransceiverEmitter(ctx context.Context, manager daNttManager, offset int64) (decodedEntry[daEmitter], error) {
	emitters, err := fetchDecoded[daEmitter](ctx, srv, tailEmitter, offset,
		partyFieldMatch(manager.GuardianGovernance, "owner"),
		exactFieldMatch(manager.TransceiverEmitterId.String(), "emitterId"))
	if err != nil {
		return decodedEntry[daEmitter]{}, err
	}
	return findTransceiverEmitter(emitters, manager.TransceiverEmitterId, manager.GuardianGovernance)
}

// fetchRegistrantChosenTransferFactory reads a lock/unlock deployment's committed TransferFactory.
// found is true only for an active CoinFactory that a reader party sees.
//
// SECURITY: the registrant or the admin chooses this id (Governance.daml, Manager.daml SetFactory:
// LockUnlock checks nothing), so it is untrusted like a client-named id. Every other contract
// reads as not found, through the uncached ACS, so the response does not tell what it is.
func (srv *server) fetchRegistrantChosenTransferFactory(ctx context.Context, factory daNttFactory) (decodedEntry[daCoinFactory], bool, error) {
	if err := requireFactoryTag(factory, factoryTagTransfer); err != nil {
		return decodedEntry[daCoinFactory]{}, false, err
	}
	factoryEntry, found, err := srv.untrustedContractIDACS.ActiveContractByID(ctx, srv.readersFor(tailCoinFactory), contractID(factory.Value))
	if err != nil {
		return decodedEntry[daCoinFactory]{}, false, newFlowError(upstreamErrorStatus(err), "read committed factory %s: %v", factory.Value, err)
	}
	if !found {
		return decodedEntry[daCoinFactory]{}, false, nil
	}
	if contractID(factoryEntry.ContractID) != contractID(factory.Value) {
		return decodedEntry[daCoinFactory]{}, false, newFlowError(http.StatusBadGateway, "read committed factory %s returned contract %s", factory.Value, factoryEntry.ContractID)
	}
	if checkUpstreamTemplate(flowTemplateByTail[tailCoinFactory], factoryEntry.PackageName, factoryEntry.TemplateID) != nil {
		return decodedEntry[daCoinFactory]{}, false, nil
	}
	var coinFactory daCoinFactory
	if err := json.Unmarshal(factoryEntry.CreateArgument, &coinFactory); err != nil {
		return decodedEntry[daCoinFactory]{}, false, newFlowError(http.StatusInternalServerError, "decode committed factory %s createArgument: %v", factory.Value, err)
	}
	return decodedEntry[daCoinFactory]{entry: factoryEntry, value: coinFactory}, true, nil
}

// appendCommittedTransferFactoryOrMissing discloses a lock/unlock deployment's committed
// TransferFactory, or names it missing when no reader party sees an active CoinFactory under its
// id. A registry factory such
// as the Canton Coin factory comes from the transfer-factory API of that registry.
func (srv *server) appendCommittedTransferFactoryOrMissing(ctx context.Context, manager daNttManager, disclosures []flowDisclosureEntry, missing []flowMissingEntry) ([]flowDisclosureEntry, []flowMissingEntry, error) {
	factoryEntry, found, err := srv.fetchRegistrantChosenTransferFactory(ctx, manager.Factory)
	if err != nil {
		return nil, nil, err
	}
	if found {
		return append(disclosures, discloseAs(roleCommittedTransferFactory, factoryEntry.entry)), missing, nil
	}
	//SECURITY: a factory that a reader party administers and cannot see is a broken ledger view, not a client gap.
	if slices.Contains(srv.readersFor(tailCoinFactory), partyID(manager.InstrumentId.Admin)) {
		return nil, nil, newFlowError(http.StatusInternalServerError, "committed TransferFactory %s not visible to its admin %s", manager.Factory.Value, manager.InstrumentId.Admin)
	}
	return disclosures, append(missing, missingEntry(roleCommittedTransferFactory)), nil
}

// --- Per-flow assemblers ---

// assembleRelease mirrors releaseDisclosures.
func (srv *server) assembleRelease(ctx context.Context, request releaseRequest, offset int64) (*flowResponse, error) {
	managerContract, err := srv.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if err := requireTokenConfig(managerContract.value, tokenConfigLockUnlock, "release"); err != nil {
		return nil, err
	}
	coreState, err := srv.fetchCoreState(ctx, managerContract.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	node, err := srv.fetchCoveringNode(ctx, managerContract.value.GuardianGovernance, managerContract.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}
	ledger, err := srv.fetchLedger(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, managerContract.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleCoveringGuardianGovernanceReplayNode, node.entry),
		discloseAs(roleLockedLedger, ledger.entry),
	}
	missing := make([]flowMissingEntry, 0)

	disclosures, missing, err = srv.appendTrackedCustodyHoldingsOrMissing(ctx, ledger.value, disclosures, missing)
	if err != nil {
		return nil, err
	}

	disclosures, missing, err = srv.appendCommittedTransferFactoryOrMissing(ctx, managerContract.value, disclosures, missing)
	if err != nil {
		return nil, err
	}

	if request.recipient != "" {
		disclosures, missing, err = srv.appendTransferPreapprovalOrMissing(ctx, request.recipient, managerContract.value.InstrumentId, roleRecipientTransferPreapproval, request.namedPreapproval, offset, disclosures, missing)
		if err != nil {
			return nil, err
		}
	}

	return &flowResponse{Flow: "release", Disclosures: disclosures, Missing: missing}, nil
}

// assembleMint mirrors mintDisclosures.
func (srv *server) assembleMint(ctx context.Context, request mintRequest, offset int64) (*flowResponse, error) {
	managerContract, err := srv.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if err := requireTokenConfig(managerContract.value, tokenConfigBurnMint, "mint"); err != nil {
		return nil, err
	}
	coreState, err := srv.fetchCoreState(ctx, managerContract.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	node, err := srv.fetchCoveringNode(ctx, managerContract.value.GuardianGovernance, managerContract.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}

	depositPreapproval, found, err := srv.fetchPreapproval(ctx, tailDepositPreapproval, request.recipient, managerContract.value.InstrumentId, roleDepositPreapproval, request.namedPreapproval, offset)
	if err != nil {
		return nil, err
	}
	if !found && request.namedPreapproval == nil {
		// The recipient has not opted in yet; the VAA stays deliverable once they do.
		return nil, newFlowError(http.StatusNotFound, "no DepositPreapproval found for recipient %s and this deployment's instrument", truncateForError(string(request.recipient)))
	}

	factoryEntry, err := srv.fetchCommittedCanonicalCoinFactory(ctx, managerContract.value, offset)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, managerContract.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleCoveringGuardianGovernanceReplayNode, node.entry),
	}
	missing := make([]flowMissingEntry, 0)
	// A named DepositPreapproval that the reader parties cannot see is missing, as in the other flows.
	if found {
		disclosures = append(disclosures, discloseAs(roleDepositPreapproval, depositPreapproval.entry))
	} else {
		missing = append(missing, missingEntry(roleDepositPreapproval))
	}
	disclosures = append(disclosures, discloseAs(roleCommittedCanonicalCoinFactory, factoryEntry.entry))
	return &flowResponse{Flow: "mint", Disclosures: disclosures, Missing: missing}, nil
}

// assembleSetPeer mirrors setPeerByVaaDisclosures.
func (srv *server) assembleSetPeer(ctx context.Context, request setPeerRequest, offset int64) (*flowResponse, error) {
	managerContract, err := srv.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	coreState, err := srv.fetchCoreState(ctx, managerContract.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	emitter, err := srv.fetchTransceiverEmitter(ctx, managerContract.value, offset)
	if err != nil {
		return nil, err
	}
	node, err := srv.fetchCoveringNode(ctx, managerContract.value.GuardianGovernance, managerContract.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, managerContract.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleTransceiverEmitter, emitter.entry),
		discloseAs(roleCoveringGuardianGovernanceReplayNode, node.entry),
	}
	return &flowResponse{Flow: "set-peer", Disclosures: disclosures, Missing: make([]flowMissingEntry, 0)}, nil
}

// assembleAcceptAdmin mirrors acceptAdminDisclosures.
func (srv *server) assembleAcceptAdmin(ctx context.Context, request acceptAdminRequest, offset int64) (*flowResponse, error) {
	managerContract, err := srv.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if managerContract.value.Admin == managerContract.value.GuardianGovernance {
		return nil, newFlowError(http.StatusConflict, "flow accept-admin: the admin is already guardianGovernance")
	}
	if !pendingAdminIsGuardianGovernance(managerContract.value) {
		return nil, newFlowError(http.StatusConflict, "flow accept-admin: the manager's pending admin is not guardianGovernance")
	}
	if managerContract.value.TokenConfig == tokenConfigBurnMint {
		if err := refuseNamedPreapproval(request.namedPreapproval, "flow accept-admin of a BurnMint deployment reads no TransferPreapproval"); err != nil {
			return nil, err
		}
	}
	coreState, err := srv.fetchCoreState(ctx, managerContract.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	node, err := srv.fetchCoveringNode(ctx, managerContract.value.GuardianGovernance, managerContract.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, managerContract.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleCoveringGuardianGovernanceReplayNode, node.entry),
	}
	missing := make([]flowMissingEntry, 0)

	switch managerContract.value.TokenConfig {
	case tokenConfigLockUnlock:
		ledger, err := srv.fetchLedger(ctx, request.manager, offset)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleLockedLedger, ledger.entry))

		if len(ledger.value.CustodyHoldingCids) == 0 {
			if err := refuseNamedPreapproval(request.namedPreapproval, "the custody pot is empty, so flow accept-admin reads no TransferPreapproval"); err != nil {
				return nil, err
			}
		}
		if len(ledger.value.CustodyHoldingCids) > 0 {
			disclosures, missing, err = srv.appendTrackedCustodyHoldingsOrMissing(ctx, ledger.value, disclosures, missing)
			if err != nil {
				return nil, err
			}
			disclosures, missing, err = srv.appendCommittedTransferFactoryOrMissing(ctx, managerContract.value, disclosures, missing)
			if err != nil {
				return nil, err
			}

			// AcceptAdminTransferByVaa requires newAdmin == gg, so the pot moves to nttCustody.
			newCustodian := partyID(managerContract.value.NttCustody)
			disclosures, missing, err = srv.appendTransferPreapprovalOrMissing(ctx, newCustodian, managerContract.value.InstrumentId, roleNewCustodianTransferPreapproval, request.namedPreapproval, offset, disclosures, missing)
			if err != nil {
				return nil, err
			}
		}

	case tokenConfigBurnMint:
		// The base disclosures (manager, core state, covering node) are the whole set.

	default:
		return nil, newFlowError(http.StatusInternalServerError, "NttManager has unknown tokenConfig %q", managerContract.value.TokenConfig)
	}

	return &flowResponse{Flow: "accept-admin", Disclosures: disclosures, Missing: missing}, nil
}

// assembleTransfer mirrors transferDisclosures.
func (srv *server) assembleTransfer(ctx context.Context, request transferRequest, offset int64) (*flowResponse, error) {
	managerContract, err := srv.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	emitter, err := srv.fetchTransceiverEmitter(ctx, managerContract.value, offset)
	if err != nil {
		return nil, err
	}
	coreState, err := srv.fetchCoreState(ctx, managerContract.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, managerContract.entry),
		discloseAs(roleTransceiverEmitter, emitter.entry),
		discloseAs(roleCoreState, coreState.entry),
	}
	missing := make([]flowMissingEntry, 0)

	switch managerContract.value.TokenConfig {
	case tokenConfigLockUnlock:
		ledger, err := srv.fetchLedger(ctx, request.manager, offset)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleLockedLedger, ledger.entry))

		disclosures, missing, err = srv.appendTrackedCustodyHoldingsOrMissing(ctx, ledger.value, disclosures, missing)
		if err != nil {
			return nil, err
		}

		disclosures, missing, err = srv.appendCommittedTransferFactoryOrMissing(ctx, managerContract.value, disclosures, missing)
		if err != nil {
			return nil, err
		}

		if request.omitPreapproval && request.namedPreapproval != nil {
			panic("disclosure-service: transfer request with omitPreapproval and a named preapproval")
		}
		if !request.omitPreapproval {
			disclosures, missing, err = srv.appendTransferPreapprovalOrMissing(ctx, partyID(managerContract.value.ReserveCustodian), managerContract.value.InstrumentId, roleCustodianTransferPreapproval, request.namedPreapproval, offset, disclosures, missing)
			if err != nil {
				return nil, err
			}
		}

	case tokenConfigBurnMint:
		if err := refuseNamedPreapproval(request.namedPreapproval, "flow transfer of a BurnMint deployment reads no TransferPreapproval"); err != nil {
			return nil, err
		}
		factoryEntry, err := srv.fetchCommittedCanonicalCoinFactory(ctx, managerContract.value, offset)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleCommittedCanonicalCoinFactory, factoryEntry.entry))

	default:
		return nil, newFlowError(http.StatusInternalServerError, "NttManager has unknown tokenConfig %q", managerContract.value.TokenConfig)
	}

	return &flowResponse{Flow: "transfer", Disclosures: disclosures, Missing: missing}, nil
}

// assembleRegister mirrors registerDisclosures.
func (srv *server) assembleRegister(ctx context.Context, request registerRequest, offset int64) (*flowResponse, error) {
	guardianGovernance, byVaa := request.guardianGovernance, request.byVAA

	nttGovernance, err := fetchGuardianAnchored[daNttGovernance](ctx, srv, tailNttGovernance, guardianGovernance, roleNttGovernance, offset)
	if err != nil {
		return nil, err
	}
	managerID, err := parseNttManagerID(nttGovernance.value.NextID, "NttGovernance nextId")
	if err != nil {
		return nil, err
	}
	anchorGuardianGovernance := nttGovernance.value.GuardianGovernance
	if guardianGovernance != "" && anchorGuardianGovernance != guardianGovernance {
		panic("disclosure-service: NttGovernance selected for another gg")
	}
	if request.tokenConfig.isBurnMint() && request.instrumentAdmin != anchorGuardianGovernance {
		return nil, newFlowError(http.StatusBadRequest, "instrument-admin must be gg with token-config=%s", tokenConfigBurnMint)
	}
	emitterRegistry, err := srv.fetchCoreSingleton(ctx, emitterRegistryLookup(), anchorGuardianGovernance)
	if err != nil {
		return nil, err
	}
	replayRootRegistry, err := srv.fetchCoreSingleton(ctx, replayRootRegistryLookup(), anchorGuardianGovernance)
	if err != nil {
		return nil, err
	}
	coreState, err := srv.fetchCoreState(ctx, anchorGuardianGovernance)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttGovernance, nttGovernance.entry),
		discloseAs(roleEmitterRegistry, emitterRegistry.entry),
		discloseAs(roleReplayRootRegistry, replayRootRegistry.entry),
		discloseAs(roleCoreState, coreState.entry),
	}

	if byVaa {
		factories, err := fetchDecoded[daCoinFactory](ctx, srv, tailCoinFactory, offset, exactFieldMatch(string(guardianGovernance), "admin"))
		if err != nil {
			return nil, err
		}
		factory, err := findCanonicalCoinFactory(factories, guardianGovernance)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleCanonicalCoinFactory, factory.entry))
	}

	// SECURITY: a registration that lands first archives this NttGovernance, so the ledger rejects a submission built from it.
	// A burn/mint namespace is one per instrument: a second registration of the instrument gets a node that records its claim.
	claimNamespace := nttDeploymentNamespace(request.tokenConfig, request.instrumentAdmin, request.instrumentID, request.admin, managerID)
	claimedRootsNode, err := srv.fetchCoveringClaimedRootsNode(ctx, anchorGuardianGovernance, claimNamespace)
	if err != nil {
		return nil, err
	}
	disclosures = append(disclosures, discloseAs(roleCoveringClaimedRootsGuardianGovernanceReplayNode, claimedRootsNode.entry))

	if byVaa {
		// SECURITY: RegisterManagerByVaa consumes the VAA digest in the governance replay trie of this root.
		governanceNode, err := srv.fetchCoveringNode(ctx, anchorGuardianGovernance,
			nttGovernanceReplayNamespaceFor(nttGovernance.value.RootIdentity), request.vaaDigest)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleCoveringNttGovernanceGuardianGovernanceReplayNode, governanceNode.entry))
	}

	return &flowResponse{
		Flow:           "register",
		Disclosures:    disclosures,
		Missing:        make([]flowMissingEntry, 0),
		ClaimNamespace: claimNamespace.replayNamespaceText,
		ManagerID:      &managerID,
	}, nil
}

// assembleConsolidate mirrors consolidateDisclosures. The caller supplies the reserve custodian's
// holdings as choice arguments; this set covers only the manager, ledger, and factory.
func (srv *server) assembleConsolidate(ctx context.Context, request consolidateRequest, offset int64) (*flowResponse, error) {
	managerContract, err := srv.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if err := requireTokenConfig(managerContract.value, tokenConfigLockUnlock, "consolidate"); err != nil {
		return nil, err
	}
	ledger, err := srv.fetchLedger(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, managerContract.entry),
		discloseAs(roleLockedLedger, ledger.entry),
	}
	disclosures, missing, err := srv.appendCommittedTransferFactoryOrMissing(ctx, managerContract.value, disclosures, make([]flowMissingEntry, 0))
	if err != nil {
		return nil, err
	}
	return &flowResponse{Flow: "consolidate", Disclosures: disclosures, Missing: missing}, nil
}

// checkRegisterGuardianGovernanceParam refuses a register gg other than the configured guardianGovernance party.
func (srv *server) checkRegisterGuardianGovernanceParam(request flowRequest) error {
	register, isRegister := request.(registerRequest)
	if !isRegister {
		return nil
	}
	if register.guardianGovernance != "" && register.guardianGovernance != srv.opts.readerParties.guardianGovernance {
		return newFlowError(http.StatusBadRequest, "gg must be the service's guardianGovernance party")
	}
	return nil
}

// handleFlows serves GET /v1/flows/{flow}. It parses the query before any upstream call, resolves
// one LedgerEnd offset, then delegates to the flow's assembler.
func (srv *server) handleFlows(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "disclosure-service: method not allowed", http.StatusMethodNotAllowed)
		return
	}
	request, err := parseFlowRequest(r.PathValue("flow"), r.URL.RawQuery)
	if err != nil {
		srv.writeFlowError(w, r, err)
		return
	}
	if err := srv.checkRegisterGuardianGovernanceParam(request); err != nil {
		srv.writeFlowError(w, r, err)
		return
	}

	offset, err := srv.acs.LedgerEnd(r.Context())
	if err != nil {
		srv.writePublicError(w, r, upstreamErrorStatus(err), fmt.Errorf("ledger-end: %w", err))
		return
	}

	var resp *flowResponse
	switch typedRequest := request.(type) {
	case releaseRequest:
		resp, err = srv.assembleRelease(r.Context(), typedRequest, offset)
	case mintRequest:
		resp, err = srv.assembleMint(r.Context(), typedRequest, offset)
	case setPeerRequest:
		resp, err = srv.assembleSetPeer(r.Context(), typedRequest, offset)
	case acceptAdminRequest:
		resp, err = srv.assembleAcceptAdmin(r.Context(), typedRequest, offset)
	case transferRequest:
		resp, err = srv.assembleTransfer(r.Context(), typedRequest, offset)
	case registerRequest:
		resp, err = srv.assembleRegister(r.Context(), typedRequest, offset)
	case consolidateRequest:
		resp, err = srv.assembleConsolidate(r.Context(), typedRequest, offset)
	default:
		err = newFlowError(http.StatusInternalServerError, "unhandled flow request %T", request)
	}
	if err == nil {
		err = checkAssembledFlowResponse(resp)
	}
	if err != nil {
		srv.writeFlowError(w, r, flowListBoundAsOverCapacity(err))
		return
	}
	srv.writeFlowResponse(w, r, resp)
}

// writeFlowResponse encodes resp in full before it sends the status line, so an encode failure is
// still a 500. HTML escaping is off: each createArgument string keeps the bytes the participant
// sent, except that U+2028 and U+2029 can come out escaped, by Go version. The Content-Type is
// application/json, and each response has X-Content-Type-Options: nosniff.
func (srv *server) writeFlowResponse(w http.ResponseWriter, r *http.Request, resp *flowResponse) {
	var encoded bytes.Buffer
	encoder := json.NewEncoder(&encoded)
	encoder.SetEscapeHTML(false)
	if err := encoder.Encode(resp); err != nil {
		srv.writePublicError(w, r, http.StatusInternalServerError, fmt.Errorf("encode flow %s response: %w", resp.Flow, err))
		return
	}
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write(encoded.Bytes())
}

func writeJSON(w http.ResponseWriter, status int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(body)
}

// ---------------------------------------------------------------------------

// managerEntry is one visible NTT deployment, over the wire. tokenDecimals and peers are absent
// when the NttManager payload has no such field.
type managerEntry struct {
	ManagerAddress   string         `json:"managerAddress"`
	ContractID       string         `json:"contractId"`
	ChainId          json.Number    `json:"chainId"`
	ManagerID        nttManagerID   `json:"managerId"`
	TokenConfig      string         `json:"tokenConfig"`
	InstrumentId     daInstrumentId `json:"instrumentId"`
	ReserveCustodian partyID        `json:"reserveCustodian"`
	Paused           bool           `json:"paused"`
	TokenDecimals    json.Number    `json:"tokenDecimals,omitempty"`
	Admin            partyID        `json:"admin"`
	Peers            *nttPeerMap    `json:"peers,omitempty"`
}

// managersRequest is the parsed /v1/managers query. A nil managerAddress lists every manager.
type managersRequest struct {
	managerAddress *managerAddressHex
}

// parseManagersRequest accepts one optional managerAddress parameter.
func parseManagersRequest(rawQuery string) (managersRequest, error) {
	if len(rawQuery) > maxFlowQueryBytes {
		return managersRequest{}, newFlowError(http.StatusRequestURITooLong, "query is %d bytes, the limit is %d", len(rawQuery), maxFlowQueryBytes)
	}
	parsedQuery, err := url.ParseQuery(rawQuery)
	if err != nil {
		return managersRequest{}, newFlowError(http.StatusBadRequest, "malformed query")
	}
	for name, values := range parsedQuery {
		if name != "managerAddress" {
			return managersRequest{}, newFlowError(http.StatusBadRequest, "unknown parameter %q for /v1/managers", truncateForError(name))
		}
		if len(values) != 1 {
			return managersRequest{}, newFlowError(http.StatusBadRequest, "parameter %s given %d times", name, len(values))
		}
	}
	rawManagerAddress, present := parsedQuery["managerAddress"]
	if !present {
		return managersRequest{}, nil
	}
	managerAddress, err := parseHex64(rawManagerAddress[0], "managerAddress")
	if err != nil {
		return managersRequest{}, err
	}
	return managersRequest{managerAddress: &managerAddressHex{managerAddressHexText: managerAddress}}, nil
}

// managersQueryFor filters on managerAddress during the scan when the request names one; else it
// lists every NttManager up to --max-contracts-per-template.
func (srv *server) managersQueryFor(request managersRequest, offset int64) (activeContractsQuery, error) {
	if request.managerAddress != nil {
		return srv.flowQuery(tailNttManager, offset, hexFieldMatch(request.managerAddress.managerAddressHexText, "managerAddress", "value"))
	}
	managersQuery, err := srv.flowQuery(tailNttManager, offset)
	if err != nil {
		return activeContractsQuery{}, err
	}
	managersQuery.maxMatches = srv.maxContracts
	return managersQuery, nil
}

// handleManagers serves GET /v1/managers: every NttManager the gg reader party sees, or the one
// with the managerAddress parameter. Clients read the managerAddress here to fill the flow
// endpoints' manager param.
func (srv *server) handleManagers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "disclosure-service: method not allowed", http.StatusMethodNotAllowed)
		return
	}
	request, err := parseManagersRequest(r.URL.RawQuery)
	if err != nil {
		srv.writeFlowError(w, r, err)
		return
	}
	offset, err := srv.acs.LedgerEnd(r.Context())
	if err != nil {
		srv.writePublicError(w, r, upstreamErrorStatus(err), fmt.Errorf("ledger-end: %w", err))
		return
	}
	managersQuery, err := srv.managersQueryFor(request, offset)
	if err != nil {
		srv.writeFlowError(w, r, err)
		return
	}
	managers, err := fetchDecodedQuery[daNttManager](r.Context(), srv, managersQuery)
	if err != nil {
		srv.writeFlowError(w, r, flowListBoundAsOverCapacity(err))
		return
	}
	if request.managerAddress != nil {
		if len(managers) > 1 {
			srv.writeFlowError(w, r, newFlowError(http.StatusInternalServerError, "%d NttManager contracts found for managerAddress %s, expected at most 1", len(managers), request.managerAddress))
			return
		}
		//SECURITY: second check of the field match.
		for _, manager := range managers {
			if manager.value.ManagerAddress.nttManagerAddressHexText != request.managerAddress.managerAddressHexText {
				srv.writeFlowError(w, r, newFlowError(http.StatusInternalServerError, "NttManager %s passed the managerAddress filter with address %s", manager.entry.ContractID, manager.value.ManagerAddress))
				return
			}
		}
	}
	out := make([]managerEntry, 0, len(managers))
	for _, manager := range managers {
		managerID, err := parseNttManagerID(manager.value.ManagerID, "NttManager managerId")
		if err != nil {
			srv.writeFlowError(w, r, err)
			return
		}
		var peers daNttManagerPeers
		if err := json.Unmarshal(manager.entry.CreateArgument, &peers); err != nil {
			srv.writeFlowError(w, r, newFlowError(http.StatusInternalServerError, "decode NttManager peers for contract %s: %v", manager.entry.ContractID, err))
			return
		}
		out = append(out, managerEntry{
			ManagerAddress:   manager.value.ManagerAddress.nttManagerAddressHexText,
			ContractID:       manager.entry.ContractID,
			ChainId:          manager.value.ChainId,
			ManagerID:        managerID,
			TokenConfig:      manager.value.TokenConfig,
			InstrumentId:     manager.value.InstrumentId,
			ReserveCustodian: manager.value.ReserveCustodian,
			Paused:           manager.value.Paused,
			TokenDecimals:    manager.value.TokenDecimals,
			Admin:            manager.value.Admin,
			Peers:            peers.Peers,
		})
	}
	sort.Slice(out, func(i, j int) bool { return out[i].ManagerAddress < out[j].ManagerAddress })
	if len(out) > srv.maxContracts {
		panic("disclosure-service: managers list exceeds the contract cap after the query cap")
	}
	writeManagersList(w, out)
}

// writeManagersList encodes one managerEntry at a time into {"managers":[...]}.
func writeManagersList(w http.ResponseWriter, managers []managerEntry) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	if _, err := io.WriteString(w, `{"managers":[`); err != nil {
		return
	}
	encoder := json.NewEncoder(w)
	for index, manager := range managers {
		if index > 0 {
			if _, err := io.WriteString(w, ","); err != nil {
				return
			}
		}
		if err := encoder.Encode(manager); err != nil {
			return
		}
	}
	_, _ = io.WriteString(w, "]}\n")
}
