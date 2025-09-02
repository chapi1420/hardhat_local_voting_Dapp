import React from "react";
import { WalletProvider } from "./context/WalletContext";
import ConnectWallet from "./components/ConnectWallet";
import VotingPanel from "./components/VotingPanel";
import Results from "./components/Results";

const App = () => {
  return (
    <WalletProvider>
      <div>
        <h1>Voting DApp</h1>
        <ConnectWallet />
        <VotingPanel />
        <Results />
      </div>
    </WalletProvider>
  );
};

export default App;
