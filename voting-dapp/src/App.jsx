import React from "react";
import { WalletProvider } from "./context/WalletContext";
import ConnectWallet from "./components/ConnectWallet";
import VotingPanel from "./components/VotingPanel";

function App() {
  return (
    <WalletProvider>
      <div>
        <ConnectWallet />
        <VotingPanel />
      </div>
    </WalletProvider>
  );
}

export default App;
