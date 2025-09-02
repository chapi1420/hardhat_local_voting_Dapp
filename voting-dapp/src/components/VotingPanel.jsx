import React, { useContext, useEffect, useState } from "react";
import { WalletContext } from "../context/WalletContext";

const VotingPanel = () => {
  const { account, contract } = useContext(WalletContext);
  const [candidates, setCandidates] = useState([]);
  const [votes, setVotes] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch candidates from contract
  const fetchCandidates = async () => {
    if (!contract) return;
    try {
      const candidatesCount = await contract.candidatesCount();
      const tempCandidates = [];
      const tempVotes = {};
      for (let i = 0; i < candidatesCount; i++) {
        const candidate = await contract.candidates(i);
        tempCandidates.push(candidate.name);
        tempVotes[candidate.name] = candidate.voteCount.toNumber();
      }
      setCandidates(tempCandidates);
      setVotes(tempVotes);
    } catch (err) {
      console.error("Error fetching candidates:", err);
    }
  };

  useEffect(() => {
    fetchCandidates();
  }, [contract]);

  // Vote for a candidate
  const voteFor = async (candidateName) => {
    if (!contract || !account) {
      alert("Connect wallet first!");
      return;
    }
    setLoading(true);
    try {
      const tx = await contract.vote(candidateName);
      await tx.wait();
      setMessage(`You voted for ${candidateName}!`);
      fetchCandidates(); // Refresh vote counts
    } catch (err) {
      console.error("Voting error:", err);
      setMessage("Voting failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Voting DApp</h1>
      {account ? (
        <div className="bg-white p-6 rounded shadow w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">Choose a candidate:</h2>
          {candidates.map((c) => (
            <div key={c} className="flex justify-between items-center mb-2">
              <span>{c}</span>
              <div className="flex items-center gap-2">
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 disabled:opacity-50"
                  onClick={() => voteFor(c)}
                  disabled={loading}
                >
                  Vote
                </button>
                <span className="text-gray-700">Votes: {votes[c]}</span>
              </div>
            </div>
          ))}
          {message && <p className="mt-4 text-green-600">{message}</p>}
        </div>
      ) : (
        <p className="text-red-500">Connect your wallet to vote</p>
      )}
    </div>
  );
};

export default VotingPanel;
