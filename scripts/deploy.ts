import { ethers } from "hardhat";

async function main() {
  // Get the first account from Hardhat node. This will be the deployer account.
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with the account:", deployer.address);

  // Get the contract factory for the "Voting" contract.
  const Voting = await ethers.getContractFactory("Voting");

  // Define candidate names. This assumes your constructor takes a string array.
  const candidateNames = ["Alice", "Bob", "Charlie"];

  // Deploy the contract with the candidate names.
  // The .deploy() function handles the transaction and deployment.
  const voting = await Voting.deploy(candidateNames);

  // Wait for the contract to be fully deployed and mined.
  await voting.deployed();

  console.log("Voting contract deployed at:", voting.address);
}

// We recommend this pattern to be able to use async/await everywhere
// and properly handle errors.
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
