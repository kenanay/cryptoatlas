export interface EuclideanStep {
  a: number;
  b: number;
  q: number;
  r: number;
}

export interface ExtendedGcdResult {
  gcd: number;
  x: number;
  y: number;
  steps: EuclideanStep[];
}

export function mod(a: number, n: number): number {
  if (n <= 0) throw new Error('Modulus must be positive');
  return ((a % n) + n) % n;
}

export function modPow(base: number, exp: number, modulus: number): number {
  if (modulus <= 0) throw new Error('Modulus must be positive');
  if (modulus === 1) return 0;
  let result = 1n;
  let b = BigInt(mod(base, modulus));
  let e = BigInt(Math.max(0, Math.floor(exp)));
  const m = BigInt(modulus);
  while (e > 0n) {
    if (e & 1n) {
      result = (result * b) % m;
    }
    e >>= 1n;
    b = (b * b) % m;
  }
  return Number(result);
}

export function extendedGcd(aInput: number, bInput: number): ExtendedGcdResult {
  let a = Math.abs(Math.floor(aInput));
  let b = Math.abs(Math.floor(bInput));
  const steps: EuclideanStep[] = [];

  let oldR = a;
  let r = b;
  let oldS = 1;
  let s = 0;
  let oldT = 0;
  let t = 1;

  while (r !== 0) {
    const q = Math.floor(oldR / r);
    const nextR = oldR - q * r;
    steps.push({ a: oldR, b: r, q, r: nextR });
    [oldR, r] = [r, nextR];
    [oldS, s] = [s, oldS - q * s];
    [oldT, t] = [t, oldT - q * t];
  }

  return { gcd: oldR, x: oldS, y: oldT, steps };
}

export function modInverse(a: number, n: number): number | null {
  if (n <= 1) return null;
  const { gcd, x } = extendedGcd(mod(a, n), n);
  if (gcd !== 1) return null;
  return mod(x, n);
}

export function isPrime(n: number): boolean {
  if (n < 2) return false;
  if (n === 2 || n === 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

// Toy Elliptic Curve over F_p: y^2 ≡ x^3 + a*x + b (mod p)
export type ECPoint = { x: number; y: number } | null; // null = Point at Infinity (O)

export function isCurveValid(a: number, b: number, p: number): boolean {
  if (!isPrime(p) || p <= 3) return false;
  const disc = mod(4 * a * a * a + 27 * b * b, p);
  return disc !== 0;
}

export function ecCurvePoints(a: number, b: number, p: number): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  for (let x = 0; x < p; x++) {
    const rhs = mod(x * x * x + a * x + b, p);
    for (let y = 0; y < p; y++) {
      if (mod(y * y, p) === rhs) {
        points.push({ x, y });
      }
    }
  }
  return points;
}

export function ecAdd(P: ECPoint, Q: ECPoint, a: number, p: number): ECPoint {
  if (!P) return Q;
  if (!Q) return P;
  if (P.x === Q.x && mod(P.y + Q.y, p) === 0) return null; // P + (-P) = O

  let lambda: number;
  if (P.x === Q.x && P.y === Q.y) {
    const denom = modInverse(mod(2 * P.y, p), p);
    if (denom === null) return null;
    lambda = mod((3 * P.x * P.x + a) * denom, p);
  } else {
    const denom = modInverse(mod(Q.x - P.x, p), p);
    if (denom === null) return null;
    lambda = mod((Q.y - P.y) * denom, p);
  }

  const xr = mod(lambda * lambda - P.x - Q.x, p);
  const yr = mod(lambda * (P.x - xr) - P.y, p);
  return { x: xr, y: yr };
}

export function ecMultiply(k: number, P: ECPoint, a: number, p: number): { result: ECPoint; trace: ECPoint[] } {
  const trace: ECPoint[] = [];
  if (!P || k <= 0) return { result: null, trace };
  let acc: ECPoint = null;
  for (let i = 1; i <= k; i++) {
    acc = ecAdd(acc, P, a, p);
    trace.push(acc);
  }
  return { result: acc, trace };
}

// Entropy & Probability
export interface EntropyStats {
  length: number;
  uniqueSymbols: number;
  shannonBitsPerSymbol: number;
  minEntropyBitsPerSymbol: number;
  totalShannonBits: number;
  maxProb: number;
  distribution: { symbol: string; count: number; prob: number }[];
}

export function computeEntropy(input: string): EntropyStats {
  const chars = Array.from(input);
  const length = chars.length;
  if (length === 0) {
    return {
      length: 0,
      uniqueSymbols: 0,
      shannonBitsPerSymbol: 0,
      minEntropyBitsPerSymbol: 0,
      totalShannonBits: 0,
      maxProb: 0,
      distribution: [],
    };
  }
  const counts = new Map<string, number>();
  for (const ch of chars) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  const distribution = Array.from(counts.entries())
    .map(([symbol, count]) => ({ symbol, count, prob: count / length }))
    .sort((a, b) => b.count - a.count);

  let h = 0;
  let maxProb = 0;
  for (const item of distribution) {
    h -= item.prob * Math.log2(item.prob);
    if (item.prob > maxProb) maxProb = item.prob;
  }
  const hMin = maxProb > 0 ? -Math.log2(maxProb) : 0;

  return {
    length,
    uniqueSymbols: distribution.length,
    shannonBitsPerSymbol: h,
    minEntropyBitsPerSymbol: hMin,
    totalShannonBits: h * length,
    maxProb,
    distribution,
  };
}

export function birthdayExactProbability(bits: number, queries: number): number {
  const space = Math.pow(2, bits);
  if (queries <= 1) return 0;
  if (queries > space) return 1;
  let noCollision = 1;
  for (let i = 0; i < queries; i++) {
    noCollision *= 1 - i / space;
    if (noCollision < 1e-15) return 1;
  }
  return 1 - noCollision;
}

export function birthdayApproxProbability(bits: number, queries: number): number {
  if (queries <= 1) return 0;
  const exponent = -(queries * (queries - 1)) / Math.pow(2, bits + 1);
  return 1 - Math.exp(exponent);
}

// Deterministic Mulberry32 PRNG — FOR REPRODUCIBLE EDUCATION SIMULATIONS ONLY (NEVER CRYPTO!)
export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function birthdayMonteCarlo(
  bits: number,
  queries: number,
  trials: number,
  seed: number
): { empirical: number; exact: number; approx: number; hits: number; trials: number } {
  const rng = createSeededRng(seed);
  const space = Math.pow(2, bits);
  let hits = 0;
  const safeTrials = Math.min(Math.max(100, trials), 20000);
  for (let t = 0; t < safeTrials; t++) {
    const seen = new Set<number>();
    let collided = false;
    for (let i = 0; i < queries; i++) {
      const val = Math.floor(rng() * space);
      if (seen.has(val)) {
        collided = true;
        break;
      }
      seen.add(val);
    }
    if (collided) hits++;
  }
  return {
    empirical: hits / safeTrials,
    exact: birthdayExactProbability(bits, queries),
    approx: birthdayApproxProbability(bits, queries),
    hits,
    trials: safeTrials,
  };
}

// Classical Ciphers (Educational Only)
export function caesarCipher(text: string, shift: number): string {
  const s = mod(shift, 26);
  return text.replace(/[A-Za-z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(base + ((ch.charCodeAt(0) - base + s) % 26));
  });
}

export function vigenereCipher(text: string, key: string, decrypt = false): string {
  const cleanKey = key.toUpperCase().replace(/[^A-Z]/g, '');
  if (!cleanKey) return text;
  let ki = 0;
  return text.replace(/[A-Za-z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    const shift = cleanKey.charCodeAt(ki % cleanKey.length) - 65;
    ki++;
    const delta = decrypt ? -shift : shift;
    return String.fromCharCode(base + mod(ch.charCodeAt(0) - base + delta, 26));
  });
}

export function letterFrequencies(text: string): { letter: string; count: number; pct: number }[] {
  const upper = text.toUpperCase().replace(/[^A-Z]/g, '');
  const total = upper.length || 1;
  const counts = new Array<number>(26).fill(0);
  for (let i = 0; i < upper.length; i++) {
    counts[upper.charCodeAt(i) - 65]++;
  }
  return counts.map((count, idx) => ({
    letter: String.fromCharCode(65 + idx),
    count,
    pct: (count / total) * 100,
  }));
}

export function hexToBitArray(hex: string): number[] {
  const bits: number[] = [];
  for (let i = 0; i < hex.length; i++) {
    const nibble = parseInt(hex[i], 16);
    if (Number.isNaN(nibble)) continue;
    bits.push((nibble >> 3) & 1, (nibble >> 2) & 1, (nibble >> 1) & 1, nibble & 1);
  }
  return bits;
}

export function hammingDistanceHex(hexA: string, hexB: string): { diffBits: number; totalBits: number; pct: number; bitDiffs: boolean[] } {
  const bitsA = hexToBitArray(hexA);
  const bitsB = hexToBitArray(hexB);
  const totalBits = Math.min(bitsA.length, bitsB.length);
  let diffBits = 0;
  const bitDiffs: boolean[] = [];
  for (let i = 0; i < totalBits; i++) {
    const isDiff = bitsA[i] !== bitsB[i];
    if (isDiff) diffBits++;
    bitDiffs.push(isDiff);
  }
  return {
    diffBits,
    totalBits,
    pct: totalBits > 0 ? (diffBits / totalBits) * 100 : 0,
    bitDiffs,
  };
}
