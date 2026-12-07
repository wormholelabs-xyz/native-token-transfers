package main

import (
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"math"
	"net/http"
	"strconv"
	"unicode/utf8"
)

// Wormhole.Ntt.Manager nttLockUnlockNamespaceFromText and nttBurnMintNamespaceFromText constants.
// The tags are hashed without a length prefix: neither may be a prefix of the other.
const (
	nttLockUnlockNamespaceDomainTag = "wormhole:ntt-namespace:v1"
	nttBurnMintNamespaceDomainTag   = "wormhole:ntt-burn-mint-namespace:v1"
	nttNamespacePrefix              = "ntt:"
	nttNamespaceCharacters          = len(nttNamespacePrefix) + 2*keccak256DigestByteCount
	instrumentIDMinBytes            = 1
	instrumentIDMaxBytes            = maxRegistryIdentifierLength
	nttManagerIDMaxDecimal          = "9223372036854775807"
)

// Compile-time: the derived namespace fits the core replay-namespace bounds.
const (
	_ = uint(replayNamespaceMaxLength - nttNamespaceCharacters)
	_ = uint(nttNamespaceCharacters - replayNamespaceMinLength)
)

// instrumentIDText is the id of a CIP-56 InstrumentId, valid UTF-8 of 1 to instrumentIDMaxBytes
// bytes (the service bound maxRegistryIdentifierLength).
// Only parseInstrumentIDText builds one.
type instrumentIDText struct{ instrumentIDUTF8Text string }

func parseInstrumentIDText(raw string) (instrumentIDText, error) {
	if !utf8.ValidString(raw) {
		return instrumentIDText{}, newFlowError(http.StatusBadRequest, "instrument-id is not valid UTF-8")
	}
	if len(raw) < instrumentIDMinBytes || len(raw) > instrumentIDMaxBytes {
		return instrumentIDText{}, newFlowError(http.StatusBadRequest, "instrument-id has %d bytes, expected %d to %d",
			len(raw), instrumentIDMinBytes, instrumentIDMaxBytes)
	}
	return instrumentIDText{instrumentIDUTF8Text: raw}, nil
}

// nttManagerID is a Daml Int managerId: 0 to 2^63-1. Only parseNttManagerID builds one.
type nttManagerID struct{ idNumber uint64 }

func (managerID nttManagerID) String() string { return strconv.FormatUint(managerID.idNumber, 10) }

// MarshalText writes the canonical decimal, so JSON carries managerId as a string, as the JSON
// Ledger API writes a Daml Int.
func (managerID nttManagerID) MarshalText() ([]byte, error) {
	if managerID.idNumber > math.MaxInt64 {
		panic("disclosure-service: nttManagerID above 2^63-1")
	}
	managerIDDecimal := managerID.String()
	if _, err := parseNttManagerID(json.Number(managerIDDecimal), "marshaled managerId"); err != nil {
		panic(fmt.Sprintf("disclosure-service: nttManagerID marshals to a non-canonical decimal: %v", err))
	}
	return []byte(managerIDDecimal), nil
}

// parseNttManagerID reads a ledger managerId, for example NttGovernance.nextId. It accepts only
// the canonical decimal form. A ledger value outside 0 to 2^63-1 is a 500 that names fieldLabel.
func parseNttManagerID(rawManagerID json.Number, fieldLabel string) (nttManagerID, error) {
	if fieldLabel == "" {
		panic("disclosure-service: parseNttManagerID without a field label")
	}
	parsed, err := strconv.ParseInt(string(rawManagerID), 10, 64)
	if err != nil || parsed < 0 || strconv.FormatInt(parsed, 10) != string(rawManagerID) {
		return nttManagerID{}, newFlowError(http.StatusInternalServerError,
			"%s %q is not a decimal integer from 0 to %s", fieldLabel, truncateForError(string(rawManagerID)), nttManagerIDMaxDecimal)
	}
	managerID := nttManagerID{idNumber: uint64(parsed)}
	if managerID.String() != string(rawManagerID) {
		panic("disclosure-service: parseNttManagerID does not round-trip")
	}
	return managerID, nil
}

// nttTokenConfig is the NttTokenConfig of a registration. Only parseNttTokenConfig builds one.
type nttTokenConfig struct{ damlConstructorName string }

// parseNttTokenConfig accepts only the Daml constructor names BurnMint and LockUnlock.
func parseNttTokenConfig(raw string) (nttTokenConfig, error) {
	switch raw {
	case tokenConfigBurnMint, tokenConfigLockUnlock:
		return nttTokenConfig{damlConstructorName: raw}, nil
	default:
		return nttTokenConfig{}, newFlowError(http.StatusBadRequest, "token-config must be %s or %s, got %q",
			tokenConfigBurnMint, tokenConfigLockUnlock, truncateForError(raw))
	}
}

func (tokenConfig nttTokenConfig) String() string { return tokenConfig.damlConstructorName }

func (tokenConfig nttTokenConfig) isBurnMint() bool {
	switch tokenConfig.damlConstructorName {
	case tokenConfigBurnMint:
		return true
	case tokenConfigLockUnlock:
		return false
	default:
		panic("disclosure-service: nttTokenConfig of an unparsed token-config")
	}
}

// nttDeploymentNamespace is Wormhole.Ntt.Manager.nttDeploymentNamespaceFor.
func nttDeploymentNamespace(tokenConfig nttTokenConfig, instrumentAdmin partyID, instrumentID instrumentIDText, admin partyID, managerID nttManagerID) replayNamespace {
	if tokenConfig.isBurnMint() {
		return nttBurnMintNamespace(instrumentAdmin, instrumentID)
	}
	return nttLockUnlockNamespace(instrumentAdmin, instrumentID, admin, managerID)
}

// nttLockUnlockNamespace is Wormhole.Ntt.Manager.nttLockUnlockNamespaceFromText:
// "ntt:" ‖ hex(keccak256(utf8(tag) ‖ lp(instrumentAdmin) ‖ lp(instrumentID) ‖ lp(admin) ‖ be64(managerID))).
func nttLockUnlockNamespace(instrumentAdmin partyID, instrumentID instrumentIDText, admin partyID, managerID nttManagerID) replayNamespace {
	// SECURITY: intToBytesN managerId 8 aborts outside 0 to 2^64-1; Daml Int caps it at 2^63-1.
	if managerID.idNumber > uint64(1<<63-1) {
		panic("disclosure-service: nttLockUnlockNamespace managerId exceeds 2^63-1")
	}
	if instrumentID.instrumentIDUTF8Text == "" {
		panic("disclosure-service: nttLockUnlockNamespace of an unparsed instrument id")
	}
	preimage := []byte(nttLockUnlockNamespaceDomainTag)
	preimage = append(preimage, coreLengthPrefixed([]byte(instrumentAdmin))...)
	preimage = append(preimage, coreLengthPrefixed([]byte(instrumentID.instrumentIDUTF8Text))...)
	preimage = append(preimage, coreLengthPrefixed([]byte(admin))...)
	preimage = binary.BigEndian.AppendUint64(preimage, managerID.idNumber)
	return nttNamespaceOfPreimage(preimage)
}

// nttBurnMintNamespace is Wormhole.Ntt.Manager.nttBurnMintNamespaceFromText:
// "ntt:" ‖ hex(keccak256(utf8(tag) ‖ lp(instrumentAdmin) ‖ lp(instrumentID))). One per instrument.
func nttBurnMintNamespace(instrumentAdmin partyID, instrumentID instrumentIDText) replayNamespace {
	if instrumentID.instrumentIDUTF8Text == "" {
		panic("disclosure-service: nttBurnMintNamespace of an unparsed instrument id")
	}
	preimage := []byte(nttBurnMintNamespaceDomainTag)
	preimage = append(preimage, coreLengthPrefixed([]byte(instrumentAdmin))...)
	preimage = append(preimage, coreLengthPrefixed([]byte(instrumentID.instrumentIDUTF8Text))...)
	return nttNamespaceOfPreimage(preimage)
}

// nttNamespaceOfPreimage is "ntt:" ‖ hex(keccak256(preimage)), checked as a replay namespace.
func nttNamespaceOfPreimage(preimage []byte) replayNamespace {
	digest := keccak256Digest(preimage)
	namespaceText := nttNamespacePrefix + hex.EncodeToString(digest[:])
	if len(namespaceText) != nttNamespaceCharacters {
		panic("disclosure-service: NTT namespace is not 68 characters")
	}
	namespace, err := parseReplayNamespace(namespaceText)
	if err != nil {
		panic("disclosure-service: NTT namespace is not a valid replay namespace: " + err.Error())
	}
	return namespace
}
