import { useEffect, useState } from "react";
import { ethers } from "ethers";
import VotingAbi from "../abi/Voting.json";

const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";

function VotingPanel({ provider }) {
  const [candidates, setCandidates] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [results, setResults] = useState([]);

  useEffect(() => {
    async function loadCandidates() {
      const signer = provider.getSigner();
      const contract = new ethers.Contract(contractAddress, VotingAbi, signer);
      const names = await contract.getCandidates();
      setCandidates(names);
    }
    loadCandidates();
  }, [provider]);

  const handleVote = async () => {
    const signer = provider.getSigner();
    const contract = new ethers.Contract(contractAddress, VotingAbi, signer);
    const tx = await contract.vote(selectedIndex);
    await tx.wait();
    alert("Vote cast successfully!");
    loadResults();
  };

  const loadResults = async () => {
    const signer = provider.getSigner();
    const contract = new ethers.Contract(contractAddress, VotingAbi, signer);
    const voteCounts = [];
    for (let i = 0; i < candidates.length; i++) {
      const count = await contract.getVotes(i);
      voteCounts.push(count.toNumber());
    }
    setResults(voteCounts);
  };

  return (
    <div>
      <select onChange={(e) => setSelectedIndex(e.target.value)}>
        {candidates.map((name, idx) => (
          <option key={idx} value={idx}>
            {name}
          </option>
        ))}
      </select>
      <button onClick={handleVote}>Vote</button>

      <h3>Results:</h3>
      <ul>
        {candidates.map((name, idx) => (
          <li key={idx}>
            {name}: {results[idx] ?? 0} votes
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VotingPanel;
