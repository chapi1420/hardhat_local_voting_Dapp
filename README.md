# Local Voting DApp: Hardhat + React

A voting application with a **Solidity** contract deployed to a local **Hardhat** network and a **React (Vite)** front end that connects to MetaMask.

## How it works

- [contracts/voting.sol](contracts/voting.sol) sets the candidates at deployment. Each address can vote once, and the contract checks for invalid candidates.
- [voting-dapp/](voting-dapp/) is the React app:
  - `ConnectWallet` connects to MetaMask
  - `VotingPanel` casts a vote
  - `Results` shows the vote counts
  - `WalletContext` shares the wallet state across components

## Run it

```bash
# 1. Start a local blockchain and deploy the contract
npm install
npx hardhat node
npx hardhat run scripts/deploy.ts --network localhost

# 2. Start the front end (in a second terminal)
cd voting-dapp
npm install
npm run dev
```

Import one of the Hardhat test accounts into MetaMask to vote.

## Tech

Solidity 0.8 · Hardhat · TypeScript · React · Vite · ethers.js · MetaMask

## Author

Nahom Temesgen Nadew · [GitHub](https://github.com/chapi1420) · [LinkedIn](https://www.linkedin.com/in/nahom-temesgen-nadew-8b504534b)
