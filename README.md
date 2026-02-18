# QUSDC SDK

Official JavaScript SDK for interacting with the **QUSDC Vault**.

This SDK provides a simple, production-ready interface to:

* 💰 Deposit **WUSDC** and mint **QUSDC**
* 🔥 Burn **QUSDC** and withdraw **WUSDC**
* 🤖 Automatically handle ERC-20 approvals
* 🌐 Work in **Node.js**, backend services, and browser wallets (MetaMask)

Built using **ethers v6** and designed to be minimal, secure, and easy to integrate.

---

## 📥 Installation (from GitHub)

Install directly from this repository:

```bash
npm install git+https://github.com/qieadmin/qusdc-sdk.git
```

Or clone manually:

```bash
git clone https://github.com/qieadmin/qusdc-sdk.git
cd qusdc-sdk
npm install
```

---

## 🚀 Quick Start

### Import SDK

If installed via GitHub:

```js
import { QUSDCSdk } from "qusdc-sdk";
```

If using locally inside your project:

```js
import { QUSDCSdk } from "./index.js";
```

---

## 🧱 Initialize SDK

You must provide:

* **signer** → ethers signer (wallet or MetaMask)
* **vaultAddress** → deployed QUSDC Vault contract
* **wusdcAddress** → WUSDC token contract

```js
const sdk = new QUSDCSdk({
  signer,
  vaultAddress: "0xVaultAddress",
  wusdcAddress: "0xWUSDCAddress"
});
```

Optional:

```js
confirmations: 1   // blocks to wait after tx (default: 1)
```

---

## 💰 Mint QUSDC

Deposit WUSDC and mint QUSDC (1:1).

```js
await sdk.mint("10");
```

SDK automatically:

* checks token allowance
* sends approval if needed
* waits for confirmation

---

## 🔥 Burn QUSDC

Burn QUSDC and withdraw WUSDC.

```js
await sdk.burn("5");
```

---

## 🧪 Full Example — Node.js

```js
import { ethers } from "ethers";
import { QUSDCSdk } from "qusdc-sdk";

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");

const signer = new ethers.Wallet(
  "YOUR_PRIVATE_KEY",
  provider
);

const sdk = new QUSDCSdk({
  signer,
  vaultAddress: "0xVaultAddress",
  wusdcAddress: "0xWUSDCAddress"
});

async function main(){

  console.log("Minting 10 QUSDC...");
  await sdk.mint("10");

  console.log("Burning 3 QUSDC...");
  await sdk.burn("3");

  console.log("Done ✅");
}

main();
```

---

## 🌐 Browser Example (MetaMask)

```js
import { ethers } from "ethers";
import { QUSDCSdk } from "qusdc-sdk";

const provider = new ethers.BrowserProvider(window.ethereum);
await provider.send("eth_requestAccounts", []);

const signer = await provider.getSigner();

const sdk = new QUSDCSdk({
  signer,
  vaultAddress: "0xVaultAddress",
  wusdcAddress: "0xWUSDCAddress"
});

await sdk.mint("25");
```

---

## 🧠 Amount Handling

SDK accepts:

* `"10"` → string
* `10` → number
* `10000000n` → bigint

Token decimals are automatically fetched from WUSDC and cached.

---

## 🔒 Safety Features

* ✔ Exact approval amount (no infinite allowance)
* ✔ Gas estimation before transaction
* ✔ Waits for confirmations
* ✔ Input validation & descriptive errors
* ✔ Works on any EVM chain

---

## 🧰 Requirements

* Node.js **>=18 recommended**
* ethers **v6**

Install ethers if not already:

```bash
npm install ethers
```

---

## 🛠 Local Development

Clone repo:

```bash
git clone https://github.com/qieadmin/qusdc-sdk.git
cd qusdc-sdk
npm install
```

## 🤝 Contributing

Pull requests welcome.

Please:

* keep SDK minimal
* test mint & burn flows
* follow existing structure

---

## 📄 License

MIT

---

## 🏁 Support

For integration help:

* Open an issue in this repository
* Contact the QUSDC team

---
