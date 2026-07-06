import CryptoJS from "crypto-js";

export function encryptMnemonic(mnemonic, password) {
  return CryptoJS.AES.encrypt(mnemonic, password).toString();
}

export function decryptMnemonic(encryptedMnemonic, password) {
  const bytes = CryptoJS.AES.decrypt(encryptedMnemonic, password);

  return bytes.toString(CryptoJS.enc.Utf8);
}