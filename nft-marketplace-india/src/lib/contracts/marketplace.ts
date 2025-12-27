import { Contract, providers } from "ethers";

export const MARKETPLACE_ABI = [
  {
    type: "function",
    name: "listItem",
    stateMutability: "nonpayable",
    inputs: [
      { name: "nftContract", type: "address" },
      { name: "tokenId", type: "uint256" },
      { name: "priceWei", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "buyItem",
    stateMutability: "payable",
    inputs: [
      { name: "nftContract", type: "address" },
      { name: "tokenId", type: "uint256" },
    ],
    outputs: [],
  },
  {
    type: "function",
    name: "listingCount",
    stateMutability: "view",
    inputs: [],
    outputs: [{ name: "", type: "uint256" }],
  },
  {
    type: "function",
    name: "getListingByIndex",
    stateMutability: "view",
    inputs: [{ name: "index", type: "uint256" }],
    outputs: [
      { name: "nftContract", type: "address" },
      { name: "tokenId", type: "uint256" },
      { name: "seller", type: "address" },
      { name: "priceWei", type: "uint256" },
      { name: "sold", type: "bool" },
    ],
  },
  {
    type: "function",
    name: "getListing",
    stateMutability: "view",
    inputs: [
      { name: "nftContract", type: "address" },
      { name: "tokenId", type: "uint256" },
    ],
    outputs: [
      { name: "seller", type: "address" },
      { name: "priceWei", type: "uint256" },
      { name: "sold", type: "bool" },
    ],
  },
  {
    type: "event",
    name: "Listed",
    inputs: [
      { name: "seller", type: "address", indexed: true },
      { name: "nftContract", type: "address", indexed: true },
      { name: "tokenId", type: "uint256", indexed: true },
      { name: "priceWei", type: "uint256", indexed: false },
    ],
  },
  {
    type: "event",
    name: "Purchased",
    inputs: [
      { name: "buyer", type: "address", indexed: true },
      { name: "nftContract", type: "address", indexed: true },
      { name: "tokenId", type: "uint256", indexed: true },
      { name: "priceWei", type: "uint256", indexed: false },
    ],
  },
] as const;

export function getMarketplaceAddress() {
  const address = process.env.NEXT_PUBLIC_MARKETPLACE_ADDRESS;
  if (!address) {
    throw new Error(
      "Missing NEXT_PUBLIC_MARKETPLACE_ADDRESS (set it in .env.local after deploying)",
    );
  }
  return address;
}

export function getMarketplaceReadContract(provider: providers.Provider) {
  return new Contract(getMarketplaceAddress(), MARKETPLACE_ABI, provider);
}

export function getMarketplaceWriteContract(signer: any) {
  return new Contract(getMarketplaceAddress(), MARKETPLACE_ABI, signer);
}
