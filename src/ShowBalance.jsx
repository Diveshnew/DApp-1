import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL } from '@solana/web3.js';
import { useEffect, useState } from 'react';

const ShowBalance = () => {
  const { connection } = useConnection();
  const { publicKey } = useWallet();
  const [balance, setBalance] = useState(null);

  useEffect(() => {
    async function fetchBalance() {
      if (publicKey) {
        const lamports = await connection.getBalance(publicKey);
        setBalance(lamports / LAMPORTS_PER_SOL);
      }
    }

    fetchBalance();
  }, [connection, publicKey]);

  return (
    <div className="bg-purple-100 text-purple-900 rounded-xl p-4 shadow-md w-fit mx-auto font-medium text-lg">
      {publicKey ? (
        <>
          <span className="text-gray-700">Balance:</span>{' '}
          <span className="font-semibold">{balance?.toFixed(3)}</span> SOL
        </>
      ) : (
        <span className="text-red-600">Wallet not connected</span>
      )}
    </div>
  );
};

export default ShowBalance;
