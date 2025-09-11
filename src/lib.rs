use borsh::{BorshDeserialize, BorshSerialize};
use solana_program::{
    account_info::{AccountInfo, next_account_info},
    entrypoint,
    entrypoint::ProgramResult,
    pubkey::Pubkey,
};
use solana_sdk::{message::Instruction, program::invoke};

entrypoint!(process_instruction);

#[derive(BorshDeserialize, BorshSerialize)]
struct OnChainData {
    num: u32,
}

pub fn process_instruction(
    program_id: &Pubkey,
    accounts: &[AccountInfo], //[data account ]
    instruction_data: &[u8],
) -> ProgramResult {
    let mut iter = accounts.iter();
    let data_account = next_account_info(&mut iter)?;

    let mut counter = OnChainData::try_from_slice(&data_account.data.borrow_mut())?; // &[u8]

    if counter.num == 0 {
        counter.num = counter.num + 2;
    } else {
        counter.num = counter.num * 2;
    }

    counter.serialize(&mut *data_account.data.borrow_mut());
    

    let inx = Instruction{
         program_id :
    }

    invoke(instruction, account_infos)
    Ok(())
}



