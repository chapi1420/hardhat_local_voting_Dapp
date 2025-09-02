import React, { createContext, useState, useEffect } from "react";
import { ethers } from "ethers";
import VotingABI from "../abi/Voting.json";

export const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);

  const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS"; // replace with deployed address

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask!");
      return;
    }

    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();

      setAccount(address);

      const votingContract = new ethers.Contract(
        contractAddress,
        VotingABI.abi,
        signer
      );
      setContract(votingContract);
    } catch (error) {
      console.error("Wallet connection failed:", error);
    }
  };

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on("accountsChanged", () => {
        connectWallet();
      });
    }
  }, []);

  return (
    <WalletContext.Provider value={{ account, contract, connectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};
