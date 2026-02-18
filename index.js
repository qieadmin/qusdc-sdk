import { ethers } from "ethers";

/**
 * QUSDC SDK — production ready minimal mint/burn client
 * Requires ethers v6+
 */

const VAULT_ABI = [
  "function depositAndMint(uint256 amount)",
  "function burnAndWithdraw(uint256 amount)"
];

const ERC20_ABI = [
  "function approve(address spender,uint256 amount) returns(bool)",
  "function allowance(address owner,address spender) view returns(uint256)",
  "function decimals() view returns(uint8)"
];

export class QUSDCSdk {

  constructor({ signer, vaultAddress, wusdcAddress, confirmations = 1 }) {

    if (!signer) throw new Error("QUSDCSdk: signer required");
    if (!vaultAddress) throw new Error("QUSDCSdk: vaultAddress required");
    if (!wusdcAddress) throw new Error("QUSDCSdk: wusdcAddress required");

    this.signer = signer;
    this.confirmations = confirmations;

    this.vault = new ethers.Contract(
      vaultAddress,
      VAULT_ABI,
      signer
    );

    this.wusdc = new ethers.Contract(
      wusdcAddress,
      ERC20_ABI,
      signer
    );

    this._decimals = null;
  }

  // ---------- INTERNAL ----------

  async _getDecimals() {
    if (this._decimals !== null) return this._decimals;
    this._decimals = await this.wusdc.decimals();
    return this._decimals;
  }

  async _parseAmount(amount) {

    if (typeof amount === "bigint") return amount;

    if (amount === undefined || amount === null)
      throw new Error("Amount required");

    if (Number(amount) <= 0)
      throw new Error("Amount must be > 0");

    const decimals = await this._getDecimals();
    return ethers.parseUnits(amount.toString(), decimals);
  }

  async _wait(tx) {
    return tx.wait(this.confirmations);
  }

  async _ensureAllowance(parsedAmount) {

    const owner = await this.signer.getAddress();
    const vaultAddr = await this.vault.getAddress();

    const allowance = await this.wusdc.allowance(owner, vaultAddr);

    if (allowance >= parsedAmount) return;

    // approve exact amount (safer than infinite approve)
    const approveTx = await this.wusdc.approve(vaultAddr, parsedAmount);
    await this._wait(approveTx);
  }

  // ---------- PUBLIC ----------

  /**
   * Mint QUSDC by depositing WUSDC
   * @param amount string | number | bigint
   */
  async mint(amount) {

    const parsed = await this._parseAmount(amount);

    await this._ensureAllowance(parsed);

    // estimate gas for safety
    await this.vault.depositAndMint.estimateGas(parsed);

    const tx = await this.vault.depositAndMint(parsed);

    return this._wait(tx);
  }

  /**
   * Burn QUSDC and withdraw WUSDC
   * @param amount string | number | bigint
   */
  async burn(amount) {

    const parsed = await this._parseAmount(amount);

    await this.vault.burnAndWithdraw.estimateGas(parsed);

    const tx = await this.vault.burnAndWithdraw(parsed);

    return this._wait(tx);
  }

}
