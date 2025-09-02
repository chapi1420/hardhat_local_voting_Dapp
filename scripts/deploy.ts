const { ethers } = require("hardhat");
async function main() {
  // Get the first account from Hardhat node
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts with account:", deployer.address);

  // Get contract factory
  const Voting = await ethers.getContractFactory("Voting");

  // Deploy the contract (no .deployed() needed in Hardhat v3)
  const voting = await Voting.deploy(); 

  console.log("Voting contract deployed at:", voting.targetAddress ?? voting.address);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
