package main

import (
	"crypto/rand"
	"encoding/hex"
	"errors"
	"fmt"
	"net/http"
)

// maxLoggedUpstreamBodyBytes bounds the upstream error body excerpt kept for the log.
const maxLoggedUpstreamBodyBytes = 512

// maxEchoedClientValueBytes bounds each client value that an error message repeats.
const maxEchoedClientValueBytes = 32

// publicErrorBody is the only error shape a client sees.
type publicErrorBody struct {
	Error     string `json:"error"`
	RequestID string `json:"requestId"`
}

// upstreamHTTPError is a non-200 upstream answer. bodyExcerpt goes to the log only.
type upstreamHTTPError struct {
	operation   string
	statusCode  int
	bodyExcerpt []byte
}

func (e *upstreamHTTPError) Error() string {
	return fmt.Sprintf("disclosure-service: %s: HTTP %d: %q", e.operation, e.statusCode, e.bodyExcerpt)
}

// publicMessageUpstreamListLimit is the fixed client text when the participant refuses a list
// above its http-list-max-elements-limit.
const publicMessageUpstreamListLimit = "upstream ledger list limit reached"

// publicMessageFlowListReadOverCapacity is the fixed client text when a flow list read reaches a
// bound: the participant list limit, the scan bound, the response byte limit or the match cap.
const publicMessageFlowListReadOverCapacity = "over_capacity"

// publicMessageParticipantListLimitBelowScanBound is the fixed readiness text for a participant
// list limit below the scan bound.
const publicMessageParticipantListLimitBelowScanBound = "participant list limit below the scan bound"

// Fixed client texts of a core disclosure service failure.
const (
	publicMessageCoreDisclosureError       = "core disclosure service error"
	publicMessageCoreDisclosureUnavailable = "core disclosure service unavailable, retry"
	publicMessageCoreDisclosureTimeout     = "core disclosure service timeout"
	publicMessageCoreContractNotActive     = "core contract not active, retry"
)

// publicMessageFor is the fixed client text for a 5xx status and its cause.
func publicMessageFor(status int, err error) string {
	switch {
	case status == http.StatusServiceUnavailable && errors.Is(err, errFlowListReadOverCapacity):
		return publicMessageFlowListReadOverCapacity
	case status == http.StatusServiceUnavailable && errors.Is(err, errParticipantListLimitBelowScanBound):
		return publicMessageParticipantListLimitBelowScanBound
	case status == http.StatusBadGateway && errors.Is(err, errUpstreamListLimitExceeded):
		return publicMessageUpstreamListLimit
	case status == http.StatusBadGateway && errors.Is(err, errCoreDisclosureAnswerRejected):
		return publicMessageCoreDisclosureError
	case status == http.StatusServiceUnavailable && errors.Is(err, errCoreDisclosureUnavailable):
		return publicMessageCoreDisclosureUnavailable
	case status == http.StatusServiceUnavailable && errors.Is(err, errCoreContractNotActive):
		return publicMessageCoreContractNotActive
	case status == http.StatusGatewayTimeout && errors.Is(err, errCoreDisclosureTimeout):
		return publicMessageCoreDisclosureTimeout
	}
	return publicMessageForStatus(status)
}

// publicMessageForStatus is the fixed client text for a 5xx status.
func publicMessageForStatus(status int) string {
	switch status {
	case http.StatusBadGateway:
		return "upstream ledger error"
	case http.StatusServiceUnavailable:
		return "service busy, retry"
	case http.StatusGatewayTimeout:
		return "upstream timeout"
	default:
		return "internal error"
	}
}

// newRequestID returns 16 random bytes as 32 lowercase hex characters.
func newRequestID() string {
	var idBytes [16]byte
	if _, err := rand.Read(idBytes[:]); err != nil {
		panic(fmt.Sprintf("disclosure-service: crypto/rand failed: %v", err))
	}
	requestID := hex.EncodeToString(idBytes[:])
	if len(requestID) != 32 {
		panic("disclosure-service: request id is not 32 hex characters")
	}
	return requestID
}

// truncateForError bounds a client value before an error message repeats it.
func truncateForError(clientValue string) string {
	if len(clientValue) <= maxEchoedClientValueBytes {
		return clientValue
	}
	return clientValue[:maxEchoedClientValueBytes] + "..."
}

// writePublicError writes the fixed message for status, then logs err with its request id.
//
// SECURITY: err can hold upstream bodies, URLs, IP addresses, and file paths. Only the log sees it.
// The path and err are quoted: a client value cannot start a new log line.
func (srv *server) writePublicError(w http.ResponseWriter, r *http.Request, status int, err error) {
	requestID := writeUnloggedPublicError(w, status, err)
	srv.logger.Printf("disclosure-service: request %s %q: status %d: %q", requestID, r.URL.Path, status, err.Error())
}

// writeUnloggedPublicError writes the fixed 5xx body and returns its request id.
func writeUnloggedPublicError(w http.ResponseWriter, status int, err error) (requestID string) {
	if status < 500 || status > 599 {
		panic(fmt.Sprintf("disclosure-service: a public error needs a 5xx status, got %d", status))
	}
	requestID = newRequestID()
	w.Header().Set("X-Request-Id", requestID)
	writeJSON(w, status, publicErrorBody{Error: publicMessageFor(status, err), RequestID: requestID})
	return requestID
}

// writeFlowError writes a 4xx flowError with its own message; every other error is a fixed 5xx.
func (srv *server) writeFlowError(w http.ResponseWriter, r *http.Request, err error) {
	var flowErr *flowError
	if !errors.As(err, &flowErr) {
		srv.writePublicError(w, r, http.StatusInternalServerError, err)
		return
	}
	if flowErr.status >= 500 {
		srv.writePublicError(w, r, flowErr.status, err)
		return
	}
	if flowErr.status < 400 {
		srv.writePublicError(w, r, http.StatusInternalServerError, fmt.Errorf("flowError with non-error status %d: %w", flowErr.status, err))
		return
	}
	requestID := newRequestID()
	w.Header().Set("X-Request-Id", requestID)
	writeJSON(w, flowErr.status, publicErrorBody{Error: flowErr.msg, RequestID: requestID})
}
