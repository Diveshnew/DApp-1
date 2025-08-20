import { useConnection, useWallet } from '@solana/wallet-adapter-react';

export function Airdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();

  function sendAirdropToUser() {
    const Amount = document.getElementById('amount').value;

    if (!wallet.publicKey) {
      alert('⚠️ Please connect your wallet first.');
      return;
    }

    if (!Amount || isNaN(Amount) || Amount <= 0) {
      alert('⚠️ Please enter a valid amount.');
      return;
    }

    connection
      .requestAirdrop(wallet.publicKey, Amount * 1_000_000_000)
      .then(() => alert('✅ Airdropped successfully!'))
      .catch((err) => alert('❌ Airdrop failed: ' + err.message));
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        id="amount"
        type="number"
        min="1"
        placeholder="Enter amount in SOL"
        className="w-full border border-slate-300 rounded-xl px-4 py-2 text-center focus:outline-none focus:ring-2 focus:ring-purple-500 bg-slate-50 text-slate-800"
      />
      <button
        onClick={sendAirdropToUser}
        className="w-full bg-purple-600 hover:bg-purple-900 text-white font-medium py-2 rounded-xl transition duration-200"
      >
        💸 Send Airdrop
      </button>
    </div>
  );
}
