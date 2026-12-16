use litesvm::{
    types::{FailedTransactionMetadata, SimulatedTransactionInfo, TransactionMetadata},
    LiteSVM,
};
use solana_keypair::Keypair;
use solana_signer::{signers::Signers, Signer};
use solana_transaction::Transaction;

use crate::solana_types::{
    clock::Clock, hash::Hash, instruction::Instruction, pubkey::Pubkey, rent::Rent,
};

pub type TransactionOutcome = Result<TransactionMetadata, Box<FailedTransactionMetadata>>;
pub type SimulationOutcome = Result<SimulatedTransactionInfo, Box<FailedTransactionMetadata>>;

/// LiteSVM with the method names of the `solana-program-test` banks client.
pub struct LiteSvmClient {
    pub svm: LiteSVM,
}

impl LiteSvmClient {
    pub fn get_account(&self, address: Pubkey) -> Option<solana_account::Account> {
        self.svm.get_account(&address)
    }

    pub fn get_clock(&self) -> Clock {
        self.svm.get_sysvar::<Clock>()
    }

    pub fn set_clock(&mut self, clock: &Clock) {
        self.svm.set_sysvar(clock)
    }

    pub fn get_rent(&self) -> Rent {
        self.svm.get_sysvar::<Rent>()
    }

    pub fn get_latest_blockhash(&self) -> Hash {
        self.svm.latest_blockhash()
    }

    pub fn process_transaction(&mut self, transaction: Transaction) -> TransactionOutcome {
        let outcome = self.svm.send_transaction(transaction);
        self.svm.expire_blockhash();
        outcome.map_err(Box::new)
    }

    pub fn simulate_transaction(&self, transaction: Transaction) -> SimulationOutcome {
        self.svm.simulate_transaction(transaction).map_err(Box::new)
    }
}

pub struct ProgramTestContext {
    pub banks_client: LiteSvmClient,
    pub payer: Keypair,
}

pub trait Submittable {
    fn submit(self, ctx: &mut ProgramTestContext) -> TransactionOutcome
    where
        Self: Sized,
    {
        let no_signers: &[&Keypair] = &[];
        self.submit_with_signers(no_signers, ctx)
    }

    fn submit_with_signers<T: Signers + ?Sized>(
        self,
        signers: &T,
        ctx: &mut ProgramTestContext,
    ) -> TransactionOutcome;

    fn simulate(self, ctx: &mut ProgramTestContext) -> SimulationOutcome
    where
        Self: Sized,
    {
        let no_signers: &[&Keypair] = &[];
        self.simulate_with_signers(no_signers, ctx)
    }

    fn simulate_with_signers<T: Signers + ?Sized>(
        self,
        signers: &T,
        ctx: &mut ProgramTestContext,
    ) -> SimulationOutcome;
}

impl Submittable for Instruction {
    fn submit_with_signers<T: Signers + ?Sized>(
        self,
        signers: &T,
        ctx: &mut ProgramTestContext,
    ) -> TransactionOutcome {
        Transaction::new_with_payer(&[self], Some(&ctx.payer.pubkey()))
            .submit_with_signers(signers, ctx)
    }

    fn simulate_with_signers<T: Signers + ?Sized>(
        self,
        signers: &T,
        ctx: &mut ProgramTestContext,
    ) -> SimulationOutcome {
        Transaction::new_with_payer(&[self], Some(&ctx.payer.pubkey()))
            .simulate_with_signers(signers, ctx)
    }
}

impl Submittable for Transaction {
    fn submit_with_signers<T: Signers + ?Sized>(
        mut self,
        signers: &T,
        ctx: &mut ProgramTestContext,
    ) -> TransactionOutcome {
        let blockhash = ctx.banks_client.get_latest_blockhash();
        self.partial_sign(&[&ctx.payer], blockhash);
        self.partial_sign(signers, blockhash);
        ctx.banks_client.process_transaction(self)
    }

    fn simulate_with_signers<T: Signers + ?Sized>(
        mut self,
        signers: &T,
        ctx: &mut ProgramTestContext,
    ) -> SimulationOutcome {
        let blockhash = ctx.banks_client.get_latest_blockhash();
        self.partial_sign(&[&ctx.payer], blockhash);
        self.partial_sign(signers, blockhash);
        ctx.banks_client.simulate_transaction(self)
    }
}
