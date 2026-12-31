// Educational simulation engines for SIM-06 (AES Round & ECB vs GCM),
// SIM-07 (RFC 8439 ChaCha20 Quarter-Round), SIM-18 (Blockchain Hash Chain & PoW),
// and SIM-22 (Password KDF & Brute-Force Cost Calculator).
// NOTE: Hand-written AES/ChaCha steps here are STRICTLY for educational visualization (S2).

import { sha256Hex } from './cryptoEngine';
import { mod, modInverse, isPrime } from './mathEngine';

// --- SIM-03: Prime Factorization, Finite Field F_p, and Chinese Remainder Theorem (CRT) ---
export function primeFactorize(nInput: number): number[] {
  let n = Math.abs(Math.floor(nInput));
  if (n < 2) return [];
  const factors: number[] = [];
  while (n % 2 === 0) {
    factors.push(2);
    n /= 2;
  }
  for (let d = 3; d * d <= n; d += 2) {
    while (n % d === 0) {
      factors.push(d);
      n /= d;
    }
  }
  if (n > 1) factors.push(n);
  return factors;
}

export interface CrtResult {
  ok: boolean;
  x?: number;
  modulus?: number;
  error?: string;
}

export function solveCrt(remainders: number[], moduli: number[]): CrtResult {
  if (remainders.length !== moduli.length || moduli.length < 2) {
    return { ok: false, error: 'At least 2 congruences required' };
  }
  const M = moduli.reduce((acc, m) => acc * m, 1);
  let sum = 0;
  for (let i = 0; i < moduli.length; i++) {
    const mi = moduli[i];
    if (mi <= 1) return { ok: false, error: 'All moduli must be > 1' };
    const Mi = M / mi;
    const yi = modInverse(Mi, mi);
    if (yi === null) {
      return { ok: false, error: `Moduli are not pairwise coprime (conflict with ${mi})` };
    }
    sum += mod(remainders[i], mi) * Mi * yi;
  }
  return { ok: true, x: mod(sum, M), modulus: M };
}

export function finiteFieldTable(p: number): { valid: boolean; add: number[][]; mul: number[][] } {
  if (!isPrime(p) || p > 13) return { valid: false, add: [], mul: [] };
  const add: number[][] = [];
  const mul: number[][] = [];
  for (let i = 0; i < p; i++) {
    const addRow: number[] = [];
    const mulRow: number[] = [];
    for (let j = 0; j < p; j++) {
      addRow.push((i + j) % p);
      mulRow.push((i * j) % p);
    }
    add.push(addRow);
    mul.push(mulRow);
  }
  return { valid: true, add, mul };
}

// --- SIM-06: Educational AES 4x4 State Transformations (FIPS 197 S-Box) ---
const AES_SBOX: number[] = [
  0x63,0x7c,0x77,0x7b,0xf2,0x6b,0x6f,0xc5,0x30,0x01,0x67,0x2b,0xfe,0xd7,0xab,0x76,
  0xca,0x82,0xc9,0x7d,0xfa,0x59,0x47,0xf0,0xad,0xd4,0xa2,0xaf,0x9c,0xa4,0x72,0xc0,
  0xb7,0xfd,0x93,0x26,0x36,0x3f,0xf7,0xcc,0x34,0xa5,0xe5,0xf1,0x71,0xd8,0x31,0x15,
  0x04,0xc7,0x23,0xc3,0x18,0x96,0x05,0x9a,0x07,0x12,0x80,0xe2,0xeb,0x27,0xb2,0x75,
  0x09,0x83,0x2c,0x1a,0x1b,0x6e,0x5a,0xa0,0x52,0x3b,0xd6,0xb3,0x29,0xe3,0x2f,0x84,
  0x53,0xd1,0x00,0xed,0x20,0xfc,0xb1,0x5b,0x6a,0xcb,0xbe,0x39,0x4a,0x4c,0x58,0xcf,
  0xd0,0xef,0xaa,0xfb,0x43,0x4d,0x33,0x85,0x45,0xf9,0x02,0x7f,0x50,0x3c,0x9f,0xa8,
  0x51,0xa3,0x40,0x8f,0x92,0x9d,0x38,0xf5,0xbc,0xb6,0xda,0x21,0x10,0xff,0xf3,0xd2,
  0xcd,0x0c,0x13,0xec,0x5f,0x97,0x44,0x17,0xc4,0xa7,0x7e,0x3d,0x64,0x5d,0x19,0x73,
  0x60,0x81,0x4f,0xdc,0x22,0x2a,0x90,0x88,0x46,0xee,0xb8,0x14,0xde,0x5e,0x0b,0xdb,
  0xe0,0x32,0x3a,0x0a,0x49,0x06,0x24,0x5c,0xc2,0xd3,0xac,0x62,0x91,0x95,0xe4,0x79,
  0xe7,0xc8,0x37,0x6d,0x8d,0xd5,0x4e,0xa9,0x6c,0x56,0xf4,0xea,0x65,0x7a,0xae,0x08,
  0xba,0x78,0x25,0x2e,0x1c,0xa6,0xb4,0xc6,0xe8,0xdd,0x74,0x1f,0x4b,0xbd,0x8b,0x8a,
  0x70,0x3e,0xb5,0x66,0x48,0x03,0xf6,0x0e,0x61,0x35,0x57,0xb9,0x86,0xc1,0x1d,0x9e,
  0xe1,0xf8,0x98,0x11,0x69,0xd9,0x8e,0x94,0x9b,0x1e,0x87,0xe9,0xce,0x55,0x28,0xdf,
  0x8c,0xa1,0x89,0x0d,0xbf,0xe6,0x42,0x68,0x41,0x99,0x2d,0x0f,0xb0,0x54,0xbb,0x16,
];

function gfMul(a: number, b: number): number {
  let p = 0;
  let aa = a;
  let bb = b;
  for (let i = 0; i < 8; i++) {
    if (bb & 1) p ^= aa;
    const hi = aa & 0x80;
    aa = (aa << 1) & 0xff;
    if (hi) aa ^= 0x1b;
    bb >>= 1;
  }
  return p;
}

export interface AesRoundSnapshot {
  initial: number[]; // 16 bytes (row-major for display)
  subBytes: number[];
  shiftRows: number[];
  mixColumns: number[];
  addRoundKey: number[];
}

export function aesSingleRoundDemo(plaintext16: string, roundKey16: string): AesRoundSnapshot {
  const toBytes16 = (s: string) => {
    const out = new Array<number>(16).fill(0x20);
    for (let i = 0; i < Math.min(16, s.length); i++) out[i] = s.charCodeAt(i) & 0xff;
    return out;
  };
  const initial = toBytes16(plaintext16);
  const rkey = toBytes16(roundKey16);

  const subBytes = initial.map((b) => AES_SBOX[b]);

  // Row-major 4x4 ShiftRows
  const shiftRows = [...subBytes];
  for (let r = 1; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      shiftRows[r * 4 + c] = subBytes[r * 4 + ((c + r) % 4)];
    }
  }

  // MixColumns on 4 columns
  const mixColumns = new Array<number>(16).fill(0);
  for (let c = 0; c < 4; c++) {
    const s0 = shiftRows[0 * 4 + c];
    const s1 = shiftRows[1 * 4 + c];
    const s2 = shiftRows[2 * 4 + c];
    const s3 = shiftRows[3 * 4 + c];
    mixColumns[0 * 4 + c] = gfMul(2, s0) ^ gfMul(3, s1) ^ s2 ^ s3;
    mixColumns[1 * 4 + c] = s0 ^ gfMul(2, s1) ^ gfMul(3, s2) ^ s3;
    mixColumns[2 * 4 + c] = s0 ^ s1 ^ gfMul(2, s2) ^ gfMul(3, s3);
    mixColumns[3 * 4 + c] = gfMul(3, s0) ^ s1 ^ s2 ^ gfMul(2, s3);
  }

  const addRoundKey = mixColumns.map((b, i) => b ^ rkey[i]);

  return { initial, subBytes, shiftRows, mixColumns, addRoundKey };
}

// --- SIM-07: RFC 8439 §2.1.1 ChaCha20 Quarter-Round (Exact) ---
function rotl32(v: number, n: number): number {
  return ((v << n) | (v >>> (32 - n))) >>> 0;
}

export interface ChaChaQuarterStep {
  op: string;
  a: number;
  b: number;
  c: number;
  d: number;
}

export function chacha20QuarterRound(
  a0: number,
  b0: number,
  c0: number,
  d0: number
): { a: number; b: number; c: number; d: number; steps: ChaChaQuarterStep[] } {
  let a = a0 >>> 0;
  let b = b0 >>> 0;
  let c = c0 >>> 0;
  let d = d0 >>> 0;
  const steps: ChaChaQuarterStep[] = [{ op: 'Initial', a, b, c, d }];

  a = (a + b) >>> 0; d = rotl32((d ^ a) >>> 0, 16);
  steps.push({ op: 'a += b; d ^= a; d <<<= 16', a, b, c, d });

  c = (c + d) >>> 0; b = rotl32((b ^ c) >>> 0, 12);
  steps.push({ op: 'c += d; b ^= c; b <<<= 12', a, b, c, d });

  a = (a + b) >>> 0; d = rotl32((d ^ a) >>> 0, 8);
  steps.push({ op: 'a += b; d ^= a; d <<<= 8', a, b, c, d });

  c = (c + d) >>> 0; b = rotl32((b ^ c) >>> 0, 7);
  steps.push({ op: 'c += d; b ^= c; b <<<= 7', a, b, c, d });

  return { a, b, c, d, steps };
}

export function toHex32(n: number): string {
  return '0x' + (n >>> 0).toString(16).padStart(8, '0');
}

// --- SIM-18: Synthetic Blockchain Hash Chain & Proof-of-Work ---
export interface SimBlock {
  index: number;
  data: string;
  prevHash: string;
  nonce: number;
  hash: string;
}

export async function computeBlockHash(index: number, prevHash: string, data: string, nonce: number): Promise<string> {
  return sha256Hex(`${index}|${prevHash}|${data}|${nonce}`);
}

export async function mineBlock(
  index: number,
  prevHash: string,
  data: string,
  prefix = '00',
  maxIters = 10000
): Promise<SimBlock> {
  for (let nonce = 0; nonce < maxIters; nonce++) {
    const hash = await computeBlockHash(index, prevHash, data, nonce);
    if (hash.startsWith(prefix)) {
      return { index, data, prevHash, nonce, hash };
    }
  }
  const fallbackHash = await computeBlockHash(index, prevHash, data, 0);
  return { index, data, prevHash, nonce: 0, hash: fallbackHash };
}

// --- SIM-22: Password KDF & Keyspace Brute-Force Cost Model ---
export interface KdfCostEstimate {
  algorithm: string;
  guessesPerSecGpu: number;
  secondsToExhaust: number;
  humanReadable: string;
  memoryHard: boolean;
}

export function formatDuration(seconds: number, lang: 'tr' | 'en'): string {
  if (!Number.isFinite(seconds) || seconds > 1e18) {
    return lang === 'tr' ? '> Evrenin yaşı (10¹⁰+ yıl)' : '> Age of Universe (10¹⁰+ yrs)';
  }
  if (seconds < 1) return lang === 'tr' ? '< 1 saniye (ANINDA KIRILIR)' : '< 1 second (INSTANT)';
  if (seconds < 60) return `${seconds.toFixed(1)} ${lang === 'tr' ? 'saniye' : 'sec'}`;
  if (seconds < 3600) return `${(seconds / 60).toFixed(1)} ${lang === 'tr' ? 'dakika' : 'min'}`;
  if (seconds < 86400) return `${(seconds / 3600).toFixed(1)} ${lang === 'tr' ? 'saat' : 'hrs'}`;
  if (seconds < 86400 * 365) return `${(seconds / 86400).toFixed(1)} ${lang === 'tr' ? 'gün' : 'days'}`;
  const years = seconds / (86400 * 365);
  if (years > 1e9) return `${years.toExponential(1)} ${lang === 'tr' ? 'yıl' : 'yrs'}`;
  return `${Math.round(years).toLocaleString()} ${lang === 'tr' ? 'yıl' : 'yrs'}`;
}

export function estimateKdfCosts(entropyBits: number, lang: 'tr' | 'en'): KdfCostEstimate[] {
  const space = Math.pow(2, entropyBits);
  // Illustrative single high-end GPU rig order-of-magnitude rates
  const models = [
    { algorithm: 'Raw SHA-256 (UNSAFE for passwords)', rate: 1e10, memoryHard: false },
    { algorithm: 'PBKDF2-HMAC-SHA256 (600,000 iters)', rate: 2e5, memoryHard: false },
    { algorithm: 'scrypt (N=2¹⁵, r=8, p=1)', rate: 5e3, memoryHard: true },
    { algorithm: 'Argon2id (64 MiB RAM, t=3, p=4)', rate: 800, memoryHard: true },
  ];
  return models.map((m) => {
    const avgSeconds = (space / 2) / m.rate;
    return {
      algorithm: m.algorithm,
      guessesPerSecGpu: m.rate,
      secondsToExhaust: avgSeconds,
      humanReadable: formatDuration(avgSeconds, lang),
      memoryHard: m.memoryHard,
    };
  });
}
