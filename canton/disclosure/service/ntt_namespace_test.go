package main

import (
	"encoding/json"
	"net/http"
	"strings"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// Expected values from Daml Wormhole.Ntt.Manager.nttLockUnlockNamespaceFromText. All four rows
// are pinned in Test.TestNtt.testNamespaceVector.
func TestNttLockUnlockNamespaceVectors(t *testing.T) {
	const (
		vectorInstrumentAdmin = "vector-instrument-admin::1220deadbeef"
		vectorAdmin           = "vector-admin::1220cafebabe"
		issuerParty           = "Issuer::1220aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"
		adminParty            = "Admin::1220bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
	)
	cases := []struct {
		name              string
		instrumentAdmin   partyID
		instrumentID      string
		admin             partyID
		managerID         json.Number
		expectedNamespace string
	}{
		{"managerId 0", vectorInstrumentAdmin, "VECTOR", vectorAdmin, "0", "ntt:ab792801446bfcbef62e6559bd83cae570df69488931273fd99820325a7b8af0"},
		{"managerId 1", vectorInstrumentAdmin, "VECTOR", vectorAdmin, "1", "ntt:a44d5b55fdec9b03b477c21b889233da8c500f8f04cf614dcbeeaf93192d4731"},
		{"managerId 2^63-1", vectorInstrumentAdmin, "VECTOR", vectorAdmin, "9223372036854775807", "ntt:937f5dafd928db0ec0c7f10242629b30f8780dc6890444093111a125dfcb9f80"},
		{"multi-byte instrument id, managerId 256", issuerParty, "é€😀", adminParty, "256", "ntt:0c47bf36a16b89849a9e423a11675fe9ca416e0ffb7c6584abb25807759ff3cd"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			instrumentID, err := parseInstrumentIDText(tc.instrumentID)
			require.NoError(t, err)
			managerID, err := parseNttManagerID(tc.managerID, "NttGovernance nextId")
			require.NoError(t, err)
			namespace := nttLockUnlockNamespace(tc.instrumentAdmin, instrumentID, tc.admin, managerID)
			assert.Equal(t, tc.expectedNamespace, namespace.replayNamespaceText)
			reparsed, err := parseReplayNamespace(namespace.replayNamespaceText)
			require.NoError(t, err)
			assert.Equal(t, namespace, reparsed)
		})
	}
}

// Expected values from Daml Wormhole.Ntt.Manager.nttBurnMintNamespaceFromText. All three rows
// are pinned in Test.TestNtt.testNamespaceVector.
func TestNttBurnMintNamespaceVectors(t *testing.T) {
	cases := []struct {
		name              string
		instrumentAdmin   partyID
		instrumentID      string
		expectedNamespace string
	}{
		{"ASCII instrument id", "vector-instrument-admin::1220deadbeef", "VECTOR", "ntt:0ae4be045abee9b02a9656705d750cf215007ad46d63787cf515cefe5b8eb6d0"},
		{"multi-byte instrument id", "Issuer::1220aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa", "é€😀", "ntt:c07137a9809f04bbc99fe6dc6bb892fd4ecc80fc3a5debe8406f0ec16f5b3258"},
		{"register flow fixture", testGuardianGovernanceParty, testRegisterInstrumentID, testBurnMintRegisterClaimNamespace},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			instrumentID, err := parseInstrumentIDText(tc.instrumentID)
			require.NoError(t, err)
			namespace := nttBurnMintNamespace(tc.instrumentAdmin, instrumentID)
			assert.Equal(t, tc.expectedNamespace, namespace.replayNamespaceText)
			reparsed, err := parseReplayNamespace(namespace.replayNamespaceText)
			require.NoError(t, err)
			assert.Equal(t, namespace, reparsed)
		})
	}
}

// The burn/mint preimage has no length prefix on its tag, so neither tag may be a prefix of the other.
func TestNttNamespaceTagsArePrefixFree(t *testing.T) {
	require.NotEqual(t, nttLockUnlockNamespaceDomainTag, nttBurnMintNamespaceDomainTag)
	assert.False(t, strings.HasPrefix(nttLockUnlockNamespaceDomainTag, nttBurnMintNamespaceDomainTag))
	assert.False(t, strings.HasPrefix(nttBurnMintNamespaceDomainTag, nttLockUnlockNamespaceDomainTag))
}

func TestNttNamespaceSeparatesInputs(t *testing.T) {
	instrumentID, err := parseInstrumentIDText("VECTOR")
	require.NoError(t, err)
	otherInstrumentID, err := parseInstrumentIDText("VECTOR2")
	require.NoError(t, err)
	managerID, err := parseNttManagerID("0", "NttGovernance nextId")
	require.NoError(t, err)
	baseline := nttLockUnlockNamespace("a::1220", instrumentID, "b::1220", managerID)
	swappedParties := nttLockUnlockNamespace("b::1220", instrumentID, "a::1220", managerID)
	assert.NotEqual(t, baseline, swappedParties)
	burnMintBaseline := nttBurnMintNamespace("a::1220", instrumentID)
	assert.NotEqual(t, baseline, burnMintBaseline)
	assert.NotEqual(t, burnMintBaseline, nttBurnMintNamespace("b::1220", instrumentID))
	assert.NotEqual(t, burnMintBaseline, nttBurnMintNamespace("a::1220", otherInstrumentID))
}

// A burn/mint namespace depends on the instrument only; a lock/unlock namespace also on the
// registering admin and the managerId.
func TestNttDeploymentNamespaceByTokenConfig(t *testing.T) {
	instrumentID, err := parseInstrumentIDText(testRegisterInstrumentID)
	require.NoError(t, err)
	burnMint, err := parseNttTokenConfig(tokenConfigBurnMint)
	require.NoError(t, err)
	lockUnlock, err := parseNttTokenConfig(tokenConfigLockUnlock)
	require.NoError(t, err)
	managerIDThree, err := parseNttManagerID("3", "NttGovernance nextId")
	require.NoError(t, err)
	managerIDFour, err := parseNttManagerID("4", "NttGovernance nextId")
	require.NoError(t, err)
	const gg = testGuardianGovernanceParty
	const otherAdmin = "other" + testPartyFingerprintSuffix
	cases := []struct {
		name              string
		tokenConfig       nttTokenConfig
		admin             partyID
		managerID         nttManagerID
		expectedNamespace replayNamespace
	}{
		{"burn/mint, managerId 3", burnMint, testRecipient, managerIDThree, nttBurnMintNamespace(gg, instrumentID)},
		{"burn/mint, managerId 4", burnMint, testRecipient, managerIDFour, nttBurnMintNamespace(gg, instrumentID)},
		{"burn/mint, another admin", burnMint, otherAdmin, managerIDThree, nttBurnMintNamespace(gg, instrumentID)},
		{"lock/unlock, managerId 3", lockUnlock, testRecipient, managerIDThree, nttLockUnlockNamespace(gg, instrumentID, testRecipient, managerIDThree)},
		{"lock/unlock, managerId 4", lockUnlock, testRecipient, managerIDFour, nttLockUnlockNamespace(gg, instrumentID, testRecipient, managerIDFour)},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			assert.Equal(t, tc.expectedNamespace, nttDeploymentNamespace(tc.tokenConfig, gg, instrumentID, tc.admin, tc.managerID))
		})
	}
	assert.Equal(t, testBurnMintRegisterClaimNamespace, nttBurnMintNamespace(gg, instrumentID).replayNamespaceText)
	assert.Equal(t, testRegisterClaimNamespace, nttLockUnlockNamespace(gg, instrumentID, testRecipient, managerIDThree).replayNamespaceText)
	assert.NotEqual(t, nttLockUnlockNamespace(gg, instrumentID, testRecipient, managerIDThree), nttBurnMintNamespace(gg, instrumentID))
	assert.NotEqual(t, nttLockUnlockNamespace(gg, instrumentID, testRecipient, managerIDThree), nttLockUnlockNamespace(gg, instrumentID, testRecipient, managerIDFour))
}

func TestParseNttTokenConfig(t *testing.T) {
	cases := []struct {
		name          string
		rawConfig     string
		wantBurnMint  bool
		expectedError string
	}{
		{"BurnMint", "BurnMint", true, ""},
		{"LockUnlock", "LockUnlock", false, ""},
		{"lower case", "burnmint", false, `token-config must be BurnMint or LockUnlock, got "burnmint"`},
		{"trailing space", "LockUnlock ", false, `token-config must be BurnMint or LockUnlock, got "LockUnlock "`},
		{"kebab case", "burn-mint", false, `token-config must be BurnMint or LockUnlock, got "burn-mint"`},
		{"empty", "", false, `token-config must be BurnMint or LockUnlock, got ""`},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			tokenConfig, err := parseNttTokenConfig(tc.rawConfig)
			if tc.expectedError != "" {
				requireFlowErrorStatus(t, err, http.StatusBadRequest)
				assert.Contains(t, err.Error(), tc.expectedError)
				return
			}
			require.NoError(t, err)
			assert.Equal(t, tc.wantBurnMint, tokenConfig.isBurnMint())
			assert.Equal(t, tc.rawConfig, tokenConfig.String())
		})
	}
}

func TestParseInstrumentIDText(t *testing.T) {
	cases := []struct {
		name          string
		rawID         string
		expectedError string
	}{
		{"one byte", "x", ""},
		{"token standard style", "wormhole-ntt:instrument-1", ""},
		{"multi-byte characters", "é€😀", ""},
		{"exactly the byte limit", strings.Repeat("i", instrumentIDMaxBytes), ""},
		{"empty", "", "instrument-id has 0 bytes, expected 1 to 512"},
		{"one byte over the limit", strings.Repeat("i", instrumentIDMaxBytes+1), "instrument-id has 513 bytes, expected 1 to 512"},
		{"multi-byte characters over the limit", strings.Repeat("é", instrumentIDMaxBytes/2+1), "instrument-id has 514 bytes, expected 1 to 512"},
		{"invalid UTF-8", "id\xff", "instrument-id is not valid UTF-8"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			instrumentID, err := parseInstrumentIDText(tc.rawID)
			if tc.expectedError == "" {
				require.NoError(t, err)
				assert.Equal(t, tc.rawID, instrumentID.instrumentIDUTF8Text)
				return
			}
			requireFlowErrorStatus(t, err, http.StatusBadRequest)
			assert.Contains(t, err.Error(), tc.expectedError)
		})
	}
}

func TestParseNttManagerID(t *testing.T) {
	cases := []struct {
		name             string
		rawNextID        json.Number
		expectedDecimal  string
		expectedErrorMsg string
	}{
		{"zero", "0", "0", ""},
		{"one", "1", "1", ""},
		{"2^63-1", "9223372036854775807", "9223372036854775807", ""},
		{"2^63", "9223372036854775808", "", "not a decimal integer from 0 to 9223372036854775807"},
		{"negative", "-1", "", "not a decimal integer from 0 to 9223372036854775807"},
		{"leading zero", "01", "", "not a decimal integer from 0 to 9223372036854775807"},
		{"plus sign", "+1", "", "not a decimal integer from 0 to 9223372036854775807"},
		{"decimal point", "1.0", "", "not a decimal integer from 0 to 9223372036854775807"},
		{"exponent", "1e3", "", "not a decimal integer from 0 to 9223372036854775807"},
		{"empty", "", "", "not a decimal integer from 0 to 9223372036854775807"},
		{"text", "abc", "", "not a decimal integer from 0 to 9223372036854775807"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			for _, fieldLabel := range []string{"NttGovernance nextId", "NttManager managerId"} {
				managerID, err := parseNttManagerID(tc.rawNextID, fieldLabel)
				if tc.expectedErrorMsg == "" {
					require.NoError(t, err)
					assert.Equal(t, tc.expectedDecimal, managerID.String())
					continue
				}
				requireFlowErrorStatus(t, err, http.StatusInternalServerError)
				assert.Contains(t, err.Error(), fieldLabel+" ")
				assert.Contains(t, err.Error(), tc.expectedErrorMsg)
			}
		})
	}
}

func TestNttManagerIDMarshalsAsDecimalString(t *testing.T) {
	cases := []struct {
		name                 string
		rawManagerID         json.Number
		wantManagerIDDecimal string
	}{
		{"zero", "0", "0"},
		{"2^63-1", "9223372036854775807", "9223372036854775807"},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			managerID, err := parseNttManagerID(tc.rawManagerID, "NttGovernance nextId")
			require.NoError(t, err)
			registerJSON, err := json.Marshal(flowResponse{
				Flow:        "register",
				Disclosures: []flowDisclosureEntry{},
				Missing:     []flowMissingEntry{},
				ManagerID:   &managerID,
			})
			require.NoError(t, err)
			assert.Equal(t,
				`{"flow":"register","disclosures":[],"missing":[],"managerId":"`+tc.wantManagerIDDecimal+`"}`,
				string(registerJSON))
			managerJSON, err := json.Marshal(managerEntry{ManagerID: managerID})
			require.NoError(t, err)
			assert.Equal(t,
				`{"managerAddress":"","contractId":"","chainId":0,"managerId":"`+tc.wantManagerIDDecimal+
					`","tokenConfig":"","instrumentId":{"admin":"","id":""},"reserveCustodian":"","paused":false,"admin":""}`,
				string(managerJSON))
		})
	}
}

func TestNttManagerIDMarshalPanicsAbove2Pow63Minus1(t *testing.T) {
	cases := []struct {
		name     string
		idNumber uint64
	}{
		{"2^63", 1 << 63},
		{"2^64-1", 1<<64 - 1},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			managerID := nttManagerID{idNumber: tc.idNumber}
			assert.Panics(t, func() { _, _ = managerID.MarshalText() })
			assert.Panics(t, func() { _, _ = json.Marshal(managerEntry{ManagerID: managerID}) })
		})
	}
}
