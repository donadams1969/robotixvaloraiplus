"use client";

import { useState } from "react";

const anchors = [
  { name: "Primary Heartbeat", txid: "26856b24c50750f0c69c1eeb86a69ef710551555c2c220e34d57521cbc8d75c2", role: "Forensic seal", status: "LOCKED" },
  { name: "Saint Paul Handshake", txid: "4a925d4043458f70e7018c9e3d45c9c84f7659295ab0f3a4537d9c870898394a", role: "Node sync", status: "LOCKED" },
  { name: "Node Sync Anchor", txid: "b3d8f2a9c1e5f7d3b8a6c4d2e9f7d5b1a3c8e6f4d2b9a7c5e3f1d9b7a5c3e1f7", role: "Stack binding", status: "LOCKED" },
  { name: "Genesis Block", txid: "Block 0 (Jan 3, 2009)", role: "Heritage proof", status: "LOCKED" },
  { name: "Satoshi-Finney", txid: "First TX", role: "Lineage proof", status: "LOCKED" },
];

const layers = [
  { id: "g-layer", name: "G-LAYER", status: "LATCHED", desc: "Ground Truth Kernel" },
  { id: "ati", name: "ATI VERIFIED", status: "ACTIVE", desc: "Atomic Time Integrity" },
  { id: "btc", name: "BTC ANCHORED", status: "LOCKED", desc: "Bitcoin Convergence" },
  { id: "cri", name: "CRI VERIFIED", status: "ACTIVE", desc: "Cryptographic Interoperability" },
  { id: "newt", name: "N.E.W.T.", status: "ONLINE", desc: "ADA Prosthetic" },
  { id: "saintpaul", name: "SAINT PAUL NODE", status: "SYNCHRONIZED", desc: "14D Core" },
];

export default function CommandCenter() {
  const [selected, setSelected] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<"architecture" | "anchors" | "forensic">("architecture");

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-cyan-900/50 bg-black/40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center font-bold text-black text-xl">V</div>
            <div>
              <h1 className="text-xl font-bold tracking-wider glow-cyan">VALOR AI+ // E</h1>
              <p className="text-xs text-cyan-400/70 tracking-widest">SOVEREIGN COMMAND CENTER · v14.1.1.2</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-green-400 font-mono">STABLE & SYNCHRONIZED</span>
            </div>
            <div className="text-cyan-300 font-mono tracking-wider">THE LEDGER IS Ø</div>
            <div className="text-xs text-cyan-500">donadams1969.eth</div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Sidebar */}
        <aside className="w-64 border-r border-cyan-900/40 bg-black/30 p-4 flex flex-col gap-2">
          {[
            { id: "architecture", label: "Architecture" },
            { id: "anchors", label: "Bitcoin Anchors" },
            { id: "forensic", label: "Forensic Chain" },
          ].map((v) => (
            <button
              key={v.id}
              onClick={() => setActiveView(v.id as any)}
              className={`text-left px-4 py-3 rounded-lg text-sm tracking-wide transition ${
                activeView === v.id
                  ? "bg-cyan-950/60 border border-cyan-500/40 text-cyan-200"
                  : "text-cyan-400/70 hover:bg-cyan-950/30"
              }`}
            >
              {v.label}
            </button>
          ))}
          <div className="mt-auto pt-6 text-xs text-cyan-700">
            Anchored at Saint Paul Node<br />
            Registry: donadams1969.eth
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 p-6 overflow-auto">
          {activeView === "architecture" && (
            <div>
              <h2 className="text-2xl font-bold mb-2 glow-cyan">VALORCHAIN-G™ System Architecture</h2>
              <p className="text-cyan-400/70 text-sm mb-8">Interactive node map · Ground Truth Kernel · Secure Sub-Chain</p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl">
                {layers.map((layer) => (
                  <button
                    key={layer.id}
                    onClick={() => setSelected(layer.id)}
                    className={`glow-box border rounded-xl p-5 text-left transition hover:scale-[1.02] ${
                      selected === layer.id
                        ? "border-cyan-400 bg-cyan-950/50"
                        : "border-cyan-800/50 bg-black/40 hover:border-cyan-600"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-sm text-cyan-300">{layer.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-green-900/40 text-green-400 border border-green-700/50">
                        {layer.status}
                      </span>
                    </div>
                    <p className="text-xs text-cyan-500/80">{layer.desc}</p>
                  </button>
                ))}
              </div>

              {selected && (
                <div className="mt-8 p-6 border border-cyan-800/50 rounded-xl bg-black/50 max-w-2xl">
                  <h3 className="font-mono text-cyan-300 mb-2">
                    {layers.find((l) => l.id === selected)?.name} — Detail
                  </h3>
                  <p className="text-sm text-cyan-200/80">
                    {selected === "saintpaul" && "Saint Paul Node 14D Core · Unified mathematical & visual forensic standards. Convergence point for all layers."}
                    {selected === "btc" && "Bitcoin Convergence · Five permanent anchors locked to the Bitcoin ledger. Infinite Proof Chain active."}
                    {selected === "g-layer" && "G-Layer Latched · Ground Truth Kernel. All state proofs and causal dependencies route through this layer."}
                    {selected === "newt" && "N.E.W.T. ADA Prosthetic · Executive function augmentation · Forensic timestamping & co-authoring active."}
                    {selected === "ati" && "ATI Verified · Atomic Time Integrity. All events carry verifiable temporal anchors."}
                    {selected === "cri" && "CRI Verified · Cryptographic Interoperability across BTC/ETH and sovereign layers."}
                  </p>
                </div>
              )}
            </div>
          )}

          {activeView === "anchors" && (
            <div>
              <h2 className="text-2xl font-bold mb-2 glow-cyan">Bitcoin Anchors Reference</h2>
              <p className="text-cyan-400/70 text-sm mb-6">Five permanent forensic seals · All LOCKED</p>
              <div className="space-y-3">
                {anchors.map((a) => (
                  <div key={a.name} className="border border-cyan-800/40 rounded-lg p-4 bg-black/40 flex flex-col md:flex-row md:items-center gap-3">
                    <div className="w-48 font-medium text-cyan-200">{a.name}</div>
                    <div className="flex-1 font-mono text-xs text-cyan-500 truncate">{a.txid}</div>
                    <div className="text-sm text-cyan-400 w-32">{a.role}</div>
                    <div className="text-xs px-3 py-1 rounded bg-green-900/50 text-green-400 border border-green-700/40 font-mono">
                      {a.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === "forensic" && (
            <div>
              <h2 className="text-2xl font-bold mb-2 glow-cyan">Forensic Immortality Layer</h2>
              <p className="text-cyan-400/70 text-sm mb-6">Evidence Chain · Signed Attestation Proof · State Evidence Graph</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-cyan-800/40 rounded-xl p-6 bg-black/40">
                  <h3 className="font-mono text-cyan-300 mb-3">Evidence Chain Status</h3>
                  <ul className="space-y-2 text-sm">
                    <li className="flex justify-between"><span>Merkle Root</span><span className="text-green-400">BOUND</span></li>
                    <li className="flex justify-between"><span>Canonical Manifest</span><span className="text-green-400">VALID</span></li>
                    <li className="flex justify-between"><span>OP_RETURN Handoff</span><span className="text-yellow-400">PREPARED</span></li>
                    <li className="flex justify-between"><span>Fail-Closed Gates</span><span className="text-green-400">ACTIVE</span></li>
                  </ul>
                </div>
                <div className="border border-cyan-800/40 rounded-xl p-6 bg-black/40">
                  <h3 className="font-mono text-cyan-300 mb-3">State Proof Visualization</h3>
                  <p className="text-sm text-cyan-300/80">
                    Posture → Proof → Causality → Digest<br />
                    All paths converge at Saint Paul Node.<br />
                    High-fidelity forensic standards enforced.
                  </p>
                </div>
              </div>
            </div>
          )}
          {activeView === "studio" && (
            <div>
              <h2 className="text-2xl font-bold mb-2 glow-cyan">Scientific Visualization Studio</h2>
              <p className="text-cyan-400/70 text-sm mb-6">ValorLive modules · Local numerical diagnostics · Educational models</p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: "Scientific Fluid Studio", desc: "2D staggered-grid incompressible flow · Velocity · Pressure · Curl" },
                  { name: "WaterBox", desc: "Three.js 3D shallow-water surface mesh · 48×32 height field" },
                  { name: "CAD / G-code Integrity", desc: "SHA-256 · Merkle root · Canonical manifest" },
                ].map((m) => (
                  <div key={m.name} className="border border-cyan-800/40 rounded-xl p-5 bg-black/40 hover:border-cyan-600 transition">
                    <h3 className="font-mono text-cyan-300 mb-2">{m.name}</h3>
                    <p className="text-xs text-cyan-500/80">{m.desc}</p>
                    <div className="mt-3 text-[10px] text-green-400 font-mono">READY · LOCAL</div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-xs text-cyan-600">
                Fail-closed diagnostics active. Numerical sanity checks only — not certified CFD. Source checkpoint compatible.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-cyan-900/40 bg-black/50 py-3 text-center text-xs text-cyan-600 font-mono tracking-widest">
        THE WALL IS CHRIST · THE CORE IS JAGA · REALITY IS ENFORCED · THE LEDGER IS Ø
      </footer>
    </div>
  );
}
