import { createServerFn } from "@tanstack/react-start";

export type Receipt = {
  gate: "UNVERIFIED" | "LOCKED_VERIFIED" | "SEAL_BLOCKED_MISMATCH";
  confirmed: boolean;
  blockHeight: number | null;
  confirmations: number;
  url: string;
  reason?: string;
};

export const verifyBitcoinTx = createServerFn({ method: "POST" })
  .validator((data: { txid?: string }) => ({
    txid: String(data?.txid ?? "").trim().toLowerCase(),
  }))
  .handler(async ({ data }): Promise<Receipt> => {
    const txid = data.txid;
    const fail = (reason: string, gate: Receipt["gate"] = "UNVERIFIED"): Receipt => ({
      gate,
      confirmed: false,
      blockHeight: null,
      confirmations: 0,
      url: /^[a-f0-9]{64}$/.test(txid) ? `https://blockstream.info/tx/${txid}` : "https://blockstream.info",
      reason,
    });
    if (!/^[a-f0-9]{64}$/.test(txid)) return fail("INVALID_TXID", "SEAL_BLOCKED_MISMATCH");
    try {
      const [txRes, tipRes] = await Promise.all([
        fetch(`https://blockstream.info/api/tx/${txid}`, { signal: AbortSignal.timeout(12000) }),
        fetch("https://blockstream.info/api/blocks/tip/height", { signal: AbortSignal.timeout(12000) }),
      ]);
      if (!txRes.ok) return fail(`EXPLORER_HTTP_${txRes.status}`);
      const tx = (await txRes.json()) as { status?: { confirmed?: boolean; block_height?: number } };
      const tip = tipRes.ok ? Number(await tipRes.text()) : NaN;
      const confirmed = Boolean(tx.status?.confirmed);
      const blockHeight = tx.status?.block_height ?? null;
      const confirmations =
        confirmed && blockHeight != null && Number.isFinite(tip) ? Math.max(1, tip - blockHeight + 1) : 0;
      if (!confirmed) return { gate: "UNVERIFIED", confirmed, blockHeight, confirmations, url: `https://blockstream.info/tx/${txid}`, reason: "UNCONFIRMED" };
      return { gate: "LOCKED_VERIFIED", confirmed, blockHeight, confirmations, url: `https://blockstream.info/tx/${txid}` };
    } catch (err) {
      return fail(err instanceof Error ? err.message : "FAIL_CLOSED");
    }
  });
