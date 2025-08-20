# 🚀 Solana Wallet DApp

A compact Solana dApp built with React and Tailwind. It demonstrates core wallet interactions for development and testing: connect a wallet, view balance, send SOL, sign messages, and request airdrops on Devnet.

---

## What it does

This project is a developer-friendly playground for interacting with the Solana blockchain. It provides a simple UI to:

* Connect a browser wallet (Phantom, Solflare, Backpack, etc.)
* View the connected wallet's SOL balance
* Send SOL to another wallet address
* Sign arbitrary messages with the connected wallet
* Request a 1 SOL airdrop on **Devnet** for testing

---

## Features

* Wallet connection (using the Solana Wallet Adapter ecosystem)
* Real-time balance display (in SOL)
* Transaction creation and sending (SystemProgram transfer)
* Message signing and optional verification
* Devnet airdrop utility for quick testing
* Responsive UI built with Tailwind CSS

---

## Resources used

The project uses the following libraries and tools:

* **React** — UI framework: [https://react.dev/](https://react.dev/)
* **Tailwind CSS** — Utility-first CSS framework: [https://tailwindcss.com/](https://tailwindcss.com/)
* **@solana/web3.js** — Solana JavaScript API: [https://solana-labs.github.io/solana-web3.js/](https://github.com/solana-labs/solana-web3.js)
* **@solana/wallet-adapter** (core + react + ui packages) — Wallet integration: [https://github.com/solana-labs/wallet-adapter](https://github.com/solana-labs/wallet-adapter)
* **Phantom / Solflare / Backpack** — Example wallets compatible with the adapter
* **@noble/curves/ed25519** and **bs58** (optional) — For message signature verification and base58 encoding

---

## Network

* **Default:** `devnet` — recommended for development and testing (airdrops available)
* **Production:** switch to `mainnet-beta` when deploying to production (remove airdrop utilities)

RPC endpoint examples:

* Devnet: `https://api.devnet.solana.com` or `clusterApiUrl('devnet')`
* Mainnet: `https://api.mainnet-beta.solana.com` or `clusterApiUrl('mainnet-beta')`

> **Important:** Airdrops only work on Devnet/Testnet. Mainnet does not support test airdrops.

---

## How to clone & run locally

Follow these minimal steps to get the project running on your PC:

1. **Clone the repository**

```bash
git clone https://github.com/Diveshnew/DApp-1.git
cd DApp-1
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Configure Tailwind** (if not preconfigured)

If Tailwind is not already set up in the repo, run:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Make sure `tailwind.config.js` `content` points to `./src/**/*.{js,jsx,ts,tsx}` and add `@tailwind` directives to your CSS entry.

4. **Start the dev server**

```bash
npm run dev
# or
npm start
```

5. **Open the app**

Open the URL printed by your dev server (commonly `http://localhost:3000`) and connect a Devnet wallet.

---

## UX & Security notes

* Use toast notifications (e.g., `react-hot-toast`) for better UX instead of `alert()` calls.
* Show transaction signatures and links to Solana Explorer for user confirmation.
* Add loading states for network operations (airdrop, send transaction, sign message).
* Never store or expose private keys. Use wallet adapters only.

---

## Useful links

* Solana Docs: [https://docs.solana.com/](https://docs.solana.com/)
* Solana Web3.js: [https://solana-labs.github.io/solana-web3.js/](https://github.com/solana-labs/solana-web3.js)
* Solana Wallet Adapter: [https://github.com/solana-labs/wallet-adapter](https://github.com/solana-labs/wallet-adapter)
* Tailwind CSS: [https://tailwindcss.com/](https://tailwindcss.com/)
* Phantom Wallet: [https://phantom.app/](https://phantom.app/)
* bs58 npm: [https://www.npmjs.com/package/bs58](https://www.npmjs.com/package/bs58)
* noble-curves (ed25519): [https://www.npmjs.com/package/@noble/curves](https://www.npmjs.com/package/@noble/curves)

---

## License & Author

MIT © 2025 Diveshnew

