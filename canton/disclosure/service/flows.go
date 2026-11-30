package main

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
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
	tailNttManager            = "Wormhole.Ntt.Manager:NttManager"
	tailAdminTransferProposal = "Wormhole.Ntt.Manager:AdminTransferProposal"
	tailLockedLedger          = "Wormhole.Ntt.Ledger:LockedLedger"
	tailDepositPreapproval    = "Wormhole.Ntt.Deposit:DepositPreapproval"
	tailNttGovernance         = "Wormhole.Ntt.Governance:NttGovernance"
	tailCoreState             = "Wormhole.Core.State:CoreState"
	tailEmitter               = "Wormhole.Core.State:Emitter"
	tailEmitterRegistry       = "Wormhole.Core.State:EmitterRegistry"
	tailReplayRootRegistry    = "Wormhole.Core.State:ReplayRootRegistry"
	tailReplayNode            = "Wormhole.Core.Replay:ReplayNode"
	tailCoinFactory           = "Token.CIP0056.CoinFactory:CoinFactory"
	tailCoin                  = "Token.CIP0056.Coin:Coin"
	tailTransferPreapproval   = "Token.CIP0056.CoinTransfer:TransferPreapproval"
	tailAmulet                = "Splice.Amulet:Amulet"
)

// Role labels: one per set member, served to clients on each disclosure entry.
const (
	roleNttManager                      = "NttManager"
	roleCoreState                       = "CoreState"
	roleCoveringReplayNode              = "covering ReplayNode"
	roleLockedLedger                    = "LockedLedger"
	roleCustodyPotHolding               = "custody pot Holding"
	roleCommittedTransferFactory        = "committed TransferFactory"
	roleCommittedCanonicalCoinFactory   = "committed canonical CoinFactory"
	roleRecipientTransferPreapproval    = "recipient TransferPreapproval"
	roleCustodianTransferPreapproval    = "custodian TransferPreapproval"
	roleNewCustodianTransferPreapproval = "new custodian TransferPreapproval"
	roleDepositPreapproval              = "DepositPreapproval"
	roleAdminTransferProposal           = "AdminTransferProposal"
	roleTransceiverEmitter              = "transceiver Emitter"
	roleNttGovernance                   = "NttGovernance"
	roleEmitterRegistry                 = "EmitterRegistry"
	roleReplayRootRegistry              = "ReplayRootRegistry"
	roleCanonicalCoinFactory            = "canonical CoinFactory"
	roleCoveringClaimedRootsNode        = "covering claimed-roots ReplayNode"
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
}

type daLockedLedger struct {
	ManagerAddress    nttManagerAddressValue `json:"managerAddress"`
	CustodyHoldingCid *string                `json:"custodyHoldingCid"`
}

type daReplayNode struct {
	Consumer           partyID                 `json:"consumer"`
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
	GuardianGovernance partyID     `json:"guardianGovernance"`
	NextID             json.Number `json:"nextId"`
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

type daAdminTransferProposal struct {
	Admin          partyID                `json:"admin"`
	NewAdmin       partyID                `json:"newAdmin"`
	ManagerAddress nttManagerAddressValue `json:"managerAddress"`
}

type daCoinFactory struct {
	Admin partyID `json:"admin"`
}

// --- Wire response ---

// flowDisclosureEntry is one served, role-labeled contract, over the wire.
//
// CreateArgument is the contract's createArgument as the participant's JSON Ledger API returned
// it (verbose, with field labels). The service passes it through as raw JSON and does not
// re-encode it; only insignificant whitespace can differ. It is absent when the upstream read
// returned none.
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
func (s *server) flowQuery(tail string, offset int64, fieldMatches ...createArgumentFieldMatch) (activeContractsQuery, error) {
	template, ok := flowTemplateByTail[tail]
	if !ok {
		return activeContractsQuery{}, newFlowError(http.StatusInternalServerError, "template %q is not a flow template", tail)
	}
	return activeContractsQuery{
		readerParties:  s.readersFor(tail),
		template:       template,
		activeAtOffset: offset,
		fieldMatches:   fieldMatches,
		maxMatches:     maxMatchingContractsPerQuery,
	}, nil
}

// fetchDecoded runs flowQuery(tail, offset, fieldMatches...) and decodes each createArgument into T.
func fetchDecoded[T any](ctx context.Context, s *server, tail string, offset int64, fieldMatches ...createArgumentFieldMatch) ([]decodedEntry[T], error) {
	query, err := s.flowQuery(tail, offset, fieldMatches...)
	if err != nil {
		return nil, err
	}
	return fetchDecodedQuery[T](ctx, s, query)
}

func fetchDecodedQuery[T any](ctx context.Context, s *server, query activeContractsQuery) ([]decodedEntry[T], error) {
	entries, err := s.fetchEntries(ctx, query)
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
func (s *server) fetchEntries(ctx context.Context, query activeContractsQuery) ([]acsEntry, error) {
	entries, err := s.acs.ActiveContracts(ctx, query)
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

// checkReserveCustodianFollowsAdmin mirrors the NttManager template's ensure clause. A payload
// with no nttCustody predates ntt 0.4.0.
func checkReserveCustodianFollowsAdmin(mgr daNttManager) error {
	if mgr.NttCustody == "" {
		return newFlowError(http.StatusInternalServerError, "NttManager %s has no nttCustody: ntt 0.4.0 or later is required", mgr.ManagerAddress)
	}
	if mgr.ReserveCustodian == "" {
		return newFlowError(http.StatusInternalServerError, "NttManager %s has no reserveCustodian: ntt 0.4.0 or later is required", mgr.ManagerAddress)
	}
	if want := reserveCustodianFor(mgr.GuardianGovernance, mgr.NttCustody, mgr.Admin); mgr.ReserveCustodian != want {
		return newFlowError(http.StatusInternalServerError, "NttManager %s reserveCustodian is %s, expected %s", mgr.ManagerAddress, mgr.ReserveCustodian, want)
	}
	if mgr.ReserveCustodian == mgr.GuardianGovernance {
		return newFlowError(http.StatusInternalServerError, "NttManager %s reserveCustodian is guardianGovernance", mgr.ManagerAddress)
	}
	if mgr.Admin == mgr.NttCustody {
		return newFlowError(http.StatusInternalServerError, "NttManager %s admin is nttCustody", mgr.ManagerAddress)
	}
	if mgr.NttCustody == mgr.GuardianGovernance {
		return newFlowError(http.StatusInternalServerError, "NttManager %s nttCustody is guardianGovernance", mgr.ManagerAddress)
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
func findGuardianAnchor[T guardianAnchored](entries []decodedEntry[T], gg partyID, label string) (decodedEntry[T], error) {
	if gg != "" {
		match, matchCount := matchOne(entries, func(entry decodedEntry[T]) bool {
			return entry.value.guardianGovernanceParty() == gg
		})
		switch {
		case matchCount == 1:
			return match, nil
		case matchCount == 0:
			return decodedEntry[T]{}, newFlowError(http.StatusNotFound, "no %s for gg %s", label, gg)
		default:
			return decodedEntry[T]{}, newFlowError(http.StatusInternalServerError, "found %d %s for gg %s, expected exactly 1", matchCount, label, gg)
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

// checkReplayNodeCovers requires node to be the node of the (consumer, namespace) trie of gg whose prefix covers key.
func checkReplayNodeCovers(node daReplayNode, consumer, gg partyID, namespace string, key replayTrieKey) error {
	keyHex := key.replayTrieKeyHex()
	if len(keyHex) != 64 {
		panic(fmt.Sprintf("disclosure-service: replay trie key has %d characters, expected 64", len(keyHex)))
	}
	if node.Consumer != consumer {
		return fmt.Errorf("ReplayNode consumer is %s, expected %s", node.Consumer, consumer)
	}
	if node.GuardianGovernance != gg {
		return fmt.Errorf("ReplayNode guardianGovernance is %s, expected %s", node.GuardianGovernance, gg)
	}
	if node.Namespace != namespace {
		return fmt.Errorf("ReplayNode namespace is %q, expected %q", node.Namespace, namespace)
	}
	if !strings.HasPrefix(keyHex, node.Prefix.digestNibblePrefixHexText) {
		return fmt.Errorf("ReplayNode prefix %q does not cover %s", node.Prefix.digestNibblePrefixHexText, keyHex)
	}
	return nil
}

// checkGuardianAnchorIs requires the guardianGovernance of a core singleton to be gg.
func checkGuardianAnchorIs(anchor daGuardianAnchor, gg partyID) error {
	if gg == "" {
		panic("disclosure-service: core singleton check without a guardianGovernance party")
	}
	if anchor.GuardianGovernance != gg {
		return fmt.Errorf("guardianGovernance is %s, expected %s", anchor.GuardianGovernance, gg)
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
func checkCoinFactoryAdminIsGuardianGovernance(factory decodedEntry[daCoinFactory], gg partyID) error {
	if partyID(factory.value.Admin) != gg {
		return newFlowError(http.StatusInternalServerError, "committed CoinFactory %s has admin %s, expected guardianGovernance %s", factory.entry.ContractID, factory.value.Admin, gg)
	}
	return nil
}

func findCanonicalCoinFactory(entries []decodedEntry[daCoinFactory], gg partyID) (decodedEntry[daCoinFactory], error) {
	return exactlyOne(entries, roleCanonicalCoinFactory, func(entry decodedEntry[daCoinFactory]) bool {
		return partyID(entry.value.Admin) == gg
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
func requireTokenConfig(mgr daNttManager, want, flow string) error {
	if mgr.TokenConfig != want {
		return newFlowError(http.StatusConflict, "flow %s requires a %s deployment, this deployment is %s", flow, want, mgr.TokenConfig)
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

// findAdminTransferProposal mirrors AcceptAdminTransferByVaa's three proposal asserts: admin,
// newAdmin == guardianGovernance, and managerAddress. Zero matches goes to the "missing" list;
// two or more is a 500.
func findAdminTransferProposal(entries []decodedEntry[daAdminTransferProposal], manager daNttManager) (decodedEntry[daAdminTransferProposal], bool, error) {
	match, matchCount := matchOne(entries, func(entry decodedEntry[daAdminTransferProposal]) bool {
		return entry.value.Admin == manager.Admin &&
			entry.value.NewAdmin == manager.GuardianGovernance &&
			entry.value.ManagerAddress == manager.ManagerAddress
	})
	switch {
	case matchCount == 0:
		return decodedEntry[daAdminTransferProposal]{}, false, nil
	case matchCount > 1:
		return decodedEntry[daAdminTransferProposal]{}, false, newFlowError(http.StatusInternalServerError, "%d AdminTransferProposal contracts found for managerAddress %s, expected at most 1", matchCount, manager.ManagerAddress)
	default:
		return match, true, nil
	}
}

// --- Fetch wrappers: one upstream query plus the matching selector ---

func (s *server) fetchManager(ctx context.Context, manager managerAddressHex, offset int64) (decodedEntry[daNttManager], error) {
	entries, err := fetchDecoded[daNttManager](ctx, s, tailNttManager, offset, hexFieldMatch(manager.managerAddressHexText, "managerAddress", "value"))
	if err != nil {
		return decodedEntry[daNttManager]{}, err
	}
	mgr, err := findManager(entries, manager)
	if err != nil {
		return decodedEntry[daNttManager]{}, err
	}
	if err := checkReserveCustodianFollowsAdmin(mgr.value); err != nil {
		return decodedEntry[daNttManager]{}, err
	}
	return mgr, nil
}

// fetchGuardianAnchored filters on guardianGovernance when gg is set.
func fetchGuardianAnchored[T guardianAnchored](ctx context.Context, s *server, tail string, gg partyID, label string, offset int64) (decodedEntry[T], error) {
	var fieldMatches []createArgumentFieldMatch
	if gg != "" {
		fieldMatches = append(fieldMatches, partyFieldMatch(gg, "guardianGovernance"))
	}
	entries, err := fetchDecoded[T](ctx, s, tail, offset, fieldMatches...)
	if err != nil {
		return decodedEntry[T]{}, err
	}
	return findGuardianAnchor(entries, gg, label)
}

// fetchCoreContract gets the contract id of lookup from the core disclosure service, then reads
// that contract by id on the participant. It serves the participant's copy after it checks the
// template, the synchronizer and checkRequestedKey against the core answer.
//
// SECURITY: the core service is untrusted; the participant read is the source of each served field.
func fetchCoreContract[T any](ctx context.Context, s *server, lookup coreContractLookup, checkRequestedKey func(T) error) (decodedEntry[T], error) {
	if s.coreContracts == nil {
		return decodedEntry[T]{}, newFlowError(http.StatusInternalServerError, "no core disclosure client for %s", lookup.role)
	}
	disclosure, err := s.coreContracts.lookupCoreContract(ctx, lookup)
	if err != nil {
		return decodedEntry[T]{}, err
	}
	entry, found, err := s.acs.ActiveContractByID(ctx, s.readersFor(lookup.templateTail), disclosure.contractID)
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

func (s *server) fetchCoreSingleton(ctx context.Context, lookup coreContractLookup, gg partyID) (decodedEntry[daGuardianAnchor], error) {
	return fetchCoreContract(ctx, s, lookup, func(anchor daGuardianAnchor) error { return checkGuardianAnchorIs(anchor, gg) })
}

func (s *server) fetchCoreState(ctx context.Context, gg partyID) (decodedEntry[daGuardianAnchor], error) {
	return s.fetchCoreSingleton(ctx, coreStateLookup(), gg)
}

// fetchCoveringNode reads the node of the (gg, namespace) trie that covers digest. NTT consumes as gg.
func (s *server) fetchCoveringNode(ctx context.Context, gg partyID, namespace string, digest vaaDigestHex) (decodedEntry[daReplayNode], error) {
	return fetchCoreContract(ctx, s, coveringReplayNodeLookup(gg, namespace, digest), func(node daReplayNode) error {
		return checkReplayNodeCovers(node, gg, gg, namespace, digest)
	})
}

// fetchCoveringClaimedRootsNode reads the node of the gg claimed-roots tree that covers the (gg, claimNamespace) digest.
func (s *server) fetchCoveringClaimedRootsNode(ctx context.Context, gg partyID, claimNamespace replayNamespace) (decodedEntry[daReplayNode], error) {
	pairDigest := claimedRootDigest(gg, claimNamespace)
	return fetchCoreContract(ctx, s, claimedRootsNodeLookup(gg, claimNamespace), func(node daReplayNode) error {
		return checkReplayNodeCovers(node, gg, gg, claimedRootsNamespace, pairDigest)
	})
}

func (s *server) fetchLedger(ctx context.Context, manager managerAddressHex, offset int64) (decodedEntry[daLockedLedger], error) {
	entries, err := fetchDecoded[daLockedLedger](ctx, s, tailLockedLedger, offset, hexFieldMatch(manager.managerAddressHexText, "managerAddress", "value"))
	if err != nil {
		return decodedEntry[daLockedLedger]{}, err
	}
	return findLockedLedger(entries, manager)
}

// fetchCommittedFactory checks factory's tag against wantTag, then reads the CoinFactory that
// backs it by contract id.
func (s *server) fetchCommittedFactory(ctx context.Context, factory daNttFactory, wantTag string) (decodedEntry[daCoinFactory], error) {
	factoryEntry, found, err := s.fetchCommittedFactoryIfVisible(ctx, factory, wantTag)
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
func (s *server) fetchCommittedFactoryIfVisible(ctx context.Context, factory daNttFactory, wantTag string) (decodedEntry[daCoinFactory], bool, error) {
	if err := requireFactoryTag(factory, wantTag); err != nil {
		return decodedEntry[daCoinFactory]{}, false, err
	}
	factoryEntry, found, err := s.acs.ActiveContractByID(ctx, s.readersFor(tailCoinFactory), contractID(factory.Value))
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
func (s *server) fetchCommittedCanonicalCoinFactory(ctx context.Context, mgr daNttManager, offset int64) (decodedEntry[daCoinFactory], error) {
	factoryEntry, err := s.fetchCommittedFactory(ctx, mgr.Factory, factoryTagBurnMint)
	if err != nil {
		return decodedEntry[daCoinFactory]{}, err
	}
	if err := checkCoinFactoryAdminIsGuardianGovernance(factoryEntry, partyID(mgr.GuardianGovernance)); err != nil {
		return decodedEntry[daCoinFactory]{}, err
	}
	return factoryEntry, nil
}

// appendTransferPreapprovalOrMissing adds owner's TransferPreapproval for the deployment's instrument
// under role, or names role as missing when its reader parties cannot see it.
func (s *server) appendTransferPreapprovalOrMissing(ctx context.Context, owner partyID, instrumentID daInstrumentId, role string, offset int64, disclosures []flowDisclosureEntry, missing []flowMissingEntry) ([]flowDisclosureEntry, []flowMissingEntry, error) {
	preapprovals, err := fetchDecoded[daPreapproval](ctx, s, tailTransferPreapproval, offset, preapprovalFieldMatches(owner, instrumentID)...)
	if err != nil {
		return nil, nil, err
	}
	preapproval, found, err := findPreapproval(preapprovals, owner, instrumentID, role)
	if err != nil {
		return nil, nil, err
	}
	if found {
		return append(disclosures, discloseAs(role, preapproval.entry)), missing, nil
	}
	return disclosures, append(missing, missingEntry(role)), nil
}

// isCustodyPotHoldingTemplate reports whether pot has the package name and template of a custody holding.
func isCustodyPotHoldingTemplate(pot acsEntry) bool {
	qualifiedTemplate, isHoldingTail := custodyPotHoldingTemplateByTail[templateTail(pot.TemplateID)]
	return isHoldingTail && checkUpstreamTemplate(qualifiedTemplate, pot.PackageName, pot.TemplateID) == nil
}

// fetchPotHolding reads the custody pot (a CIP-56 Coin or a Canton Coin Amulet) by the contract
// id its LockedLedger names, at the latest ledger state; an archived pot gives a failed
// submission and a retry.
func (s *server) fetchPotHolding(ctx context.Context, potContractID contractID) (acsEntry, bool, error) {
	pot, found, err := s.acs.ActiveContractByID(ctx, s.readersFor(tailCoin), potContractID)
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
func (s *server) fetchTransceiverEmitter(ctx context.Context, manager daNttManager, offset int64) (decodedEntry[daEmitter], error) {
	emitters, err := fetchDecoded[daEmitter](ctx, s, tailEmitter, offset,
		partyFieldMatch(manager.GuardianGovernance, "owner"),
		exactFieldMatch(manager.TransceiverEmitterId.String(), "emitterId"))
	if err != nil {
		return decodedEntry[daEmitter]{}, err
	}
	return findTransceiverEmitter(emitters, manager.TransceiverEmitterId, manager.GuardianGovernance)
}

// appendCommittedTransferFactoryOrMissing discloses a lock/unlock deployment's committed
// TransferFactory, or names it missing when no reader party can see it. A registry factory such
// as the Canton Coin factory comes from the transfer-factory API of that registry.
func (s *server) appendCommittedTransferFactoryOrMissing(ctx context.Context, manager daNttManager, disclosures []flowDisclosureEntry, missing []flowMissingEntry) ([]flowDisclosureEntry, []flowMissingEntry, error) {
	factoryEntry, found, err := s.fetchCommittedFactoryIfVisible(ctx, manager.Factory, factoryTagTransfer)
	if err != nil {
		return nil, nil, err
	}
	if found {
		return append(disclosures, discloseAs(roleCommittedTransferFactory, factoryEntry.entry)), missing, nil
	}
	//SECURITY: a factory that a reader party administers and cannot see is a broken ledger view, not a client gap.
	if slices.Contains(s.readersFor(tailCoinFactory), partyID(manager.InstrumentId.Admin)) {
		return nil, nil, newFlowError(http.StatusInternalServerError, "committed TransferFactory %s not visible to its admin %s", manager.Factory.Value, manager.InstrumentId.Admin)
	}
	return disclosures, append(missing, missingEntry(roleCommittedTransferFactory)), nil
}

// --- Per-flow assemblers ---

// assembleRelease mirrors releaseDisclosures.
func (s *server) assembleRelease(ctx context.Context, request releaseRequest, offset int64) (*flowResponse, error) {
	mgr, err := s.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if err := requireTokenConfig(mgr.value, tokenConfigLockUnlock, "release"); err != nil {
		return nil, err
	}
	coreState, err := s.fetchCoreState(ctx, mgr.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	node, err := s.fetchCoveringNode(ctx, mgr.value.GuardianGovernance, mgr.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}
	ledger, err := s.fetchLedger(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, mgr.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleCoveringReplayNode, node.entry),
		discloseAs(roleLockedLedger, ledger.entry),
	}
	missing := make([]flowMissingEntry, 0)

	if ledger.value.CustodyHoldingCid != nil {
		pot, found, err := s.fetchPotHolding(ctx, contractID(*ledger.value.CustodyHoldingCid))
		if err != nil {
			return nil, err
		}
		if found {
			disclosures = append(disclosures, discloseAs(roleCustodyPotHolding, pot))
		} else {
			missing = append(missing, missingEntry(roleCustodyPotHolding))
		}
	}

	disclosures, missing, err = s.appendCommittedTransferFactoryOrMissing(ctx, mgr.value, disclosures, missing)
	if err != nil {
		return nil, err
	}

	if request.recipient != "" {
		disclosures, missing, err = s.appendTransferPreapprovalOrMissing(ctx, request.recipient, mgr.value.InstrumentId, roleRecipientTransferPreapproval, offset, disclosures, missing)
		if err != nil {
			return nil, err
		}
	}

	return &flowResponse{Flow: "release", Disclosures: disclosures, Missing: missing}, nil
}

// assembleMint mirrors mintDisclosures.
func (s *server) assembleMint(ctx context.Context, request mintRequest, offset int64) (*flowResponse, error) {
	mgr, err := s.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if err := requireTokenConfig(mgr.value, tokenConfigBurnMint, "mint"); err != nil {
		return nil, err
	}
	coreState, err := s.fetchCoreState(ctx, mgr.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	node, err := s.fetchCoveringNode(ctx, mgr.value.GuardianGovernance, mgr.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}

	deposits, err := fetchDecoded[daPreapproval](ctx, s, tailDepositPreapproval, offset, preapprovalFieldMatches(request.recipient, mgr.value.InstrumentId)...)
	if err != nil {
		return nil, err
	}
	depositPreapproval, found, err := findPreapproval(deposits, request.recipient, mgr.value.InstrumentId, roleDepositPreapproval)
	if err != nil {
		return nil, err
	}
	if !found {
		// The recipient has not opted in yet; the VAA stays deliverable once they do.
		return nil, newFlowError(http.StatusNotFound, "no DepositPreapproval found for recipient %s and this deployment's instrument", truncateForError(string(request.recipient)))
	}

	factoryEntry, err := s.fetchCommittedCanonicalCoinFactory(ctx, mgr.value, offset)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, mgr.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleCoveringReplayNode, node.entry),
		discloseAs(roleDepositPreapproval, depositPreapproval.entry),
		discloseAs(roleCommittedCanonicalCoinFactory, factoryEntry.entry),
	}
	return &flowResponse{Flow: "mint", Disclosures: disclosures, Missing: make([]flowMissingEntry, 0)}, nil
}

// assembleSetPeer mirrors setPeerByVaaDisclosures.
func (s *server) assembleSetPeer(ctx context.Context, request setPeerRequest, offset int64) (*flowResponse, error) {
	mgr, err := s.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	coreState, err := s.fetchCoreState(ctx, mgr.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	emitter, err := s.fetchTransceiverEmitter(ctx, mgr.value, offset)
	if err != nil {
		return nil, err
	}
	node, err := s.fetchCoveringNode(ctx, mgr.value.GuardianGovernance, mgr.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, mgr.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleTransceiverEmitter, emitter.entry),
		discloseAs(roleCoveringReplayNode, node.entry),
	}
	return &flowResponse{Flow: "set-peer", Disclosures: disclosures, Missing: make([]flowMissingEntry, 0)}, nil
}

// assembleAcceptAdmin mirrors acceptAdminDisclosures.
func (s *server) assembleAcceptAdmin(ctx context.Context, request acceptAdminRequest, offset int64) (*flowResponse, error) {
	mgr, err := s.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if mgr.value.Admin == mgr.value.GuardianGovernance {
		return nil, newFlowError(http.StatusConflict, "flow accept-admin: the admin is already guardianGovernance")
	}
	coreState, err := s.fetchCoreState(ctx, mgr.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}
	node, err := s.fetchCoveringNode(ctx, mgr.value.GuardianGovernance, mgr.value.Namespace, request.digest)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, mgr.entry),
		discloseAs(roleCoreState, coreState.entry),
		discloseAs(roleCoveringReplayNode, node.entry),
	}
	missing := make([]flowMissingEntry, 0)

	proposals, err := fetchDecoded[daAdminTransferProposal](ctx, s, tailAdminTransferProposal, offset,
		partyFieldMatch(mgr.value.Admin, "admin"),
		partyFieldMatch(mgr.value.GuardianGovernance, "newAdmin"),
		hexFieldMatch(mgr.value.ManagerAddress.nttManagerAddressHexText, "managerAddress", "value"))
	if err != nil {
		return nil, err
	}
	proposal, found, err := findAdminTransferProposal(proposals, mgr.value)
	if err != nil {
		return nil, err
	}
	if found {
		disclosures = append(disclosures, discloseAs(roleAdminTransferProposal, proposal.entry))
	} else {
		missing = append(missing, missingEntry(roleAdminTransferProposal))
	}

	switch mgr.value.TokenConfig {
	case tokenConfigLockUnlock:
		ledger, err := s.fetchLedger(ctx, request.manager, offset)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleLockedLedger, ledger.entry))

		if ledger.value.CustodyHoldingCid != nil {
			pot, found, err := s.fetchPotHolding(ctx, contractID(*ledger.value.CustodyHoldingCid))
			if err != nil {
				return nil, err
			}
			if found {
				disclosures = append(disclosures, discloseAs(roleCustodyPotHolding, pot))
			} else {
				missing = append(missing, missingEntry(roleCustodyPotHolding))
			}
			disclosures, missing, err = s.appendCommittedTransferFactoryOrMissing(ctx, mgr.value, disclosures, missing)
			if err != nil {
				return nil, err
			}

			// AcceptAdminTransferByVaa requires newAdmin == gg, so the pot moves to nttCustody.
			newCustodian := partyID(mgr.value.NttCustody)
			disclosures, missing, err = s.appendTransferPreapprovalOrMissing(ctx, newCustodian, mgr.value.InstrumentId, roleNewCustodianTransferPreapproval, offset, disclosures, missing)
			if err != nil {
				return nil, err
			}
		}

	case tokenConfigBurnMint:
		// The base disclosures (manager, core state, covering node, proposal) are the whole set.

	default:
		return nil, newFlowError(http.StatusInternalServerError, "NttManager has unknown tokenConfig %q", mgr.value.TokenConfig)
	}

	return &flowResponse{Flow: "accept-admin", Disclosures: disclosures, Missing: missing}, nil
}

// assembleTransfer mirrors transferDisclosures.
func (s *server) assembleTransfer(ctx context.Context, request transferRequest, offset int64) (*flowResponse, error) {
	mgr, err := s.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	emitter, err := s.fetchTransceiverEmitter(ctx, mgr.value, offset)
	if err != nil {
		return nil, err
	}
	coreState, err := s.fetchCoreState(ctx, mgr.value.GuardianGovernance)
	if err != nil {
		return nil, err
	}

	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, mgr.entry),
		discloseAs(roleTransceiverEmitter, emitter.entry),
		discloseAs(roleCoreState, coreState.entry),
	}
	missing := make([]flowMissingEntry, 0)

	switch mgr.value.TokenConfig {
	case tokenConfigLockUnlock:
		ledger, err := s.fetchLedger(ctx, request.manager, offset)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleLockedLedger, ledger.entry))

		if ledger.value.CustodyHoldingCid != nil {
			pot, found, err := s.fetchPotHolding(ctx, contractID(*ledger.value.CustodyHoldingCid))
			if err != nil {
				return nil, err
			}
			if found {
				disclosures = append(disclosures, discloseAs(roleCustodyPotHolding, pot))
			} else {
				missing = append(missing, missingEntry(roleCustodyPotHolding))
			}
		}

		disclosures, missing, err = s.appendCommittedTransferFactoryOrMissing(ctx, mgr.value, disclosures, missing)
		if err != nil {
			return nil, err
		}

		disclosures, missing, err = s.appendTransferPreapprovalOrMissing(ctx, partyID(mgr.value.ReserveCustodian), mgr.value.InstrumentId, roleCustodianTransferPreapproval, offset, disclosures, missing)
		if err != nil {
			return nil, err
		}

	case tokenConfigBurnMint:
		factoryEntry, err := s.fetchCommittedCanonicalCoinFactory(ctx, mgr.value, offset)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleCommittedCanonicalCoinFactory, factoryEntry.entry))

	default:
		return nil, newFlowError(http.StatusInternalServerError, "NttManager has unknown tokenConfig %q", mgr.value.TokenConfig)
	}

	return &flowResponse{Flow: "transfer", Disclosures: disclosures, Missing: missing}, nil
}

// assembleRegister mirrors registerDisclosures.
func (s *server) assembleRegister(ctx context.Context, request registerRequest, offset int64) (*flowResponse, error) {
	gg, byVaa := request.guardianGovernance, request.byVAA

	nttGovernance, err := fetchGuardianAnchored[daNttGovernance](ctx, s, tailNttGovernance, gg, roleNttGovernance, offset)
	if err != nil {
		return nil, err
	}
	managerID, err := parseNttManagerID(nttGovernance.value.NextID, "NttGovernance nextId")
	if err != nil {
		return nil, err
	}
	anchorGuardianGovernance := nttGovernance.value.GuardianGovernance
	if gg != "" && anchorGuardianGovernance != gg {
		panic("disclosure-service: NttGovernance selected for another gg")
	}
	emitterRegistry, err := s.fetchCoreSingleton(ctx, emitterRegistryLookup(), anchorGuardianGovernance)
	if err != nil {
		return nil, err
	}
	replayRootRegistry, err := s.fetchCoreSingleton(ctx, replayRootRegistryLookup(), anchorGuardianGovernance)
	if err != nil {
		return nil, err
	}
	coreState, err := s.fetchCoreState(ctx, anchorGuardianGovernance)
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
		factories, err := fetchDecoded[daCoinFactory](ctx, s, tailCoinFactory, offset, exactFieldMatch(string(gg), "admin"))
		if err != nil {
			return nil, err
		}
		factory, err := findCanonicalCoinFactory(factories, gg)
		if err != nil {
			return nil, err
		}
		disclosures = append(disclosures, discloseAs(roleCanonicalCoinFactory, factory.entry))
	}

	// SECURITY: a registration that lands first archives this NttGovernance, so the ledger rejects a submission built from it.
	claimNamespace := nttNamespace(request.instrumentAdmin, request.instrumentID, request.admin, managerID)
	claimedRootsNode, err := s.fetchCoveringClaimedRootsNode(ctx, anchorGuardianGovernance, claimNamespace)
	if err != nil {
		return nil, err
	}
	disclosures = append(disclosures, discloseAs(roleCoveringClaimedRootsNode, claimedRootsNode.entry))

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
func (s *server) assembleConsolidate(ctx context.Context, request consolidateRequest, offset int64) (*flowResponse, error) {
	mgr, err := s.fetchManager(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	if err := requireTokenConfig(mgr.value, tokenConfigLockUnlock, "consolidate"); err != nil {
		return nil, err
	}
	ledger, err := s.fetchLedger(ctx, request.manager, offset)
	if err != nil {
		return nil, err
	}
	disclosures := []flowDisclosureEntry{
		discloseAs(roleNttManager, mgr.entry),
		discloseAs(roleLockedLedger, ledger.entry),
	}
	disclosures, missing, err := s.appendCommittedTransferFactoryOrMissing(ctx, mgr.value, disclosures, make([]flowMissingEntry, 0))
	if err != nil {
		return nil, err
	}
	return &flowResponse{Flow: "consolidate", Disclosures: disclosures, Missing: missing}, nil
}

// checkRegisterGuardianGovernanceParam refuses a register gg other than the configured guardianGovernance party.
func (s *server) checkRegisterGuardianGovernanceParam(request flowRequest) error {
	register, isRegister := request.(registerRequest)
	if !isRegister {
		return nil
	}
	if register.guardianGovernance != "" && register.guardianGovernance != s.opts.readerParties.guardianGovernance {
		return newFlowError(http.StatusBadRequest, "gg must be the service's guardianGovernance party")
	}
	return nil
}

// handleFlows serves GET /v1/flows/{flow}. It parses the query before any upstream call, resolves
// one LedgerEnd offset, then delegates to the flow's assembler.
func (s *server) handleFlows(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "disclosure-service: method not allowed", http.StatusMethodNotAllowed)
		return
	}
	request, err := parseFlowRequest(r.PathValue("flow"), r.URL.RawQuery)
	if err != nil {
		s.writeFlowError(w, r, err)
		return
	}
	if err := s.checkRegisterGuardianGovernanceParam(request); err != nil {
		s.writeFlowError(w, r, err)
		return
	}

	offset, err := s.acs.LedgerEnd(r.Context())
	if err != nil {
		s.writePublicError(w, r, upstreamErrorStatus(err), fmt.Errorf("ledger-end: %w", err))
		return
	}

	var resp *flowResponse
	switch typedRequest := request.(type) {
	case releaseRequest:
		resp, err = s.assembleRelease(r.Context(), typedRequest, offset)
	case mintRequest:
		resp, err = s.assembleMint(r.Context(), typedRequest, offset)
	case setPeerRequest:
		resp, err = s.assembleSetPeer(r.Context(), typedRequest, offset)
	case acceptAdminRequest:
		resp, err = s.assembleAcceptAdmin(r.Context(), typedRequest, offset)
	case transferRequest:
		resp, err = s.assembleTransfer(r.Context(), typedRequest, offset)
	case registerRequest:
		resp, err = s.assembleRegister(r.Context(), typedRequest, offset)
	case consolidateRequest:
		resp, err = s.assembleConsolidate(r.Context(), typedRequest, offset)
	default:
		err = newFlowError(http.StatusInternalServerError, "unhandled flow request %T", request)
	}
	if err == nil {
		err = checkAssembledFlowResponse(resp)
	}
	if err != nil {
		s.writeFlowError(w, r, err)
		return
	}
	s.writeFlowResponse(w, r, resp)
}

// writeFlowResponse encodes resp in full before it sends the status line, so an encode failure is
// still a 500. HTML escaping is off: each createArgument string keeps the bytes the participant
// sent. The Content-Type is application/json, and each response has X-Content-Type-Options: nosniff.
func (s *server) writeFlowResponse(w http.ResponseWriter, r *http.Request, resp *flowResponse) {
	var encoded bytes.Buffer
	encoder := json.NewEncoder(&encoded)
	encoder.SetEscapeHTML(false)
	if err := encoder.Encode(resp); err != nil {
		s.writePublicError(w, r, http.StatusInternalServerError, fmt.Errorf("encode flow %s response: %w", resp.Flow, err))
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

// handleManagers serves GET /v1/managers: every NttManager the gg reader party sees. Clients
// read the managerAddress here to fill the flow endpoints' manager param.
func (s *server) handleManagers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		http.Error(w, "disclosure-service: method not allowed", http.StatusMethodNotAllowed)
		return
	}
	offset, err := s.acs.LedgerEnd(r.Context())
	if err != nil {
		s.writePublicError(w, r, upstreamErrorStatus(err), fmt.Errorf("ledger-end: %w", err))
		return
	}
	managersQuery, err := s.flowQuery(tailNttManager, offset)
	if err != nil {
		s.writeFlowError(w, r, err)
		return
	}
	managersQuery.maxMatches = s.maxContracts
	managers, err := fetchDecodedQuery[daNttManager](r.Context(), s, managersQuery)
	if err != nil {
		s.writeFlowError(w, r, err)
		return
	}
	out := make([]managerEntry, 0, len(managers))
	for _, manager := range managers {
		managerID, err := parseNttManagerID(manager.value.ManagerID, "NttManager managerId")
		if err != nil {
			s.writeFlowError(w, r, err)
			return
		}
		var peers daNttManagerPeers
		if err := json.Unmarshal(manager.entry.CreateArgument, &peers); err != nil {
			s.writeFlowError(w, r, newFlowError(http.StatusInternalServerError, "decode NttManager peers for contract %s: %v", manager.entry.ContractID, err))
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
	if len(out) > s.maxContracts {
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
