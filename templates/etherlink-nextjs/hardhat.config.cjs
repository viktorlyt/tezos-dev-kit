const { existsSync } = require("node:fs");
const { join } = require("node:path");

const envFile = join(__dirname, ".env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

require("@nomicfoundation/hardhat-ethers");

/** @type {import("hardhat/config").HardhatUserConfig} */
module.exports = {
  solidity: "0.8.24",
  networks: {
    etherlinkMainnet: {
      url: "https://node.mainnet.etherlink.com",
      chainId: 42793,
      accounts: process.env.ETHERLINK_PRIVATE_KEY
        ? [process.env.ETHERLINK_PRIVATE_KEY]
        : [],
    },
    etherlinkShadownet: {
      url: "https://node.shadownet.etherlink.com",
      chainId: 127823,
      accounts: process.env.ETHERLINK_PRIVATE_KEY
        ? [process.env.ETHERLINK_PRIVATE_KEY]
        : [],
    },
  },
};
