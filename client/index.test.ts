import { test } from "node:test";
import assert from "node:assert/strict";
import { LiteSVM } from "litesvm";
import {
	PublicKey,
	Transaction,
	SystemProgram,
	Keypair,
	LAMPORTS_PER_SOL,
	TransactionInstruction,
} from "@solana/web3.js";



test("one transfer", { only: true }, (t) => {

	const svm = new LiteSVM();
	const programId = PublicKey.unique();
	const proxyContract = PublicKey.unique();
	svm.addProgramFromFile(programId, "./double.so")
	svm.addProgramFromFile(proxyContract, "./proxy.so")

	const payer = new Keypair();
	const dataAccount = new Keypair();
	svm.airdrop(payer.publicKey, BigInt(LAMPORTS_PER_SOL));

	const blockhash = svm.latestBlockhash();
	const transferLamports = Number(svm.minimumBalanceForRentExemption(BigInt(4)));
	const ixs = [
		SystemProgram.createAccount({
			fromPubkey: payer.publicKey,
			newAccountPubkey: dataAccount.publicKey,
			lamports: Number(svm.minimumBalanceForRentExemption(BigInt(4))),
			space: 4,
			programId: programId
		}),
	];
	const tx = new Transaction();
	tx.recentBlockhash = blockhash;
	tx.add(...ixs);
	tx.sign(payer, dataAccount);
	svm.sendTransaction(tx);



	function doublecontract() {
	const blockhash = svm.latestBlockhash();

		const ixs2 = new TransactionInstruction({
			keys: [
				{ pubkey: dataAccount.publicKey, isSigner: false, isWritable: true, },
				{ pubkey: programId, isSigner: false, isWritable: true },
			],
			programId: proxyContract,
			data: Buffer.from(''),
		});

		const tx2 = new Transaction();
		tx2.recentBlockhash = blockhash;
		tx2.add(ixs2);
		tx2.sign(payer);
		svm.sendTransaction(tx2);
		svm.expireBlockhash()
	}

	doublecontract()

	const newDataAcc = svm.getAccount(dataAccount.publicKey);
	console.log(newDataAcc.data)
	const balanceAfter = svm.getBalance(dataAccount.publicKey);
	assert.strictEqual(Number(balanceAfter), transferLamports);
});