# CryptoAtlas — Kriptoloji Eğitim, Araştırma ve Simülasyon Laboratuvarı

**Cryptology Research, Education & Simulation Laboratory**

**Geliştirici / Developer: Kenan AY**

v0.1 • 31.12.2026 • Tasarım önerisi / Design proposal

Bu bilgiler tamamen eğitim amaçlıdır. / This information is for educational purposes only.

## 01 / Vizyon ve kapsam • Vision & scope

CryptoAtlas, kriptolojiye odaklanan bağımsız, açık kaynak olarak yayımlanması önerilen bir eğitim ve araştırma platformudur. Kriptografi (güvenlik mekanizmalarının tasarımı) ve kriptanaliz (güvenlik varsayımlarının incelenmesi) birlikte ele alınır. Kod, matematik, donanım, standart, tarih ve deney aynı teknoloji kaydına bağlanır.
Hedef kitle: lise ve üniversite öğrencileri, öğretmenler, geliştiriciler, sistem mühendisleri ve araştırmacılar. Seviyeler: L0 farkındalık, L1 temel, L2 uygulama, L3 matematiksel analiz, L4 araştırma.
Kapsam dışı: yatırım tavsiyesi, gerçek üçüncü taraf sistemlerine izinsiz erişim, üretim anahtarlarının toplanması, gerçek fonlarla işlem. Eğitim deneyleri sentetik veri ve yetkili ortamlarla sınırlıdır.
EN: A bilingual laboratory for cryptographic history, mathematics, implementations, hardware, standards and reproducible experiments. Financial speculation is outside scope.
Başarı ölçütü: kullanıcı bir yöntemin neden var olduğunu, hangi güvenlik özelliğini sağladığını, varsayımlarını, sınırlamalarını ve doğru kullanımını açıklayabilmelidir.

```mermaid

flowchart LR

  N0["Tarih / History"]
  N1["Matematik / Math"]
  N2["Algoritma / Code"]
  N3["Deney / Lab"]

  N0 --> N1 --> N2 --> N3

```

## 02 / Bilgi taksonomisi • Taxonomy

CRY-001 Tarih ve felsefe / History & philosophy; CRY-002 Matematik / Mathematics; CRY-003 Olasılık ve bilgi teorisi / Probability & information theory; CRY-004 Klasik şifreler / Classical ciphers.
CRY-005 Simetrik kriptografi / Symmetric; CRY-006 Asimetrik kriptografi / Public key; CRY-007 Hash ve MAC / Hash & MAC; CRY-008 Rastgelelik / Randomness; CRY-009 Anahtar yönetimi / Key management; CRY-010 Dijital imza ve PKI / Signatures & PKI.
CRY-011 Protokoller / Protocols; CRY-012 Kriptanaliz / Cryptanalysis; CRY-013 Donanım / Hardware; CRY-014 Yazılım ve güvenli kod / Secure implementation; CRY-015 Veri yapıları / Data structures; CRY-016 Blockchain ve dağıtık güven / Distributed trust.
CRY-017 Mahremiyet / Privacy; CRY-018 Kuantum ve PQC / Quantum & post-quantum; CRY-019 AI ve ajan güvenliği / AI & agent security; CRY-020 Standartlar / Standards; CRY-021 Araştırma / Research; CRY-022 Deney ve ölçüm / Experiments; CRY-023 Hukuk ve etik / Law & ethics; CRY-024 Gelecek / Futures; CRY-025–099 rezerv.
Kalıcı UUID ve insan okunur CRY kodu ayrı tutulur. Alt konu örneği CRY-005-001 AES; sürüm ve dil kodun parçası değildir. Bir konu birden çok kategoriye bağlanabilir. Silinen kod tekrar kullanılmaz.

## 03 / Tarihsel gelişim • Timeline

Antik dönem: yer değiştirme ve ikame yöntemleri; Sezar şifresi. 9. yüzyıl: El-Kindi ve frekans analizi. 16. yüzyıl: çok alfabeli şifreler. 1917: Vernam yaklaşımı; tek kullanımlık anahtar fikrinin gelişimi. 20. yüzyıl: rotor makineleri, Enigma, savaş dönemi kriptanalizi.
1949: Shannon, gizlilik sistemlerinin matematiksel teorisi. 1976: Diffie–Hellman açık anahtar yaklaşımı. 1977: DES standardı ve RSA çalışması. 1985: eliptik eğri kriptografisi önerileri. 2001: AES standardı. 2008–2009: Bitcoin tasarımı ve ağının başlaması. 2018: TLS 1.3. 2024: NIST FIPS 203, 204, 205.
Her tarih kartı: olay, araştırmacılar, birincil kaynak, önceki yöntem, değişim nedeni, güvenlik durumu, tarihsel bağlam, animasyon ve karşılaştırma. Tarihsel yöntemler güncel güvenli kullanım önerisi değildir.
EN: Trace the evolution from classical substitution to information theory, public-key cryptography, authenticated encryption and post-quantum standards.

```mermaid

flowchart LR

  N0["Klasik"]
  N1["Shannon"]
  N2["Açık anahtar"]
  N3["PQC"]

  N0 --> N1 --> N2 --> N3

```

## 04 / Matematik ve olasılık • Mathematical foundations

Ön koşullar: sayı sistemleri, bit/byte, mantık, kümeler, fonksiyonlar, kombinatorik, lineer cebir, modüler aritmetik, asal sayılar, EBOB, genişletilmiş Öklid, Çin kalan teoremi, gruplar, halkalar, sonlu cisimler, polinomlar, eliptik eğriler, kafesler, karmaşıklık teorisi ve indirgemeler.
Olasılık laboratuvarı: Bernoulli, binom, koşullu olasılık, Bayes, beklenen değer, varyans, Monte Carlo, Shannon entropisi H = -sum(p log2 p), min-entropi Hmin = -log2(max p). Entropi tahmini gerçek kaynak modeli gerektirir; istatistik testi tek başına kriptografik güvenlik kanıtı değildir.
Uniform n bit anahtar için tek tahmin olasılığı 2^(-n); q farklı tahmin için min(q/2^n,1). İdeal n bit hash için doğum günü çakışma yaklaşımı P ≈ 1-exp(-q(q-1)/2^(n+1)). Varsayımlar ekranda gösterilir.
Örnek: 17 mod 5 = 2; 3 × 4 mod 11 = 1, dolayısıyla 3'ün mod 11 tersi 4. Kullanıcı adımları değiştirir, grafik ve sonuç güncellenir.
EN: Interactive modular arithmetic, finite fields, elliptic curves, entropy, probability and complexity with explicit assumptions.

## 05 / Kriptografik yöntemler • Primitives

Klasik: Sezar, Vigenère, transpozisyon; yalnız tarihsel eğitim. Simetrik: AES, ChaCha20; blok/akış ayrımı, çalışma kipleri, AEAD, GCM, Poly1305. ECB desen sızıntısı ve nonce tekrarının riskleri sentetik örnekle gösterilir.
Asimetrik: RSA, DH, ECDH, X25519; anahtar anlaşması, KEM, imza ayrımı. Ed25519, ECDSA, RSA-PSS. Hash: SHA-2, SHA-3, SHAKE, BLAKE2/3; hash şifreleme değildir. HMAC, KMAC, HKDF, parola türetme: Argon2id, scrypt, PBKDF2. Parola hash'i ile genel hash ayrılır.
PQC: ML-KEM, ML-DSA, SLH-DSA; klasik ve kuantum varsayımları, boyut, performans, geçiş maliyeti. Mahremiyet: sıfır bilgi ispatları, homomorfik şifreleme, MPC, taahhütler, kör imzalar, eşik kriptografisi.
Her algoritma kartı: matematiksel temel, parametreler, güvenlik hedefi, standart, test vektörü, örnek kod, donanım etkileşimi, kullanım hataları, sürüm, güncellik ve doğrulama durumu.
EN: Compare primitives by security property, assumptions, parameters, performance and implementation constraints.

```mermaid

flowchart LR

  N0["Plaintext"]
  N1["AEAD + key"]
  N2["Ciphertext + tag"]
  N3["Verify / decrypt"]

  N0 --> N1 --> N2 --> N3

```

## 06 / Protokoller ve anahtar yaşam döngüsü • Protocols

TLS 1.3, SSH, IPsec, WireGuard, QUIC, DNSSEC, sertifikalar, güven zinciri, OAuth/OIDC token imzaları, güvenli mesajlaşma ve ileri gizlilik. TLS simülasyonunda ClientHello, ServerHello, anahtar türetme, sertifika doğrulama, Finished ve şifreli uygulama verisi; sürüm ve seçeneklere göre akış değişebilir.
Anahtar yaşam döngüsü: güvenli üretim, dağıtım, saklama, kullanım, rotasyon, iptal, arşiv ve imha. KMS, HSM, TPM, erişim denetimi, ayrık görevler, denetim kayıtları. Nonce ve IV gereksinimleri algoritmaya göre açıklanır. Anahtarlar loglara yazılmaz.
Hikâye: Deniz bir okul sunucusuna bağlanır. Sertifika doğrulaması başarısız olduğunda tarayıcı uyarır. Öğrenci güven zincirini inceleyip doğru güven kökünü ve alan adını kontrol eder; uyarıyı atlamaz.
EN: Model key lifecycle and protocol trust boundaries; teach authentication, confidentiality, integrity and forward secrecy separately.

```mermaid

flowchart LR

  N0["Key generation"]
  N1["Secure storage"]
  N2["Authorized use"]
  N3["Rotation / revoke"]

  N0 --> N1 --> N2 --> N3

```

## 07 / Donanım ve yazılım etkileşimi • Hardware

Katmanlar: uygulama API → kripto kütüphanesi → işletim sistemi / RNG → işlemci komutları ve bellek → donanım güven kökü. CPU AES hızlandırma, ARM kripto uzantıları, RISC-V kripto uzantıları, SIMD, GPU paralelliği, FPGA, ASIC, TRNG, DRBG, TPM, HSM, TEE ve secure element.
Simülasyon: veri RAM'den register'a taşınır; algoritma turu ve bellek erişimi gösterilir. AES-NI gibi hızlandırma varsa ayrı yol çizilir. Yan kanal kavramları: zamanlama, cache, güç, elektromanyetik sızıntı ve hata enjeksiyonu; yalnız sentetik izler veya sahip olunan eğitim kartlarıyla savunma analizi. Sabit zamanlı uygulama, masking, izolasyon ve doğrulama açıklanır.
Donanım önerileri (tahmini): başlangıç 4 çekirdek, 8 GB RAM, 20 GB boş disk; ileri 8 çekirdek, 16–32 GB RAM, 100 GB SSD, sanallaştırma; araştırma 32–64 GB RAM, isteğe bağlı GPU, FPGA geliştirme kartı, eğitim tipi osiloskop ve TPM/HSM test cihazı. İlk sürüm için özel donanım gerekmez.
EN: Show how cryptographic software interacts with CPU instructions, memory, entropy sources and hardware trust anchors.

```mermaid

flowchart LR

  N0["App / API"]
  N1["Crypto library"]
  N2["OS / RNG"]
  N3["CPU / HSM"]

  N0 --> N1 --> N2 --> N3

```

## 08 / Blockchain ve veri yapıları • Distributed trust

Hash zinciri, Merkle ağacı, dijital imza, blok başlığı, işlem doğrulama, UTXO ve hesap modeli, konsensüs, PoW, PoS, finality, fork, Merkle ispatı, akıllı sözleşme, oracle, köprüler ve sıfır bilgi tabanlı ölçekleme. Blockchain şifreleme ile eş anlamlı değildir; halka açık kayıtlar otomatik gizlilik sağlamaz.
Deney: dört sentetik işlemin hash değerleriyle Merkle kökü hesapla; bir yaprağı değiştir, kökün değişimini izle; üyelik ispatını doğrula. Yaprak ve iç düğüm alan ayrımı, kodlama ve ağaç kuralları protokole göre tanımlanır. Hash zinciri tek başına konsensüs veya değişmezlik garantisi değildir.
Veri yapısı güvenliği: authenticated dictionary, Merkle Patricia trie, sparse Merkle tree, append-only log, imzalı manifest, içerik adresleme, şifreli depolama ve bütünlük kontrolü. Veri tabanı alan şifreleme, envelope encryption ve erişim politikaları.
EN: Teach authenticated data structures and consensus without real funds or investment claims.

```mermaid

flowchart LR

  N0["Transactions"]
  N1["Leaf hashes"]
  N2["Merkle parents"]
  N3["Root / proof"]

  N0 --> N1 --> N2 --> N3

```

## 09 / AI ve ajanlar • AI cryptographic security

Model ağırlıkları ve veri setleri için imzalı manifest, hash doğrulama, model kaynağı, güvenli dağıtım, SBOM, artifact signing; eğitim ve çıkarım verileri için şifreleme ve erişim kontrolü. Federated learning, secure aggregation, MPC, homomorfik hesaplama, TEE ve uzaktan doğrulama. Differential privacy ayrı bir mahremiyet tekniğidir, şifreleme değildir.
LLM ve ajanlar: TLS, kısa ömürlü token, imzalı araç tanımı, ajan kimliği, yetki devri, görev kapsamı, nonce, replay önleme, imzalı denetim kaydı, MCP ve ajanlar arası protokollerin sürümleri. Kriptografik imza içeriğin doğru veya talimatın yetkili olduğunu tek başına kanıtlamaz; prompt injection için politika ve güven sınırı gerekir.
Hikâye: bir araştırma ajanı model dosyası indirir. Hash uyuşmazlığında işlem durur; imza doğrulanır, güvenilir yayıncı ve yetki politikası kontrol edilir. Kullanıcı sahte imza, süresi dolmuş token ve değiştirilmiş manifest senaryolarını sentetik olarak karşılaştırır.
EN: Protect model artifacts, data, agent identities and tool calls; distinguish cryptographic authenticity from semantic trust.

```mermaid

flowchart LR

  N0["Signed artifact"]
  N1["Verify identity"]
  N2["Policy check"]
  N3["Allow / deny"]

  N0 --> N1 --> N2 --> N3

```

## 10 / Standartlar ve araştırma • Standards & research

Başlangıç referansları: FIPS 197 AES; FIPS 180-4 SHA-2; FIPS 202 SHA-3; FIPS 186-5 imza; FIPS 203 ML-KEM, 204 ML-DSA, 205 SLH-DSA; NIST SP 800-57 anahtar yönetimi, SP 800-90 serisi rastgelelik, SP 800-38 serisi kipler. RFC 8446 TLS 1.3, 8439 ChaCha20-Poly1305, 5869 HKDF, 7748 X25519/X448, 8032 EdDSA, 9106 Argon2, 9180 HPKE, 9001 QUIC TLS.
Kaynaklar: https://csrc.nist.gov/ ; https://www.rfc-editor.org/ ; https://datatracker.ietf.org/ ; https://eprint.iacr.org/ ; https://www.iacr.org/ ; https://www.cryptrec.go.jp/en/ ; https://www.enisa.europa.eu/ ; https://www.cve.org/ ; https://www.iana.org/ .
Standart kaydı: belge numarası, yayın tarihi, durum, güncelleyen/yerine geçen, errata, taslak/nihai ayrımı, kaynak URL, son kontrol tarihi. Haftalık değişiklik taraması önerilir; insan onayı olmadan eğitim içeriği yayınlanmaz. Makaleler hakemli, ön baskı veya deneysel olarak işaretlenir.
Bu doküman canlı standart taraması değildir; referansların 31.12.2026 itibarıyla en son sürüm olduğu doğrulanmamıştır. İlk geliştirme kapısında resmî kaynaklardan doğrulama zorunludur.
EN: Versioned standards registry and research review pipeline with source provenance and human approval.

## 11 / Gelecek ve felsefe • Futures & philosophy

Felsefi sorular: güven matematikten mi kurumdan mı doğar? Kerckhoffs ilkesi, gizlilik ve şeffaflık, güvenlik ve kullanılabilirlik, mahremiyet ve hesap verebilirlik, merkezi ve dağıtık güven, güven varsayımları, kanıt ile gerçek uygulama arasındaki fark.
Gelecek senaryoları: kuantum sonrası geçiş, crypto-agility, uzun süreli veri gizliliği, hibrit anahtar anlaşması, ZK tabanlı kimlik, mahremiyet koruyan AI, eşik imzaları, donanım doğrulama, fotonik ve kuantum rastgelelik. Kuantum bilgisayarların mevcut sistemleri ne zaman etkileyebileceği kesin değildir.
Her öngörü için zaman ufku (1–3, 3–7, 7+ yıl), varsayımlar, teknik engeller, olası etkiler, güven düzeyi ve gözden geçirme tarihi. Olasılık yüzdesi ancak ölçülebilir model veya açık uzman varsayımı varsa verilir. Öngörüler standart veya gerçekleşmiş olay olarak sunulmaz.
EN: Explore trust, privacy and uncertainty; distinguish established results from speculative scenarios.

## 12 / Simülasyon ve deney kataloğu • Laboratory

SIM-01 modüler aritmetik; SIM-02 Öklid algoritması; SIM-03 asal sayı ve sonlu cisim; SIM-04 eliptik eğri nokta işlemleri; SIM-05 klasik şifre; SIM-06 AES tur görselleştirme; SIM-07 ChaCha çeyrek tur; SIM-08 AEAD doğrulama; SIM-09 hash avalanche; SIM-10 doğum günü olasılığı; SIM-11 entropi; SIM-12 DH oyuncak modeli; SIM-13 dijital imza; SIM-14 PKI; SIM-15 TLS; SIM-16 anahtar rotasyonu; SIM-17 Merkle; SIM-18 blockchain konsensüs modeli; SIM-19 PQC boyut karşılaştırma; SIM-20 ajan manifest doğrulama; SIM-21 sentetik yan kanal izleri; SIM-22 parola türetme maliyeti.
Motor seviyeleri: S0 statik infografik, S1 animasyon, S2 deterministik matematiksel model, S3 gerçek kütüphane ile test, S4 izole donanım deneyleri. Her deneyde başlangıç parametreleri, seed (yalnız simülasyon), adımlar, beklenen sonuç, ölçüm, kaynak, sınırlama ve tekrar üretim kaydı tutulur.
İpucu sistemi: terim üzerine gelince kısa açıklama, tıklayınca formül, örnek, tarih, ilgili standart ve ön koşul; klavye ve dokunmatik erişim. Hatalı seçimlerde neden açıklanır; çözüm doğrudan verilmeden kademeli ipucu sunulur.
EN: Reproducible experiments with explicit fidelity levels, test vectors and accessible contextual hints.

## 13 / Arayüz ve çift dil • UX & localization

Ana menü: Akademi / Academy; Zaman çizelgesi / Timeline; Matematik / Math; Algoritmalar / Algorithms; Laboratuvar / Lab; Donanım / Hardware; Blockchain; AI; Standartlar / Standards; Araştırma / Research; Sözlük / Glossary; Gelecek / Futures.
Çalışma alanı: sol konu ağacı, orta animasyon veya infografik, sağ matematik/kod/standart sekmeleri, alt deney günlüğü. Duraklat, tek adım, hız, sıfırla, karşılaştır, parametre değiştir, JSON/CSV sonuç dışa aktar. Mobilde sekmeli görünüm. WCAG 2.2 AA hedefi, klavye, ekran okuyucu, azaltılmış hareket, renk dışı durum göstergeleri.
Dil: /tr/ ve /en/ rotaları, UTF-8, locale tabanlı metinler, aynı kavram UUID'si, terim eşleştirme, çeviri durumu ve kaynak dil. Kod ve standart numarası değişmez. Eksik çeviri görünür biçimde işaretlenir; kritik güvenlik uyarıları iki dilde tamamlanmadan yayınlanmaz.
Her sayfada ortak footer zorunlu: “Bu bilgiler tamamen eğitim amaçlıdır.” / “This information is for educational purposes only.” ve “Geliştirici: Kenan AY” / “Developer: Kenan AY”. 404, hata, laboratuvar ve mobil ekranlar dahil.
EN: All routes use a shared bilingual layout, contextual glossary and mandatory attribution.

## 14 / Yazılım mimarisi • Software architecture

Öneri: TypeScript + React + Vite statik SPA; GitHub Pages ve Vercel için aynı dist çıktısı. SVG/Canvas, D3 veya React Flow, KaTeX, Monaco, Web Workers ve isteğe bağlı WASM. İlk sürümde sunucu zorunlu değil. Sonraki fazda FastAPI, PostgreSQL, izole deney işçileri ve araştırma veri senkronizasyonu ayrı hizmetler olabilir.
Gerçek kripto işlemlerinde Web Crypto veya denetlenmiş kütüphaneler; eğitim amaçlı elle yazılmış algoritmalar ayrı namespace ve görünür uyarı ile tutulur. Gizli anahtarlar tarayıcı depolamasına veya telemetriye kaydedilmez. CSP, bağımlılık kilidi, SBOM, SRI uygun yerlerde, güvenli varsayılanlar, dış ağ erişimi kapalı deney ortamı.
Veri modeli: concepts, translations, algorithms, versions, standards, relations, formulas, glossary, lessons, labs, test_vectors, sources, forecasts, evidence. UUID, schema_version, status, verified_at, source_refs ve license alanları. JSON Schema ile doğrulama; içerik Git ile sürümlenir.
Klasörler: apps/web/src/{pages,components,i18n,workers}; packages/{math,sim-engine,crypto-adapters,schemas}; content/{tr,en,shared}; labs/{python,c,cpp,rust,julia,matlab,js}; tests; docs; .github/workflows.
EN: Static-first architecture with isolated compute, versioned bilingual content and audited crypto adapters.

```mermaid

flowchart LR

  N0["UI / i18n"]
  N1["Simulation worker"]
  N2["Crypto adapter"]
  N3["Evidence / data"]

  N0 --> N1 --> N2 --> N3

```

## 15 / Kod örnekleri • Code laboratory

Aşağıdaki örnekler eğitim amaçlıdır. C/C++ OpenSSL, Rust sha2, Python hashlib, Julia SHA ve JavaScript Web Crypto ile aynı abc girdisinin SHA-256 değerini karşılaştırır. MATLAB örneği modüler aritmetik içindir. Üretim şifreleme tasarımı değildir. Beklenen SHA-256: ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad. Kodlar dokümanda örnek olarak sunulmuştur; tüm dil ortamlarında çalıştırılmamıştır.

```text

# Python 3
import hashlib
assert hashlib.sha256(b"abc").hexdigest() == (
    "ba7816bf8f01cfea414140de5dae2223"
    "b00361a396177a9cb410ff61f20015ad")

# Julia (standard library)
using SHA
println(bytes2hex(sha256("abc")))

# MATLAB / Octave: toy modular arithmetic
assert(mod(3*4,11)==1);

// JavaScript (secure browser context)
const data = new TextEncoder().encode("abc");
const digest = await crypto.subtle.digest("SHA-256", data);
console.log(Array.from(new Uint8Array(digest),
  x => x.toString(16).padStart(2,"0")).join(""));

// Rust: Cargo dependency sha2 = "0.10" (example)
use sha2::{Digest, Sha256};
fn main() { println!("{:x}", Sha256::digest(b"abc")); }

// C: cc hash.c -lcrypto (OpenSSL development headers)
#include <openssl/evp.h>
#include <stdio.h>
int main(void) {
  unsigned char out[EVP_MAX_MD_SIZE]; unsigned int n=0;
  if (!EVP_Digest("abc",3,out,&n,EVP_sha256(),NULL)) return 1;
  for(unsigned int i=0;i<n;i++) printf("%02x",out[i]);
  puts(""); return 0;
}

// C++: c++ hash.cpp -lcrypto
#include <openssl/evp.h>
#include <iostream>
#include <iomanip>
int main() {
  unsigned char out[EVP_MAX_MD_SIZE]; unsigned int n=0;
  if (!EVP_Digest("abc",3,out,&n,EVP_sha256(),nullptr)) return 1;
  for(unsigned i=0;i<n;i++) std::cout << std::hex
    << std::setw(2) << std::setfill('0') << unsigned(out[i]);
  std::cout << '\n';
}

```

## 16 / Deney kodu ve ortak alt bilgi • Examples

Olasılık simülasyonu teorik model ile karşılaştırılır. Rastgele seed yalnız tekrarlanabilir eğitim deneyi içindir; gerçek anahtar üretiminde kullanılmaz. Footer örneği ortak React layout bileşeninde çağrılmalıdır. Dil testleri her rotada footer ve çeviri varlığını kontrol eder.

```text

# Python: ideal 8-bit hash collision experiment
import random, math
rng = random.Random(42)  # education only
n, q, trials = 8, 20, 10000
hits = 0
for _ in range(trials):
    values = [rng.randrange(2**n) for _ in range(q)]
    hits += len(set(values)) < q
exact = 1 - math.prod(1-i/2**n for i in range(q))
print(hits/trials, exact)

// TypeScript / React
export function Footer({lang}: {lang: "tr" | "en"}) {
  return <footer lang={lang}>
    <p>{lang === "tr" ? "Bu bilgiler tamamen eğitim amaçlıdır."
      : "This information is for educational purposes only."}</p>
    <p>{lang === "tr" ? "Geliştirici: Kenan AY"
      : "Developer: Kenan AY"}</p>
  </footer>;
}

```

## 17 / Test ve güvenlik kabulü • Quality gates

GATE-01 veri şeması ve benzersiz kimlik; GATE-02 Türkçe/İngilizce kapsamı; GATE-03 resmî test vektörleri ve negatif testler; GATE-04 simülasyon deterministik tekrar; GATE-05 matematiksel doğruluk ve varsayımlar; GATE-06 erişilebilirlik; GATE-07 bağımlılık ve secret taraması; GATE-08 izolasyon ve kaynak limitleri; GATE-09 her rotada footer; GATE-10 iki dağıtım hedefinde smoke test.
AEAD yanlış tag ile başarısız olmalı; imza değiştirilmiş veriyle doğrulanmamalı; Merkle ispatı değiştirilmiş yaprağı reddetmeli. Resmî vektörler, bağımsız kütüphane karşılaştırması, property-based test ve fuzzing. Gerçek anahtar, kişisel veri, gerçek cüzdan veya yetkisiz hedef kullanılmaz.
Durumlar: PLANNED, IMPLEMENTED, STATIC VERIFIED, TESTED, STANDARD REVIEWED, RUNTIME VERIFIED, VALIDATED. Eğitim animasyonu standart uyumluluğu kanıtı değildir. Test çıktısı, sürüm, commit, ortam ve hash kanıt olarak saklanır.
EN: Evidence-based release gates; distinguish visual fidelity from cryptographic correctness.

## 18 / Yol haritası ve yayın • Roadmap & deployment

Faz 0 (1–2 hafta): taksonomi, veri şeması, kaynak ve güvenlik politikası. Faz 1 (3–4): çift dil, ortak layout, sözlük, tarih ve standart kayıtları. Faz 2 (5–8): matematik, hash, AEAD, imza, Merkle simülasyonları. Faz 3 (9–12): kod laboratuvarı, TLS, donanım ve AI manifest senaryosu, test ve MVP. Faz 4 (4–6 ay): PQC, gelişmiş matematik, araştırma akışı. Faz 5 (6–12 ay): izole deney işçileri, donanım ve genişletilmiş müfredat. Süreler ekip kapasitesine bağlı tahmindir.
MVP hedefi: 24 kategori kaydı, 20 çift dilli ders, 10 çalışan deney, 30 sözlük terimi, 15 doğrulanmış standart kaydı; bunlar mevcut içerik değil kabul hedefleridir.
GitHub önerilen repo: cryptoatlas (sahiplik ve lisans onaylanmalı). Vite base ayarı Pages için /cryptoatlas/, Vercel için /; hash routing veya uygun fallback. GitHub Actions: npm ci, lint, typecheck, test, build, Pages artifact ve deploy. Vercel Git entegrasyonu: repo import, Vite preset, npm run build, dist; preview ve production ayrımı. Gizli bilgiler platform secret alanlarında, istemci VITE_ değişkenlerinde değil.
Yayın öncesi: testler, kaynak lisansları, footer, iki dil, bağlantılar, erişilebilirlik, deploy URL ve commit SHA doğrulanır. Bu doküman kapsamında repo oluşturulmadı, commit/push veya Pages/Vercel yayını yapılmadı. Hesap erişimi ve uygulama kodu gerekli.
EN: Deliver a static bilingual MVP first; deploy only after quality gates pass.

```text

# Future execution, after repository and implementation exist
npm ci
npm run lint
npm run test
npm run build
git status
git add .
git commit -m "feat: initial bilingual CryptoAtlas MVP"
git push -u origin main
# Configure GitHub Pages Actions and Vercel Git integration.
# Verify actual deployed URLs and commit SHA.

```
