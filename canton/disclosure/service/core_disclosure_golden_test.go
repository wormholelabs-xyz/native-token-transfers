package main

import (
	"bytes"
	"context"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// coreDisclosureGoldenDirectory holds one guardiand answer body per core lookup route.
const coreDisclosureGoldenDirectory = "testdata/core_disclosure_golden"

// guardiandCoreContractDisclosureResponse is coreContractDisclosureResponse of guardiand
// node/pkg/cantondisclosure/http_handler.go at wormhole ea2a03041: same fields, order and JSON names.
type guardiandCoreContractDisclosureResponse struct {
	TemplateID       string `json:"templateId"`
	ContractID       string `json:"contractId"`
	CreatedEventBlob string `json:"createdEventBlob"`
	SynchronizerID   string `json:"synchronizerId"`
	ActiveAtOffset   int64  `json:"activeAtOffset"`
}

// coreDisclosureGoldenFileByRoute maps each core lookup route to its golden body file.
var coreDisclosureGoldenFileByRoute = map[string]string{
	coreRouteCoreState:          "core-state.json",
	coreRouteEmitterRegistry:    "emitter-registry.json",
	coreRouteReplayRootRegistry: "replay-root-registry.json",
	coreRouteReplayNode:         "replay-node.json",
	coreRouteClaimedRootsNode:   "claimed-roots-node.json",
}

// readCoreDisclosureGoldenBody reads the golden body of routePath and checks that guardiand encodes it byte for byte.
func readCoreDisclosureGoldenBody(t *testing.T, routePath string) []byte {
	t.Helper()
	goldenBody, err := os.ReadFile(filepath.Join(coreDisclosureGoldenDirectory, coreDisclosureGoldenFileByRoute[routePath]))
	require.NoError(t, err)
	decoder := json.NewDecoder(bytes.NewReader(goldenBody))
	decoder.DisallowUnknownFields()
	var guardiandResponse guardiandCoreContractDisclosureResponse
	require.NoError(t, decoder.Decode(&guardiandResponse))
	guardiandEncoding, err := json.Marshal(guardiandResponse)
	require.NoError(t, err)
	require.Equal(t, string(guardiandEncoding), string(goldenBody), "golden body differs from the guardiand encoding")
	return goldenBody
}

// rewriteCoreDisclosureBody applies rewriteFields to the decoded fields of goldenBody and encodes the result.
func rewriteCoreDisclosureBody(t *testing.T, goldenBody []byte, rewriteFields func(fields map[string]any)) []byte {
	t.Helper()
	decoder := json.NewDecoder(bytes.NewReader(goldenBody))
	decoder.UseNumber()
	fields := map[string]any{}
	require.NoError(t, decoder.Decode(&fields))
	rewriteFields(fields)
	rewrittenBody, err := json.Marshal(fields)
	require.NoError(t, err)
	return rewrittenBody
}

// oversizedCoreDisclosureBody is goldenBody with a blob that puts the body past maxCoreDisclosureResponseBytes.
func oversizedCoreDisclosureBody(t *testing.T, goldenBody []byte) []byte {
	t.Helper()
	oversizedBlobBytes := bytes.Repeat([]byte{0xab}, maxCoreDisclosureResponseBytes*3/4)
	oversizedBody := rewriteCoreDisclosureBody(t, goldenBody, func(fields map[string]any) {
		fields["createdEventBlob"] = base64.StdEncoding.EncodeToString(oversizedBlobBytes)
	})
	require.Greater(t, len(oversizedBody), maxCoreDisclosureResponseBytes)
	return oversizedBody
}

// TestCoreDisclosureGoldenBodies pins the guardiand answer body of each core lookup route.
// The recovery host (whscan-backend) must serve the same body.
func TestCoreDisclosureGoldenBodies(t *testing.T) {
	cases := []struct {
		name              string
		bodyOf            func(t *testing.T, goldenBody []byte) []byte
		wantAccepted      bool
		wantRejectionText string
	}{
		{
			name:         "valid body",
			bodyOf:       func(_ *testing.T, goldenBody []byte) []byte { return goldenBody },
			wantAccepted: true,
		},
		{
			name: "extra field",
			bodyOf: func(t *testing.T, goldenBody []byte) []byte {
				return rewriteCoreDisclosureBody(t, goldenBody, func(fields map[string]any) { fields["packageName"] = "wormhole-core" })
			},
			wantRejectionText: `unknown field "packageName"`,
		},
		{
			name: "missing field",
			bodyOf: func(t *testing.T, goldenBody []byte) []byte {
				return rewriteCoreDisclosureBody(t, goldenBody, func(fields map[string]any) { delete(fields, "createdEventBlob") })
			},
			wantRejectionText: "createdEventBlob or synchronizerId is absent",
		},
		{
			name: "activeAtOffset 0",
			bodyOf: func(t *testing.T, goldenBody []byte) []byte {
				return rewriteCoreDisclosureBody(t, goldenBody, func(fields map[string]any) { fields["activeAtOffset"] = 0 })
			},
			wantRejectionText: "activeAtOffset 0 is not positive",
		},
		{
			name: "wrong package id",
			bodyOf: func(t *testing.T, goldenBody []byte) []byte {
				return rewriteCoreDisclosureBody(t, goldenBody, func(fields map[string]any) {
					templateID := fields["templateId"].(string)
					fields["templateId"] = strings.Replace(templateID, pinnedCorePackageID, strings.Repeat("ab", 32), 1)
				})
			},
			wantRejectionText: "expected the pinned core package",
		},
		{
			name:              "body over the 1 MiB cap",
			bodyOf:            oversizedCoreDisclosureBody,
			wantRejectionText: errReadLimitExceeded.Error(),
		},
	}
	for routePath, routeShape := range coreLookupRouteShapes {
		goldenBody := readCoreDisclosureGoldenBody(t, routePath)
		for _, testCase := range cases {
			t.Run(routePath+"/"+testCase.name, func(t *testing.T) {
				answerBody := testCase.bodyOf(t, goldenBody)
				coreSource := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
					assert.Equal(t, routePath, r.URL.Path)
					w.Header().Set("Content-Type", "application/json")
					_, _ = w.Write(answerBody)
				}))
				t.Cleanup(coreSource.Close)
				coreSourceURL, err := url.Parse(coreSource.URL)
				require.NoError(t, err)
				client := newTestCoreDisclosureClient(coreSource.URL, 5*time.Second)
				lookup := coreContractLookup{routePath: routePath, templateTail: routeShape.templateTail, role: "golden"}

				disclosure, err := client.lookupCoreContract(context.Background(), coreSourceURL, lookup)

				if !testCase.wantAccepted {
					require.ErrorIs(t, err, errCoreDisclosureAnswerRejected)
					require.ErrorContains(t, err, testCase.wantRejectionText)
					return
				}
				require.NoError(t, err)
				var guardiandResponse guardiandCoreContractDisclosureResponse
				require.NoError(t, json.Unmarshal(goldenBody, &guardiandResponse))
				require.Equal(t, guardiandResponse.TemplateID, disclosure.templateID.coreTemplateIDText)
				require.Equal(t, guardiandResponse.ContractID, string(disclosure.contractID))
				require.Equal(t, guardiandResponse.SynchronizerID, disclosure.synchronizerID)
				require.Equal(t, guardiandResponse.ActiveAtOffset, disclosure.activeAtOffset)
			})
		}
	}
}

// TestOversizedCoreDisclosureBodyFailsOnlyTheCap checks that the cap row is rejected for its size alone.
func TestOversizedCoreDisclosureBodyFailsOnlyTheCap(t *testing.T) {
	oversizedBody := oversizedCoreDisclosureBody(t, readCoreDisclosureGoldenBody(t, coreRouteCoreState))
	_, err := parseCoreContractDisclosure(oversizedBody, tailCoreState)
	require.NoError(t, err)
}
