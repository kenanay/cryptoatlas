import { describe, expect, it } from 'vitest';
import { TAXONOMY_CATEGORIES } from '../src/data/taxonomy';
import { TIMELINE_EVENTS } from '../src/data/timeline';
import { GLOSSARY_TERMS } from '../src/data/glossary';
import { STANDARDS_REGISTRY } from '../src/data/standards';
import { BILINGUAL_LESSONS } from '../src/data/lessons';
import { UI_TEXT } from '../src/i18n/translations';
import {
  aesSingleRoundDemo,
  chacha20QuarterRound,
  mineBlock,
  estimateKdfCosts,
  primeFactorize,
  solveCrt,
  finiteFieldTable,
} from '../src/engine/advancedSimEngine';
import {
  mod,
  modInverse,
  modPow,
  ecCurvePoints,
  ecMultiply,
  computeEntropy,
  birthdayExactProbability,
  birthdayMonteCarlo,
  caesarCipher,
  hammingDistanceHex,
} from '../src/engine/mathEngine';
import {
  sha256Hex,
  aesGcmEncryptDemo,
  aesGcmDecryptDemo,
  ecdsaSignAndVerifyDemo,
  buildMerkleTree,
  getMerkleProof,
  verifyMerkleProof,
} from '../src/engine/cryptoEngine';

describe('GATE-01: Taxonomy & Data Integrity', () => {
  it('contains all 24 unique CRY categories with unique UUIDs', () => {
    expect(TAXONOMY_CATEGORIES.length).toBe(24);
    const codes = new Set(TAXONOMY_CATEGORIES.map((c) => c.code));
    const uuids = new Set(TAXONOMY_CATEGORIES.map((c) => c.uuid));
    expect(codes.size).toBe(24);
    expect(uuids.size).toBe(24);
  });

  it('has at least 15 verified standards records', () => {
    expect(STANDARDS_REGISTRY.length).toBeGreaterThanOrEqual(15);
  });

  it('meets MVP targets: >= 30 glossary terms and >= 20 bilingual lessons', () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(30);
    expect(BILINGUAL_LESSONS.length).toBeGreaterThanOrEqual(20);
    for (const l of BILINGUAL_LESSONS) {
      expect(l.title.tr.trim().length).toBeGreaterThan(0);
      expect(l.title.en.trim().length).toBeGreaterThan(0);
      expect(l.progressiveHints.length).toBeGreaterThan(0);
    }
  });
});

describe('GATE-02 & GATE-09: Bilingual TR/EN Coverage & Mandatory Footer', () => {
  it('includes mandatory Turkish and English attribution and disclaimer strings', () => {
    expect(UI_TEXT.disclaimer.tr).toBe('Bu bilgiler tamamen eğitim amaçlıdır.');
    expect(UI_TEXT.disclaimer.en).toBe('This information is for educational purposes only.');
    expect(UI_TEXT.developer.tr).toBe('Geliştirici: Kenan AY');
    expect(UI_TEXT.developer.en).toBe('Developer: Kenan AY');
  });

  it('has non-empty TR and EN text across taxonomy, timeline, glossary, and standards', () => {
    for (const c of TAXONOMY_CATEGORIES) {
      expect(c.title.tr.trim().length).toBeGreaterThan(0);
      expect(c.title.en.trim().length).toBeGreaterThan(0);
    }
    for (const e of TIMELINE_EVENTS) {
      expect(e.title.tr.trim().length).toBeGreaterThan(0);
      expect(e.title.en.trim().length).toBeGreaterThan(0);
    }
    for (const g of GLOSSARY_TERMS) {
      expect(g.term.tr.trim().length).toBeGreaterThan(0);
      expect(g.term.en.trim().length).toBeGreaterThan(0);
    }
    for (const s of STANDARDS_REGISTRY) {
      expect(s.title.tr.trim().length).toBeGreaterThan(0);
      expect(s.title.en.trim().length).toBeGreaterThan(0);
    }
  });
});

describe('GATE-03: Official Test Vectors & Negative Security Tests', () => {
  it('matches NIST FIPS 180-4 SHA-256("abc") test vector exactly', async () => {
    const digest = await sha256Hex('abc');
    expect(digest).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('AES-256-GCM decrypts valid ciphertext and REJECTS tampered ciphertext', async () => {
    const bundle = await aesGcmEncryptDemo('CryptoAtlas secret', 'aad:v1');
    const ok = await aesGcmDecryptDemo(bundle);
    expect(ok.ok).toBe(true);
    expect(ok.plaintext).toBe('CryptoAtlas secret');

    const flipped = bundle.ciphertextHex[0] === '0' ? '1' : '0';
    const tampered = await aesGcmDecryptDemo({
      ...bundle,
      ciphertextHex: flipped + bundle.ciphertextHex.slice(1),
    });
    expect(tampered.ok).toBe(false);
  });

  it('ECDSA P-256 verifies original message and REJECTS tampered message', async () => {
    const res = await ecdsaSignAndVerifyDemo('Original message', 'Tampered message');
    expect(res.verifiedOriginal).toBe(true);
    expect(res.verifiedTampered).toBe(false);
  });

  it('Merkle tree verifies authentic leaf proof and REJECTS tampered leaf', async () => {
    const leaves = ['tx1', 'tx2', 'tx3', 'tx4'];
    const tree = await buildMerkleTree(leaves);
    const proof = getMerkleProof(tree.levels, 1);

    const valid = await verifyMerkleProof('tx2', proof, tree.root);
    expect(valid.valid).toBe(true);

    const invalid = await verifyMerkleProof('tx2-tampered', proof, tree.root);
    expect(invalid.valid).toBe(false);
  });
});

describe('GATE-04 & GATE-05: Deterministic Simulations & Mathematical Accuracy', () => {
  it('computes modular arithmetic, inverse, and exponentiation accurately', () => {
    expect(mod(17, 5)).toBe(2);
    expect(mod(-3, 11)).toBe(8);
    expect(modInverse(3, 11)).toBe(4);
    expect(modInverse(4, 8)).toBeNull();
    expect(modPow(5, 6, 23)).toBe(8);
  });

  it('computes elliptic curve points and scalar multiplication over F_17', () => {
    const pts = ecCurvePoints(2, 2, 17);
    expect(pts.length).toBe(18);
    const { result } = ecMultiply(2, { x: 5, y: 1 }, 2, 17);
    expect(result).toEqual({ x: 6, y: 3 });
  });

  it('reproduces identical seeded birthday Monte Carlo results', () => {
    const run1 = birthdayMonteCarlo(8, 20, 1000, 42);
    const run2 = birthdayMonteCarlo(8, 20, 1000, 42);
    expect(run1).toEqual(run2);
    expect(birthdayExactProbability(8, 20)).toBeCloseTo(0.5332, 3);
  });

  it('computes Shannon and Min-Entropy accurately', () => {
    const stats = computeEntropy('AABB');
    expect(stats.shannonBitsPerSymbol).toBeCloseTo(1.0, 5);
    expect(stats.minEntropyBitsPerSymbol).toBeCloseTo(1.0, 5);
  });

  it('computes Caesar cipher and Hamming distance accurately', () => {
    expect(caesarCipher('CRYPTO', 3)).toBe('FUBSWR');
    const hd = hammingDistanceHex('ff', '0f');
    expect(hd.diffBits).toBe(4);
    expect(hd.totalBits).toBe(8);
  });

  it('matches RFC 8439 §2.1.1 ChaCha20 quarter-round official test vector', () => {
    const qr = chacha20QuarterRound(0x11111111, 0x01020304, 0x9b8d6f43, 0x01234567);
    expect(qr.a).toBe(0xea2a92f4);
    expect(qr.b).toBe(0xcb1cf8ce);
    expect(qr.c).toBe(0x4581472e);
    expect(qr.d).toBe(0x5881c4bb);
  });

  it('runs deterministic AES round, PoW mining, and KDF cost estimation', async () => {
    const aes = aesSingleRoundDemo('CryptoAtlasLab!!', 'KenanAY-Key-2026');
    expect(aes.addRoundKey.length).toBe(16);

    const block = await mineBlock(0, '0000', 'test-block', '00');
    expect(block.hash.startsWith('00')).toBe(true);

    const costs = estimateKdfCosts(40, 'en');
    expect(costs.length).toBe(4);
    expect(costs[3].secondsToExhaust).toBeGreaterThan(costs[0].secondsToExhaust);
  });

  it('solves Prime Factorization, CRT, and Finite Field F_7 accurately', () => {
    expect(primeFactorize(221)).toEqual([13, 17]);
    const crt = solveCrt([2, 3, 2], [3, 5, 7]);
    expect(crt).toEqual({ ok: true, x: 23, modulus: 105 });
    const ff = finiteFieldTable(7);
    expect(ff.valid).toBe(true);
    expect(ff.mul[3][5]).toBe(1); // 3 * 5 = 15 ≡ 1 (mod 7)
  });
});
