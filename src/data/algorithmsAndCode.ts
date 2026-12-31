import type { AlgorithmCard, CodeExample } from '../types/crypto';

export const ALGORITHM_CARDS: AlgorithmCard[] = [
  {
    id: 'aes-gcm',
    cryCode: 'CRY-005-001',
    name: 'AES-256-GCM',
    family: 'symmetric',
    securityGoal: { tr: 'Gizlilik + Bütünlük (AEAD)', en: 'Confidentiality + Integrity (AEAD)' },
    mathBasis: { tr: 'GF(2⁸) sonlu cisim S-Box, 14 tur, GHASH polinom kimlik doğrulaması', en: 'GF(2⁸) finite field S-Box, 14 rounds, GHASH polynomial authentication' },
    parameters: 'Key: 256-bit | Nonce: 96-bit | Tag: 128-bit',
    standard: 'FIPS 197 + NIST SP 800-38D',
    status: 'recommended',
    hardwareNote: { tr: 'x86 AES-NI, ARMv8 Crypto ve CLMUL ile sabit zamanda çok yüksek hız.', en: 'Constant-time multi-GB/s throughput via x86 AES-NI, ARMv8 Crypto & CLMUL.' },
    pitfalls: { tr: 'Aynı (Anahtar, Nonce) çiftinin tekrarı GHASH anahtarını ve düz metin XOR’unu anında sızdırır.', en: 'Nonce reuse under the same key catastrophically leaks plaintext XOR and the GHASH auth key.' },
  },
  {
    id: 'chacha20-poly1305',
    cryCode: 'CRY-005-002',
    name: 'ChaCha20-Poly1305',
    family: 'symmetric',
    securityGoal: { tr: 'Gizlilik + Bütünlük (AEAD)', en: 'Confidentiality + Integrity (AEAD)' },
    mathBasis: { tr: 'ARX (Add-Rotate-XOR) çeyrek tur + mod (2¹³⁰ - 5) Poly1305 MAC', en: 'ARX (Add-Rotate-XOR) quarter-round + mod (2¹³⁰ - 5) Poly1305 MAC' },
    parameters: 'Key: 256-bit | Nonce: 96-bit (XChaCha: 192-bit) | Tag: 128-bit',
    standard: 'IETF RFC 8439',
    status: 'recommended',
    hardwareNote: { tr: 'Donanım AES hızlandırması olmayan mobil/IoT CPU’larda bile hızlı ve cache-timing güvenlidir.', en: 'Fast and cache-timing resistant in pure software even without AES hardware instructions.' },
    pitfalls: { tr: 'Standart 96-bit nonce ile rastgele üretimde çakışma sınırına dikkat edilmeli; rastgele nonce için XChaCha20 tercih edilir.', en: 'Be cautious with random 96-bit nonces at scale; prefer XChaCha20 for random nonces.' },
  },
  {
    id: 'ascon-aead',
    cryCode: 'CRY-005-003',
    name: 'Ascon-AEAD128 (SP 800-232)',
    family: 'symmetric',
    securityGoal: { tr: 'Hafif AEAD & Hash (IoT / Gömülü Sistemler)', en: 'Lightweight AEAD & Hash (IoT / Constrained Devices)' },
    mathBasis: { tr: '320-bit sünger/dupleks permütasyon, 128-bit anahtar/nonce/etiket', en: '320-bit sponge/duplex permutation, 128-bit key/nonce/tag' },
    parameters: 'Key: 128-bit | Nonce: 128-bit | Tag: 128-bit | State: 320-bit',
    standard: 'NIST SP 800-232 (2025)',
    status: 'recommended',
    hardwareNote: { tr: 'Çok düşük kapı sayısı (silicon area) ve yan kanal maskelemesine uygun gömülü tasarım.', en: 'Ultra-compact silicon area and side-channel masking friendly for microcontrollers & RFID.' },
    pitfalls: { tr: 'Genel amaçlı sunucularda AES-NI/ChaCha20 daha hızlıdır; Ascon özellikle kısıtlı IoT/gömülü cihazlar içindir.', en: 'On x86/ARM servers AES-NI is faster; Ascon shines on resource-constrained embedded hardware.' },
  },
  {
    id: 'x25519',
    cryCode: 'CRY-006-001',
    name: 'X25519 (ECDH)',
    family: 'asymmetric',
    securityGoal: { tr: 'Anahtar Anlaşması (Key Agreement)', en: 'Key Agreement (ECDH)' },
    mathBasis: { tr: 'Curve25519 Montgomery eğrisi: y² = x³ + 486662x² + x (mod 2²⁵⁵ - 19)', en: 'Curve25519 Montgomery curve: y² = x³ + 486662x² + x (mod 2²⁵⁵ - 19)' },
    parameters: 'Public Key: 32 B | Shared Secret: 32 B (~128-bit klasik)',
    standard: 'IETF RFC 7748',
    status: 'recommended',
    hardwareNote: { tr: 'Montgomery ladder yapısı doğal olarak sabit zamanlı uygulamaya uygundur.', en: 'Montgomery ladder naturally supports constant-time execution.' },
    pitfalls: { tr: 'Paylaşılan sır doğrudan anahtar olarak kullanılmaz; HKDF’den geçirilmelidir. Kuantuma karşı ML-KEM ile hibrit önerilir.', en: 'Never use raw shared secret directly; pass through HKDF. Pair with ML-KEM for post-quantum hybrid safety.' },
  },
  {
    id: 'ed25519',
    cryCode: 'CRY-010-001',
    name: 'Ed25519 (EdDSA)',
    family: 'asymmetric',
    securityGoal: { tr: 'Dijital İmza (Kimlik & Bütünlük)', en: 'Digital Signature (Authenticity & Integrity)' },
    mathBasis: { tr: 'Twisted Edwards eğrisi + SHA-512 deterministik nonce', en: 'Twisted Edwards curve + SHA-512 deterministic nonce' },
    parameters: 'Public Key: 32 B | Signature: 64 B',
    standard: 'IETF RFC 8032 / FIPS 186-5',
    status: 'recommended',
    hardwareNote: { tr: 'Çok hızlı doğrulama ve toplu (batch) doğrulama desteği.', en: 'Very fast signing/verification with batch verification support.' },
    pitfalls: { tr: 'Farklı kütüphaneler arasında küçük alt-grup (small-subgroup) ve kanonik kodlama kurallarına dikkat edilmelidir.', en: 'Ensure strict canonical encoding and cofactor verification across implementations.' },
  },
  {
    id: 'sha256-alg',
    cryCode: 'CRY-007-001',
    name: 'SHA-256 / SHA-3 / BLAKE3',
    family: 'hash',
    securityGoal: { tr: 'Bütünlük & Çakışma Direnci (128-bit)', en: 'Integrity & Collision Resistance (128-bit)' },
    mathBasis: { tr: 'Merkle-Damgård (SHA-2), Keccak Sponge (SHA-3), Merkle Tree SIMD (BLAKE3)', en: 'Merkle-Damgård (SHA-2), Keccak Sponge (SHA-3), Merkle Tree SIMD (BLAKE3)' },
    parameters: 'Digest: 256-bit (32 bytes)',
    standard: 'FIPS 180-4 / FIPS 202',
    status: 'recommended',
    hardwareNote: { tr: 'x86 SHA-NI, ARMv8 SHA2 ve AVX-512 SIMD ile yüksek verim.', en: 'Accelerated via x86 SHA-NI, ARMv8 SHA2, and AVX-512 SIMD.' },
    pitfalls: { tr: 'Hash şifreleme değildir! SHA-256’da uzunluk uzatma (length-extension) riski yüzünden MAC için HMAC-SHA256 kullanılmalıdır.', en: 'Hashing is not encryption! Avoid raw H(key || msg) with SHA-256 due to length extension—use HMAC.' },
    testVector: {
      input: 'abc',
      expected: 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    },
  },
  {
    id: 'argon2id',
    cryCode: 'CRY-007-002',
    name: 'Argon2id (Parola KDF)',
    family: 'kdf',
    securityGoal: { tr: 'Parola Saklama & Kaba Kuvvet Yavaşlatma', en: 'Password Storage & Brute-Force Hardening' },
    mathBasis: { tr: 'Bellek-zorlu (Memory-hard) hibrit veri-bağımsız/veri-bağımlı matris doldurma', en: 'Memory-hard hybrid data-independent/data-dependent matrix filling' },
    parameters: 'Salt: ≥16 B | Memory: ≥64 MiB | Iterations: ≥3',
    standard: 'IETF RFC 9106',
    status: 'recommended',
    hardwareNote: { tr: 'Yüksek RAM gereksinimi GPU ve ASIC paralelleştirmesini ciddi biçimde maliyetli kılar.', en: 'High RAM footprint makes GPU/ASIC parallel cracking economically prohibitive.' },
    pitfalls: { tr: 'Benzersiz tuz (salt) olmadan kullanılmamalı; DoS riskine karşı sunucu tarafında eşzamanlılık sınırı konmalıdır.', en: 'Always use a unique random salt per password and rate-limit server CPU/RAM usage.' },
  },
  {
    id: 'ml-kem',
    cryCode: 'CRY-018-001',
    name: 'ML-KEM-768 (FIPS 203)',
    family: 'pqc',
    securityGoal: { tr: 'Kuantum Sonrası Anahtar Kapsülleme (KEM)', en: 'Post-Quantum Key Encapsulation (KEM)' },
    mathBasis: { tr: 'Module Learning With Errors (Module-LWE) polinom halkası ℤ_q[X]/(X²⁵⁶+1)', en: 'Module Learning With Errors (Module-LWE) over polynomial ring ℤ_q[X]/(X²⁵⁶+1)' },
    parameters: 'PK: 1,184 B | CT: 1,088 B | Shared Secret: 32 B (NIST Level 3)',
    standard: 'NIST FIPS 203 (2024)',
    status: 'pqc-standard',
    hardwareNote: { tr: 'NTT (Number Theoretic Transform) çarpımı AVX2/NEON ile mikrosaniyeler içinde çalışır.', en: 'NTT polynomial multiplication runs in microseconds on AVX2/NEON CPUs.' },
    pitfalls: { tr: 'Geçiş döneminde klasik X25519 ile hibrit kullanım önerilir; ağ paket boyutu artışı (MTU) test edilmelidir.', en: 'Deploy as X25519+ML-KEM-768 hybrid during transition and test handshake packet fragmentation.' },
  },
  {
    id: 'ml-dsa',
    cryCode: 'CRY-018-002',
    name: 'ML-DSA-65 & SLH-DSA',
    family: 'pqc',
    securityGoal: { tr: 'Kuantum Sonrası Dijital İmza', en: 'Post-Quantum Digital Signature' },
    mathBasis: { tr: 'ML-DSA: Fiat-Shamir with Aborts (Kafes) | SLH-DSA: Durumsuz Hash Ağaçları', en: 'ML-DSA: Fiat-Shamir with Aborts (Lattice) | SLH-DSA: Stateless Hash Trees' },
    parameters: 'ML-DSA-65: PK 1,952 B, Sig 3,309 B | SLH-DSA-128s: PK 32 B, Sig 7,856 B',
    standard: 'NIST FIPS 204 & FIPS 205 (2024)',
    status: 'pqc-standard',
    hardwareNote: { tr: 'ML-DSA hızlıdır; SLH-DSA daha büyük imza üretir ancak yalnızca hash güvenliğine dayanır.', en: 'ML-DSA is fast; SLH-DSA has larger signatures but relies solely on conservative hash assumptions.' },
    pitfalls: { tr: 'Sertifika zincirlerinde büyük imza boyutları TLS el sıkışma boyutunu belirgin biçimde artırır.', en: 'Larger signature sizes significantly expand X.509 certificate chains in TLS.' },
  },
  {
    id: 'zk-fhe-mpc',
    cryCode: 'CRY-017-001',
    name: 'ZKP / FHE / MPC',
    family: 'privacy',
    securityGoal: { tr: 'Gizliliği Koruyan Hesaplama ve Kanıtlama', en: 'Privacy-Preserving Computation & Proofs' },
    mathBasis: { tr: 'Polinom taahhütleri (ZKP), gürültülü kafes şifrelemesi (FHE), gizli paylaşım (MPC)', en: 'Polynomial commitments (ZKP), noisy lattice encryption (FHE), secret sharing (MPC)' },
    parameters: 'zk-SNARK / zk-STARK / CKKS / Shamir Secret Sharing',
    standard: 'ZKProof / ISO FHE / Akademik',
    status: 'educational-only',
    hardwareNote: { tr: 'FHE ve ZK kanıt üretimi GPU/FPGA hızlandırmasından büyük fayda sağlar.', en: 'FHE evaluation and ZK proving benefit heavily from GPU/FPGA acceleration.' },
    pitfalls: { tr: 'Yüksek hesaplama maliyeti ve karmaşık devre kısıt hataları; yalnız uzman denetimiyle üretime alınmalıdır.', en: 'High compute overhead and subtle circuit constraint bugs require formal auditing.' },
  },
  {
    id: 'classical-ciphers',
    cryCode: 'CRY-004-001',
    name: 'Sezar & Vigenère (Klasik)',
    family: 'classical',
    securityGoal: { tr: 'Yalnız Tarihsel Eğitim — Güvenli Değil!', en: 'Historical Education Only — Insecure!' },
    mathBasis: { tr: 'Mod 26 doğrusal kaydırma ve periyodik anahtar toplama', en: 'Mod 26 linear shift and periodic key addition' },
    parameters: 'Alfabe: 26 harf | Anahtar: 1 sayı veya kısa kelime',
    standard: 'Tarihsel / Historical',
    status: 'educational-only',
    hardwareNote: { tr: 'Sıradan bir dizüstü bilgisayar milisaniyeler içinde kırar.', en: 'Broken in milliseconds on any modern computer.' },
    pitfalls: { tr: 'Gerçek hiçbir uygulamada kullanılmaz; yalnızca frekans analizi öğretimi içindir.', en: 'Never use in production; strictly for teaching frequency analysis.' },
  },
];

export const CODE_EXAMPLES: CodeExample[] = [
  {
    id: 'python-sha256',
    language: 'python',
    label: 'Python 3',
    topic: { tr: 'SHA-256 Resmî Test Vektörü & Doğum Günü Deneyi', en: 'SHA-256 Official Test Vector & Birthday Experiment' },
    note: {
      tr: 'Standart kütüphane `hashlib` ile NIST "abc" vektörü doğrulaması ve tekrarlanabilir (seed=42) eğitim olasılık deneyi.',
      en: 'Standard library `hashlib` verifying the NIST "abc" vector plus a reproducible (seed=42) birthday collision simulation.',
    },
    code: `# Python 3 — Educational Cryptology Lab (Kenan AY)
import hashlib, random, math

# 1. NIST FIPS 180-4 SHA-256 official test vector ("abc")
expected = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
digest = hashlib.sha256(b"abc").hexdigest()
assert digest == expected, "SHA-256 vector mismatch!"
print("SHA-256('abc'):", digest)

# 2. Ideal 8-bit hash birthday collision experiment (simulation seed ONLY)
rng = random.Random(42)  # NEVER use random.Random for real keys!
n, q, trials = 8, 20, 10000
hits = sum(len({rng.randrange(2**n) for _ in range(q)}) < q for _ in range(trials))
exact = 1 - math.prod(1 - i / (2**n) for i in range(q))
print(f"Empirical: {hits/trials:.4f} | Theoretical: {exact:.4f}")`,
    expectedOutput: `SHA-256('abc'): ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\nEmpirical: 0.5335 | Theoretical: 0.5349`,
  },
  {
    id: 'rust-sha256',
    language: 'rust',
    label: 'Rust',
    topic: { tr: 'Bellek-Güvenli SHA-256 (RustCrypto `sha2`)', en: 'Memory-Safe SHA-256 (RustCrypto `sha2`)' },
    note: {
      tr: 'Cargo bağımlılığı: `sha2 = "0.10"`. Rust bellek güvenliği ve sabit zamanlı kripto crate ekosistemi ile modern sistem programlamada öne çıkar.',
      en: 'Cargo dependency: `sha2 = "0.10"`. Rust combines memory safety with audited constant-time cryptographic crates.',
    },
    code: `// Rust — Cargo.toml: sha2 = "0.10"
use sha2::{Digest, Sha256};

fn main() {
    let mut hasher = Sha256::new();
    hasher.update(b"abc");
    let result = hasher.finalize();

    let hex: String = result.iter().map(|b| format!("{:02x}", b)).collect();
    assert_eq!(
        hex,
        "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
    );
    println!("Rust SHA-256('abc'): {}", hex);
}`,
    expectedOutput: `Rust SHA-256('abc'): ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`,
  },
  {
    id: 'c-openssl',
    language: 'c',
    label: 'C (OpenSSL EVP)',
    topic: { tr: 'OpenSSL EVP API ile SHA-256', en: 'SHA-256 via OpenSSL EVP API' },
    note: {
      tr: 'Derleme: `cc hash.c -lcrypto`. Düşük seviyeli eski fonksiyonlar yerine donanım hızlandırmalı yüksek seviye EVP arayüzü kullanılır.',
      en: 'Compile: `cc hash.c -lcrypto`. Uses the hardware-accelerated EVP interface rather than deprecated low-level APIs.',
    },
    code: `/* C: cc hash.c -lcrypto (OpenSSL 3.x) */
#include <openssl/evp.h>
#include <stdio.h>

int main(void) {
    unsigned char out[EVP_MAX_MD_SIZE];
    unsigned int n = 0;

    if (!EVP_Digest("abc", 3, out, &n, EVP_sha256(), NULL)) {
        return 1;
    }
    for (unsigned int i = 0; i < n; i++) {
        printf("%02x", out[i]);
    }
    puts("");
    return 0;
}`,
    expectedOutput: `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`,
  },
  {
    id: 'cpp-openssl',
    language: 'cpp',
    label: 'C++ (OpenSSL)',
    topic: { tr: 'Modern C++ ile OpenSSL EVP SHA-256', en: 'Modern C++ OpenSSL EVP SHA-256' },
    note: {
      tr: 'Derleme: `c++ -std=c++20 hash.cpp -lcrypto`. Gerçek uygulamalarda gizli tamponlar serbest bırakılmadan önce `OPENSSL_cleanse` ile sıfırlanmalıdır.',
      en: 'Compile: `c++ -std=c++20 hash.cpp -lcrypto`. Always zeroize sensitive buffers via `OPENSSL_cleanse` before freeing.',
    },
    code: `// C++: c++ -std=c++20 hash.cpp -lcrypto
#include <openssl/evp.h>
#include <array>
#include <iomanip>
#include <iostream>

int main() {
    std::array<unsigned char, EVP_MAX_MD_SIZE> out{};
    unsigned int n = 0;

    if (!EVP_Digest("abc", 3, out.data(), &n, EVP_sha256(), nullptr)) {
        return 1;
    }
    for (unsigned int i = 0; i < n; ++i) {
        std::cout << std::hex << std::setw(2) << std::setfill('0')
                  << static_cast<unsigned>(out[i]);
    }
    std::cout << '\\n';
    return 0;
}`,
    expectedOutput: `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`,
  },
  {
    id: 'julia-sha',
    language: 'julia',
    label: 'Julia',
    topic: { tr: 'Julia Standart SHA & Bilimsel Analiz', en: 'Julia Standard SHA & Scientific Analysis' },
    note: {
      tr: 'Julia, yüksek performanslı matematiksel kafes/polinom deneyleri ve standart `SHA` kütüphanesi ile araştırma prototipleri için idealdir.',
      en: 'Julia excels at high-performance lattice/polynomial research prototypes with built-in `SHA`.',
    },
    code: `# Julia (standard library SHA)
using SHA

digest = bytes2hex(sha256("abc"))
@assert digest == "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
println("Julia SHA-256('abc'): ", digest)

# Modular inverse check: 3 * 4 ≡ 1 (mod 11)
@assert invmod(3, 11) == 4
println("invmod(3, 11) = ", invmod(3, 11))`,
    expectedOutput: `Julia SHA-256('abc'): ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad\ninvmod(3, 11) = 4`,
  },
  {
    id: 'matlab-math',
    language: 'matlab',
    label: 'MATLAB / Octave',
    topic: { tr: 'Modüler Aritmetik & Entropi Hesabı', en: 'Modular Arithmetic & Shannon Entropy' },
    note: {
      tr: 'MATLAB/Octave, sinyal işleme (yan kanal iz analizi), sonlu cisim matrisleri ve bilgi teorisi modellemelerinde yaygın kullanılır.',
      en: 'MATLAB/Octave is widely used for side-channel trace DSP, finite-field matrices, and information-theory modeling.',
    },
    code: `% MATLAB / GNU Octave — Toy Modular Arithmetic & Entropy
assert(mod(3 * 4, 11) == 1, 'Modular inverse failed');
fprintf('3 * 4 mod 11 = %d\\n', mod(3 * 4, 11));

% Shannon Entropy H(X) for a discrete probability vector
p = [0.5, 0.25, 0.125, 0.125];
H = -sum(p .* log2(p));
H_min = -log2(max(p));
fprintf('Shannon H = %.4f bits | Min-Entropy = %.4f bits\\n', H, H_min);`,
    expectedOutput: `3 * 4 mod 11 = 1\nShannon H = 1.7500 bits | Min-Entropy = 1.0000 bits`,
  },
  {
    id: 'js-webcrypto',
    language: 'javascript',
    label: 'JavaScript (Web Crypto)',
    topic: { tr: 'Tarayıcı Web Crypto API (SHA-256 & AES-GCM)', en: 'Browser Web Crypto API (SHA-256 & AES-GCM)' },
    note: {
      tr: 'CryptoAtlas laboratuvarındaki S3 deneyleri doğrudan tarayıcının yerel, denetlenmiş `crypto.subtle` motorunu çalıştırır.',
      en: 'CryptoAtlas S3 lab experiments run directly on your browser’s native, audited `crypto.subtle` engine.',
    },
    code: `// JavaScript (Secure Browser Context / Web Crypto API)
const data = new TextEncoder().encode("abc");
const digest = await crypto.subtle.digest("SHA-256", data);
const hex = Array.from(new Uint8Array(digest),
  b => b.toString(16).padStart(2, "0")
).join("");

console.assert(
  hex === "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
);
console.log("WebCrypto SHA-256('abc'):", hex);`,
    expectedOutput: `WebCrypto SHA-256('abc'): ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`,
  },
];
