import React, { createContext, useState, useEffect } from "react";
import { ethers } from "ethers";
import VotingArtifact from "../abi/Voting.json"; // make sure this JSON exists from your Hardhat compilation

export const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [provider, setProvider] = useState(null);

  const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS"; // replace with your local Hardhat deployed address

  // Connect to Metamask wallet
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }
    try {
      const [selectedAccount] = await window.ethereum.request({
        method: "eth_requestAccounts",
      });
      setAccount(selectedAccount);

      const _provider = new ethers.BrowserProvider(window.ethereum);
      setProvider(_provider);

      const signer = await _provider.getSigner();
      const _contract = new ethers.Contract(contractAddress, VotingArtifact.abi, signer);
      setContract(_contract);
    } catch (err) {
      console.error("Wallet connection error:", err);
    }
  };

  // Optional: auto-connect if already authorized
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.request({ method: "eth_accounts" }).then((accounts) => {
        if (accounts.length > 0) {
          connectWallet();
        }
      });
    }
  }, []);

  return (
    <WalletContext.Provider value={{ account, contract, connectWallet, provider }}>
      {children}
    </WalletContext.Provider>
  );
};