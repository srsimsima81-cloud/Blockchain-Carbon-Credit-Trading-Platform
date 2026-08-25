import { network } from "hardhat";

const { ethers } = await network.connect();

console.log("Deploying Carbon Credit Trading Platform...");

const CarbonCreditTrading =
  await ethers.getContractFactory("CarbonCreditTrading");

const platform =
  await CarbonCreditTrading.deploy();

await platform.waitForDeployment();

const address =
  await platform.getAddress();

console.log("==========================================");
console.log("Carbon Credit Trading Platform Deployed");
console.log("Contract Address:", address);
console.log("==========================================");