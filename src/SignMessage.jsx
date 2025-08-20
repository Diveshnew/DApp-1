import { ed25519 } from '@noble/curves/ed25519';
import { useWallet } from '@solana/wallet-adapter-react';
import bs58 from 'bs58';
import React from 'react';

export function SignMessage() {
  const { publicKey, signMessage } = useWallet();

  async function onClick() {
    if (!publicKey) throw new Error('Wallet not connected');
    if (!signMessage)
      throw new Error('Wallet does not support message signing!');

    const message = document.getElementById('message').value;
    const encodedMessage = new TextEncoder().encode(message);
    const signature = await signMessage(encodedMessage);

    if (!ed25519.verify(signature, encodedMessage, publicKey.toBytes())) {
      throw new Error('Message signature invalid!');
    }

    alert(`✅ Signature successful!\n\n${bs58.encode(signature)}`);
  }

  return (
    <div className="flex flex-col gap-3">
      <input
        id="message"
        type="text"
        placeholder="Enter your message..."
        className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-600"
      />
      <button
        className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 rounded-lg transition duration-200"
        onClick={onClick}
      >
        Sign Message
      </button>
    </div>
  );
}
