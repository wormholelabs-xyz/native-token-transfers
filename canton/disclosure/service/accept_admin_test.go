package main

import (
	"net/http"
	"testing"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestHandleFlows_AcceptAdmin(t *testing.T) {
	cases := []struct {
		name                 string
		admin                string
		pendingAdmin         string
		wantStatus           int
		wantMessageSubstring string
	}{
		{"admin is already guardianGovernance", testGuardianGovernanceParty, "", http.StatusConflict, "already guardianGovernance"},
		{"no pending admin", testRecipient, "", http.StatusConflict, "pending admin is not guardianGovernance"},
		{"pending admin is another party", testRecipient, "stranger::1", http.StatusConflict, "pending admin is not guardianGovernance"},
		{"pending admin is guardianGovernance", testRecipient, testGuardianGovernanceParty, http.StatusOK, ""},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			b := newBaseFixturesAdminedBy(tokenConfigBurnMint, tc.admin)
			b.pendingAdmin = tc.pendingAdmin
			fixtures := flowFixtures{
				tailNttManager:                   jsonArray(b.managerJSON()),
				tailCoreState:                    jsonArray(b.coreStateJSON()),
				tailGuardianGovernanceReplayNode: jsonArray(b.replayNodeJSON("")),
			}
			srv := newFlowTestServer(t, fixtures)
			recorder := requestFlow(t, srv, "accept-admin", "manager="+b.managerAddr+"&digest="+b.digest)
			require.Equal(t, tc.wantStatus, recorder.Code, recorder.Body.String())
			assert.Contains(t, recorder.Body.String(), tc.wantMessageSubstring)
		})
	}
}
