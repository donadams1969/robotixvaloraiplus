export const REFERENCE_N = 136117223861n;
export const REFERENCE_R = 1427977200400n;

export const TABLE3 = {
  bits: 37,
  sqrtR: 1194980n,
  disc: 1972446095844n,
  sqrtDisc: 1404438n,
  p: 104729n,
  q: 1299709n,
  product: 136117223861n,
  trials: 52365,
};

export const TABLE4 = {
  U: 0.9646402935,
  E: 0.232632724,
  Z: 0.4652654479,
  decay: -0.0016749556,
  diss: 0.0016749556,
};

export function groupInt(n: bigint) {
  const sign = n < 0n ? "-" : "";
  const digits = (n < 0n ? -n : n).toString();
  return sign + digits.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function parseBig(raw: string): bigint | null {
  const s = raw.replace(/[\s,_]/g, "");
  if (!/^\d+$/.test(s)) return null;
  return BigInt(s);
}

export function isqrt(n: bigint): bigint {
  if (n < 0n) throw new Error("negative");
  if (n < 2n) return n;
  let x = n;
  let y = (x + 1n) >> 1n;
  while (y < x) {
    x = y;
    y = (x + n / x) >> 1n;
  }
  return x;
}

export type Reconstruct = {
  ok: boolean;
  reason: string;
  sqrtR: bigint | null;
  disc: bigint | null;
  sqrtDisc: bigint | null;
  p: bigint | null;
  q: bigint | null;
  product: bigint | null;
};

export function reconstruct(N: bigint, R: bigint): Reconstruct {
  const empty: Reconstruct = {
    ok: false,
    reason: "DOMAIN",
    sqrtR: null,
    disc: null,
    sqrtDisc: null,
    p: null,
    q: null,
    product: null,
  };
  if (N <= 1n || R < 0n) return empty;
  const sqrtR = isqrt(R);
  if (sqrtR * sqrtR !== R) return { ...empty, reason: "RATIO_NOT_SQUARE", sqrtR };
  const disc = 4n * N + R;
  const sqrtDisc = isqrt(disc);
  if (sqrtDisc * sqrtDisc !== disc) {
    return { ...empty, reason: "DISCRIMINANT_NOT_SQUARE", sqrtR, disc, sqrtDisc };
  }
  if ((sqrtDisc - sqrtR) % 2n !== 0n) {
    return { ...empty, reason: "PARITY", sqrtR, disc, sqrtDisc };
  }
  const p = (sqrtDisc - sqrtR) / 2n;
  const q = (sqrtDisc + sqrtR) / 2n;
  if (p <= 1n || q <= 1n || p === q) {
    return { ...empty, reason: "TRIVIAL", sqrtR, disc, sqrtDisc, p, q };
  }
  const product = p * q;
  if (product !== N) {
    return { ...empty, reason: "PRODUCT_MISMATCH", sqrtR, disc, sqrtDisc, p, q, product };
  }
  return { ok: true, reason: "PRODUCT_MATCH", sqrtR, disc, sqrtDisc, p, q, product };
}

export function trialDivide(N: bigint, budget = 200_000) {
  if (N < 2n) return { factor: null as bigint | null, tested: 0, stopped: "EMPTY" as const };
  if (N.toString(2).length > 40) return { factor: null, tested: 0, stopped: "OVER_40_BITS" as const };
  if (N % 2n === 0n) return { factor: 2n, tested: 1, stopped: "FOUND" as const };
  let tested = 1;
  const limit = isqrt(N);
  for (let d = 3n; d <= limit; d += 2n) {
    tested += 1;
    if (tested > budget) return { factor: null, tested: budget, stopped: "BUDGET" as const };
    if (N % d === 0n) return { factor: d, tested, stopped: "FOUND" as const };
  }
  return { factor: null, tested, stopped: "NO_FACTOR" as const };
}

export function boundedPrime(n: bigint): "PRIME_BOUNDED" | "COMPOSITE" | "UNCLASSIFIED" {
  if (n < 2n) return "COMPOSITE";
  if (n.toString(2).length > 64) return "UNCLASSIFIED";
  if (n % 2n === 0n) return n === 2n ? "PRIME_BOUNDED" : "COMPOSITE";
  const limit = isqrt(n);
  for (let d = 3n; d <= limit; d += 2n) {
    if (n % d === 0n) return "COMPOSITE";
  }
  return "PRIME_BOUNDED";
}

export function recurrence(x0 = 1_048_576n, A = 65_537n, steps = 42) {
  const states = [x0];
  const remainders: bigint[] = [];
  let x = x0;
  for (let i = 0; i < steps; i++) {
    const num = x + A;
    const next = num / 256n;
    remainders.push(num - next * 256n);
    states.push(next);
    x = next;
  }
  return { states, remainders };
}

export function taylorGreen(U0: number, nu: number, t: number) {
  const U = U0 * Math.exp(-2 * nu * t);
  const E = (U * U) / 4;
  const Z = (U * U) / 2;
  return { U, E, Z, decay: -2 * nu * Z, diss: 2 * nu * Z };
}

export function wilson(successes: number, trials: number, z = 1.959963984540054) {
  if (!Number.isInteger(successes) || !Number.isInteger(trials) || trials <= 0 || successes < 0 || successes > trials) {
    return null;
  }
  const ph = successes / trials;
  const z2 = z * z;
  const den = 1 + z2 / trials;
  const center = (ph + z2 / (2 * trials)) / den;
  const margin = (z * Math.sqrt((ph * (1 - ph)) / trials + z2 / (4 * trials * trials))) / den;
  return { lo: center - margin, hi: center + margin };
}

export function gateGcode(src: string) {
  const lines = src.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const issues: string[] = [];
  let motions = 0;
  if (!lines.length) issues.push("EMPTY");
  for (const line of lines) {
    if (line.startsWith(";") || line.startsWith("(")) continue;
    if (!/^[GM]\d+/i.test(line)) {
      if (!issues.includes("NOT_MOTION")) issues.push("NOT_MOTION");
      continue;
    }
    motions += 1;
    for (const axis of ["X", "Y", "Z"] as const) {
      const hit = line.match(new RegExp(axis + "(-?\\d+(?:\\.\\d+)?)", "i"));
      if (hit && Math.abs(Number(hit[1])) > 1000 && !issues.includes("TRAVEL_OVER_1000")) {
        issues.push("TRAVEL_OVER_1000");
      }
    }
  }
  if (lines.length && motions === 0) issues.push("NO_MOTION");
  return {
    passed: issues.length === 0 && motions > 0,
    issues,
    motions,
    lineCount: lines.length,
    canonical: lines.join("\n"),
  };
}

export async function sha256Hex(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function canon(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map((item) => canon(item)).join(",")}]`;
  const record = value as Record<string, unknown>;
  return `{${Object.keys(record)
    .sort()
    .map((key) => `${JSON.stringify(key)}:${canon(record[key])}`)
    .join(",")}}`;
}
