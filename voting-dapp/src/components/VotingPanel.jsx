import React, { useContext, useState } from "react";
import { WalletContext } from "../context/WalletContext";

const VotingPanel = () => {
  const { contract } = useContext(WalletContext);
  const [candidate, setCandidate] = useState("");

  const vote = async () => {
    if (!contract) {
      alert("Connect wallet first!");
      return;
    }

    try {
      const tx = await contract.vote(candidate);
      await tx.wait();
      alert(`Voted for: ${candidate}`);
      setCandidate("");
    } catch (error) {
      console.error("Voting error:", error);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Candidate name"
        value={candidate}
        onChange={(e) => setCandidate(e.target.value)}
      />
      <button onClick={vote}>Vote</button>
    </div>
  );
};

export default VotingPanel;
