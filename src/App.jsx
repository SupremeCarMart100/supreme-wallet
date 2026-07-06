import { useState, useEffect } from "react";
import { encryptMnemonic } from "./services/encryption";
import { generateMasterWallet, deriveAccount } from "./walletEngine";

export default function App() {
  const [mnemonic, setMnemonic] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [password, setPassword] = useState("");

  useEffect(() => {
    const savedMnemonic = localStorage.getItem("mnemonic");
    const savedAccounts = localStorage.getItem("accounts");

    if (savedMnemonic) {
      // We'll decrypt this later
      setMnemonic(savedMnemonic);
    }

    if (savedAccounts) {
      setAccounts(JSON.parse(savedAccounts));
    }
  }, []);

  function createWallet() {
    if (!password) {
      alert("Please create a password first.");
      return;
    }

    const master = generateMasterWallet();

    setMnemonic(master.mnemonic);

    const firstAccount = deriveAccount(master.mnemonic, 0);
    setAccounts([firstAccount]);

    const encryptedMnemonic = encryptMnemonic(
  master.mnemonic,
  password
);

    localStorage.setItem("mnemonic", encryptedMnemonic);
    localStorage.setItem("accounts", JSON.stringify([firstAccount]));
  }

  function addAccount() {
    const nextIndex = accounts.length;
    const newAccount = deriveAccount(mnemonic, nextIndex);

    const updatedAccounts = [...accounts, newAccount];

    setAccounts(updatedAccounts);
    localStorage.setItem("accounts", JSON.stringify(updatedAccounts));
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>BIP-44 Ethereum Wallet</h1>

      <input
        type="password"
        placeholder="Create a password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "10px",
        }}
      />

      <br />

      <button onClick={createWallet}>
        Create Wallet
      </button>

      {mnemonic && (
        <>
          <p>
            <strong>Mnemonic:</strong> {mnemonic}
          </p>

          <button onClick={addAccount}>
            Add Account
          </button>

          <h3>Accounts</h3>

          {accounts.map((acc, i) => (
            <div
              key={i}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginTop: "10px",
              }}
            >
              <p><strong>Account {i + 1}</strong></p>
              <p>{acc.address}</p>
            </div>
          ))}
        </>
      )}
    </div>
  );
}