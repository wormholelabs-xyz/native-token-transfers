package main

import (
	"net/http"
	"net/url"
	"slices"
	"strconv"
)

// maxFlowQueryBytes bounds the raw query string of each flow request other than register, and of
// each registry route.
const maxFlowQueryBytes = 1024

// percentEncodedBytesPerByte is the length of one byte as %XX.
const percentEncodedBytesPerByte = 3

// maxRegisterQueryBytes fits the longest valid register query, each value at its maximum length and
// fully percent-encoded. Parameter names count unencoded. vaa-digest comes with by-vaa=true only,
// and by-vaa=true with token-config=BurnMint only.
const maxRegisterQueryBytes = len("gg=") + percentEncodedBytesPerByte*maxPartyIDBytes +
	len("&by-vaa=") + percentEncodedBytesPerByte*len("true") +
	len("&admin=") + percentEncodedBytesPerByte*maxPartyIDBytes +
	len("&instrument-admin=") + percentEncodedBytesPerByte*maxPartyIDBytes +
	len("&instrument-id=") + percentEncodedBytesPerByte*instrumentIDMaxBytes +
	len("&token-config=") + percentEncodedBytesPerByte*len(tokenConfigBurnMint) +
	len("&vaa-digest=") + percentEncodedBytesPerByte*64

// Compile-time: maxRegisterQueryBytes == 4136.
const (
	_ = uint(maxRegisterQueryBytes - 4136)
	_ = uint(4136 - maxRegisterQueryBytes)
)

// maxNamedPreapprovalFlowQueryBytes fits the release parameters at their maximum length, the
// recipient fully percent-encoded. A contract id is hex and has no encoding.
const maxNamedPreapprovalFlowQueryBytes = len("manager=") + 64 +
	len("&digest=") + 64 +
	len("&recipient=") + percentEncodedBytesPerByte*maxPartyIDBytes +
	len("&preapproval=") + maxCantonContractIDHexLength

// Compile-time: maxNamedPreapprovalFlowQueryBytes == 1187.
const (
	_ = uint(maxNamedPreapprovalFlowQueryBytes - 1187)
	_ = uint(1187 - maxNamedPreapprovalFlowQueryBytes)
)

// Compile-time: the longest named-preapproval request line fits maxInboundHeaderBytes.
const _ = uint(maxInboundHeaderBytes - len("GET /v1/flows/accept-admin?") - maxNamedPreapprovalFlowQueryBytes - len(" HTTP/1.1\r\n"))

// Compile-time: the longest register request line fits maxInboundHeaderBytes.
const _ = uint(maxInboundHeaderBytes - len("GET /v1/flows/register?") - maxRegisterQueryBytes - len(" HTTP/1.1\r\n"))

// maxQueryBytesOfFlow is the raw query cap of flowName. An unknown flow gets maxFlowQueryBytes.
func maxQueryBytesOfFlow(flowName string) int {
	switch flowName {
	case "register":
		return maxRegisterQueryBytes
	case "release", "mint", "accept-admin", "transfer":
		return maxNamedPreapprovalFlowQueryBytes
	default:
		return maxFlowQueryBytes
	}
}

// flowParamNames lists the only query parameters each flow accepts.
var flowParamNames = map[string][]string{
	"release":      {"manager", "digest", "recipient", "preapproval"},
	"mint":         {"manager", "digest", "recipient", "preapproval"},
	"set-peer":     {"manager", "digest"},
	"accept-admin": {"manager", "digest", "preapproval"},
	"transfer":     {"manager", "preapproval", "omit-preapproval"},
	"register":     {"gg", "by-vaa", "admin", "instrument-admin", "instrument-id", "token-config", "vaa-digest"},
	"consolidate":  {"manager"},
}

// checkFlowQuery returns each parameter's single value. A repeated or unknown parameter is a 400.
func checkFlowQuery(flowName, rawQuery string) (map[string]string, error) {
	maxQueryBytes := maxQueryBytesOfFlow(flowName)
	if maxQueryBytes != maxFlowQueryBytes && maxQueryBytes != maxRegisterQueryBytes && maxQueryBytes != maxNamedPreapprovalFlowQueryBytes {
		panic("disclosure-service: maxQueryBytesOfFlow returned an unknown cap")
	}
	if len(rawQuery) > maxQueryBytes {
		return nil, newFlowError(http.StatusRequestURITooLong, "query is %d bytes, the limit is %d", len(rawQuery), maxQueryBytes)
	}
	allowedNames, known := flowParamNames[flowName]
	if !known {
		return nil, newFlowError(http.StatusNotFound, "unknown flow %q", truncateForError(flowName))
	}
	parsedQuery, err := url.ParseQuery(rawQuery)
	if err != nil {
		return nil, newFlowError(http.StatusBadRequest, "malformed query")
	}
	singleValues := make(map[string]string, len(parsedQuery))
	for name, values := range parsedQuery {
		if !slices.Contains(allowedNames, name) {
			return nil, newFlowError(http.StatusBadRequest, "unknown parameter %q for flow %s", truncateForError(name), flowName)
		}
		if len(values) != 1 {
			return nil, newFlowError(http.StatusBadRequest, "parameter %s given %d times", name, len(values))
		}
		singleValues[name] = values[0]
	}
	if len(singleValues) > len(allowedNames) {
		panic("disclosure-service: checkFlowQuery kept more parameters than the flow allows")
	}
	return singleValues, nil
}

// managerAddressHex is 64 lowercase hex characters. Only parseManagerAddressHex builds one.
type managerAddressHex struct{ managerAddressHexText string }

// vaaDigestHex is 64 lowercase hex characters. Only parseVAADigestHex builds one.
type vaaDigestHex struct{ vaaDigestHexText string }

func (address managerAddressHex) String() string { return address.managerAddressHexText }
func (digest vaaDigestHex) String() string       { return digest.vaaDigestHexText }

func parseManagerAddressHex(raw string) (managerAddressHex, error) {
	lowercaseHex, err := parseHex64(raw, "manager")
	return managerAddressHex{managerAddressHexText: lowercaseHex}, err
}

func parseVAADigestHex(raw string) (vaaDigestHex, error) {
	return parseHex64Param(raw, "digest")
}

// parseHex64Param parses a VAA digest from the query parameter paramName.
func parseHex64Param(raw, paramName string) (vaaDigestHex, error) {
	lowercaseHex, err := parseHex64(raw, paramName)
	return vaaDigestHex{vaaDigestHexText: lowercaseHex}, err
}

// parseHex64 requires exactly 64 lowercase hex characters (32 bytes): the canonical form of the
// Daml 32-byte types (NttManagerAddress, VaaDigest). It refuses white space and uppercase.
func parseHex64(raw, paramName string) (string, error) {
	if len(raw) != 64 {
		return "", newFlowError(http.StatusBadRequest, "%s must be exactly 64 lowercase hex characters, got %d bytes", paramName, len(raw))
	}
	for _, character := range raw {
		if !(character >= '0' && character <= '9') && !(character >= 'a' && character <= 'f') {
			return "", newFlowError(http.StatusBadRequest, "%s must be lowercase hex, got %q", paramName, truncateForError(raw))
		}
	}
	return raw, nil
}

// preapprovalContractID is the contract id of the DepositPreapproval or TransferPreapproval that a
// client names. Only parsePreapprovalParam builds one.
type preapprovalContractID struct{ preapprovalContractIDValue contractID }

func (named preapprovalContractID) String() string {
	return string(named.preapprovalContractIDValue)
}

// parsePreapprovalParam returns nil for an absent preapproval parameter.
func parsePreapprovalParam(params map[string]string) (*preapprovalContractID, error) {
	rawContractID, present, err := optionalParam(params, "preapproval")
	if err != nil || !present {
		return nil, err
	}
	parsedContractID, err := parseCantonContractID(rawContractID)
	if err != nil {
		return nil, newFlowError(http.StatusBadRequest, "preapproval is not a contract id: %s", truncateForError(err.Error()))
	}
	return &preapprovalContractID{preapprovalContractIDValue: parsedContractID}, nil
}

// parseOmitPreapprovalParam reads the transfer flow's omit-preapproval: exactly "true" or "false".
// An absent value is false.
func parseOmitPreapprovalParam(params map[string]string) (bool, error) {
	rawOmit, present, err := optionalParam(params, "omit-preapproval")
	if err != nil || !present {
		return false, err
	}
	switch rawOmit {
	case "true":
		return true, nil
	case "false":
		return false, nil
	default:
		return false, newFlowError(http.StatusBadRequest, "omit-preapproval must be true or false, got %q", truncateForError(rawOmit))
	}
}

// parseByVAA reads the register flow's by-vaa value. An absent value is false.
func parseByVAA(raw string, present bool) (bool, error) {
	if !present {
		return false, nil
	}
	byVAA, err := strconv.ParseBool(raw)
	if err != nil {
		return false, newFlowError(http.StatusBadRequest, "by-vaa must be a bool, got %q", truncateForError(raw))
	}
	return byVAA, nil
}

// flowRequest is one flow's parsed query: releaseRequest, mintRequest, setPeerRequest,
// acceptAdminRequest, transferRequest, registerRequest, or consolidateRequest.
type flowRequest interface {
	flowName() string
}

type releaseRequest struct {
	manager          managerAddressHex
	digest           vaaDigestHex
	recipient        partyID                // optional
	namedPreapproval *preapprovalContractID // optional; needs recipient
}

type mintRequest struct {
	manager          managerAddressHex
	digest           vaaDigestHex
	recipient        partyID
	namedPreapproval *preapprovalContractID // optional
}

type setPeerRequest struct {
	manager managerAddressHex
	digest  vaaDigestHex
}

type acceptAdminRequest struct {
	manager          managerAddressHex
	digest           vaaDigestHex
	namedPreapproval *preapprovalContractID // optional: the nttCustody TransferPreapproval
}

type transferRequest struct {
	manager          managerAddressHex
	namedPreapproval *preapprovalContractID // optional: the reserve custodian TransferPreapproval
	// omitPreapproval serves the flow without the reserve custodian TransferPreapproval, for a
	// client that uses only the other roles. Exclusive with namedPreapproval.
	omitPreapproval bool
}

type registerRequest struct {
	guardianGovernance partyID // optional
	byVAA              bool
	tokenConfig        nttTokenConfig
	admin              partyID // the registering admin
	instrumentAdmin    partyID
	instrumentID       instrumentIDText
	vaaDigest          vaaDigestHex // RegisterManagerByVaa: the registration VAA digest; zero without by-vaa
}

type consolidateRequest struct {
	manager managerAddressHex
}

func (releaseRequest) flowName() string     { return "release" }
func (mintRequest) flowName() string        { return "mint" }
func (setPeerRequest) flowName() string     { return "set-peer" }
func (acceptAdminRequest) flowName() string { return "accept-admin" }
func (transferRequest) flowName() string    { return "transfer" }
func (registerRequest) flowName() string    { return "register" }
func (consolidateRequest) flowName() string { return "consolidate" }

// parseFlowRequest checks the query and builds the flow's typed request. It is pure.
func parseFlowRequest(flowName, rawQuery string) (flowRequest, error) {
	params, err := checkFlowQuery(flowName, rawQuery)
	if err != nil {
		return nil, err
	}
	switch flowName {
	case "release":
		manager, digest, err := parseManagerAndDigest(params)
		if err != nil {
			return nil, err
		}
		recipient, err := optionalPartyParam(params, "recipient")
		if err != nil {
			return nil, err
		}
		namedPreapproval, err := parsePreapprovalParam(params)
		if err != nil {
			return nil, err
		}
		if namedPreapproval != nil && recipient == "" {
			return nil, newFlowError(http.StatusBadRequest, "preapproval needs recipient")
		}
		return releaseRequest{manager: manager, digest: digest, recipient: recipient, namedPreapproval: namedPreapproval}, nil
	case "mint":
		manager, digest, err := parseManagerAndDigest(params)
		if err != nil {
			return nil, err
		}
		rawRecipient, err := requiredParam(params, "recipient")
		if err != nil {
			return nil, err
		}
		recipient, err := parseRequestPartyID(rawRecipient, "recipient")
		if err != nil {
			return nil, err
		}
		namedPreapproval, err := parsePreapprovalParam(params)
		if err != nil {
			return nil, err
		}
		return mintRequest{manager: manager, digest: digest, recipient: recipient, namedPreapproval: namedPreapproval}, nil
	case "set-peer":
		manager, digest, err := parseManagerAndDigest(params)
		if err != nil {
			return nil, err
		}
		return setPeerRequest{manager: manager, digest: digest}, nil
	case "accept-admin":
		manager, digest, err := parseManagerAndDigest(params)
		if err != nil {
			return nil, err
		}
		namedPreapproval, err := parsePreapprovalParam(params)
		if err != nil {
			return nil, err
		}
		return acceptAdminRequest{manager: manager, digest: digest, namedPreapproval: namedPreapproval}, nil
	case "transfer":
		manager, err := parseManagerParam(params)
		if err != nil {
			return nil, err
		}
		namedPreapproval, err := parsePreapprovalParam(params)
		if err != nil {
			return nil, err
		}
		omitPreapproval, err := parseOmitPreapprovalParam(params)
		if err != nil {
			return nil, err
		}
		if omitPreapproval && namedPreapproval != nil {
			return nil, newFlowError(http.StatusBadRequest, "omit-preapproval=true and preapproval exclude each other")
		}
		return transferRequest{manager: manager, namedPreapproval: namedPreapproval, omitPreapproval: omitPreapproval}, nil
	case "consolidate":
		manager, err := parseManagerParam(params)
		if err != nil {
			return nil, err
		}
		return consolidateRequest{manager: manager}, nil
	case "register":
		guardianGovernance, err := optionalPartyParam(params, "gg")
		if err != nil {
			return nil, err
		}
		rawByVAA, byVAAPresent := params["by-vaa"]
		byVAA, err := parseByVAA(rawByVAA, byVAAPresent)
		if err != nil {
			return nil, err
		}
		if byVAA && guardianGovernance == "" {
			return nil, newFlowError(http.StatusBadRequest, "gg is required when by-vaa=true")
		}
		admin, err := requiredPartyParam(params, "admin")
		if err != nil {
			return nil, err
		}
		instrumentAdmin, err := requiredPartyParam(params, "instrument-admin")
		if err != nil {
			return nil, err
		}
		rawTokenConfig, err := requiredParam(params, "token-config")
		if err != nil {
			return nil, err
		}
		tokenConfig, err := parseNttTokenConfig(rawTokenConfig)
		if err != nil {
			return nil, err
		}
		// RegisterManagerByVaa registers BurnMint only.
		if byVAA && !tokenConfig.isBurnMint() {
			return nil, newFlowError(http.StatusBadRequest, "token-config must be %s when by-vaa=true", tokenConfigBurnMint)
		}
		// RegisterManagerByVaa builds the InstrumentId with admin = guardianGovernance.
		if byVAA && instrumentAdmin != guardianGovernance {
			return nil, newFlowError(http.StatusBadRequest, "instrument-admin must be gg when by-vaa=true")
		}
		// RegisterManager requires gg to administer a BurnMint instrument. Without gg, assembleRegister checks it.
		if tokenConfig.isBurnMint() && guardianGovernance != "" && instrumentAdmin != guardianGovernance {
			return nil, newFlowError(http.StatusBadRequest, "instrument-admin must be gg with token-config=%s", tokenConfigBurnMint)
		}
		rawInstrumentID, err := requiredParam(params, "instrument-id")
		if err != nil {
			return nil, err
		}
		instrumentID, err := parseInstrumentIDText(rawInstrumentID)
		if err != nil {
			return nil, err
		}
		rawVAADigest, vaaDigestPresent := params["vaa-digest"]
		if byVAA != vaaDigestPresent {
			return nil, newFlowError(http.StatusBadRequest, "vaa-digest is required with by-vaa=true and refused without it")
		}
		var vaaDigest vaaDigestHex
		if byVAA {
			if vaaDigest, err = parseHex64Param(rawVAADigest, "vaa-digest"); err != nil {
				return nil, err
			}
		}
		return registerRequest{guardianGovernance: guardianGovernance, byVAA: byVAA, tokenConfig: tokenConfig, admin: admin,
			instrumentAdmin: instrumentAdmin, instrumentID: instrumentID, vaaDigest: vaaDigest}, nil
	default:
		panic("disclosure-service: flowParamNames and parseFlowRequest disagree on flow " + flowName)
	}
}

func requiredParam(params map[string]string, name string) (string, error) {
	paramValue := params[name]
	if paramValue == "" {
		return "", newFlowError(http.StatusBadRequest, "%s is required", name)
	}
	return paramValue, nil
}

func requiredPartyParam(params map[string]string, name string) (partyID, error) {
	rawParty, err := requiredParam(params, name)
	if err != nil {
		return "", err
	}
	return parseRequestPartyID(rawParty, name)
}

// optionalParam returns an absent parameter as "", false. A present, empty parameter is a 400.
func optionalParam(params map[string]string, name string) (string, bool, error) {
	paramValue, present := params[name]
	if !present {
		return "", false, nil
	}
	if paramValue == "" {
		return "", true, newFlowError(http.StatusBadRequest, "%s is empty", name)
	}
	return paramValue, true, nil
}

// optionalPartyParam returns an absent parameter as "". A present value must parse as a party id.
func optionalPartyParam(params map[string]string, name string) (partyID, error) {
	rawParty, present, err := optionalParam(params, name)
	if err != nil || !present {
		return "", err
	}
	return parseRequestPartyID(rawParty, name)
}

func parseManagerParam(params map[string]string) (managerAddressHex, error) {
	rawManager, err := requiredParam(params, "manager")
	if err != nil {
		return managerAddressHex{}, err
	}
	return parseManagerAddressHex(rawManager)
}

func parseManagerAndDigest(params map[string]string) (managerAddressHex, vaaDigestHex, error) {
	manager, err := parseManagerParam(params)
	if err != nil {
		return managerAddressHex{}, vaaDigestHex{}, err
	}
	rawDigest, err := requiredParam(params, "digest")
	if err != nil {
		return managerAddressHex{}, vaaDigestHex{}, err
	}
	digest, err := parseVAADigestHex(rawDigest)
	if err != nil {
		return managerAddressHex{}, vaaDigestHex{}, err
	}
	return manager, digest, nil
}
