use crate::common::submit::ProgramTestContext;
use anchor_lang::prelude::Clock;
use example_native_token_transfers::queue::{inbox::InboxRateLimit, outbox::OutboxRateLimit};

use crate::{
    common::{fixtures::OTHER_CHAIN, query::GetAccountDataAnchor},
    sdk::accounts::NTT,
};

pub fn outbound_capacity(ntt: &NTT, ctx: &mut ProgramTestContext) -> u64 {
    let clock: Clock = ctx.banks_client.get_clock();
    let rate_limit: OutboxRateLimit = ctx.get_account_data_anchor(ntt.outbox_rate_limit());

    rate_limit.rate_limit.capacity_at(clock.unix_timestamp)
}

pub fn inbound_capacity(ntt: &NTT, ctx: &mut ProgramTestContext) -> u64 {
    let clock: Clock = ctx.banks_client.get_clock();
    let rate_limit: InboxRateLimit = ctx.get_account_data_anchor(ntt.inbox_rate_limit(OTHER_CHAIN));

    rate_limit.rate_limit.capacity_at(clock.unix_timestamp)
}
