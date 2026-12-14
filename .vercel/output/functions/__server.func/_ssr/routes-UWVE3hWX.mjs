import { i as __toESM } from "../_runtime.mjs";
import { U as isRedirect, b as require_jsx_runtime, q as require_react, y as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
import { a as Factory, i as Hexagon, o as Cpu, r as Scale, s as BookOpen, t as Waves } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-UWVE3hWX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useServerFn(serverFn) {
	const router = useRouter();
	return import_react.useCallback(async (...args) => {
		try {
			const res = await serverFn(...args);
			if (isRedirect(res)) throw res;
			return res;
		} catch (err) {
			if (isRedirect(err)) {
				err.options._fromLocation = router.stores.location.get();
				return router.navigate(router.resolveRedirect(err).options);
			}
			throw err;
		}
	}, [router, serverFn]);
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var verifyBitcoinTx = createServerFn({ method: "POST" }).validator((data) => ({ txid: String(data?.txid ?? "").trim().toLowerCase() })).handler(createSsrRpc("de68636ae4c01eb87dff72693c022a2ae498762978ad0fc7a24e1b67a08d852c"));
var REFERENCE_N = 136117223861n;
var REFERENCE_R = 1427977200400n;
var TABLE3 = {
	bits: 37,
	sqrtR: 1194980n,
	disc: 1972446095844n,
	sqrtDisc: 1404438n,
	p: 104729n,
	q: 1299709n,
	product: 136117223861n,
	trials: 52365
};
var TABLE4 = {
	U: .9646402935,
	E: .232632724,
	Z: .4652654479,
	decay: -.0016749556,
	diss: .0016749556
};
function groupInt(n) {
	return (n < 0n ? "-" : "") + (n < 0n ? -n : n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
function parseBig(raw) {
	const s = raw.replace(/[\s,_]/g, "");
	if (!/^\d+$/.test(s)) return null;
	return BigInt(s);
}
function isqrt(n) {
	if (n < 0n) throw new Error("negative");
	if (n < 2n) return n;
	let x = n;
	let y = x + 1n >> 1n;
	while (y < x) {
		x = y;
		y = x + n / x >> 1n;
	}
	return x;
}
function reconstruct(N, R) {
	const empty = {
		ok: false,
		reason: "DOMAIN",
		sqrtR: null,
		disc: null,
		sqrtDisc: null,
		p: null,
		q: null,
		product: null
	};
	if (N <= 1n || R < 0n) return empty;
	const sqrtR = isqrt(R);
	if (sqrtR * sqrtR !== R) return {
		...empty,
		reason: "RATIO_NOT_SQUARE",
		sqrtR
	};
	const disc = 4n * N + R;
	const sqrtDisc = isqrt(disc);
	if (sqrtDisc * sqrtDisc !== disc) return {
		...empty,
		reason: "DISCRIMINANT_NOT_SQUARE",
		sqrtR,
		disc,
		sqrtDisc
	};
	if ((sqrtDisc - sqrtR) % 2n !== 0n) return {
		...empty,
		reason: "PARITY",
		sqrtR,
		disc,
		sqrtDisc
	};
	const p = (sqrtDisc - sqrtR) / 2n;
	const q = (sqrtDisc + sqrtR) / 2n;
	if (p <= 1n || q <= 1n || p === q) return {
		...empty,
		reason: "TRIVIAL",
		sqrtR,
		disc,
		sqrtDisc,
		p,
		q
	};
	const product = p * q;
	if (product !== N) return {
		...empty,
		reason: "PRODUCT_MISMATCH",
		sqrtR,
		disc,
		sqrtDisc,
		p,
		q,
		product
	};
	return {
		ok: true,
		reason: "PRODUCT_MATCH",
		sqrtR,
		disc,
		sqrtDisc,
		p,
		q,
		product
	};
}
function trialDivide(N, budget = 2e5) {
	if (N < 2n) return {
		factor: null,
		tested: 0,
		stopped: "EMPTY"
	};
	if (N.toString(2).length > 40) return {
		factor: null,
		tested: 0,
		stopped: "OVER_40_BITS"
	};
	if (N % 2n === 0n) return {
		factor: 2n,
		tested: 1,
		stopped: "FOUND"
	};
	let tested = 1;
	const limit = isqrt(N);
	for (let d = 3n; d <= limit; d += 2n) {
		tested += 1;
		if (tested > budget) return {
			factor: null,
			tested: budget,
			stopped: "BUDGET"
		};
		if (N % d === 0n) return {
			factor: d,
			tested,
			stopped: "FOUND"
		};
	}
	return {
		factor: null,
		tested,
		stopped: "NO_FACTOR"
	};
}
function boundedPrime(n) {
	if (n < 2n) return "COMPOSITE";
	if (n.toString(2).length > 64) return "UNCLASSIFIED";
	if (n % 2n === 0n) return n === 2n ? "PRIME_BOUNDED" : "COMPOSITE";
	const limit = isqrt(n);
	for (let d = 3n; d <= limit; d += 2n) if (n % d === 0n) return "COMPOSITE";
	return "PRIME_BOUNDED";
}
function recurrence(x0 = 1048576n, A = 65537n, steps = 42) {
	const states = [x0];
	const remainders = [];
	let x = x0;
	for (let i = 0; i < steps; i++) {
		const num = x + A;
		const next = num / 256n;
		remainders.push(num - next * 256n);
		states.push(next);
		x = next;
	}
	return {
		states,
		remainders
	};
}
function taylorGreen(U0, nu, t) {
	const U = U0 * Math.exp(-2 * nu * t);
	const E = U * U / 4;
	const Z = U * U / 2;
	return {
		U,
		E,
		Z,
		decay: -2 * nu * Z,
		diss: 2 * nu * Z
	};
}
function wilson(successes, trials, z = 1.959963984540054) {
	if (!Number.isInteger(successes) || !Number.isInteger(trials) || trials <= 0 || successes < 0 || successes > trials) return null;
	const ph = successes / trials;
	const z2 = z * z;
	const den = 1 + z2 / trials;
	const center = (ph + z2 / (2 * trials)) / den;
	const margin = z * Math.sqrt(ph * (1 - ph) / trials + z2 / (4 * trials * trials)) / den;
	return {
		lo: center - margin,
		hi: center + margin
	};
}
function gateGcode(src) {
	const lines = src.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
	const issues = [];
	let motions = 0;
	if (!lines.length) issues.push("EMPTY");
	for (const line of lines) {
		if (line.startsWith(";") || line.startsWith("(")) continue;
		if (!/^[GM]\d+/i.test(line)) {
			if (!issues.includes("NOT_MOTION")) issues.push("NOT_MOTION");
			continue;
		}
		motions += 1;
		for (const axis of [
			"X",
			"Y",
			"Z"
		]) {
			const hit = line.match(new RegExp(axis + "(-?\\d+(?:\\.\\d+)?)", "i"));
			if (hit && Math.abs(Number(hit[1])) > 1e3 && !issues.includes("TRAVEL_OVER_1000")) issues.push("TRAVEL_OVER_1000");
		}
	}
	if (lines.length && motions === 0) issues.push("NO_MOTION");
	return {
		passed: issues.length === 0 && motions > 0,
		issues,
		motions,
		lineCount: lines.length,
		canonical: lines.join("\n")
	};
}
async function sha256Hex(text) {
	const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
	return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
function canon(value) {
	if (value === null || typeof value !== "object") return JSON.stringify(value);
	if (Array.isArray(value)) return `[${value.map((item) => canon(item)).join(",")}]`;
	const record = value;
	return `{${Object.keys(record).sort().map((key) => `${JSON.stringify(key)}:${canon(record[key])}`).join(",")}}`;
}
var VIEWS = [
	{
		id: "codex",
		label: "Codex",
		icon: BookOpen
	},
	{
		id: "arithmetic",
		label: "Arithmetic",
		icon: Cpu
	},
	{
		id: "flow",
		label: "Flow",
		icon: Waves
	},
	{
		id: "industry",
		label: "Industry",
		icon: Factory
	},
	{
		id: "ledger",
		label: "Ledger",
		icon: Scale
	},
	{
		id: "newt",
		label: "N.E.W.T.",
		icon: Hexagon
	}
];
var DOMAINS = [
	{
		name: "Spectral reconstruction",
		yes: "Exact square roots, parity, and the product test.",
		no: "No efficient blind factorization.",
		view: "arithmetic"
	},
	{
		name: "Arithmetic witness",
		yes: "The recurrence trace and a bounded primality label.",
		no: "Not an RSA attack or post-quantum break.",
		view: "arithmetic"
	},
	{
		name: "Scientific graphics",
		yes: "A 2D Taylor–Green reference you can recompute.",
		no: "Not a certified 3D enclosure.",
		view: "flow"
	},
	{
		name: "VALORCHAIN-G",
		yes: "A concept housing and a restricted G-code gate.",
		no: "Not a collision-free or tolerance certificate.",
		view: "industry"
	},
	{
		name: "Ledger evidence",
		yes: "A local witness chain, plus a public receipt if you ask.",
		no: "Not ownership, finality, or an OTS proof.",
		view: "ledger"
	},
	{
		name: "Scholarly provenance",
		yes: "Identifiers are shown as supplied.",
		no: "Not peer review or a degree award.",
		view: "newt"
	}
];
var LAYERS = [
	[
		"1. Assistive interface",
		"Text or a selected action, format normalized.",
		"Reviewable intent. No implicit authorization."
	],
	[
		"2. Decomposition",
		"Entities, constraints, and dependencies.",
		"Proposals only. Interpretation can be wrong."
	],
	[
		"3. Epistemic triage",
		"A registered predicate on supplied evidence.",
		"Witnessed or provisional, and only in that scope."
	],
	[
		"4. Evidence commitment",
		"Accepted state linked to the prior digest.",
		"Replayable integrity. Not truth or authorship."
	],
	[
		"5. Human governance",
		"The record, the exception, the requested action.",
		"A decision. Execution stays separately controlled."
	]
];
var SAMPLE = `; VALORCHAIN-G sample\nG21\nG90\nG0 X0 Y0 Z5\nG1 X40 Y12 Z-1 F800\nG1 X40 Y28\nG0 Z5\n`;
var GENESIS = "4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b";
function fmt(n) {
	return n.toFixed(10).replace(/0+$/, "").replace(/\.$/, "");
}
function Scrollkeeper() {
	const [view, setView] = (0, import_react.useState)("codex");
	const [nRaw, setNRaw] = (0, import_react.useState)(groupInt(REFERENCE_N));
	const [rRaw, setRRaw] = (0, import_react.useState)(groupInt(REFERENCE_R));
	const [math, setMath] = (0, import_react.useState)(null);
	const [trial, setTrial] = (0, import_react.useState)(null);
	const [trace, setTrace] = (0, import_react.useState)(null);
	const [nu, setNu] = (0, import_react.useState)("0.0018");
	const [time, setTime] = (0, import_react.useState)("10");
	const [flow, setFlow] = (0, import_react.useState)(null);
	const [gcode, setGcode] = (0, import_react.useState)(SAMPLE);
	const [gate, setGate] = (0, import_react.useState)(null);
	const [claims, setClaims] = (0, import_react.useState)([]);
	const [prev, setPrev] = (0, import_react.useState)("genesis");
	const [digest, setDigest] = (0, import_react.useState)("genesis");
	const [seq, setSeq] = (0, import_react.useState)(0);
	const [note, setNote] = (0, import_react.useState)("No accepted event yet. External execution stays off.");
	const [successes, setSuccesses] = (0, import_react.useState)("90");
	const [trials, setTrials] = (0, import_react.useState)("100");
	const [rowReveal, setRowReveal] = (0, import_react.useState)(6);
	const [traceReveal, setTraceReveal] = (0, import_react.useState)(4);
	const [demoOn, setDemoOn] = (0, import_react.useState)(false);
	const [demoStep, setDemoStep] = (0, import_react.useState)(0);
	const [beat, setBeat] = (0, import_react.useState)("Press play to watch the reference run. Nothing is marked verified until that step’s own check returns.");
	const [plate, setPlate] = (0, import_react.useState)(null);
	const demoToken = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("sk-view");
		if (saved && VIEWS.some((item) => item.id === saved)) setView(saved);
		return () => {
			demoToken.current += 1;
		};
	}, []);
	function open(next) {
		setView(next);
		localStorage.setItem("sk-view", next);
	}
	function runMath() {
		const N = parseBig(nRaw);
		const R = parseBig(rRaw);
		if (N == null || R == null) {
			setMath(null);
			setTrial(null);
			setNote("UNVERIFIED · modulus and ratio must be non-negative integers.");
			return;
		}
		const found = reconstruct(N, R);
		setMath(found);
		setTrial(trialDivide(N));
		setTrace(recurrence());
		setRowReveal(6);
		setTraceReveal(4);
	}
	const flowOk = flow != null && nu.trim() === "0.0018" && time.trim() === "10" && Math.abs(flow.U - TABLE4.U) < 5e-10 && Math.abs(flow.E - TABLE4.E) < 5e-10;
	const mathOk = Boolean(math?.ok);
	const traceOk = Boolean(trace && trace.states[41] === 257n && trace.states[42] === 257n && trace.remainders.every((r) => r >= 0n && r <= 255n));
	async function commit(nextClaims, message) {
		const nextDigest = await sha256Hex(canon({
			claims: [...nextClaims].sort((a, b) => a.id.localeCompare(b.id)),
			external: false,
			prev,
			seq: seq + 1
		}));
		setClaims(nextClaims);
		setPrev(digest);
		setDigest(nextDigest);
		setSeq((n) => n + 1);
		setNote(message);
	}
	async function propose(id, label) {
		if (claims.some((row) => row.id === id)) {
			setNote("REJECTED · that identifier is already in the ledger. State unchanged.");
			return;
		}
		await commit([...claims, {
			id,
			label,
			status: "hypothesis",
			witness: ""
		}], `PROPOSED · ${label}. Still provisional.`);
	}
	async function promote(id, ok, witness) {
		const row = claims.find((item) => item.id === id);
		if (!row || row.status !== "hypothesis") {
			setNote("REJECTED · promote only a current hypothesis. State unchanged.");
			return;
		}
		if (!ok) {
			setNote("REJECTED · the registered predicate returned zero. State unchanged.");
			return;
		}
		await commit(claims.map((item) => item.id === id ? {
			...item,
			status: "witnessed",
			witness
		} : item), `WITNESSED · ${row.label}. This does not verify any other domain.`);
	}
	async function revoke(id) {
		const row = claims.find((item) => item.id === id);
		if (!row || row.status !== "witnessed") {
			setNote("REJECTED · revoke only a witnessed row. State unchanged.");
			return;
		}
		await commit(claims.map((item) => item.id === id ? {
			...item,
			status: "hypothesis",
			witness: ""
		} : item), `REVOKED · ${row.label} is provisional again.`);
	}
	async function runGate() {
		const result = gateGcode(gcode);
		const digestHex = await sha256Hex(result.canonical);
		setGate({
			passed: result.passed,
			issues: result.issues,
			digest: digestHex
		});
	}
	const [slip, setSlip] = (0, import_react.useState)("The session slip is empty until a desk is run.");
	function sessionSlip() {
		return [
			"Scrollkeeper Codex companion",
			"Edition 2026-12-09. Not a degree award. This edition has no DOI.",
			"One predicate does not promote another.",
			"",
			math ? `Arithmetic ${math.reason} p=${math.p ?? "—"} q=${math.q ?? "—"} product=${math.product ?? "—"}` : "Arithmetic UNVERIFIED",
			trial ? `Trial ${trial.stopped} factor=${trial.factor ?? "—"} tested=${trial.tested}` : "Trial UNVERIFIED",
			trace ? `Recurrence x41=${trace.states[41]} x42=${trace.states[42]}` : "Recurrence UNVERIFIED",
			flow ? `Flow U=${flow.U} E=${flow.E} Z=${flow.Z} decay=${flow.decay} nu=${nu} t=${time}` : "Flow UNVERIFIED",
			gate ? `Path ${gate.passed ? "SYNTAX_PASS" : "SYNTAX_BLOCK"} ${gate.digest}` : "Path UNVERIFIED",
			`Ledger seq=${seq} digest=${digest} external=false`,
			...claims.map((row) => `${row.id} ${row.status} ${row.witness}`)
		].join("\n");
	}
	async function copySlip() {
		const text = sessionSlip();
		setSlip(text);
		try {
			await navigator.clipboard.writeText(text);
			setNote("Session slip copied. It records this desk only.");
		} catch {
			setNote("Clipboard refused. The slip is on the page.");
		}
	}
	function stopDemo() {
		demoToken.current += 1;
		setDemoOn(false);
		setBeat("Stopped. Finished checks stay on the desk. Steps that did not run stay unverified.");
	}
	async function playDemo() {
		const token = demoToken.current + 1;
		demoToken.current = token;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const pace = (ms) => new Promise((resolve) => {
			window.setTimeout(resolve, reduce ? 40 : ms);
		});
		const alive = () => demoToken.current === token;
		const go = (next, step, line) => {
			setView(next);
			localStorage.setItem("sk-view", next);
			setDemoStep(step);
			setBeat(line);
		};
		setDemoOn(true);
		setMath(null);
		setTrial(null);
		setTrace(null);
		setFlow(null);
		setGate(null);
		setClaims([]);
		setSeq(0);
		setPrev("genesis");
		setDigest("genesis");
		setRowReveal(0);
		setTraceReveal(0);
		setPlate(null);
		setNRaw(groupInt(REFERENCE_N));
		setRRaw(groupInt(REFERENCE_R));
		setNu("0.0018");
		setTime("10");
		setNote("REJECTED · no witness yet. State unchanged.");
		go("ledger", 1, "Promotion is refused while the product check is still unverified. The digest stays at genesis.");
		await pace(1500);
		if (!alive()) return;
		const found = reconstruct(REFERENCE_N, REFERENCE_R);
		setMath(found);
		setTrial(trialDivide(REFERENCE_N));
		setTrace(recurrence());
		go("arithmetic", 2, "The supplied ratio is an exact square. The factors come from integer square roots, not a blind search.");
		for (let i = 1; i <= 6; i += 1) {
			if (!alive()) return;
			setRowReveal(i);
			await pace(340);
		}
		if (!alive()) return;
		setBeat("Trial division is a separate control. It found the same factor without using the ratio.");
		setDemoStep(3);
		await pace(1200);
		if (!alive()) return;
		setBeat("The recurrence contracts to 257 and stays there. That trace is not an RSA inversion.");
		for (let i = 1; i <= 4; i += 1) {
			if (!alive()) return;
			setTraceReveal(i);
			await pace(380);
		}
		await pace(700);
		if (!alive()) return;
		setFlow(taylorGreen(1, .0018, 10));
		go("flow", 4, "The arrows are the closed-form Taylor–Green field, drawing in. This is not a time-stepping solver.");
		await pace(1500);
		if (!alive()) return;
		const gated = gateGcode(SAMPLE);
		const pathDigest = await sha256Hex(gated.canonical);
		if (!alive()) return;
		setGcode(SAMPLE);
		setGate({
			passed: gated.passed,
			issues: gated.issues,
			digest: pathDigest
		});
		go("industry", 5, gated.passed ? "The sample path passes the syntax gate. The housing blocks are still only a concept." : "The path gate blocked the sample.");
		await pace(1400);
		if (!alive()) return;
		go("ledger", 6, "The product is proposed as a hypothesis. Flow and the path are not promoted with it.");
		const label = "Reference product pq = N";
		const hypothesis = {
			id: "reference-product",
			label,
			status: "hypothesis",
			witness: ""
		};
		let prevDigest = "genesis";
		let nextDigest = await sha256Hex(canon({
			claims: [hypothesis],
			external: false,
			prev: prevDigest,
			seq: 1
		}));
		if (!alive()) return;
		setClaims([hypothesis]);
		setPrev(prevDigest);
		setDigest(nextDigest);
		setSeq(1);
		setNote("PROPOSED · Reference product pq = N. Still provisional.");
		await pace(1300);
		if (!alive()) return;
		if (!found.ok || found.p == null || found.q == null) {
			setNote("REJECTED · the registered predicate returned zero. State unchanged.");
			setBeat("The product predicate failed, so the row stays a hypothesis.");
			setDemoOn(false);
			return;
		}
		prevDigest = nextDigest;
		const witnessed = {
			id: "reference-product",
			label,
			status: "witnessed",
			witness: `p=${found.p} q=${found.q}`
		};
		nextDigest = await sha256Hex(canon({
			claims: [witnessed],
			external: false,
			prev: prevDigest,
			seq: 2
		}));
		if (!alive()) return;
		setClaims([witnessed]);
		setPrev(prevDigest);
		setDigest(nextDigest);
		setSeq(2);
		setNote("WITNESSED · product only. Flow and the path were not promoted.");
		setPlate({
			p: groupInt(found.p),
			q: groupInt(found.q),
			digest: nextDigest,
			seq: 2
		});
		setBeat("Drawing the predicate certificate from the witness just recorded.");
		setDemoStep(7);
		await pace(2400);
		if (!alive()) return;
		setDemoOn(false);
		setBeat("The plate covers the product row only. It is not a degree, a DOI, or a machining certificate.");
	}
	const interval = wilson(Number(successes), Number(trials));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b border-border bg-surface/80",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-11 place-items-center rounded-lg border border-primary/40 bg-primary-dim font-mono text-lg text-primary",
							children: "S"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-primary",
							children: "VALOR AI+ · SCROLLKEEPER"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-lg font-semibold leading-tight sm:text-xl",
							children: "Codex companion"
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-full border border-primary/40 px-3 py-1 font-mono text-xs text-primary",
						children: demoOn ? "LIVE" : "FAIL CLOSED"
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "border-b border-border",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2",
					children: VIEWS.map((item) => {
						const Icon = item.icon;
						const on = view === item.id;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => open(item.id),
							className: `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-sm ${on ? "bg-primary-dim text-primary" : "text-muted hover:bg-raised hover:text-fg"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4",
								"aria-hidden": true
							}), item.label]
						}, item.id);
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-b border-border bg-raised",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => demoOn ? stopDemo() : void playDemo(),
						className: "min-h-11 shrink-0 rounded-lg bg-primary px-4 text-sm font-medium text-bg",
						children: demoOn ? "Stop demo" : "Play live demo"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "min-w-0 flex-1 text-sm leading-relaxed text-muted",
						children: beat
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mx-auto flex max-w-6xl gap-1 px-4 pb-3",
					children: [
						"Refuse",
						"Square roots",
						"Trial",
						"Trace",
						"Flow",
						"Path",
						"Witness"
					].map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `h-1 rounded-full ${index < demoStep ? "bg-primary" : "bg-border"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 hidden truncate font-mono text-xs text-muted sm:block",
							children: label
						})]
					}, label))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-6",
				children: [
					view === "codex" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-primary",
							children: "DECEMBER 9, 2026 · REPOSITORY EDITION"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 max-w-3xl text-3xl font-semibold leading-tight",
							children: "A desk that keeps each kind of evidence in its own box."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-2xl text-sm leading-relaxed text-muted",
							children: "Companion to ValorAiPlus//e, the Scrollkeeper Codex. A picture, a matching number, a transaction receipt, and a mathematical identity are different predicates. Passing one does not promote the others."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 grid gap-3 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-xl border border-border bg-surface p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-medium",
										children: "Author-supplied record"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm leading-relaxed text-muted",
										children: "Dr. Donny Gillson, Ed.D. That’s Edutainment, LLC. This desk does not authenticate the affiliation, and it does not represent a degree award or committee approval. This edition has no DOI of its own."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3 flex flex-col gap-1 text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "text-primary underline",
											href: "https://orcid.org/0009-0007-0768-5486",
											children: "ORCID 0009-0007-0768-5486"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "text-primary underline",
											href: "https://doi.org/10.5281/zenodo.24900457",
											children: "Related archive 10.5281/zenodo.24900457"
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-xl border border-border bg-raised p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium",
									children: "Not established here"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-2 space-y-1 text-sm leading-relaxed text-muted",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No efficient extraction of the ratio from N alone." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No RSA-2048 factorization and no production ML-KEM or FIPS module." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No three-dimensional Navier–Stokes regularity." }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "No machine-tolerance certificate and no clinical or AGI classification." })
									]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
							children: DOMAINS.map((domain) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => open(domain.view),
								className: "rounded-xl border border-border bg-surface p-4 text-left hover:border-primary/50",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-medium",
										children: domain.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-fg",
										children: domain.yes
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted",
										children: domain.no
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-mono text-xs text-primary",
										children: "Open desk"
									})
								]
							}, domain.name))
						})
					] }),
					view === "arithmetic" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-primary",
							children: "CHAPTER 3 · EXACT INTEGERS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 text-2xl font-semibold",
							children: "Reconstruction, then a separate trial"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
							children: "Given R = (q − p)², recover p and q from integer square roots. The ratio is supplied. Trial division is the control and does not use R. Neither one is a general factoring method."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-2 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["Modulus N", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: nRaw,
									onChange: (e) => setNRaw(e.target.value),
									spellCheck: false,
									className: "mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm text-fg"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "text-sm text-muted",
								children: ["Supplied ratio R", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: rRaw,
									onChange: (e) => setRRaw(e.target.value),
									spellCheck: false,
									className: "mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm text-fg"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: runMath,
							className: "mt-3 min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg",
							children: "Run reference"
						}),
						math ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 overflow-x-auto rounded-xl border border-border",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full min-w-[32rem] text-left text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
									className: "bg-raised font-mono text-xs text-muted",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "Quantity"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "This run"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "px-3 py-2 font-medium",
											children: "Table 3"
										})
									] })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [
									[
										"√R",
										math.sqrtR,
										TABLE3.sqrtR
									],
									[
										"4N + R",
										math.disc,
										TABLE3.disc
									],
									[
										"√(4N + R)",
										math.sqrtDisc,
										TABLE3.sqrtDisc
									],
									[
										"p",
										math.p,
										TABLE3.p
									],
									[
										"q",
										math.q,
										TABLE3.q
									],
									[
										"pq",
										math.product,
										TABLE3.product
									]
								].filter((_, index) => index < rowReveal).map(([label, got, paper]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-t border-border",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2",
											children: label
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 font-mono text-xs",
											children: got == null ? "—" : groupInt(got)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "px-3 py-2 font-mono text-xs text-muted",
											children: groupInt(paper)
										})
									]
								}, String(label))) })]
							})
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 font-mono text-xs text-muted",
							children: "UNVERIFIED · the identity has not been run."
						}),
						math && rowReveal >= 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 font-mono text-xs text-primary",
							children: [math.ok ? "PRODUCT_MATCH" : math.reason, math.p ? ` · primality ${boundedPrime(math.p)} / ${math.q ? boundedPrime(math.q) : "—"} · bounded, not a certificate above 64 bits` : ""]
						}) : null,
						math && rowReveal < 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-mono text-xs text-primary",
							children: "Reading the identity…"
						}) : null,
						trial && rowReveal >= 6 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-muted",
							children: [
								"Trial division ",
								trial.stopped === "FOUND" && trial.factor ? `found ${groupInt(trial.factor)}` : trial.stopped,
								" after ",
								trial.tested.toLocaleString(),
								" candidates. The manuscript records 52,365 on the reference modulus. Budget 200,000. Inputs over 40 bits are refused."
							]
						}) : null,
						trace ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted",
							children: [
								"Recurrence x₀ = 1 048 576, A = 65 537, step floor((x + A) / 256). First states ",
								trace.states.slice(1, 1 + traceReveal).map((n) => groupInt(n)).join(", ") || "…",
								".",
								traceReveal >= 4 ? ` x₄₁ = ${groupInt(trace.states[41])}, x₄₂ = ${groupInt(trace.states[42])}. Remainders stay in 0…255: ${traceOk ? "yes" : "no"}.` : " The rest of the trace is still stepping.",
								" This trace is not an RSA inversion."
							]
						}) : null
					] }),
					view === "flow" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlowBench, {
						nu,
						time,
						setNu,
						setTime,
						flow,
						setFlow
					}),
					view === "industry" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-primary",
							children: "CHAPTER 4 · VALORCHAIN-G"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 text-2xl font-semibold",
							children: "Concept housing, separate from the toolpath"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
							children: "Ten blocks stand in for the instrument housing. They are not the manuscript’s CAD screenshots, and they are not a machined part. The gate below only checks restricted G-code syntax and travel."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5",
							children: Array.from({ length: 10 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-lg border border-border bg-surface px-3 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "font-mono text-xs text-primary",
									children: ["PART ", String(i + 1).padStart(2, "0")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm text-muted",
									children: "Concept"
								})]
							}, i))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "mt-6 block text-sm text-muted",
							htmlFor: "gcode",
							children: "G-code"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "gcode",
							value: gcode,
							onChange: (e) => setGcode(e.target.value),
							rows: 7,
							className: "mt-2 w-full rounded-xl border border-border bg-surface p-3 font-mono text-xs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void runGate(),
							className: "mt-3 min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg",
							children: "Run path gate"
						}),
						gate ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 break-all font-mono text-xs text-primary",
							children: [
								gate.passed ? "SYNTAX_PASS" : "SYNTAX_BLOCK",
								" · ",
								gate.issues.join(", ") || "no issues",
								" · ",
								gate.digest.slice(0, 16),
								"…"
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 font-mono text-xs text-muted",
							children: "UNVERIFIED · path gate has not been run."
						})
					] }),
					view === "ledger" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-primary",
							children: "SECTIONS 5 AND 6.4 · WITNESSES"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 text-2xl font-semibold",
							children: "Propose, then promote only on a predicate"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
							children: "A proposal is a hypothesis. Promotion copies a witness only when that row’s own check has already passed. Revocation returns it to a hypothesis. Rejection does not enter the digest. External execution cannot be turned on from this desk."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 break-all font-mono text-xs text-primary",
							children: [
								"seq ",
								seq,
								" · ",
								digest
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted",
							children: note
						}),
						plate ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CertificatePlate, {
							p: plate.p,
							q: plate.q,
							digest: plate.digest,
							seq: plate.seq
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-3",
							children: [
								[
									"reference-product",
									"Reference product pq = N",
									mathOk,
									mathOk ? `p=${math?.p} q=${math?.q}` : ""
								],
								[
									"recurrence-fixed",
									"Recurrence fixed at 257",
									traceOk,
									"x41=x42=257"
								],
								[
									"flow-table",
									"Table 4 at the printed parameters",
									flowOk,
									"U and E agree with the printed row"
								]
							].map(([id, label, ok, witness]) => {
								const row = claims.find((item) => item.id === id);
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
									className: "rounded-xl border border-border bg-surface p-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center justify-between gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-medium",
											children: label
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono text-xs text-primary",
											children: [row?.status ?? "ABSENT", row?.witness ? ` · ${row.witness}` : ""]
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "min-h-11 rounded-lg border border-border px-3 text-sm",
													onClick: () => void propose(String(id), String(label)),
													children: "Propose"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "min-h-11 rounded-lg border border-primary/40 px-3 text-sm text-primary",
													onClick: () => void promote(String(id), Boolean(ok), String(witness)),
													children: "Promote"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "min-h-11 rounded-lg border border-border px-3 text-sm",
													onClick: () => void revoke(String(id)),
													children: "Revoke"
												})
											]
										})]
									})
								}, String(id));
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-3 min-h-11 rounded-lg border border-border px-3 text-sm text-muted",
							onClick: () => setNote("REJECTED · external execution is a protected constraint. State unchanged."),
							children: "Try to enable external execution"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptBox, {})
					] }),
					view === "newt" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-primary",
							children: "CHAPTER 6 · N.E.W.T."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-1 text-2xl font-semibold",
							children: "Assistive layers, not a classification"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
							children: "N.E.W.T. is specified as an executive-function prosthetic. The five layers are logical boundaries. They are not five deployed services, and they are not a clinical result. The four-axis AGI protocol in the manuscript is a proposed design. No score is awarded here."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-4 space-y-3",
							children: LAYERS.map(([name, input, bound]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-border bg-surface p-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-medium",
										children: name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm",
										children: input
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-sm text-muted",
										children: bound
									})
								]
							}, name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 rounded-xl border border-border bg-raised p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-medium",
									children: "Hypothetical Wilson interval"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-muted",
									children: "The manuscript’s example is 90 correct out of 100, about 0.826 to 0.945. That example is not a measured N.E.W.T. result. Change the counts and this desk recomputes the same formula."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-sm text-muted",
										children: ["Correct", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: successes,
											onChange: (e) => setSuccesses(e.target.value),
											inputMode: "numeric",
											className: "mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "text-sm text-muted",
										children: ["Tasks", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											value: trials,
											onChange: (e) => setTrials(e.target.value),
											inputMode: "numeric",
											className: "mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm"
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 font-mono text-xs text-primary",
									children: interval ? `${interval.lo.toFixed(3)} to ${interval.hi.toFixed(3)} · 95% Wilson · hypothetical` : "UNVERIFIED · counts must be integers with 0 ≤ correct ≤ tasks."
								})
							]
						})
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-border px-4 py-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => void copySlip(),
							className: "min-h-11 rounded-lg border border-primary/40 px-4 text-sm text-primary",
							children: "Copy session slip"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
							className: "max-w-full whitespace-pre-wrap break-all text-center font-mono text-xs text-muted",
							children: slip
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-xs tracking-widest text-muted",
							children: "THE LEDGER IS Ø · ONE PREDICATE AT A TIME"
						})
					]
				})
			})
		]
	});
}
function FlowBench({ nu, time, setNu, setTime, flow, setFlow }) {
	const canvasRef = (0, import_react.useRef)(null);
	const viscosity = Number(nu);
	const instant = Number(time);
	const ready = Number.isFinite(viscosity) && viscosity > 0 && Number.isFinite(instant) && instant >= 0;
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas || !ready || !flow) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const started = performance.now();
		let raf = 0;
		const draw = (now) => {
			const grow = reduce ? 1 : Math.min(1, (now - started) / 1100);
			const w = canvas.width;
			const h = canvas.height;
			ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim() || "#061014";
			ctx.fillRect(0, 0, w, h);
			const amp = flow.U * grow;
			ctx.strokeStyle = `rgba(46,196,182,${.25 + .6 * grow})`;
			ctx.lineWidth = 1;
			for (let row = 0; row < 18; row++) for (let col = 0; col < 36; col++) {
				const x = (col + .5) / 36 * Math.PI * 2;
				const y = (row + .5) / 18 * Math.PI * 2;
				const vx = amp * Math.cos(x) * Math.sin(y);
				const vy = -amp * Math.sin(x) * Math.cos(y);
				const px = (col + .5) * (w / 36);
				const py = (row + .5) * (h / 18);
				ctx.beginPath();
				ctx.moveTo(px, py);
				ctx.lineTo(px + vx * 16, py + vy * 16);
				ctx.stroke();
			}
			if (grow < 1) raf = requestAnimationFrame(draw);
		};
		raf = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf);
	}, [flow, ready]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-mono text-xs tracking-widest text-primary",
			children: "SECTION 4.1.1 · TAYLOR–GREEN"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "mt-1 text-2xl font-semibold",
			children: "One smooth solution, recomputed"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
			children: "U(t) = U₀ e^(−2νt), energy U²/4, enstrophy U²/2. The drawing is that field. It is not a Navier–Stokes regularity proof, and a grid picture is not an interval certificate. Comparing a graphic with 25/16 is not a proof."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-4 grid gap-2 sm:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Viscosity ν", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: nu,
					onChange: (e) => setNu(e.target.value),
					className: "mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "text-sm text-muted",
				children: ["Time t", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: time,
					onChange: (e) => setTime(e.target.value),
					className: "mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm"
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "mt-3 min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg",
			onClick: () => {
				if (!ready) return;
				setFlow(taylorGreen(1, viscosity, instant));
			},
			children: "Recompute closed form"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			width: 960,
			height: 280,
			className: "mt-4 h-48 w-full rounded-xl border border-border bg-bg"
		}),
		!flow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 font-mono text-xs text-muted",
			children: "The field draws after the closed form is recomputed."
		}) : null,
		flow && ready ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-4 overflow-x-auto rounded-xl border border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[28rem] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-raised font-mono text-xs text-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-2 font-medium",
							children: "Quantity"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-2 font-medium",
							children: "Closed form"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-2 font-medium",
							children: "Table 4 at ν=0.0018, t=10"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: [
					[
						"U",
						flow.U,
						TABLE4.U
					],
					[
						"E",
						flow.E,
						TABLE4.E
					],
					[
						"Z",
						flow.Z,
						TABLE4.Z
					],
					[
						"E'",
						flow.decay,
						TABLE4.decay
					],
					[
						"2νZ",
						flow.diss,
						TABLE4.diss
					]
				].map(([label, got, paper]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-border",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2",
							children: label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2 font-mono text-xs",
							children: fmt(got)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-2 font-mono text-xs text-muted",
							children: fmt(paper)
						})
					]
				}, String(label))) })]
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 font-mono text-xs text-muted",
			children: "UNVERIFIED · closed form has not been run. Viscosity must be positive."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm text-muted",
			children: "For the analytic reference, the residual is identically zero, so the conditional comparison bound at T = 10 is zero. That zero is an identity under the paper’s assumptions, not a measured solver residual."
		})
	] });
}
function CertificatePlate({ p, q, digest, seq }) {
	const canvasRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		canvas.parentElement?.scrollIntoView({
			behavior: reduce ? "auto" : "smooth",
			block: "center"
		});
		const started = performance.now();
		let raf = 0;
		const paint = (now) => {
			const t = reduce ? 1 : Math.min(1, (now - started) / 2400);
			const styles = getComputedStyle(document.documentElement);
			const bg = styles.getPropertyValue("--color-bg").trim() || "#061014";
			const fg = styles.getPropertyValue("--color-fg").trim() || "#e6f7f4";
			const primary = styles.getPropertyValue("--color-primary").trim() || "#2ec4b6";
			const muted = styles.getPropertyValue("--color-muted").trim() || "#8aa8a4";
			const w = canvas.width;
			const h = canvas.height;
			ctx.clearRect(0, 0, w, h);
			ctx.fillStyle = bg;
			ctx.fillRect(0, 0, w, h);
			const inset = 36;
			const perim = 2 * (w - 72 + (h - 72));
			ctx.strokeStyle = primary;
			ctx.lineWidth = 4;
			ctx.setLineDash([Math.max(1, perim * t), perim]);
			ctx.lineDashOffset = 0;
			ctx.strokeRect(inset, inset, w - 72, h - 72);
			ctx.setLineDash([]);
			if (t > .28) {
				ctx.globalAlpha = Math.min(1, (t - .28) / .16);
				ctx.lineWidth = 1.5;
				ctx.strokeRect(50, 50, w - 100, h - 100);
				ctx.globalAlpha = 1;
			}
			ctx.textAlign = "center";
			if (t > .4) {
				ctx.globalAlpha = Math.min(1, (t - .4) / .12);
				ctx.fillStyle = primary;
				ctx.font = "500 22px 'IBM Plex Mono', ui-monospace, monospace";
				ctx.fillText("VALOR AI+   ·   SCROLLKEEPER", w / 2, 120);
				ctx.fillStyle = fg;
				ctx.font = "600 52px Outfit, ui-sans-serif, system-ui, sans-serif";
				ctx.fillText("Predicate certificate", w / 2, 190);
				ctx.globalAlpha = 1;
			}
			if (t > .55) {
				ctx.globalAlpha = Math.min(1, (t - .55) / .12);
				ctx.fillStyle = muted;
				ctx.font = "400 22px 'IBM Plex Mono', ui-monospace, monospace";
				ctx.fillText("PRODUCT    pq = N", w / 2, 260);
				ctx.fillStyle = fg;
				ctx.font = "500 30px 'IBM Plex Mono', ui-monospace, monospace";
				ctx.fillText(`p   ${p}`, w / 2, 320);
				ctx.fillText(`q   ${q}`, w / 2, 364);
				ctx.fillStyle = primary;
				ctx.fillText("PRODUCT_MATCH", w / 2, 424);
				ctx.globalAlpha = 1;
			}
			if (t > .72) {
				const spin = Math.min(1, (t - .72) / .16);
				ctx.beginPath();
				ctx.arc(w / 2, 510, 52, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * spin);
				ctx.strokeStyle = primary;
				ctx.lineWidth = 3;
				ctx.stroke();
				if (t > .86) {
					ctx.globalAlpha = Math.min(1, (t - .86) / .1);
					ctx.fillStyle = primary;
					ctx.font = "500 16px 'IBM Plex Mono', ui-monospace, monospace";
					ctx.fillText("WITNESSED", w / 2, 516);
					ctx.globalAlpha = 1;
				}
			}
			if (t > .9) {
				ctx.globalAlpha = Math.min(1, (t - .9) / .1);
				ctx.fillStyle = muted;
				ctx.font = "400 16px 'IBM Plex Mono', ui-monospace, monospace";
				ctx.fillText(`seq ${seq}    ${digest.slice(0, 18)}…${digest.slice(-8)}`, w / 2, 600);
				ctx.font = "400 18px Outfit, ui-sans-serif, system-ui, sans-serif";
				const words = "This plate covers the product row only. Not a degree, a DOI, a FIPS module, a machining certificate, or a regularity proof.".split(" ");
				let line = "";
				let y = 648;
				for (const word of words) {
					const test = line ? `${line} ${word}` : word;
					if (ctx.measureText(test).width > w - 180 && line) {
						ctx.fillText(line, w / 2, y);
						line = word;
						y += 26;
					} else line = test;
				}
				if (line) ctx.fillText(line, w / 2, y);
				ctx.globalAlpha = 1;
			}
			if (t < 1) raf = requestAnimationFrame(paint);
		};
		raf = requestAnimationFrame(paint);
		return () => cancelAnimationFrame(raf);
	}, [
		p,
		q,
		digest,
		seq
	]);
	function save() {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const link = document.createElement("a");
		link.href = canvas.toDataURL("image/png");
		link.download = "scrollkeeper-predicate-certificate.png";
		link.click();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		id: "predicate-certificate",
		className: "mt-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			width: 1200,
			height: 760,
			className: "h-auto w-full rounded-xl border border-border bg-bg",
			"aria-label": "Drawn predicate certificate for the product check"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			onClick: save,
			className: "mt-3 min-h-11 rounded-lg border border-primary/40 px-4 text-sm text-primary",
			children: "Save certificate image"
		})]
	});
}
function ReceiptBox() {
	const verify = useServerFn(verifyBitcoinTx);
	const [txid, setTxid] = (0, import_react.useState)("");
	const [line, setLine] = (0, import_react.useState)("UNVERIFIED · no receipt requested.");
	const [href, setHref] = (0, import_react.useState)("");
	async function check(value) {
		setLine("Checking the public explorer…");
		try {
			const data = await verify({ data: { txid: value } });
			setHref(data.url);
			setLine(`${data.gate}${data.reason ? ` · ${data.reason}` : ""}${data.confirmed ? ` · block ${data.blockHeight} · ${data.confirmations} conf` : ""} · receipt only`);
		} catch {
			setLine("UNVERIFIED · the explorer did not answer.");
			setHref("");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6 rounded-xl border border-border bg-raised p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-medium",
				children: "Public receipt, separate predicate"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted",
				children: "A confirmed Bitcoin transaction is only a receipt. The genesis coinbase is a public example, not a seal of this codex. Heartbeat strings from other notes are not pre-locked."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-col gap-2 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: txid,
					onChange: (e) => setTxid(e.target.value),
					placeholder: "64-character transaction id",
					spellCheck: false,
					className: "min-h-11 flex-1 rounded-lg border border-border bg-bg px-3 font-mono text-xs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg",
					onClick: () => void check(txid),
					children: "Check receipt"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-2 min-h-11 text-sm text-primary underline",
				onClick: () => {
					setTxid(GENESIS);
					check(GENESIS);
				},
				children: "Use the genesis coinbase as a public example"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 break-all font-mono text-xs text-primary",
				children: line
			}),
			href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "mt-1 inline-block text-xs text-primary underline",
				href,
				target: "_blank",
				rel: "noreferrer",
				children: "Explorer"
			}) : null
		]
	});
}
var SplitComponent = Scrollkeeper;
//#endregion
export { SplitComponent as component };
