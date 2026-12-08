package main

import (
	"errors"
	"fmt"
	"math"
	"regexp"
	"strconv"
	"sync"
)

// The participant http-list-max-elements-limit must be at least the scan bound: the participant
// then refuses a list (413) only when the service scan bound also refuses it. The operator
// declares the limit with --participant-list-limit; each 413 body states it ("node limit (N)").
const (
	minParticipantListLimit = maxScannedContractsPerQuery
	maxParticipantListLimit = math.MaxInt32
)

// Compile-time: minParticipantListLimit == 100 000.
const (
	_ = uint(minParticipantListLimit - 100_000)
	_ = uint(100_000 - minParticipantListLimit)
)

var errParticipantListLimitBelowScanBound = errors.New("disclosure-service: participant list limit is below the scan bound")

// participantListLimitPattern matches the limit in the cause of JSON_API_MAXIMUM_LIST_ELEMENTS_NUMBER_REACHED.
var participantListLimitPattern = regexp.MustCompile(`greater than the node limit \(([0-9]{1,19})\)`)

// parseReportedParticipantListLimit returns the limit that a participant 413 body states.
func parseReportedParticipantListLimit(responseBody []byte) (int64, bool) {
	match := participantListLimitPattern.FindSubmatch(responseBody)
	if len(match) != 2 {
		return 0, false
	}
	reportedLimit, err := strconv.ParseInt(string(match[1]), 10, 64)
	if err != nil || reportedLimit < 0 {
		return 0, false
	}
	return reportedLimit, true
}

// checkDeclaredParticipantListLimit requires minParticipantListLimit <= declaredLimit <= maxParticipantListLimit.
func checkDeclaredParticipantListLimit(declaredLimit int64) error {
	if declaredLimit < minParticipantListLimit {
		return fmt.Errorf("disclosure-service: --participant-list-limit %d is below the scan bound %d; set http-list-max-elements-limit on the participant to %d or more", declaredLimit, minParticipantListLimit, minParticipantListLimit)
	}
	if declaredLimit > maxParticipantListLimit {
		return fmt.Errorf("disclosure-service: --participant-list-limit %d is above %d", declaredLimit, maxParticipantListLimit)
	}
	return nil
}

// participantListLimitCheck holds the declared participant list limit and the lowest limit that a
// participant 413 reported. A reported limit below the scan bound makes the service unready until
// it restarts: deliberate, since the participant config changes only with a restart of it, and the
// operator then restarts the service with the corrected --participant-list-limit.
type participantListLimitCheck struct {
	declaredLimit int64

	mu                  sync.Mutex
	lowestReportedLimit int64
	hasReportedLimit    bool
}

func newParticipantListLimitCheck(declaredLimit int64) *participantListLimitCheck {
	return &participantListLimitCheck{declaredLimit: declaredLimit}
}

// recordReportedLimit keeps the lowest limit that a participant 413 reported.
func (check *participantListLimitCheck) recordReportedLimit(reportedLimit int64) {
	if reportedLimit < 0 {
		panic(fmt.Sprintf("disclosure-service: reported participant list limit %d is negative", reportedLimit))
	}
	check.mu.Lock()
	defer check.mu.Unlock()
	if !check.hasReportedLimit || reportedLimit < check.lowestReportedLimit {
		check.lowestReportedLimit = reportedLimit
		check.hasReportedLimit = true
	}
}

// checkListLimit fails when the declared limit or a reported limit is below the scan bound.
func (check *participantListLimitCheck) checkListLimit() error {
	if err := checkDeclaredParticipantListLimit(check.declaredLimit); err != nil {
		return errors.Join(errParticipantListLimitBelowScanBound, err)
	}
	check.mu.Lock()
	defer check.mu.Unlock()
	if check.hasReportedLimit && check.lowestReportedLimit < minParticipantListLimit {
		return fmt.Errorf("%w: a participant 413 reported the node limit (%d), --participant-list-limit is %d", errParticipantListLimitBelowScanBound, check.lowestReportedLimit, check.declaredLimit)
	}
	return nil
}
