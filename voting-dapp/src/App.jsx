import React from "react";
import { WalletProvider } from "./context/WalletContext";
import VotingPanel from "./components/VotingPanel";

const App = () => {
  return (
    <WalletProvider>
      <VotingPanel />
    </WalletProvider>
  );
};

export default App;
