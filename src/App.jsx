import {
  ConnectionProvider,
  WalletProvider,
} from '@solana/wallet-adapter-react';
import {
  WalletDisconnectButton,
  WalletModalProvider,
  WalletMultiButton,
} from '@solana/wallet-adapter-react-ui';
import { Airdrop } from './Airdrop';
import ShowBalance from './ShowBalance';
import { SendTokens } from './SendTokens';
import { SignMessage } from './SignMessage';

import '@solana/wallet-adapter-react-ui/styles.css';

const App = () => {
  return (
    <ConnectionProvider endpoint={'https://api.devnet.solana.com'}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
            <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-7xl space-y-8 border border-slate-200">
              <h1 className="text-3xl font-bold text-slate-800 text-center">
                🚀 Solana Wallet DApp
              </h1>

              <div className="flex flex-row flex-wrap justify-center gap-4">
                <WalletMultiButton className="!bg-blue-500 hover:!bg-blue-600 text-white" />
                <WalletDisconnectButton className="!bg-red-500 hover:!bg-red-600 text-white" />
              </div>

              <p className="text-slate-700 text-center max-w-xl mx-auto">
                Connect your wallet to interact with Solana Devnet and try out
                basic operations like airdrops, transfers, balance checks, and
                message signing.
              </p>

              {/* Grid of 4 Horizontal Sections */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                <div className="bg-slate-50 p-4 rounded-xl shadow-md">
                  <h2 className="text-lg font-semibold text-slate-700 mb-3 text-center">
                    Show Balance
                  </h2>
                  <ShowBalance />
                </div>
                <div className="bg-slate-50 p-4 rounded-xl shadow-md">
                  <h2 className="text-lg font-semibold text-slate-700 mb-3 text-center">
                    Sign Message
                  </h2>
                  <SignMessage />
                </div>
                <div className="bg-slate-50 p-4 rounded-xl shadow-md">
                  <h2 className="text-lg font-semibold text-slate-700 mb-3 text-center">
                    Airdrop
                  </h2>
                  <Airdrop />
                </div>
                <div className="bg-slate-50 p-4 rounded-xl shadow-md">
                  <h2 className="text-lg font-semibold text-slate-700 mb-3 text-center">
                    Send SOL
                  </h2>
                  <SendTokens />
                </div>
              </div>
            </div>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
};

export default App;
