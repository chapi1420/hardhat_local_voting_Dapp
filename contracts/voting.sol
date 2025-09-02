// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {
    struct Candidate {
        string name;
        uint256 votes;
    }

    address public admin;
    Candidate[] public candidates;
    mapping(address => bool) public hasVoted;

    event Voted(address indexed voter, uint256 candidateIndex);
    event CandidateAdded(string name);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can call this");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    function addCandidate(string memory name) public onlyAdmin {
        candidates.push(Candidate(name, 0));
        emit CandidateAdded(name);
    }

    function vote(uint256 candidateIndex) public {
        require(!hasVoted[msg.sender], "Already voted");
        require(candidateIndex < candidates.length, "Invalid candidate");

        candidates[candidateIndex].votes += 1;
        hasVoted[msg.sender] = true;
        emit Voted(msg.sender, candidateIndex);
    }

    function getVotes(uint256 candidateIndex) public view returns (uint256) {
        require(candidateIndex < candidates.length, "Invalid candidate");
        return candidates[candidateIndex].votes;
    }

    function getCandidates() public view returns (Candidate[] memory) {
        return candidates;
    }
}
