use solana_program::{
    account_info::{next_account_info, AccountInfo}, entrypoint::{ ProgramResult}, instruction::{AccountMeta, Instruction}, entrypoint ,  program::invoke, pubkey::Pubkey
};

entrypoint!(process_instruction);



pub fn process_instruction(
    program_id: &Pubkey,
    accounts: &[AccountInfo], //[data account ]
    instruction_data: &[u8],
) -> ProgramResult {
    let mut iter  = accounts.iter();
    let data_account = next_account_info(&mut iter)?;
    let double_account_address  = next_account_info(&mut iter)?;

    let inx = Instruction{
        program_id : *double_account_address.key, 
        accounts :  vec![AccountMeta{
            pubkey : *data_account.key,
            is_signer : data_account.is_signer,
            is_writable : data_account.is_writable
        }], 
        data  : vec![]
    };

    invoke(&inx, &[data_account.clone()]);
    Ok(())
}

