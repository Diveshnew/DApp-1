import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from '@solana/web3.js';

export function SendTokens() {
  const wallet = useWallet();
  const { connection } = useConnection();

  async function sendTokens() {
    const to = document.getElementById('to').value;
    const amount = parseFloat(document.getElementById('amount').value);

    if (!wallet.publicKey) {
      alert('⚠️ Please connect your wallet first.');
      return;
    }

    if (!to || isNaN(amount) || amount <= 0) {
      alert('⚠️ Please enter a valid address and amount.');
      return;
    }

    try {
      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: wallet.publicKey,
          toPubkey: new PublicKey(to),
          lamports: amount * LAMPORTS_PER_SOL,
        })
      );

      await wallet.sendTransaction(transaction, connection);
      alert(`✅ Sent ${amount} SOL to ${to}`);
    } catch (error) {
      alert('❌ Transaction failed: ' + error.message);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        id="to"
        type="text"
        placeholder="Recipient Address"
        className="border border-slate-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
      />

      <input
        id="amount"
        type="number"
        min="0.000001"
        step="0.000001"
        placeholder="Amount in SOL"
        className="border border-slate-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
      />

      <button
        onClick={sendTokens}
        className="bg-purple-600 hover:bg-purple-900 text-white font-semibold py-2 rounded-xl transition duration-200"
      >
        🚀 Send Tokens
      </button>
    </div>
  );
}
