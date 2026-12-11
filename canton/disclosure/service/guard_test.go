package main

import (
	"context"
	"errors"
	"fmt"
	"math/big"
	"net/http"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// countingACS records call counts and can block, so tests can observe fan-out and concurrency.
type countingACS struct {
	ledgerCalls atomic.Int64
	acCalls     atomic.Int64
	byIDCalls   atomic.Int64
	totalsCalls atomic.Int64
	offset      int64

	release  chan struct{} // when non-nil, every call waits on it before returning
	inFlight atomic.Int64
	peak     atomic.Int64
	err      error
}

func (f *countingACS) track() func() {
	n := f.inFlight.Add(1)
	for {
		peak := f.peak.Load()
		if n <= peak || f.peak.CompareAndSwap(peak, n) {
			break
		}
	}
	return func() { f.inFlight.Add(-1) }
}

func (f *countingACS) LedgerEnd(context.Context) (int64, error) {
	defer f.track()()
	f.ledgerCalls.Add(1)
	if f.release != nil {
		<-f.release
	}
	if f.err != nil {
		return 0, f.err
	}
	return f.offset, nil
}

func (f *countingACS) ActiveContracts(_ context.Context, query activeContractsQuery) ([]acsEntry, error) {
	template, offset := query.template, query.activeAtOffset
	defer f.track()()
	f.acCalls.Add(1)
	if f.release != nil {
		<-f.release
	}
	if f.err != nil {
		return nil, f.err
	}
	return []acsEntry{{ContractID: fmt.Sprintf("%s@%d", template, offset)}}, nil
}

// testQuery is an unfiltered query of template at offset, read as "Alice".
func testQuery(template string, offset int64) activeContractsQuery {
	return activeContractsQuery{readerParties: []partyID{"Alice"}, template: template, activeAtOffset: offset, maxMatches: maxMatchingContractsPerQuery}
}

func (f *countingACS) ActiveContractByID(_ context.Context, _ []partyID, wantContractID contractID) (acsEntry, bool, error) {
	defer f.track()()
	f.byIDCalls.Add(1)
	if f.err != nil {
		return acsEntry{}, false, f.err
	}
	return acsEntry{ContractID: string(wantContractID)}, true, nil
}

// ActiveContractAmountTotals returns one group per call, named by the template and the offset.
func (f *countingACS) ActiveContractAmountTotals(_ context.Context, query amountTotalsQuery) (amountTotalsRead, error) {
	defer f.track()()
	f.totalsCalls.Add(1)
	if f.err != nil {
		return amountTotalsRead{}, f.err
	}
	return amountTotalsRead{totalsByGroup: amountTotalsByGroup{fmt.Sprintf("%s@%d", query.contracts.template, query.contracts.activeAtOffset): big.NewInt(1)}}, nil
}

// ---------------------------------------------------------------------------
// Cache
// ---------------------------------------------------------------------------

func TestCachingACS_ServesRepeatReadsFromMemory(t *testing.T) {
	inner := &countingACS{offset: 42}
	c := newCachingACS(inner, 5*time.Second)

	for i := 0; i < 5; i++ {
		offset, err := c.LedgerEnd(context.Background())
		require.NoError(t, err)
		assert.Equal(t, int64(42), offset)

		entries, err := c.ActiveContracts(context.Background(), testQuery("T", offset))
		require.NoError(t, err)
		require.Len(t, entries, 1)
	}

	assert.Equal(t, int64(1), inner.ledgerCalls.Load(), "ledger-end should be fetched once")
	assert.Equal(t, int64(1), inner.acCalls.Load(), "active-contracts should be fetched once")
}

func TestCachingACS_RefetchesAfterTTL(t *testing.T) {
	inner := &countingACS{offset: 42}
	c := newCachingACS(inner, 5*time.Second)
	now := time.Now()
	c.now = func() time.Time { return now }

	_, err := c.LedgerEnd(context.Background())
	require.NoError(t, err)
	_, err = c.LedgerEnd(context.Background())
	require.NoError(t, err)
	require.Equal(t, int64(1), inner.ledgerCalls.Load())

	now = now.Add(6 * time.Second) // past the TTL
	_, err = c.LedgerEnd(context.Background())
	require.NoError(t, err)
	assert.Equal(t, int64(2), inner.ledgerCalls.Load(), "an expired entry must be refetched")
}

// TestCachingACS_CollapsesConcurrentMisses pins the single-flight behavior: a burst arriving on
// a cold cache produces one upstream call, not one per caller.
func TestCachingACS_CollapsesConcurrentMisses(t *testing.T) {
	inner := &countingACS{offset: 42, release: make(chan struct{})}
	c := newCachingACS(inner, 5*time.Second)

	const callers = 20
	var wg sync.WaitGroup
	errs := make([]error, callers)
	for i := 0; i < callers; i++ {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			_, errs[i] = c.LedgerEnd(context.Background())
		}(i)
	}

	require.Eventually(t, func() bool { return inner.ledgerCalls.Load() == 1 }, 2*time.Second, 5*time.Millisecond)
	close(inner.release)
	wg.Wait()

	for _, err := range errs {
		require.NoError(t, err)
	}
	assert.Equal(t, int64(1), inner.ledgerCalls.Load(), "concurrent misses must share one upstream call")
}

func TestCachingACS_KeysOnOffsetAndTemplate(t *testing.T) {
	inner := &countingACS{}
	c := newCachingACS(inner, 5*time.Second)

	_, err := c.ActiveContracts(context.Background(), testQuery("T1", 1))
	require.NoError(t, err)
	_, err = c.ActiveContracts(context.Background(), testQuery("T2", 1))
	require.NoError(t, err)
	_, err = c.ActiveContracts(context.Background(), testQuery("T1", 2))
	require.NoError(t, err)
	_, err = c.ActiveContracts(context.Background(), testQuery("T1", 1))
	require.NoError(t, err)

	assert.Equal(t, int64(3), inner.acCalls.Load(), "distinct template/offset pairs are distinct keys")
}

func TestCachingACS_CachesUpstreamFailuresForTTL(t *testing.T) {
	cases := []struct {
		name               string
		upstreamErr        error
		wantCallsWithinTTL int64
	}{
		{"upstream fault is cached", errors.New("upstream down"), 1},
		{"participant list limit is cached", errUpstreamListLimitExceeded, 1},
		{"local load shedding is not cached", errUpstreamBusy, 3},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			inner := &countingACS{offset: 42, err: tc.upstreamErr}
			cache := newCachingACS(inner, 5*time.Second)
			now := time.Now()
			cache.now = func() time.Time { return now }

			for range 3 {
				_, err := cache.LedgerEnd(context.Background())
				require.ErrorIs(t, err, tc.upstreamErr)
				_, err = cache.ActiveContracts(context.Background(), testQuery("T", 42))
				require.ErrorIs(t, err, tc.upstreamErr)
			}
			assert.Equal(t, tc.wantCallsWithinTTL, inner.ledgerCalls.Load())
			assert.Equal(t, tc.wantCallsWithinTTL, inner.acCalls.Load())

			now = now.Add(5 * time.Second)
			_, err := cache.LedgerEnd(context.Background())
			require.ErrorIs(t, err, tc.upstreamErr)
			assert.Equal(t, tc.wantCallsWithinTTL+1, inner.ledgerCalls.Load(), "an expired failure is fetched again")
		})
	}
}

func TestCachingACS_EvictsWhenFull(t *testing.T) {
	inner := &countingACS{}
	c := newCachingACS(inner, 5*time.Second)

	for i := 0; i < maxCacheEntries+50; i++ {
		_, err := c.ActiveContracts(context.Background(), testQuery("T", int64(i)))
		require.NoError(t, err)
	}

	c.mu.Lock()
	size := len(c.entries)
	c.mu.Unlock()
	assert.LessOrEqual(t, size, maxCacheEntries, "the cache must stay bounded")
}

// ---------------------------------------------------------------------------
// Concurrency bound
// ---------------------------------------------------------------------------

// TestBoundedACS_CapsUpstreamConcurrency is the participant-protection invariant: no matter how
// many requests arrive, in-flight upstream calls never exceed the limit.
func TestBoundedACS_CapsUpstreamConcurrency(t *testing.T) {
	const limit = 3
	inner := &countingACS{offset: 42, release: make(chan struct{})}
	b := newBoundedACS(inner, limit)
	b.wait = time.Minute // callers queue rather than shed, so the peak is the thing measured

	var wg sync.WaitGroup
	for i := 0; i < 12; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			_, _ = b.ActiveContracts(context.Background(), testQuery("T", 1))
		}()
	}

	require.Eventually(t, func() bool { return inner.inFlight.Load() == int64(limit) }, 2*time.Second, 5*time.Millisecond)
	time.Sleep(50 * time.Millisecond) // give any excess a chance to slip through
	assert.LessOrEqual(t, inner.peak.Load(), int64(limit), "upstream concurrency exceeded the cap")

	close(inner.release)
	wg.Wait()
	assert.LessOrEqual(t, inner.peak.Load(), int64(limit))
}

// TestBoundedACS_ShedsWhenSaturated pins the 503 path: a caller that cannot get a slot in time
// is refused rather than queued without limit.
func TestBoundedACS_ShedsWhenSaturated(t *testing.T) {
	inner := &countingACS{offset: 42, release: make(chan struct{})}
	b := newBoundedACS(inner, 1)
	b.wait = 20 * time.Millisecond

	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		_, _ = b.LedgerEnd(context.Background())
	}()
	require.Eventually(t, func() bool { return inner.inFlight.Load() == 1 }, time.Second, 5*time.Millisecond)

	_, err := b.LedgerEnd(context.Background())
	require.Error(t, err)
	assert.ErrorIs(t, err, errUpstreamBusy)
	assert.Equal(t, http.StatusServiceUnavailable, upstreamErrorStatus(err))

	close(inner.release)
	wg.Wait()
}

func TestBoundedACS_RespectsContextCancellation(t *testing.T) {
	inner := &countingACS{offset: 42, release: make(chan struct{})}
	b := newBoundedACS(inner, 1)
	b.wait = time.Minute

	var wg sync.WaitGroup
	wg.Add(1)
	go func() {
		defer wg.Done()
		_, _ = b.LedgerEnd(context.Background())
	}()
	require.Eventually(t, func() bool { return inner.inFlight.Load() == 1 }, time.Second, 5*time.Millisecond)

	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	_, err := b.LedgerEnd(ctx)
	require.Error(t, err)
	assert.ErrorIs(t, err, context.Canceled)

	close(inner.release)
	wg.Wait()
}

func TestUpstreamErrorStatus_UpstreamFaultIsBadGateway(t *testing.T) {
	assert.Equal(t, http.StatusBadGateway, upstreamErrorStatus(fmt.Errorf("connection refused")))
	assert.Equal(t, http.StatusServiceUnavailable, upstreamErrorStatus(errUpstreamBusy))
}

// TestGuardsCompose checks the wiring run() builds: a cache hit must not consume a semaphore
// slot, so repeat traffic stays cheap even when the bound is saturated.
func TestGuardsCompose(t *testing.T) {
	inner := &countingACS{offset: 42}
	guarded := newCachingACS(newBoundedACS(inner, 1), 5*time.Second)

	for i := 0; i < 10; i++ {
		offset, err := guarded.LedgerEnd(context.Background())
		require.NoError(t, err)
		require.Equal(t, int64(42), offset)
	}
	assert.Equal(t, int64(1), inner.ledgerCalls.Load())
}

// ---------------------------------------------------------------------------
// Single flight with a service-owned fetch context
// ---------------------------------------------------------------------------

// scriptedLedgerEndACS runs ledgerEnd for each LedgerEnd call and counts the calls.
type scriptedLedgerEndACS struct {
	ledgerEnd func(ctx context.Context, callNumber int64) (int64, error)
	calls     atomic.Int64
}

func (scripted *scriptedLedgerEndACS) LedgerEnd(ctx context.Context) (int64, error) {
	return scripted.ledgerEnd(ctx, scripted.calls.Add(1))
}

func (scripted *scriptedLedgerEndACS) ActiveContracts(context.Context, activeContractsQuery) ([]acsEntry, error) {
	panic("scriptedLedgerEndACS: ActiveContracts is not scripted")
}

func (scripted *scriptedLedgerEndACS) ActiveContractByID(context.Context, []partyID, contractID) (acsEntry, bool, error) {
	panic("scriptedLedgerEndACS: ActiveContractByID is not scripted")
}

func (scripted *scriptedLedgerEndACS) ActiveContractAmountTotals(context.Context, amountTotalsQuery) (amountTotalsRead, error) {
	panic("scriptedLedgerEndACS: ActiveContractAmountTotals is not scripted")
}

type ledgerEndResult struct {
	offset int64
	err    error
}

func startLedgerEnd(cache *cachingACS, ctx context.Context) <-chan ledgerEndResult {
	results := make(chan ledgerEndResult, 1)
	go func() {
		offset, err := cache.LedgerEnd(ctx)
		results <- ledgerEndResult{offset: offset, err: err}
	}()
	return results
}

func receiveWithin(t *testing.T, results <-chan ledgerEndResult) ledgerEndResult {
	t.Helper()
	select {
	case result := <-results:
		return result
	case <-time.After(3 * time.Second):
		t.Fatal("caller did not return within 3s")
		return ledgerEndResult{}
	}
}

// waitForJoinedCallers sleeps long enough for started callers to reach the inflight wait.
func waitForJoinedCallers() { time.Sleep(30 * time.Millisecond) }

func TestCachingACSInflightContext(t *testing.T) {
	cases := []struct {
		name string
		run  func(t *testing.T)
	}{
		{"first caller cancels, joined caller gets the value", func(t *testing.T) {
			releaseFetch := make(chan struct{})
			inner := &scriptedLedgerEndACS{ledgerEnd: func(ctx context.Context, _ int64) (int64, error) {
				select {
				case <-releaseFetch:
					return 42, nil
				case <-ctx.Done():
					return 0, ctx.Err()
				}
			}}
			cache := newCachingACS(inner, time.Second)
			firstCtx, cancelFirst := context.WithCancel(context.Background())
			first := startLedgerEnd(cache, firstCtx)
			require.Eventually(t, func() bool { return inner.calls.Load() == 1 }, time.Second, time.Millisecond)
			joined := startLedgerEnd(cache, context.Background())
			waitForJoinedCallers()

			cancelFirst()
			assert.ErrorIs(t, receiveWithin(t, first).err, context.Canceled)
			close(releaseFetch)
			joinedResult := receiveWithin(t, joined)
			require.NoError(t, joinedResult.err)
			assert.Equal(t, int64(42), joinedResult.offset)
			assert.Equal(t, int64(1), inner.calls.Load())
		}},
		{"joined caller cancels at once, the fetch completes", func(t *testing.T) {
			releaseFetch := make(chan struct{})
			inner := &scriptedLedgerEndACS{ledgerEnd: func(ctx context.Context, _ int64) (int64, error) {
				<-releaseFetch
				return 42, nil
			}}
			cache := newCachingACS(inner, time.Second)
			first := startLedgerEnd(cache, context.Background())
			require.Eventually(t, func() bool { return inner.calls.Load() == 1 }, time.Second, time.Millisecond)
			joinedCtx, cancelJoined := context.WithCancel(context.Background())
			joined := startLedgerEnd(cache, joinedCtx)
			waitForJoinedCallers()

			cancelJoined()
			assert.ErrorIs(t, receiveWithin(t, joined).err, context.Canceled)
			close(releaseFetch)
			firstResult := receiveWithin(t, first)
			require.NoError(t, firstResult.err)
			assert.Equal(t, int64(42), firstResult.offset)
		}},
		{"sole caller cancels, the fetch context ends and the key is free", func(t *testing.T) {
			fetchCtxErrs := make(chan error, 1)
			inner := &scriptedLedgerEndACS{ledgerEnd: func(ctx context.Context, callNumber int64) (int64, error) {
				if callNumber == 1 {
					<-ctx.Done()
					fetchCtxErrs <- ctx.Err()
					return 0, ctx.Err()
				}
				return 42, nil
			}}
			cache := newCachingACS(inner, time.Second)
			callerCtx, cancelCaller := context.WithCancel(context.Background())
			caller := startLedgerEnd(cache, callerCtx)
			require.Eventually(t, func() bool { return inner.calls.Load() == 1 }, time.Second, time.Millisecond)

			cancelCaller()
			assert.ErrorIs(t, receiveWithin(t, caller).err, context.Canceled)
			assert.ErrorIs(t, receiveErrWithin(t, fetchCtxErrs), context.Canceled)
			assert.Zero(t, inflightCount(cache))

			offset, err := cache.LedgerEnd(context.Background())
			require.NoError(t, err)
			assert.Equal(t, int64(42), offset)
			assert.Equal(t, int64(2), inner.calls.Load())
		}},
		{"every caller cancels, the fetch context ends", func(t *testing.T) {
			fetchCtxErrs := make(chan error, 1)
			inner := &scriptedLedgerEndACS{ledgerEnd: func(ctx context.Context, _ int64) (int64, error) {
				<-ctx.Done()
				fetchCtxErrs <- ctx.Err()
				return 0, ctx.Err()
			}}
			cache := newCachingACS(inner, time.Second)
			firstCtx, cancelFirst := context.WithCancel(context.Background())
			first := startLedgerEnd(cache, firstCtx)
			require.Eventually(t, func() bool { return inner.calls.Load() == 1 }, time.Second, time.Millisecond)
			joinedCtx, cancelJoined := context.WithCancel(context.Background())
			joined := startLedgerEnd(cache, joinedCtx)
			waitForJoinedCallers()

			cancelFirst()
			assert.ErrorIs(t, receiveWithin(t, first).err, context.Canceled)
			select {
			case fetchCtxErr := <-fetchCtxErrs:
				t.Fatalf("fetch context ended with %v while a caller waits", fetchCtxErr)
			case <-time.After(50 * time.Millisecond):
			}
			cancelJoined()
			assert.ErrorIs(t, receiveWithin(t, joined).err, context.Canceled)
			assert.ErrorIs(t, receiveErrWithin(t, fetchCtxErrs), context.Canceled)
			assert.Zero(t, inflightCount(cache))
			assert.Equal(t, int64(1), inner.calls.Load())
		}},
		{"late result of an abandoned fetch is not cached and keeps the new flight", func(t *testing.T) {
			releaseAbandoned := make(chan struct{})
			abandonedReturned := make(chan struct{})
			releaseSecond := make(chan struct{})
			inner := &scriptedLedgerEndACS{ledgerEnd: func(_ context.Context, callNumber int64) (int64, error) {
				if callNumber == 1 {
					defer close(abandonedReturned)
					<-releaseAbandoned
					return 7, nil
				}
				<-releaseSecond
				return 42, nil
			}}
			cache := newCachingACS(inner, time.Second)
			abandonedCtx, cancelAbandoned := context.WithCancel(context.Background())
			abandoned := startLedgerEnd(cache, abandonedCtx)
			require.Eventually(t, func() bool { return inner.calls.Load() == 1 }, time.Second, time.Millisecond)
			cancelAbandoned()
			assert.ErrorIs(t, receiveWithin(t, abandoned).err, context.Canceled)

			second := startLedgerEnd(cache, context.Background())
			require.Eventually(t, func() bool { return inner.calls.Load() == 2 }, time.Second, time.Millisecond)
			close(releaseAbandoned)
			<-abandonedReturned
			assert.Equal(t, 1, inflightCount(cache))

			close(releaseSecond)
			secondResult := receiveWithin(t, second)
			require.NoError(t, secondResult.err)
			assert.Equal(t, int64(42), secondResult.offset)
			offset, err := cache.LedgerEnd(context.Background())
			require.NoError(t, err)
			assert.Equal(t, int64(42), offset)
			assert.Equal(t, int64(2), inner.calls.Load())
		}},
		{"fetch panics, callers get an error, the key is free again", func(t *testing.T) {
			releaseFetch := make(chan struct{})
			inner := &scriptedLedgerEndACS{ledgerEnd: func(ctx context.Context, callNumber int64) (int64, error) {
				if callNumber == 1 {
					<-releaseFetch
					panic("upstream decoder bug")
				}
				return 42, nil
			}}
			cache := newCachingACS(inner, time.Second)
			logger, captured := newCapturedLogger()
			cache.logger = logger
			first := startLedgerEnd(cache, context.Background())
			require.Eventually(t, func() bool { return inner.calls.Load() == 1 }, time.Second, time.Millisecond)
			joined := startLedgerEnd(cache, context.Background())
			waitForJoinedCallers()

			close(releaseFetch)
			assert.ErrorIs(t, receiveWithin(t, first).err, errUpstreamFetchPanicked)
			assert.ErrorIs(t, receiveWithin(t, joined).err, errUpstreamFetchPanicked)
			assert.Contains(t, captured.String(), "upstream decoder bug")

			offset, err := cache.LedgerEnd(context.Background())
			require.NoError(t, err)
			assert.Equal(t, int64(42), offset)
			assert.Equal(t, int64(2), inner.calls.Load())
		}},
		{"fetch exceeds the service deadline, both callers time out", func(t *testing.T) {
			inner := &scriptedLedgerEndACS{ledgerEnd: func(ctx context.Context, _ int64) (int64, error) {
				<-ctx.Done()
				return 0, ctx.Err()
			}}
			cache := newCachingACS(inner, time.Second)
			cache.fetchTimeout = 50 * time.Millisecond
			first := startLedgerEnd(cache, context.Background())
			require.Eventually(t, func() bool { return inner.calls.Load() == 1 }, time.Second, time.Millisecond)
			joined := startLedgerEnd(cache, context.Background())

			assert.ErrorIs(t, receiveWithin(t, first).err, context.DeadlineExceeded)
			assert.ErrorIs(t, receiveWithin(t, joined).err, context.DeadlineExceeded)
		}},
	}
	for _, tc := range cases {
		t.Run(tc.name, tc.run)
	}
}

func receiveErrWithin(t *testing.T, errs <-chan error) error {
	t.Helper()
	select {
	case err := <-errs:
		return err
	case <-time.After(3 * time.Second):
		t.Fatal("fetch context did not end within 3s")
		return nil
	}
}

func inflightCount(cache *cachingACS) int {
	cache.mu.Lock()
	defer cache.mu.Unlock()
	return len(cache.inflight)
}

func TestCachingACSInflightCap(t *testing.T) {
	cases := []struct {
		name         string
		extraOffset  int64 // offset of the call made while the map is full
		wantErr      error
		wantUpstream int64 // upstream calls after every caller returned
	}{
		{"a new key past the cap is shed", maxInflightFetches + 1, errUpstreamBusy, maxInflightFetches},
		{"a key in flight is joined at the cap", 1, nil, maxInflightFetches},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			inner := &countingACS{release: make(chan struct{})}
			cache := newCachingACS(inner, time.Second)
			logger, captured := newCapturedLogger()
			cache.logger = logger
			var fillers sync.WaitGroup
			for offset := int64(1); offset <= maxInflightFetches; offset++ {
				fillers.Go(func() {
					_, err := cache.ActiveContracts(context.Background(), testQuery("T", offset))
					assert.NoError(t, err)
				})
			}
			require.Eventually(t, func() bool { return inner.acCalls.Load() == maxInflightFetches }, 3*time.Second, time.Millisecond)
			require.Equal(t, maxInflightFetches, inflightCount(cache))

			extraErrs := make(chan error, 1)
			go func() {
				_, err := cache.ActiveContracts(context.Background(), testQuery("T", tc.extraOffset))
				extraErrs <- err
			}()
			if tc.wantErr != nil {
				extraErr := receiveErrWithin(t, extraErrs)
				require.ErrorIs(t, extraErr, tc.wantErr)
				assert.Equal(t, http.StatusServiceUnavailable, upstreamErrorStatus(extraErr))
				assert.Contains(t, captured.String(), "upstream fetches in flight")
				close(inner.release)
			} else {
				waitForJoinedCallers()
				close(inner.release)
				require.NoError(t, receiveErrWithin(t, extraErrs))
				assert.Empty(t, captured.String())
			}
			fillers.Wait()
			assert.Equal(t, tc.wantUpstream, inner.acCalls.Load())
			assert.Zero(t, inflightCount(cache))
		})
	}
}

func TestCachingACSAbandonedFlightPanicReleasesTheLock(t *testing.T) {
	cases := []struct {
		name      string
		key       string
		wantPanic bool
	}{
		{"key held by an abandoned flight panics", "abandoned-key", true},
		{"free key fetches", "free-key", false},
	}
	for _, tc := range cases {
		t.Run(tc.name, func(t *testing.T) {
			cache := newCachingACS(&countingACS{}, time.Second)
			cache.inflight["abandoned-key"] = &inflightCall{done: make(chan struct{}), cancelFetch: func() {}, abandoned: true}
			var fetchCalls atomic.Int64
			fetchAnswer := func(context.Context) (any, error) {
				fetchCalls.Add(1)
				return "answer", nil
			}
			loadKey := func() { _, _ = cache.loadOrFetch(context.Background(), tc.key, fetchAnswer) }
			if tc.wantPanic {
				assert.PanicsWithValue(t, "disclosure-service: abandoned flight still in the inflight map", loadKey)
				assert.Zero(t, fetchCalls.Load())
			} else {
				assert.NotPanics(t, loadKey)
				assert.Equal(t, int64(1), fetchCalls.Load())
			}
			require.True(t, cache.mu.TryLock(), "cache.mu is still held after loadOrFetch")
			cache.mu.Unlock()
		})
	}
}

func TestCachingACSContractByIDKeys(t *testing.T) {
	inner := &countingACS{offset: 42}
	cache := newCachingACS(inner, 5*time.Second)
	reads := []struct {
		readers        []partyID
		wantContractID contractID
	}{
		{[]partyID{"nttCustody::1"}, "pot-1"},
		{[]partyID{"nttCustody::1"}, "pot-1"},
		{[]partyID{"nttCustody::1"}, "pot-2"},
		{[]partyID{"gg::1"}, "pot-1"},
	}
	for _, read := range reads {
		entry, found, err := cache.ActiveContractByID(context.Background(), read.readers, read.wantContractID)
		require.NoError(t, err)
		require.True(t, found)
		assert.Equal(t, string(read.wantContractID), entry.ContractID)
	}
	assert.Equal(t, int64(3), inner.byIDCalls.Load(), "a repeat read is served from memory; readers and id are both in the key")
}

// TestNamedPreapprovalReadSkipsTheCache: each read of a client-named contract reaches the
// participant, so the answer time does not show whether the readers see the contract. A read of a
// contract id from a contract payload keeps the cache.
func TestNamedPreapprovalReadSkipsTheCache(t *testing.T) {
	for _, namedContract := range []string{testContractID("visible-coin"), testContractID("unknown")} {
		upstream := &countingACS{}
		srv := newServer(&options{readerParties: testReaderParties(), maxContractsPerTemplate: 10}, newCachingACS(upstream, 5*time.Second), nil)
		named := preapprovalContractID{preapprovalContractIDValue: contractID(namedContract)}
		instrumentID := daInstrumentId{Admin: "admin" + testPartyFingerprintSuffix, Id: "instrument"}
		for range 2 {
			_, found, err := srv.fetchNamedPreapproval(context.Background(), tailDepositPreapproval, named, testRecipient, instrumentID, roleDepositPreapproval)
			require.NoError(t, err)
			require.False(t, found)
		}
		assert.Equal(t, int64(2), upstream.byIDCalls.Load(), namedContract)
	}

	upstream := &countingACS{}
	srv := newServer(&options{readerParties: testReaderParties(), maxContractsPerTemplate: 10}, newCachingACS(upstream, 5*time.Second), nil)
	for range 2 {
		_, found, err := srv.acs.ActiveContractByID(context.Background(), srv.readersFor(tailCoinFactory), contractID(testContractID("committed-factory")))
		require.NoError(t, err)
		require.True(t, found)
	}
	assert.Equal(t, int64(1), upstream.byIDCalls.Load())
}

// TestCommittedTransferFactoryReadSkipsTheCache: a lock/unlock registrant chooses the committed
// factory id, so its read reaches the participant each time, like a client-named contract.
func TestCommittedTransferFactoryReadSkipsTheCache(t *testing.T) {
	upstream := &countingACS{}
	srv := newServer(&options{readerParties: testReaderParties(), maxContractsPerTemplate: 10}, newCachingACS(upstream, 5*time.Second), nil)
	manager := daNttManager{
		Factory:      daNttFactory{Tag: factoryTagTransfer, Value: testContractID("registrant-chosen")},
		InstrumentId: daInstrumentId{Admin: "dso::1", Id: "instrument"},
	}
	for range 2 {
		_, missing, err := srv.appendCommittedTransferFactoryOrMissing(context.Background(), manager, nil, nil)
		require.NoError(t, err)
		require.Equal(t, []string{roleCommittedTransferFactory}, missingRolesOf(missing))
	}
	assert.Equal(t, int64(2), upstream.byIDCalls.Load())
}
