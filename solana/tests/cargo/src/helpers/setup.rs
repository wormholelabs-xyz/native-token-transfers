use anchor_lang::prelude::{Id, Pubkey};
use anchor_spl::{
    associated_token::{
        get_associated_token_address_with_program_id, spl_associated_token_account,
    },
    token::{spl_token, Mint, Token},
};
use example_native_token_transfers::instructions::{InitializeArgs, SetPeerArgs};
use litesvm::LiteSVM;
use ntt_messages::{chain_id::ChainId, mode::Mode};
use std::path::{Path, PathBuf};

use crate::{
    common::{
        account_json_utils::add_account_from_json_dump,
        fixtures::{
            TestData, ANOTHER_CHAIN, ANOTHER_MANAGER, INBOUND_LIMIT, MINT_AMOUNT, OTHER_CHAIN,
            OTHER_MANAGER, OTHER_TRANSCEIVER, OUTBOUND_LIMIT, THIS_CHAIN,
        },
        submit::{LiteSvmClient, ProgramTestContext, Submittable},
    },
    sdk::{
        accounts::{good_ntt, Governance, NTTAccounts},
        instructions::{
            admin::{register_transceiver, set_peer, RegisterTransceiver, SetPeer},
            initialize::{initialize_with_token_program_id, Initialize},
        },
        transceivers::{
            accounts::{good_ntt_transceiver, NTTTransceiverAccounts},
            instructions::admin::{
                set_transceiver_peer, SetTransceiverPeer, SetTransceiverPeerArgs,
            },
        },
    },
    solana_types::{
        account::Account,
        bpf_loader_upgradeable::{self, UpgradeableLoaderState},
        signature::Keypair,
        signer::Signer,
        system_instruction,
        transaction::Transaction,
    },
};

const PAYER_LAMPORTS: u64 = 1_000_000_000_000;

pub fn setup_with_extra_accounts(
    mode: Mode,
    accounts: &[(Pubkey, Account)],
) -> (ProgramTestContext, TestData) {
    let program_owner = Keypair::new();
    let mut ctx = setup_programs(program_owner.pubkey());

    for (pubkey, account) in accounts {
        ctx.banks_client
            .svm
            .set_account(*pubkey, account.clone())
            .unwrap();
    }

    let test_data = setup_accounts(&mut ctx, program_owner);
    setup_ntt(&mut ctx, &test_data, mode);

    (ctx, test_data)
}

pub fn setup_with_extra_accounts_with_transfer_fee(
    mode: Mode,
    accounts: &[(Pubkey, Account)],
) -> (ProgramTestContext, TestData) {
    let program_owner = Keypair::new();
    let mut ctx = setup_programs(program_owner.pubkey());

    for (pubkey, account) in accounts {
        ctx.banks_client
            .svm
            .set_account(*pubkey, account.clone())
            .unwrap();
    }

    let test_data = setup_accounts_with_transfer_fee(&mut ctx, program_owner);
    setup_ntt_with_token_program_id(&mut ctx, &test_data, mode, &spl_token_2022::id());

    (ctx, test_data)
}

pub fn setup(mode: Mode) -> (ProgramTestContext, TestData) {
    setup_with_extra_accounts(mode, &[])
}

pub fn setup_with_transfer_fee(mode: Mode) -> (ProgramTestContext, TestData) {
    setup_with_extra_accounts_with_transfer_fee(mode, &[])
}

/// Programs, core bridge accounts and a funded payer. Program ELFs come from
/// `SBF_OUT_DIR` (default `target/deploy`) or `tests/fixtures`.
pub fn setup_programs(program_owner: Pubkey) -> ProgramTestContext {
    let mut svm = LiteSVM::new();
    add_program_upgradeable(
        &mut svm,
        "example_native_token_transfers",
        example_native_token_transfers::ID,
        Some(program_owner),
    );

    add_program_upgradeable(
        &mut svm,
        "wormhole_governance",
        wormhole_governance::ID,
        None,
    );

    add_program_upgradeable(
        &mut svm,
        "mainnet_core_bridge",
        wormhole_core_bridge_interface::Wormhole::id(),
        None,
    );

    cfg_if! {
        if #[cfg(feature = "shim")] {
            use ntt_transceiver::wormhole::shims::{POST_MESSAGE_SHIM_PROGRAM_ID, VERIFY_VAA_SHIM_PROGRAM_ID};

            add_program_upgradeable(
                &mut svm,
                "ntt_transceiver",
                ntt_transceiver::ID,
                Some(program_owner),
            );

            add_program_upgradeable(
                &mut svm,
                "mainnet_wormhole_post_message_shim",
                POST_MESSAGE_SHIM_PROGRAM_ID,
                None,
            );

            add_program_upgradeable(
                &mut svm,
                "mainnet_wormhole_verify_vaa_shim",
                VERIFY_VAA_SHIM_PROGRAM_ID,
                None,
            );
        }
    }

    for json_dump in [
        "core_bridge_config.json",
        "core_bridge_fee_collector.json",
        "guardian_set_0.json",
    ] {
        add_account_from_json_dump(
            &mut svm,
            &mainnet_accounts_dir().join(json_dump).to_string_lossy(),
        )
        .unwrap();
    }

    let payer = Keypair::new();
    svm.airdrop(&payer.pubkey(), PAYER_LAMPORTS).unwrap();

    ProgramTestContext {
        banks_client: LiteSvmClient { svm },
        payer,
    }
}

fn solana_workspace_dir() -> PathBuf {
    Path::new(env!("CARGO_MANIFEST_DIR")).join("../..")
}

fn mainnet_accounts_dir() -> PathBuf {
    solana_workspace_dir().join("tests/accounts/mainnet")
}

/// Set up test accounts, and mint MINT_AMOUNT to the user's token account
/// Set up the program for locking mode, and registers a peer
pub fn setup_ntt(ctx: &mut ProgramTestContext, test_data: &TestData, mode: Mode) {
    setup_ntt_with_token_program_id(ctx, test_data, mode, &Token::id());
}

pub fn setup_ntt_with_token_program_id(
    ctx: &mut ProgramTestContext,
    test_data: &TestData,
    mode: Mode,
    token_program_id: &Pubkey,
) {
    if mode == Mode::Burning {
        // we set the mint authority to the ntt contract in burn/mint mode
        spl_token_2022::instruction::set_authority(
            token_program_id,
            &test_data.mint,
            Some(&good_ntt.token_authority()),
            spl_token_2022::instruction::AuthorityType::MintTokens,
            &test_data.mint_authority.pubkey(),
            &[],
        )
        .unwrap()
        .submit_with_signers(&[&test_data.mint_authority], ctx)
        .unwrap();
    }

    initialize_with_token_program_id(
        &good_ntt,
        Initialize {
            payer: ctx.payer.pubkey(),
            deployer: test_data.program_owner.pubkey(),
            mint: test_data.mint,
            multisig_token_authority: None,
        },
        InitializeArgs {
            // TODO: use sdk
            chain_id: THIS_CHAIN,
            limit: OUTBOUND_LIMIT,
            mode,
        },
        token_program_id,
    )
    .submit_with_signers(&[&test_data.program_owner], ctx)
    .unwrap();

    register_transceiver(
        &good_ntt,
        RegisterTransceiver {
            payer: ctx.payer.pubkey(),
            owner: test_data.program_owner.pubkey(),
            transceiver: good_ntt_transceiver.program(), // standalone shim transceiver
        },
    )
    .submit_with_signers(&[&test_data.program_owner], ctx)
    .unwrap();

    set_transceiver_peer(
        &good_ntt,
        &good_ntt_transceiver,
        SetTransceiverPeer {
            payer: ctx.payer.pubkey(),
            owner: test_data.program_owner.pubkey(),
        },
        SetTransceiverPeerArgs {
            chain_id: ChainId { id: OTHER_CHAIN },
            address: OTHER_TRANSCEIVER,
        },
    )
    .submit_with_signers(&[&test_data.program_owner], ctx)
    .unwrap();
    set_peer(
        &good_ntt,
        SetPeer {
            payer: ctx.payer.pubkey(),
            owner: test_data.program_owner.pubkey(),
        },
        SetPeerArgs {
            chain_id: ChainId { id: OTHER_CHAIN },
            address: OTHER_MANAGER,
            limit: INBOUND_LIMIT,
            token_decimals: 7,
        },
    )
    .submit_with_signers(&[&test_data.program_owner], ctx)
    .unwrap();

    set_peer(
        &good_ntt,
        SetPeer {
            payer: ctx.payer.pubkey(),
            owner: test_data.program_owner.pubkey(),
        },
        SetPeerArgs {
            chain_id: ChainId { id: ANOTHER_CHAIN },
            address: ANOTHER_MANAGER,
            limit: INBOUND_LIMIT,
            token_decimals: 7,
        },
    )
    .submit_with_signers(&[&test_data.program_owner], ctx)
    .unwrap();
}

pub fn setup_accounts(ctx: &mut ProgramTestContext, program_owner: Keypair) -> TestData {
    // create mint
    let mint = Keypair::new();
    let mint_authority = Keypair::new();

    let bad_mint = Keypair::new();
    let bad_mint_authority = Keypair::new();

    let user = Keypair::new();
    let payer = ctx.payer.pubkey();

    create_mint(ctx, &mint, &mint_authority.pubkey(), 9)
        .submit_with_signers(&[&mint], ctx)
        .unwrap();

    create_mint(ctx, &bad_mint, &bad_mint_authority.pubkey(), 9)
        .submit_with_signers(&[&bad_mint], ctx)
        .unwrap();

    // create associated token account for user
    let user_token_account =
        get_associated_token_address_with_program_id(&user.pubkey(), &mint.pubkey(), &Token::id());

    spl_associated_token_account::instruction::create_associated_token_account(
        &payer,
        &user.pubkey(),
        &mint.pubkey(),
        &Token::id(),
    )
    .submit(ctx)
    .unwrap();

    let bad_user_token_account = get_associated_token_address_with_program_id(
        &user.pubkey(),
        &bad_mint.pubkey(),
        &Token::id(),
    );

    spl_associated_token_account::instruction::create_associated_token_account(
        &payer,
        &user.pubkey(),
        &bad_mint.pubkey(),
        &Token::id(),
    )
    .submit(ctx)
    .unwrap();

    spl_token::instruction::mint_to(
        &Token::id(),
        &mint.pubkey(),
        &user_token_account,
        &mint_authority.pubkey(),
        &[],
        MINT_AMOUNT,
    )
    .unwrap()
    .submit_with_signers(&[&mint_authority], ctx)
    .unwrap();

    spl_token::instruction::mint_to(
        &Token::id(),
        &bad_mint.pubkey(),
        &bad_user_token_account,
        &bad_mint_authority.pubkey(),
        &[],
        MINT_AMOUNT,
    )
    .unwrap()
    .submit_with_signers(&[&bad_mint_authority], ctx)
    .unwrap();

    TestData {
        governance: Governance {
            program: wormhole_governance::ID,
        },
        program_owner,
        mint_authority,
        mint: mint.pubkey(),
        bad_mint_authority,
        bad_mint: bad_mint.pubkey(),
        user,
        user_token_account,
        bad_user_token_account,
    }
}

pub fn setup_accounts_with_transfer_fee(
    ctx: &mut ProgramTestContext,
    program_owner: Keypair,
) -> TestData {
    // create mint
    let mint = Keypair::new();
    let mint_authority = Keypair::new();

    let bad_mint = Keypair::new();
    let bad_mint_authority = Keypair::new();

    let user = Keypair::new();
    let payer = ctx.payer.pubkey();

    create_mint_with_transfer_fee(ctx, &mint, &mint_authority.pubkey(), 9, 500, 5000)
        .submit_with_signers(&[&mint], ctx)
        .unwrap();

    create_mint_with_transfer_fee(ctx, &bad_mint, &bad_mint_authority.pubkey(), 9, 500, 5000)
        .submit_with_signers(&[&bad_mint], ctx)
        .unwrap();

    // create associated token account for user
    let user_token_account = get_associated_token_address_with_program_id(
        &user.pubkey(),
        &mint.pubkey(),
        &spl_token_2022::id(),
    );

    spl_associated_token_account::instruction::create_associated_token_account(
        &payer,
        &user.pubkey(),
        &mint.pubkey(),
        &spl_token_2022::id(),
    )
    .submit(ctx)
    .unwrap();

    let bad_user_token_account = get_associated_token_address_with_program_id(
        &user.pubkey(),
        &bad_mint.pubkey(),
        &spl_token_2022::id(),
    );

    spl_associated_token_account::instruction::create_associated_token_account(
        &payer,
        &user.pubkey(),
        &bad_mint.pubkey(),
        &spl_token_2022::id(),
    )
    .submit(ctx)
    .unwrap();

    spl_token_2022::instruction::mint_to(
        &spl_token_2022::id(),
        &mint.pubkey(),
        &user_token_account,
        &mint_authority.pubkey(),
        &[],
        MINT_AMOUNT,
    )
    .unwrap()
    .submit_with_signers(&[&mint_authority], ctx)
    .unwrap();

    spl_token_2022::instruction::mint_to(
        &spl_token_2022::id(),
        &bad_mint.pubkey(),
        &bad_user_token_account,
        &bad_mint_authority.pubkey(),
        &[],
        MINT_AMOUNT,
    )
    .unwrap()
    .submit_with_signers(&[&bad_mint_authority], ctx)
    .unwrap();

    TestData {
        governance: Governance {
            program: wormhole_governance::ID,
        },
        program_owner,
        mint_authority,
        mint: mint.pubkey(),
        bad_mint_authority,
        bad_mint: bad_mint.pubkey(),
        user,
        user_token_account,
        bad_user_token_account,
    }
}

pub fn create_mint(
    ctx: &mut ProgramTestContext,
    mint: &Keypair,
    mint_authority: &Pubkey,
    decimals: u8,
) -> Transaction {
    let rent = ctx.banks_client.get_rent();
    let mint_rent = rent.minimum_balance(Mint::LEN);

    let blockhash = ctx.banks_client.get_latest_blockhash();

    Transaction::new_signed_with_payer(
        &[
            system_instruction::create_account(
                &ctx.payer.pubkey(),
                &mint.pubkey(),
                mint_rent,
                Mint::LEN as u64,
                &spl_token::ID,
            ),
            spl_token::instruction::initialize_mint2(
                &spl_token::ID,
                &mint.pubkey(),
                mint_authority,
                None,
                decimals,
            )
            .unwrap(),
        ],
        Some(&ctx.payer.pubkey()),
        &[&ctx.payer, mint],
        blockhash,
    )
}

pub fn create_mint_with_transfer_fee(
    ctx: &mut ProgramTestContext,
    mint: &Keypair,
    mint_authority: &Pubkey,
    decimals: u8,
    transfer_fee_basis_points: u16,
    maximum_fee: u64,
) -> Transaction {
    let rent = ctx.banks_client.get_rent();
    let extension_types = vec![spl_token_2022::extension::ExtensionType::TransferFeeConfig];
    let space = spl_token_2022::extension::ExtensionType::try_calculate_account_len::<
        spl_token_2022::state::Mint,
    >(&extension_types)
    .unwrap();
    let mint_rent = rent.minimum_balance(space);

    let blockhash = ctx.banks_client.get_latest_blockhash();

    Transaction::new_signed_with_payer(
        &[
            system_instruction::create_account(
                &ctx.payer.pubkey(),
                &mint.pubkey(),
                mint_rent,
                space as u64,
                &spl_token_2022::id(),
            ),
            spl_token_2022::extension::transfer_fee::instruction::initialize_transfer_fee_config(
                &spl_token_2022::id(),
                &mint.pubkey(),
                None,
                None,
                transfer_fee_basis_points,
                maximum_fee,
            )
            .unwrap(),
            spl_token_2022::instruction::initialize_mint2(
                &spl_token_2022::id(),
                &mint.pubkey(),
                mint_authority,
                None,
                decimals,
            )
            .unwrap(),
        ],
        Some(&ctx.payer.pubkey()),
        &[&ctx.payer, mint],
        blockhash,
    )
}

/// Adds an SBF program owned by the upgradeable loader, with its program data account.
pub fn add_program_upgradeable(
    svm: &mut LiteSVM,
    program_name: &str,
    program_id: Pubkey,
    upgrade_authority_address: Option<Pubkey>,
) {
    let program_file = find_file(&format!("{program_name}.so"))
        .expect("program .so in SBF_OUT_DIR, BPF_OUT_DIR, target/deploy or tests/fixtures");
    let elf = std::fs::read(&program_file).unwrap();

    let (programdata_address, _) =
        Pubkey::find_program_address(&[program_id.as_ref()], &bpf_loader_upgradeable::id());
    let mut program_data =
        program_data_metadata(upgrade_authority_address.or_else(|| Some(Pubkey::default())));
    program_data.extend_from_slice(&elf);

    svm.set_account(
        programdata_address,
        Account {
            lamports: svm
                .minimum_balance_for_rent_exemption(program_data.len())
                .max(1),
            data: program_data,
            owner: bpf_loader_upgradeable::id(),
            executable: false,
            rent_epoch: 0,
        },
    )
    .unwrap();

    let program_account_data = program_account_data(&programdata_address);
    svm.set_account(
        program_id,
        Account {
            lamports: svm
                .minimum_balance_for_rent_exemption(program_account_data.len())
                .max(1),
            data: program_account_data,
            owner: bpf_loader_upgradeable::id(),
            executable: true,
            rent_epoch: 0,
        },
    )
    .unwrap();
}

/// Bincode layout of `UpgradeableLoaderState::ProgramData`.
fn program_data_metadata(upgrade_authority_address: Option<Pubkey>) -> Vec<u8> {
    let mut metadata = vec![0; UpgradeableLoaderState::size_of_programdata_metadata()];
    metadata[0..4].copy_from_slice(&3u32.to_le_bytes());
    if let Some(authority) = upgrade_authority_address {
        metadata[12] = 1;
        metadata[13..45].copy_from_slice(authority.as_ref());
    }
    metadata
}

/// Bincode layout of `UpgradeableLoaderState::Program`.
fn program_account_data(programdata_address: &Pubkey) -> Vec<u8> {
    let mut program_account_data = vec![0; UpgradeableLoaderState::size_of_program()];
    program_account_data[0..4].copy_from_slice(&2u32.to_le_bytes());
    program_account_data[4..36].copy_from_slice(programdata_address.as_ref());
    program_account_data
}

pub fn find_file(filename: &str) -> Option<PathBuf> {
    shared_object_dirs()
        .into_iter()
        .map(|dir| dir.join(filename))
        .find(|candidate| candidate.exists())
}

fn shared_object_dirs() -> Vec<PathBuf> {
    let mut search_path = vec![];
    for variable in ["SBF_OUT_DIR", "BPF_OUT_DIR"] {
        if let Ok(out_dir) = std::env::var(variable) {
            search_path.push(PathBuf::from(out_dir));
        }
    }
    search_path.push(solana_workspace_dir().join("target/deploy"));
    search_path.push(solana_workspace_dir().join("tests/fixtures"));
    search_path
}
