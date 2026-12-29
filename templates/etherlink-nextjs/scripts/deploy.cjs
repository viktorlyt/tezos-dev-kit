const hre = require("hardhat");

async function main() {
  const counter = await hre.ethers.deployContract("Counter");
  await counter.waitForDeployment();
  const address = await counter.getAddress();
  console.log("Counter deployed to", address);
  console.log("Set NEXT_PUBLIC_COUNTER_ADDRESS to this value.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
