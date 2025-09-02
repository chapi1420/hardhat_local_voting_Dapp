import React, { useContext, useState } from "react";
import { WalletContext } from "../context/WalletContext";

const Results = () => {
  const { contract } = useContext(WalletContext);
  const [candidate, setCandidate] = useState("");
  const [votes, setVotes] = useState(null);

  const getVotes = async () => {
    if (!contract) {
      alert("Connect wallet first!");
      return;
    }

    try {
      const count = await contract.getVotes(candidate);
      setVotes(Number(count));
    } catch (error) {
      console.error("Error fetching votes:", error);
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
      <button onClick={getVotes}>Check Votes</button>
      {votes !== null && <p>{candidate} has {votes} votes</p>}
    </div>
  );
};

export default Results;
