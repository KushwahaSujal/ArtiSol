import { providers } from "ethers";

export function getRpcProvider() {
  const rpcUrl = process.env.NEXT_PUBLIC_RPC_URL;
  if (!rpcUrl) throw new Error("Missing NEXT_PUBLIC_RPC_URL");
  return new providers.JsonRpcProvider(rpcUrl);
}

export function getBrowserProvider() {
  const ethereum = (globalThis as any).ethereum;
  if (!ethereum) throw new Error("No injected wallet found");
  return new providers.Web3Provider(ethereum);
}
