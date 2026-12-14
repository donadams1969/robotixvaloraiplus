import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/anchors.functions-Bt_Le70m.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var verifyBitcoinTx_createServerFn_handler = createServerRpc({
	id: "de68636ae4c01eb87dff72693c022a2ae498762978ad0fc7a24e1b67a08d852c",
	name: "verifyBitcoinTx",
	filename: "src/lib/anchors.functions.ts"
}, (opts) => verifyBitcoinTx.__executeServer(opts));
var verifyBitcoinTx = createServerFn({ method: "POST" }).validator((data) => ({ txid: String(data?.txid ?? "").trim().toLowerCase() })).handler(verifyBitcoinTx_createServerFn_handler, async ({ data }) => {
	const txid = data.txid;
	const fail = (reason, gate = "UNVERIFIED") => ({
		gate,
		confirmed: false,
		blockHeight: null,
		confirmations: 0,
		url: /^[a-f0-9]{64}$/.test(txid) ? `https://blockstream.info/tx/${txid}` : "https://blockstream.info",
		reason
	});
	if (!/^[a-f0-9]{64}$/.test(txid)) return fail("INVALID_TXID", "SEAL_BLOCKED_MISMATCH");
	try {
		const [txRes, tipRes] = await Promise.all([fetch(`https://blockstream.info/api/tx/${txid}`, { signal: AbortSignal.timeout(12e3) }), fetch("https://blockstream.info/api/blocks/tip/height", { signal: AbortSignal.timeout(12e3) })]);
		if (!txRes.ok) return fail(`EXPLORER_HTTP_${txRes.status}`);
		const tx = await txRes.json();
		const tip = tipRes.ok ? Number(await tipRes.text()) : NaN;
		const confirmed = Boolean(tx.status?.confirmed);
		const blockHeight = tx.status?.block_height ?? null;
		const confirmations = confirmed && blockHeight != null && Number.isFinite(tip) ? Math.max(1, tip - blockHeight + 1) : 0;
		if (!confirmed) return {
			gate: "UNVERIFIED",
			confirmed,
			blockHeight,
			confirmations,
			url: `https://blockstream.info/tx/${txid}`,
			reason: "UNCONFIRMED"
		};
		return {
			gate: "LOCKED_VERIFIED",
			confirmed,
			blockHeight,
			confirmations,
			url: `https://blockstream.info/tx/${txid}`
		};
	} catch (err) {
		return fail(err instanceof Error ? err.message : "FAIL_CLOSED");
	}
});
//#endregion
export { verifyBitcoinTx_createServerFn_handler };
