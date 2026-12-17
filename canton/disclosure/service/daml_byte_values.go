package main

import (
	"encoding/json"
	"fmt"
)

// damlByteValue is the Ledger API JSON of a Daml constrained byte value: a
// variant {"tag": "<type name>", "value": "<lowercase hex>"} (wormhole-core-bridge
// Wormhole.Core.Bytes, ntt Wormhole.Ntt.Bytes).
type damlByteValue struct {
	Tag   *string `json:"tag"`
	Value *string `json:"value"`
}

// decodeDamlByteValue requires the variant of typeName whose value is lowercase hex of
// minimumHexLength to maximumHexLength characters.
func decodeDamlByteValue(rawDamlJSON []byte, typeName string, minimumHexLength, maximumHexLength int) (string, error) {
	var byteValue damlByteValue
	if err := json.Unmarshal(rawDamlJSON, &byteValue); err != nil {
		return "", fmt.Errorf("%s: not a {tag, value} variant: %w", typeName, err)
	}
	if byteValue.Tag == nil || byteValue.Value == nil {
		return "", fmt.Errorf("%s: variant has no tag or no value", typeName)
	}
	if *byteValue.Tag != typeName {
		return "", fmt.Errorf("%s: variant tag is %q", typeName, *byteValue.Tag)
	}
	hexText := *byteValue.Value
	if len(hexText) < minimumHexLength || len(hexText) > maximumHexLength {
		return "", fmt.Errorf("%s: value has %d hex characters, expected %d to %d", typeName, len(hexText), minimumHexLength, maximumHexLength)
	}
	if !isLowercaseHex(hexText) {
		return "", fmt.Errorf("%s: value is not lowercase hex", typeName)
	}
	return hexText, nil
}

func isLowercaseHex(text string) bool {
	for _, character := range text {
		isDigit := character >= '0' && character <= '9'
		isLowercaseLetter := character >= 'a' && character <= 'f'
		if !isDigit && !isLowercaseLetter {
			return false
		}
	}
	return true
}

// nttManagerAddressValue is an NttManagerAddress: 64 lowercase hex characters.
type nttManagerAddressValue struct{ nttManagerAddressHexText string }

func (address *nttManagerAddressValue) UnmarshalJSON(rawDamlJSON []byte) error {
	hexText, err := decodeDamlByteValue(rawDamlJSON, "NttManagerAddress", 64, 64)
	if err != nil {
		return err
	}
	address.nttManagerAddressHexText = hexText
	return nil
}

func (address nttManagerAddressValue) String() string { return address.nttManagerAddressHexText }

// emitterAddressValue is an EmitterAddress (wormhole-core-bridge Wormhole.Core.Bytes): 64 lowercase hex
// characters.
type emitterAddressValue struct{ emitterAddressHexText string }

func (address *emitterAddressValue) UnmarshalJSON(rawDamlJSON []byte) error {
	hexText, err := decodeDamlByteValue(rawDamlJSON, "EmitterAddress", 64, 64)
	if err != nil {
		return err
	}
	address.emitterAddressHexText = hexText
	return nil
}

// digestNibblePrefixValue is a DigestNibblePrefix: 0 to 63 lowercase hex characters.
// nttGovernanceRootIdentityValue is an NttGovernanceRootIdentity (ntt Wormhole.Ntt.Bytes): 64 lowercase hex characters.
type nttGovernanceRootIdentityValue struct{ nttGovernanceRootIdentityHexText string }

func (rootIdentity *nttGovernanceRootIdentityValue) UnmarshalJSON(rawDamlJSON []byte) error {
	hexText, err := decodeDamlByteValue(rawDamlJSON, "NttGovernanceRootIdentity", 64, 64)
	if err != nil {
		return err
	}
	rootIdentity.nttGovernanceRootIdentityHexText = hexText
	return nil
}

type digestNibblePrefixValue struct{ digestNibblePrefixHexText string }

func (prefix *digestNibblePrefixValue) UnmarshalJSON(rawDamlJSON []byte) error {
	hexText, err := decodeDamlByteValue(rawDamlJSON, "DigestNibblePrefix", 0, 63)
	if err != nil {
		return err
	}
	prefix.digestNibblePrefixHexText = hexText
	return nil
}
