import { Wallet, HDNodeWallet } from "ethers";

export function createWallet() {
  const wallet = Wallet.createRandom();

  return {
    mnemonic: wallet.mnemonic.phrase,
    address: wallet.address,
    privateKey: wallet.privateKey,
  };
}

export function deriveWallet(mnemonic, index) {
  const root = HDNodeWallet.fromPhrase(mnemonic);

  const path = `m/44'/60'/0'/0/${index}`;

  const wallet = root.derivePath(path);

  return {
    address: wallet.address,
    privateKey: wallet.privateKey,
    path,
  };
}
export function importWallet(mnemonic) {
  const wallet = HDNodeWallet.fromPhrase(mnemonic);

  return {
    mnemonic,
    address: wallet.address,
    privateKey: wallet.privateKey,
  };
}