// Real audited cryptographic primitives via Web Crypto API (S3 Fidelity)
// Never persists keys to localStorage or telemetry.

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function hexToBytes(hex: string): Uint8Array {
  const clean = hex.replace(/[^0-9a-fA-F]/g, '');
  const len = Math.floor(clean.length / 2);
  const out = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export async function sha256Hex(message: string): Promise<string> {
  const data = encoder.encode(message);
  const digest = await globalThis.crypto.subtle.digest('SHA-256', data);
  return bytesToHex(new Uint8Array(digest));
}

export interface AesGcmBundle {
  keyHex: string;
  ivHex: string;
  ciphertextHex: string;
  aad: string;
}

export async function aesGcmEncryptDemo(plaintext: string, aad: string): Promise<AesGcmBundle> {
  const key = await globalThis.crypto.subtle.generateKey(
    { name: 'AES-GCM', length: 256 },
    true,
    ['encrypt', 'decrypt']
  );
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12)); // 96-bit nonce
  const ctBuf = await globalThis.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, additionalData: encoder.encode(aad) },
    key,
    encoder.encode(plaintext)
  );
  const rawKey = new Uint8Array(await globalThis.crypto.subtle.exportKey('raw', key));
  return {
    keyHex: bytesToHex(rawKey),
    ivHex: bytesToHex(iv),
    ciphertextHex: bytesToHex(new Uint8Array(ctBuf)),
    aad,
  };
}

export async function aesGcmDecryptDemo(bundle: AesGcmBundle): Promise<{ ok: boolean; plaintext?: string; error?: string }> {
  try {
    const rawKey = hexToBytes(bundle.keyHex);
    const iv = hexToBytes(bundle.ivHex);
    const ct = hexToBytes(bundle.ciphertextHex);
    const key = await globalThis.crypto.subtle.importKey(
      'raw',
      rawKey.buffer as ArrayBuffer,
      { name: 'AES-GCM' },
      false,
      ['decrypt']
    );
    const ptBuf = await globalThis.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv.buffer as ArrayBuffer, additionalData: encoder.encode(bundle.aad) },
      key,
      ct.buffer as ArrayBuffer
    );
    return { ok: true, plaintext: decoder.decode(ptBuf) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'AEAD authentication tag verification failed',
    };
  }
}

export interface EcdsaDemoResult {
  publicKeyJwk: JsonWebKey;
  signatureHex: string;
  verifiedOriginal: boolean;
  verifiedTampered: boolean;
}

export async function ecdsaSignAndVerifyDemo(message: string, tamperedMessage: string): Promise<EcdsaDemoResult> {
  const keyPair = await globalThis.crypto.subtle.generateKey(
    { name: 'ECDSA', namedCurve: 'P-256' },
    true,
    ['sign', 'verify']
  );
  const sigBuf = await globalThis.crypto.subtle.sign(
    { name: 'ECDSA', hash: 'SHA-256' },
    keyPair.privateKey,
    encoder.encode(message)
  );
  const verifiedOriginal = await globalThis.crypto.subtle.verify(
    { name: 'ECDSA', hash: 'SHA-256' },
    keyPair.publicKey,
    sigBuf,
    encoder.encode(message)
  );
  const verifiedTampered = await globalThis.crypto.subtle.verify(
    { name: 'ECDSA', hash: 'SHA-256' },
    keyPair.publicKey,
    sigBuf,
    encoder.encode(tamperedMessage)
  );
  const publicKeyJwk = await globalThis.crypto.subtle.exportKey('jwk', keyPair.publicKey);
  return {
    publicKeyJwk,
    signatureHex: bytesToHex(new Uint8Array(sigBuf)),
    verifiedOriginal,
    verifiedTampered,
  };
}

// Merkle Tree with explicit domain separation (0x00 leaf / 0x01 internal)
export interface MerkleProofStep {
  siblingHash: string;
  position: 'left' | 'right';
}

export interface MerkleTreeResult {
  leaves: string[];
  levels: string[][]; // levels[0] = leaf hashes, levels[last] = [root]
  root: string;
}

export async function hashLeaf(data: string): Promise<string> {
  return sha256Hex(`00:${data}`);
}

export async function hashInternal(left: string, right: string): Promise<string> {
  return sha256Hex(`01:${left}:${right}`);
}

export async function buildMerkleTree(leaves: string[]): Promise<MerkleTreeResult> {
  if (leaves.length === 0) {
    const emptyRoot = await sha256Hex('empty');
    return { leaves: [], levels: [[emptyRoot]], root: emptyRoot };
  }
  const leafHashes = await Promise.all(leaves.map((l) => hashLeaf(l)));
  const levels: string[][] = [leafHashes];
  let current = leafHashes;

  while (current.length > 1) {
    const next: string[] = [];
    for (let i = 0; i < current.length; i += 2) {
      const left = current[i];
      const right = i + 1 < current.length ? current[i + 1] : current[i];
      next.push(await hashInternal(left, right));
    }
    levels.push(next);
    current = next;
  }

  return {
    leaves,
    levels,
    root: current[0],
  };
}

export function getMerkleProof(levels: string[][], leafIndex: number): MerkleProofStep[] {
  const proof: MerkleProofStep[] = [];
  let idx = leafIndex;
  for (let level = 0; level < levels.length - 1; level++) {
    const row = levels[level];
    const isRight = idx % 2 === 1;
    const siblingIdx = isRight ? idx - 1 : idx + 1;
    const siblingHash = siblingIdx < row.length ? row[siblingIdx] : row[idx];
    proof.push({
      siblingHash,
      position: isRight ? 'left' : 'right',
    });
    idx = Math.floor(idx / 2);
  }
  return proof;
}

export async function verifyMerkleProof(
  leafData: string,
  proof: MerkleProofStep[],
  expectedRoot: string
): Promise<{ valid: boolean; computedRoot: string }> {
  let current = await hashLeaf(leafData);
  for (const step of proof) {
    current =
      step.position === 'left'
        ? await hashInternal(step.siblingHash, current)
        : await hashInternal(current, step.siblingHash);
  }
  return { valid: current === expectedRoot, computedRoot: current };
}
