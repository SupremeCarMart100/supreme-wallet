import { HDNodeWallet } from "ethers";

// Create a new seed phrase (master wallet)
export function generateMasterWallet() {
  const wallet = HDNodeWallet.createRandom();

  return {
    mnemonic: wallet.mnemonic.phrase,
  };
}

// Derive Ethereum accounts using BIP-44
export function deriveAccount(mnemonic, index = 0) {
  const path = `m/44'/60'/0'/0/${index}`;

  const wallet = HDNodeWallet.fromPhrase(mnemonic, undefined, path);

  return {
    index,
    address: wallet.address,
    privateKey: wallet.privateKey,
  };
}