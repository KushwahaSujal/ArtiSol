import hre from "hardhat";

async function main() {
  const connection = await hre.network.connect();
  try {
    const ethers = (connection as any).ethers;
    if (!ethers) {
      throw new Error(
        "Ethers plugin not found on network connection. Check hardhat.config.ts plugins.",
      );
    }

    // Deploy ArtisolNFT contract
    console.log("Deploying ArtisolNFT...");
    const ArtisolNFT = await ethers.getContractFactory("ArtisolNFT");
    const artisolNFT = await ArtisolNFT.deploy();
    await artisolNFT.waitForDeployment();
    const nftAddress = await artisolNFT.getAddress();
    console.log("ArtisolNFT deployed to:", nftAddress);

    // Deploy Marketplace contract
    console.log("\nDeploying Marketplace...");
    const Marketplace = await ethers.getContractFactory("Marketplace");
    const marketplace = await Marketplace.deploy();
    await marketplace.waitForDeployment();
    const marketplaceAddress = await marketplace.getAddress();
    console.log("Marketplace deployed to:", marketplaceAddress);

    console.log("\n========================================");
    console.log("Add these to your .env.local file:");
    console.log("========================================");
    console.log(`NEXT_PUBLIC_NFT_CONTRACT_ADDRESS=${nftAddress}`);
    console.log(`NEXT_PUBLIC_MARKETPLACE_ADDRESS=${marketplaceAddress}`);
    console.log("========================================");
  } finally {
    await connection.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
