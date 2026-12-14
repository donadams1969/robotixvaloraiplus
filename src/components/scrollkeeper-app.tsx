import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, Cpu, Factory, Hexagon, Scale, Waves } from "lucide-react";
import { verifyBitcoinTx } from "@/lib/anchors.functions";
import {
  REFERENCE_N,
  REFERENCE_R,
  TABLE3,
  TABLE4,
  boundedPrime,
  canon,
  gateGcode,
  groupInt,
  parseBig,
  reconstruct,
  recurrence,
  sha256Hex,
  taylorGreen,
  trialDivide,
  wilson,
  type Reconstruct,
} from "@/lib/scrollkeeper";

type View = "codex" | "arithmetic" | "flow" | "industry" | "ledger" | "newt";

const VIEWS: { id: View; label: string; icon: typeof BookOpen }[] = [
  { id: "codex", label: "Codex", icon: BookOpen },
  { id: "arithmetic", label: "Arithmetic", icon: Cpu },
  { id: "flow", label: "Flow", icon: Waves },
  { id: "industry", label: "Industry", icon: Factory },
  { id: "ledger", label: "Ledger", icon: Scale },
  { id: "newt", label: "N.E.W.T.", icon: Hexagon },
];

const DOMAINS: { name: string; yes: string; no: string; view: View }[] = [
  { name: "Spectral reconstruction", yes: "Exact square roots, parity, and the product test.", no: "No efficient blind factorization.", view: "arithmetic" },
  { name: "Arithmetic witness", yes: "The recurrence trace and a bounded primality label.", no: "Not an RSA attack or post-quantum break.", view: "arithmetic" },
  { name: "Scientific graphics", yes: "A 2D Taylor–Green reference you can recompute.", no: "Not a certified 3D enclosure.", view: "flow" },
  { name: "VALORCHAIN-G", yes: "A concept housing and a restricted G-code gate.", no: "Not a collision-free or tolerance certificate.", view: "industry" },
  { name: "Ledger evidence", yes: "A local witness chain, plus a public receipt if you ask.", no: "Not ownership, finality, or an OTS proof.", view: "ledger" },
  { name: "Scholarly provenance", yes: "Identifiers are shown as supplied.", no: "Not peer review or a degree award.", view: "newt" },
];

const LAYERS = [
  ["1. Assistive interface", "Text or a selected action, format normalized.", "Reviewable intent. No implicit authorization."],
  ["2. Decomposition", "Entities, constraints, and dependencies.", "Proposals only. Interpretation can be wrong."],
  ["3. Epistemic triage", "A registered predicate on supplied evidence.", "Witnessed or provisional, and only in that scope."],
  ["4. Evidence commitment", "Accepted state linked to the prior digest.", "Replayable integrity. Not truth or authorship."],
  ["5. Human governance", "The record, the exception, the requested action.", "A decision. Execution stays separately controlled."],
] as const;

const SAMPLE = `; VALORCHAIN-G sample\nG21\nG90\nG0 X0 Y0 Z5\nG1 X40 Y12 Z-1 F800\nG1 X40 Y28\nG0 Z5\n`;

const GENESIS = "4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b";

type Claim = { id: string; label: string; status: "hypothesis" | "witnessed"; witness: string };

function fmt(n: number) {
  return n.toFixed(10).replace(/0+$/, "").replace(/\.$/, "");
}

export function Scrollkeeper() {
  const [view, setView] = useState<View>("codex");
  const [nRaw, setNRaw] = useState(groupInt(REFERENCE_N));
  const [rRaw, setRRaw] = useState(groupInt(REFERENCE_R));
  const [math, setMath] = useState<Reconstruct | null>(null);
  const [trial, setTrial] = useState<ReturnType<typeof trialDivide> | null>(null);
  const [trace, setTrace] = useState<ReturnType<typeof recurrence> | null>(null);
  const [nu, setNu] = useState("0.0018");
  const [time, setTime] = useState("10");
  const [flow, setFlow] = useState<ReturnType<typeof taylorGreen> | null>(null);
  const [gcode, setGcode] = useState(SAMPLE);
  const [gate, setGate] = useState<{ passed: boolean; issues: string[]; digest: string } | null>(null);
  const [claims, setClaims] = useState<Claim[]>([]);
  const [prev, setPrev] = useState("genesis");
  const [digest, setDigest] = useState("genesis");
  const [seq, setSeq] = useState(0);
  const [note, setNote] = useState("No accepted event yet. External execution stays off.");
  const [successes, setSuccesses] = useState("90");
  const [trials, setTrials] = useState("100");
  const [rowReveal, setRowReveal] = useState(6);
  const [traceReveal, setTraceReveal] = useState(4);
  const [demoOn, setDemoOn] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [beat, setBeat] = useState("Press play to watch the reference run. Nothing is marked verified until that step’s own check returns.");
  const [plate, setPlate] = useState<{ p: string; q: string; digest: string; seq: number } | null>(null);
  const demoToken = useRef(0);

  useEffect(() => {
    const saved = localStorage.getItem("sk-view");
    if (saved && VIEWS.some((item) => item.id === saved)) setView(saved as View);
    return () => {
      demoToken.current += 1;
    };
  }, []);

  function open(next: View) {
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

  const flowOk =
    flow != null &&
    nu.trim() === "0.0018" &&
    time.trim() === "10" &&
    Math.abs(flow.U - TABLE4.U) < 5e-10 &&
    Math.abs(flow.E - TABLE4.E) < 5e-10;

  const mathOk = Boolean(math?.ok);
  const traceOk = Boolean(trace && trace.states[41] === 257n && trace.states[42] === 257n && trace.remainders.every((r) => r >= 0n && r <= 255n));

  async function commit(nextClaims: Claim[], message: string) {
    const body = canon({ claims: [...nextClaims].sort((a, b) => a.id.localeCompare(b.id)), external: false, prev, seq: seq + 1 });
    const nextDigest = await sha256Hex(body);
    setClaims(nextClaims);
    setPrev(digest);
    setDigest(nextDigest);
    setSeq((n) => n + 1);
    setNote(message);
  }

  async function propose(id: string, label: string) {
    if (claims.some((row) => row.id === id)) {
      setNote("REJECTED · that identifier is already in the ledger. State unchanged.");
      return;
    }
    await commit([...claims, { id, label, status: "hypothesis", witness: "" }], `PROPOSED · ${label}. Still provisional.`);
  }

  async function promote(id: string, ok: boolean, witness: string) {
    const row = claims.find((item) => item.id === id);
    if (!row || row.status !== "hypothesis") {
      setNote("REJECTED · promote only a current hypothesis. State unchanged.");
      return;
    }
    if (!ok) {
      setNote("REJECTED · the registered predicate returned zero. State unchanged.");
      return;
    }
    await commit(
      claims.map((item) => (item.id === id ? { ...item, status: "witnessed", witness } : item)),
      `WITNESSED · ${row.label}. This does not verify any other domain.`,
    );
  }

  async function revoke(id: string) {
    const row = claims.find((item) => item.id === id);
    if (!row || row.status !== "witnessed") {
      setNote("REJECTED · revoke only a witnessed row. State unchanged.");
      return;
    }
    await commit(
      claims.map((item) => (item.id === id ? { ...item, status: "hypothesis", witness: "" } : item)),
      `REVOKED · ${row.label} is provisional again.`,
    );
  }

  async function runGate() {
    const result = gateGcode(gcode);
    const digestHex = await sha256Hex(result.canonical);
    setGate({ passed: result.passed, issues: result.issues, digest: digestHex });
  }

  const [slip, setSlip] = useState("The session slip is empty until a desk is run.");

  function sessionSlip() {
    const lines = [
      "Scrollkeeper Codex companion",
      "Edition 2026-12-09. Not a degree award. This edition has no DOI.",
      "One predicate does not promote another.",
      "",
      math
        ? `Arithmetic ${math.reason} p=${math.p ?? "—"} q=${math.q ?? "—"} product=${math.product ?? "—"}`
        : "Arithmetic UNVERIFIED",
      trial ? `Trial ${trial.stopped} factor=${trial.factor ?? "—"} tested=${trial.tested}` : "Trial UNVERIFIED",
      trace ? `Recurrence x41=${trace.states[41]} x42=${trace.states[42]}` : "Recurrence UNVERIFIED",
      flow ? `Flow U=${flow.U} E=${flow.E} Z=${flow.Z} decay=${flow.decay} nu=${nu} t=${time}` : "Flow UNVERIFIED",
      gate ? `Path ${gate.passed ? "SYNTAX_PASS" : "SYNTAX_BLOCK"} ${gate.digest}` : "Path UNVERIFIED",
      `Ledger seq=${seq} digest=${digest} external=false`,
      ...claims.map((row) => `${row.id} ${row.status} ${row.witness}`),
    ];
    return lines.join("\n");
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
    const pace = (ms: number) => new Promise<void>((resolve) => {
      window.setTimeout(resolve, reduce ? 40 : ms);
    });
    const alive = () => demoToken.current === token;
    const go = (next: View, step: number, line: string) => {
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

    setFlow(taylorGreen(1, 0.0018, 10));
    go("flow", 4, "The arrows are the closed-form Taylor–Green field, drawing in. This is not a time-stepping solver.");
    await pace(1500);
    if (!alive()) return;

    const gated = gateGcode(SAMPLE);
    const pathDigest = await sha256Hex(gated.canonical);
    if (!alive()) return;
    setGcode(SAMPLE);
    setGate({ passed: gated.passed, issues: gated.issues, digest: pathDigest });
    go("industry", 5, gated.passed
      ? "The sample path passes the syntax gate. The housing blocks are still only a concept."
      : "The path gate blocked the sample.");
    await pace(1400);
    if (!alive()) return;

    go("ledger", 6, "The product is proposed as a hypothesis. Flow and the path are not promoted with it.");
    const label = "Reference product pq = N";
    const hypothesis: Claim = { id: "reference-product", label, status: "hypothesis", witness: "" };
    let prevDigest = "genesis";
    let nextDigest = await sha256Hex(canon({
      claims: [hypothesis],
      external: false,
      prev: prevDigest,
      seq: 1,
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
    const witnessed: Claim = {
      id: "reference-product",
      label,
      status: "witnessed",
      witness: `p=${found.p} q=${found.q}`,
    };
    nextDigest = await sha256Hex(canon({
      claims: [witnessed],
      external: false,
      prev: prevDigest,
      seq: 2,
    }));
    if (!alive()) return;
    setClaims([witnessed]);
    setPrev(prevDigest);
    setDigest(nextDigest);
    setSeq(2);
    setNote("WITNESSED · product only. Flow and the path were not promoted.");
    setPlate({ p: groupInt(found.p), q: groupInt(found.q), digest: nextDigest, seq: 2 });
    setBeat("Drawing the predicate certificate from the witness just recorded.");
    setDemoStep(7);
    await pace(2400);
    if (!alive()) return;
    setDemoOn(false);
    setBeat("The plate covers the product row only. It is not a degree, a DOI, or a machining certificate.");
  }

  const interval = wilson(Number(successes), Number(trials));

  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="border-b border-border bg-surface/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid size-11 place-items-center rounded-lg border border-primary/40 bg-primary-dim font-mono text-lg text-primary">S</div>
            <div>
              <p className="font-mono text-xs tracking-widest text-primary">VALOR AI+ · SCROLLKEEPER</p>
              <h1 className="text-lg font-semibold leading-tight sm:text-xl">Codex companion</h1>
            </div>
          </div>
          <p className="rounded-full border border-primary/40 px-3 py-1 font-mono text-xs text-primary">
            {demoOn ? "LIVE" : "FAIL CLOSED"}
          </p>
        </div>
      </header>
      <nav className="border-b border-border">
        <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2">
          {VIEWS.map((item) => {
            const Icon = item.icon;
            const on = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => open(item.id)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg px-3 text-sm ${on ? "bg-primary-dim text-primary" : "text-muted hover:bg-raised hover:text-fg"}`}
              >
                <Icon className="size-4" aria-hidden />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>
      <div className="border-b border-border bg-raised">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => (demoOn ? stopDemo() : void playDemo())}
            className="min-h-11 shrink-0 rounded-lg bg-primary px-4 text-sm font-medium text-bg"
          >
            {demoOn ? "Stop demo" : "Play live demo"}
          </button>
          <p className="min-w-0 flex-1 text-sm leading-relaxed text-muted">{beat}</p>
        </div>
        <div className="mx-auto flex max-w-6xl gap-1 px-4 pb-3">
          {["Refuse", "Square roots", "Trial", "Trace", "Flow", "Path", "Witness"].map((label, index) => (
            <div key={label} className="min-w-0 flex-1">
              <div className={`h-1 rounded-full ${index < demoStep ? "bg-primary" : "bg-border"}`} />
              <p className="mt-1 hidden truncate font-mono text-xs text-muted sm:block">{label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-6">
        {view === "codex" && (
          <section>
            <p className="font-mono text-xs tracking-widest text-primary">DECEMBER 9, 2026 · REPOSITORY EDITION</p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold leading-tight">A desk that keeps each kind of evidence in its own box.</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
              Companion to ValorAiPlus//e, the Scrollkeeper Codex. A picture, a matching number, a transaction receipt, and a mathematical identity are different predicates. Passing one does not promote the others.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <article className="rounded-xl border border-border bg-surface p-4">
                <h3 className="font-medium">Author-supplied record</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Dr. Donny Gillson, Ed.D. That’s Edutainment, LLC. This desk does not authenticate the affiliation, and it does not represent a degree award or committee approval. This edition has no DOI of its own.
                </p>
                <p className="mt-3 flex flex-col gap-1 text-sm">
                  <a className="text-primary underline" href="https://orcid.org/0009-0007-0768-5486">ORCID 0009-0007-0768-5486</a>
                  <a className="text-primary underline" href="https://doi.org/10.5281/zenodo.24900457">Related archive 10.5281/zenodo.24900457</a>
                </p>
              </article>
              <article className="rounded-xl border border-border bg-raised p-4">
                <h3 className="font-medium">Not established here</h3>
                <ul className="mt-2 space-y-1 text-sm leading-relaxed text-muted">
                  <li>No efficient extraction of the ratio from N alone.</li>
                  <li>No RSA-2048 factorization and no production ML-KEM or FIPS module.</li>
                  <li>No three-dimensional Navier–Stokes regularity.</li>
                  <li>No machine-tolerance certificate and no clinical or AGI classification.</li>
                </ul>
              </article>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DOMAINS.map((domain) => (
                <button
                  key={domain.name}
                  type="button"
                  onClick={() => open(domain.view)}
                  className="rounded-xl border border-border bg-surface p-4 text-left hover:border-primary/50"
                >
                  <h3 className="font-medium">{domain.name}</h3>
                  <p className="mt-2 text-sm text-fg">{domain.yes}</p>
                  <p className="mt-2 text-sm text-muted">{domain.no}</p>
                  <p className="mt-3 font-mono text-xs text-primary">Open desk</p>
                </button>
              ))}
            </div>
          </section>
        )}

        {view === "arithmetic" && (
          <section>
            <p className="font-mono text-xs tracking-widest text-primary">CHAPTER 3 · EXACT INTEGERS</p>
            <h2 className="mt-1 text-2xl font-semibold">Reconstruction, then a separate trial</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Given R = (q − p)², recover p and q from integer square roots. The ratio is supplied. Trial division is the control and does not use R. Neither one is a general factoring method.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <label className="text-sm text-muted">
                Modulus N
                <input value={nRaw} onChange={(e) => setNRaw(e.target.value)} spellCheck={false} className="mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm text-fg" />
              </label>
              <label className="text-sm text-muted">
                Supplied ratio R
                <input value={rRaw} onChange={(e) => setRRaw(e.target.value)} spellCheck={false} className="mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm text-fg" />
              </label>
            </div>
            <button type="button" onClick={runMath} className="mt-3 min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg">
              Run reference
            </button>
            {math ? (
              <div className="mt-4 overflow-x-auto rounded-xl border border-border">
                <table className="w-full min-w-[32rem] text-left text-sm">
                  <thead className="bg-raised font-mono text-xs text-muted">
                    <tr>
                      <th className="px-3 py-2 font-medium">Quantity</th>
                      <th className="px-3 py-2 font-medium">This run</th>
                      <th className="px-3 py-2 font-medium">Table 3</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["√R", math.sqrtR, TABLE3.sqrtR],
                      ["4N + R", math.disc, TABLE3.disc],
                      ["√(4N + R)", math.sqrtDisc, TABLE3.sqrtDisc],
                      ["p", math.p, TABLE3.p],
                      ["q", math.q, TABLE3.q],
                      ["pq", math.product, TABLE3.product],
                    ].filter((_, index) => index < rowReveal).map(([label, got, paper]) => (
                      <tr key={String(label)} className="border-t border-border">
                        <td className="px-3 py-2">{label}</td>
                        <td className="px-3 py-2 font-mono text-xs">{got == null ? "—" : groupInt(got as bigint)}</td>
                        <td className="px-3 py-2 font-mono text-xs text-muted">{groupInt(paper as bigint)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="mt-4 font-mono text-xs text-muted">UNVERIFIED · the identity has not been run.</p>
            )}
            {math && rowReveal >= 6 ? <p className="mt-3 font-mono text-xs text-primary">{math.ok ? "PRODUCT_MATCH" : math.reason}{math.p ? ` · primality ${boundedPrime(math.p)} / ${math.q ? boundedPrime(math.q) : "—"} · bounded, not a certificate above 64 bits` : ""}</p> : null}
            {math && rowReveal < 6 ? <p className="mt-3 font-mono text-xs text-primary">Reading the identity…</p> : null}
            {trial && rowReveal >= 6 ? (
              <p className="mt-2 text-sm text-muted">
                Trial division {trial.stopped === "FOUND" && trial.factor ? `found ${groupInt(trial.factor)}` : trial.stopped} after {trial.tested.toLocaleString()} candidates. The manuscript records 52,365 on the reference modulus. Budget 200,000. Inputs over 40 bits are refused.
              </p>
            ) : null}
            {trace ? (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Recurrence x₀ = 1 048 576, A = 65 537, step floor((x + A) / 256). First states {trace.states.slice(1, 1 + traceReveal).map((n) => groupInt(n)).join(", ") || "…"}.
                {traceReveal >= 4 ? ` x₄₁ = ${groupInt(trace.states[41])}, x₄₂ = ${groupInt(trace.states[42])}. Remainders stay in 0…255: ${traceOk ? "yes" : "no"}.` : " The rest of the trace is still stepping."} This trace is not an RSA inversion.
              </p>
            ) : null}
          </section>
        )}

        {view === "flow" && (
          <FlowBench nu={nu} time={time} setNu={setNu} setTime={setTime} flow={flow} setFlow={setFlow} />
        )}

        {view === "industry" && (
          <section>
            <p className="font-mono text-xs tracking-widest text-primary">CHAPTER 4 · VALORCHAIN-G</p>
            <h2 className="mt-1 text-2xl font-semibold">Concept housing, separate from the toolpath</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Ten blocks stand in for the instrument housing. They are not the manuscript’s CAD screenshots, and they are not a machined part. The gate below only checks restricted G-code syntax and travel.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {Array.from({ length: 10 }, (_, i) => (
                <div key={i} className="rounded-lg border border-border bg-surface px-3 py-4">
                  <p className="font-mono text-xs text-primary">PART {String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-1 text-sm text-muted">Concept</p>
                </div>
              ))}
            </div>
            <label className="mt-6 block text-sm text-muted" htmlFor="gcode">G-code</label>
            <textarea id="gcode" value={gcode} onChange={(e) => setGcode(e.target.value)} rows={7} className="mt-2 w-full rounded-xl border border-border bg-surface p-3 font-mono text-xs" />
            <button type="button" onClick={() => void runGate()} className="mt-3 min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg">
              Run path gate
            </button>
            {gate ? (
              <p className="mt-3 break-all font-mono text-xs text-primary">
                {gate.passed ? "SYNTAX_PASS" : "SYNTAX_BLOCK"} · {gate.issues.join(", ") || "no issues"} · {gate.digest.slice(0, 16)}…
              </p>
            ) : (
              <p className="mt-3 font-mono text-xs text-muted">UNVERIFIED · path gate has not been run.</p>
            )}
          </section>
        )}

        {view === "ledger" && (
          <section>
            <p className="font-mono text-xs tracking-widest text-primary">SECTIONS 5 AND 6.4 · WITNESSES</p>
            <h2 className="mt-1 text-2xl font-semibold">Propose, then promote only on a predicate</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              A proposal is a hypothesis. Promotion copies a witness only when that row’s own check has already passed. Revocation returns it to a hypothesis. Rejection does not enter the digest. External execution cannot be turned on from this desk.
            </p>
            <p className="mt-3 break-all font-mono text-xs text-primary">seq {seq} · {digest}</p>
            <p className="mt-2 text-sm text-muted">{note}</p>
            {plate ? <CertificatePlate p={plate.p} q={plate.q} digest={plate.digest} seq={plate.seq} /> : null}
            <ul className="mt-4 space-y-3">
              {[
                ["reference-product", "Reference product pq = N", mathOk, mathOk ? `p=${math?.p} q=${math?.q}` : ""],
                ["recurrence-fixed", "Recurrence fixed at 257", traceOk, "x41=x42=257"],
                ["flow-table", "Table 4 at the printed parameters", flowOk, "U and E agree with the printed row"],
              ].map(([id, label, ok, witness]) => {
                const row = claims.find((item) => item.id === id);
                return (
                  <li key={String(id)} className="rounded-xl border border-border bg-surface p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-medium">{label}</p>
                        <p className="font-mono text-xs text-primary">{row?.status ?? "ABSENT"}{row?.witness ? ` · ${row.witness}` : ""}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button type="button" className="min-h-11 rounded-lg border border-border px-3 text-sm" onClick={() => void propose(String(id), String(label))}>Propose</button>
                        <button type="button" className="min-h-11 rounded-lg border border-primary/40 px-3 text-sm text-primary" onClick={() => void promote(String(id), Boolean(ok), String(witness))}>Promote</button>
                        <button type="button" className="min-h-11 rounded-lg border border-border px-3 text-sm" onClick={() => void revoke(String(id))}>Revoke</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <button type="button" className="mt-3 min-h-11 rounded-lg border border-border px-3 text-sm text-muted" onClick={() => setNote("REJECTED · external execution is a protected constraint. State unchanged.")}>
              Try to enable external execution
            </button>
            <ReceiptBox />
          </section>
        )}

        {view === "newt" && (
          <section>
            <p className="font-mono text-xs tracking-widest text-primary">CHAPTER 6 · N.E.W.T.</p>
            <h2 className="mt-1 text-2xl font-semibold">Assistive layers, not a classification</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              N.E.W.T. is specified as an executive-function prosthetic. The five layers are logical boundaries. They are not five deployed services, and they are not a clinical result. The four-axis AGI protocol in the manuscript is a proposed design. No score is awarded here.
            </p>
            <ol className="mt-4 space-y-3">
              {LAYERS.map(([name, input, bound]) => (
                <li key={name} className="rounded-xl border border-border bg-surface p-4">
                  <p className="font-medium">{name}</p>
                  <p className="mt-1 text-sm">{input}</p>
                  <p className="mt-1 text-sm text-muted">{bound}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 rounded-xl border border-border bg-raised p-4">
              <h3 className="font-medium">Hypothetical Wilson interval</h3>
              <p className="mt-2 text-sm text-muted">
                The manuscript’s example is 90 correct out of 100, about 0.826 to 0.945. That example is not a measured N.E.W.T. result. Change the counts and this desk recomputes the same formula.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <label className="text-sm text-muted">
                  Correct
                  <input value={successes} onChange={(e) => setSuccesses(e.target.value)} inputMode="numeric" className="mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm" />
                </label>
                <label className="text-sm text-muted">
                  Tasks
                  <input value={trials} onChange={(e) => setTrials(e.target.value)} inputMode="numeric" className="mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm" />
                </label>
              </div>
              <p className="mt-3 font-mono text-xs text-primary">
                {interval ? `${interval.lo.toFixed(3)} to ${interval.hi.toFixed(3)} · 95% Wilson · hypothetical` : "UNVERIFIED · counts must be integers with 0 ≤ correct ≤ tasks."}
              </p>
            </div>
          </section>
        )}
      </div>
      <footer className="border-t border-border px-4 py-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3">
          <button type="button" onClick={() => void copySlip()} className="min-h-11 rounded-lg border border-primary/40 px-4 text-sm text-primary">
            Copy session slip
          </button>
          <pre className="max-w-full whitespace-pre-wrap break-all text-center font-mono text-xs text-muted">{slip}</pre>
          <p className="font-mono text-xs tracking-widest text-muted">THE LEDGER IS Ø · ONE PREDICATE AT A TIME</p>
        </div>
      </footer>
    </main>
  );
}

function FlowBench({
  nu,
  time,
  setNu,
  setTime,
  flow,
  setFlow,
}: {
  nu: string;
  time: string;
  setNu: (v: string) => void;
  setTime: (v: string) => void;
  flow: ReturnType<typeof taylorGreen> | null;
  setFlow: (v: ReturnType<typeof taylorGreen>) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const viscosity = Number(nu);
  const instant = Number(time);
  const ready = Number.isFinite(viscosity) && viscosity > 0 && Number.isFinite(instant) && instant >= 0;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !ready || !flow) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    let raf = 0;
    const draw = (now: number) => {
      const grow = reduce ? 1 : Math.min(1, (now - started) / 1100);
      const w = canvas.width;
      const h = canvas.height;
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--color-bg").trim() || "#061014";
      ctx.fillRect(0, 0, w, h);
      const amp = flow.U * grow;
      ctx.strokeStyle = `rgba(46,196,182,${0.25 + 0.6 * grow})`;
      ctx.lineWidth = 1;
      for (let row = 0; row < 18; row++) {
        for (let col = 0; col < 36; col++) {
          const x = ((col + 0.5) / 36) * Math.PI * 2;
          const y = ((row + 0.5) / 18) * Math.PI * 2;
          const vx = amp * Math.cos(x) * Math.sin(y);
          const vy = -amp * Math.sin(x) * Math.cos(y);
          const px = (col + 0.5) * (w / 36);
          const py = (row + 0.5) * (h / 18);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + vx * 16, py + vy * 16);
          ctx.stroke();
        }
      }
      if (grow < 1) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [flow, ready]);

  return (
    <section>
      <p className="font-mono text-xs tracking-widest text-primary">SECTION 4.1.1 · TAYLOR–GREEN</p>
      <h2 className="mt-1 text-2xl font-semibold">One smooth solution, recomputed</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        U(t) = U₀ e^(−2νt), energy U²/4, enstrophy U²/2. The drawing is that field. It is not a Navier–Stokes regularity proof, and a grid picture is not an interval certificate. Comparing a graphic with 25/16 is not a proof.
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <label className="text-sm text-muted">
          Viscosity ν
          <input value={nu} onChange={(e) => setNu(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm" />
        </label>
        <label className="text-sm text-muted">
          Time t
          <input value={time} onChange={(e) => setTime(e.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-border bg-bg px-3 font-mono text-sm" />
        </label>
      </div>
      <button
        type="button"
        className="mt-3 min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg"
        onClick={() => {
          if (!ready) return;
          setFlow(taylorGreen(1, viscosity, instant));
        }}
      >
        Recompute closed form
      </button>
      <canvas ref={canvasRef} width={960} height={280} className="mt-4 h-48 w-full rounded-xl border border-border bg-bg" />
      {!flow ? <p className="mt-2 font-mono text-xs text-muted">The field draws after the closed form is recomputed.</p> : null}
      {flow && ready ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-raised font-mono text-xs text-muted">
              <tr>
                <th className="px-3 py-2 font-medium">Quantity</th>
                <th className="px-3 py-2 font-medium">Closed form</th>
                <th className="px-3 py-2 font-medium">Table 4 at ν=0.0018, t=10</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["U", flow.U, TABLE4.U],
                ["E", flow.E, TABLE4.E],
                ["Z", flow.Z, TABLE4.Z],
                ["E'", flow.decay, TABLE4.decay],
                ["2νZ", flow.diss, TABLE4.diss],
              ].map(([label, got, paper]) => (
                <tr key={String(label)} className="border-t border-border">
                  <td className="px-3 py-2">{label}</td>
                  <td className="px-3 py-2 font-mono text-xs">{fmt(got as number)}</td>
                  <td className="px-3 py-2 font-mono text-xs text-muted">{fmt(paper as number)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-3 font-mono text-xs text-muted">UNVERIFIED · closed form has not been run. Viscosity must be positive.</p>
      )}
      <p className="mt-3 text-sm text-muted">For the analytic reference, the residual is identically zero, so the conditional comparison bound at T = 10 is zero. That zero is an identity under the paper’s assumptions, not a measured solver residual.</p>
    </section>
  );
}

function CertificatePlate({ p, q, digest, seq }: { p: string; q: string; digest: string; seq: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    canvas.parentElement?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    const started = performance.now();
    let raf = 0;
    const paint = (now: number) => {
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
      const perim = 2 * (w - inset * 2 + (h - inset * 2));
      ctx.strokeStyle = primary;
      ctx.lineWidth = 4;
      ctx.setLineDash([Math.max(1, perim * t), perim]);
      ctx.lineDashOffset = 0;
      ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);
      ctx.setLineDash([]);
      if (t > 0.28) {
        ctx.globalAlpha = Math.min(1, (t - 0.28) / 0.16);
        ctx.lineWidth = 1.5;
        ctx.strokeRect(inset + 14, inset + 14, w - (inset + 14) * 2, h - (inset + 14) * 2);
        ctx.globalAlpha = 1;
      }
      ctx.textAlign = "center";
      if (t > 0.4) {
        ctx.globalAlpha = Math.min(1, (t - 0.4) / 0.12);
        ctx.fillStyle = primary;
        ctx.font = "500 22px 'IBM Plex Mono', ui-monospace, monospace";
        ctx.fillText("VALOR AI+   ·   SCROLLKEEPER", w / 2, 120);
        ctx.fillStyle = fg;
        ctx.font = "600 52px Outfit, ui-sans-serif, system-ui, sans-serif";
        ctx.fillText("Predicate certificate", w / 2, 190);
        ctx.globalAlpha = 1;
      }
      if (t > 0.55) {
        ctx.globalAlpha = Math.min(1, (t - 0.55) / 0.12);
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
      if (t > 0.72) {
        const spin = Math.min(1, (t - 0.72) / 0.16);
        ctx.beginPath();
        ctx.arc(w / 2, 510, 52, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * spin);
        ctx.strokeStyle = primary;
        ctx.lineWidth = 3;
        ctx.stroke();
        if (t > 0.86) {
          ctx.globalAlpha = Math.min(1, (t - 0.86) / 0.1);
          ctx.fillStyle = primary;
          ctx.font = "500 16px 'IBM Plex Mono', ui-monospace, monospace";
          ctx.fillText("WITNESSED", w / 2, 516);
          ctx.globalAlpha = 1;
        }
      }
      if (t > 0.9) {
        ctx.globalAlpha = Math.min(1, (t - 0.9) / 0.1);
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
          } else {
            line = test;
          }
        }
        if (line) ctx.fillText(line, w / 2, y);
        ctx.globalAlpha = 1;
      }
      if (t < 1) raf = requestAnimationFrame(paint);
    };
    raf = requestAnimationFrame(paint);
    return () => cancelAnimationFrame(raf);
  }, [p, q, digest, seq]);

  function save() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "scrollkeeper-predicate-certificate.png";
    link.click();
  }

  return (
    <div id="predicate-certificate" className="mt-4">
      <canvas
        ref={canvasRef}
        width={1200}
        height={760}
        className="h-auto w-full rounded-xl border border-border bg-bg"
        aria-label="Drawn predicate certificate for the product check"
      />
      <button type="button" onClick={save} className="mt-3 min-h-11 rounded-lg border border-primary/40 px-4 text-sm text-primary">
        Save certificate image
      </button>
    </div>
  );
}

function ReceiptBox() {
  const verify = useServerFn(verifyBitcoinTx);
  const [txid, setTxid] = useState("");
  const [line, setLine] = useState("UNVERIFIED · no receipt requested.");
  const [href, setHref] = useState("");

  async function check(value: string) {
    setLine("Checking the public explorer…");
    try {
      const data = await verify({ data: { txid: value } });
      setHref(data.url);
      setLine(
        `${data.gate}${data.reason ? ` · ${data.reason}` : ""}${data.confirmed ? ` · block ${data.blockHeight} · ${data.confirmations} conf` : ""} · receipt only`,
      );
    } catch {
      setLine("UNVERIFIED · the explorer did not answer.");
      setHref("");
    }
  }

  return (
    <div className="mt-6 rounded-xl border border-border bg-raised p-4">
      <h3 className="font-medium">Public receipt, separate predicate</h3>
      <p className="mt-2 text-sm text-muted">
        A confirmed Bitcoin transaction is only a receipt. The genesis coinbase is a public example, not a seal of this codex. Heartbeat strings from other notes are not pre-locked.
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input value={txid} onChange={(e) => setTxid(e.target.value)} placeholder="64-character transaction id" spellCheck={false} className="min-h-11 flex-1 rounded-lg border border-border bg-bg px-3 font-mono text-xs" />
        <button type="button" className="min-h-11 rounded-lg bg-primary px-4 text-sm font-medium text-bg" onClick={() => void check(txid)}>
          Check receipt
        </button>
      </div>
      <button type="button" className="mt-2 min-h-11 text-sm text-primary underline" onClick={() => { setTxid(GENESIS); void check(GENESIS); }}>
        Use the genesis coinbase as a public example
      </button>
      <p className="mt-2 break-all font-mono text-xs text-primary">{line}</p>
      {href ? <a className="mt-1 inline-block text-xs text-primary underline" href={href} target="_blank" rel="noreferrer">Explorer</a> : null}
    </div>
  );
}
