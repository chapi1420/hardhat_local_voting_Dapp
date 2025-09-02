import React, { useContext } from "react";
import { WalletContext } from "../context/WalletContext";

const ConnectWallet = () => {
  const { account, connectWallet } = useContext(WalletContext);

  return (
    <div>
      {account ? (
        <p>Connected: {account}</p>
      ) : (
        <button onClick={connectWallet}>Connect Wallet</button>
      )}
    </div>
  );
};

export default ConnectWallet;
