export type GateState = "UNVERIFIED" | "VERIFYING" | "LOCKED_VERIFIED" | "SEAL_BLOCKED_MISMATCH";

export type BitcoinAnchor = {
  id: string;
  label: string;
  role: string;
  txid: string;
  network: "mainnet";
};

export type EvmAnchor = {
  id: string;
  label: string;
  chain: "ethereum" | "base";
  txHash: string;
  identifier: string;
  explorerUrl: string;
};

export const T3 = {
  C1_MAX: "1/399",
  C2_MAX: "4/9",
  C3_EXACT: 4,
  DELTA_0: "25/16",
} as const;

/** Desk references. Empty txid stays UNVERIFIED until a real 64-hex id is pasted. */
export const BITCOIN_ANCHORS: BitcoinAnchor[] = [
  {
    id: "heartbeat",
    label: "Primary Heartbeat",
    role: "Forensic seal",
    txid: "26856b24c50750f0c69c1eeb86a69ef710551555c2c220e34d57521cbc8d75c2",
    network: "mainnet",
  },
  {
    id: "handshake",
    label: "Saint Paul Handshake",
    role: "Node sync",
    txid: "4a925d4043458f70e7018c9e3d45c9c84f7659295ab0f3a4537d9c870898394a",
    network: "mainnet",
  },
  {
    id: "genesis",
    label: "Genesis coinbase",
    role: "Heritage proof · block 0",
    txid: "4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b",
    network: "mainnet",
  },
  {
    id: "finney",
    label: "Satoshi to Finney",
    role: "Lineage proof · first movement",
    txid: "f4184fc596403b9d638783cf57adfe4c75c605f6356fbc91338530e9831e9e16",
    network: "mainnet",
  },
  {
    id: "stack",
    label: "Stack binding",
    role: "No stored 64-hex. Paste one to audit.",
    txid: "",
    network: "mainnet",
  },
];

export const EVM_ANCHORS: EvmAnchor[] = [
  {
    id: "ens",
    label: "ENS NameWrapper subname",
    chain: "ethereum",
    txHash: "0xd5d948d6fe5d7593d06b6beda2cd19e02cbd0e47c15dcc3af6f15ec5f00300ef",
    identifier: "donadams1969.eth",
    explorerUrl: "https://etherscan.io/tx/0xd5d948d6fe5d7593d06b6beda2cd19e02cbd0e47c15dcc3af6f15ec5f00300ef",
  },
  {
    id: "aa",
    label: "ERC-4337 EntryPoint",
    chain: "ethereum",
    txHash: "0xf3ef339bcf58458e16986d8b02ecbac4fc5c845f080dcfad343a5226812a484f",
    identifier: "donadams1969.eth",
    explorerUrl: "https://etherscan.io/tx/0xf3ef339bcf58458e16986d8b02ecbac4fc5c845f080dcfad343a5226812a484f",
  },
  {
    id: "vcore",
    label: "VCORE genesis",
    chain: "base",
    txHash: "0xf900dd3460eed4ee889307d99e7063218b8891c11ac75b295f858d36fc3c1c39",
    identifier: "0xc20610545cc936cef4ed884ae034bd6514322d40",
    explorerUrl: "https://basescan.org/tx/0xf900dd3460eed4ee889307d99e7063218b8891c11ac75b295f858d36fc3c1c39",
  },
  {
    id: "vplus",
    label: "Valorai Plus genesis",
    chain: "base",
    txHash: "0x215f2cd4373bff248a8c4064b7f29bc33045e37db8179dc6ca9cc43f4937407c",
    identifier: "0x70943deac156ee8715e450ac15197a00212f1420",
    explorerUrl: "https://basescan.org/tx/0x215f2cd4373bff248a8c4064b7f29bc33045e37db8179dc6ca9cc43f4937407c",
  },
  {
    id: "basename",
    label: "valoraiplus.base.eth",
    chain: "base",
    txHash: "0x6ea4fc2284b7b1efdf0eea050bfc12eb3bfcfbda357cceee5f4517e84cc01f28",
    identifier: "valoraiplus.base.eth",
    explorerUrl: "https://basescan.org/tx/0x6ea4fc2284b7b1efdf0eea050bfc12eb3bfcfbda357cceee5f4517e84cc01f28",
  },
];
