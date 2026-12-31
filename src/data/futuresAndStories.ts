import type { ForecastItem, PhilosophyDilemma, StoryScenario } from '../types/crypto';

export const STORY_SCENARIOS: StoryScenario[] = [
  {
    id: 'deniz-tls',
    title: { tr: 'Hikâye 1: Deniz ve Okul Sunucusu Sertifika Uyarısı', en: 'Story 1: Deniz & the School Server Certificate Warning' },
    character: 'Deniz',
    domain: 'tls',
    narrative: {
      tr: 'Deniz, kampüs Wi-Fi ağı üzerinden okul portalına (portal.okul.edu.tr) bağlanır. Tarayıcı aniden "Bağlantınız Gizli Değil — Sertifika Alan Adı Uyuşmuyor / Bilinmeyen Kök CA" uyarısı gösterir.',
      en: 'Deniz connects to the campus portal (portal.school.edu) over public Wi-Fi. The browser suddenly alerts: "Your connection is not private — Certificate Hostname Mismatch / Unknown Root CA."',
    },
    threat: {
      tr: 'Ağdaki bir saldırgan (veya hatalı yapılandırılmış vekil sunucu) sahte bir kendinden imzalı sertifika sunarak Ortadaki Adam (MITM) saldırısıyla şifreleri yakalayabilir.',
      en: 'An on-path attacker (or misconfigured proxy) may be presenting a forged self-signed certificate to intercept credentials via Man-in-the-Middle (MITM).',
    },
    defense: {
      tr: 'Deniz "Gelişmiş → Yine de devam et" seçeneğine tıklamaz! Sertifika güven zincirini, Kök CA imzasını, geçerlilik tarihini ve SAN alan adını inceler; okul BT birimine bildirir.',
      en: 'Deniz refuses to click "Proceed anyway"! Deniz inspects the certificate chain, Root CA issuer, validity dates, and SAN hostname, then reports the anomaly to IT.',
    },
    lesson: {
      tr: 'Kriptografik şifreleme ne kadar güçlü olursa olsun, yanlış tarafın açık anahtarına güvenilirse gizlilik sıfırlanır.',
      en: 'No matter how strong the cipher, trusting the wrong party’s public key completely defeats confidentiality.',
    },
  },
  {
    id: 'agent-manifest',
    title: { tr: 'Hikâye 2: Araştırma Ajanı ve Değiştirilmiş Model Manifesti', en: 'Story 2: Research Agent & Tampered Model Manifest' },
    character: 'Atlas-Agent',
    domain: 'ai-agent',
    narrative: {
      tr: 'Otonom bir araştırma ajanı, açık kaynaklı bir LLM ağırlık dosyasını (model.safetensors) uzak depodan indirir ve çalıştırmadan önce kriptografik doğrulama kapısından geçirir.',
      en: 'An autonomous research agent downloads an open-source LLM weights file (model.safetensors) from a mirror and runs its cryptographic verification gate before loading.',
    },
    threat: {
      tr: 'Ayna sunucu ele geçirilmiş ve ağırlık dosyasına arka kapı (trojan) enjekte edilmiştir; ayrıca başka bir senaryoda geçerli imzalı bir belgenin içine prompt injection talimatı gizlenmiştir.',
      en: 'A compromised mirror injected a backdoor into the weights; in a second scenario, a legitimately signed document embeds a prompt injection payload.',
    },
    defense: {
      tr: '1) SHA-256 hash manifestle uyuşmayınca yükleme anında durur. 2) Ed25519/ML-DSA imzası ve yayıncı kimliği doğrulanır. 3) İmza geçerli olsa bile ajan araç çağrıları ayrı yetki politikası (policy check) ve görev kapsamıyla sınırlandırılır.',
      en: '1) SHA-256 mismatch immediately halts loading. 2) Ed25519/ML-DSA signature & publisher identity are verified. 3) Even valid signatures still face separate policy & scope checks against prompt injection.',
    },
    lesson: {
      tr: 'Kriptografik imza verinin kaynağını ve bütünlüğünü kanıtlar; ancak içeriğin anlamsal olarak zararsız veya yetkili olduğunu tek başına kanıtlamaz!',
      en: 'A cryptographic signature proves provenance and integrity, NOT semantic safety or authorization!',
    },
  },
  {
    id: 'nonce-reuse',
    title: { tr: 'Hikâye 3: AES-GCM Nonce Tekrarı Felaketi', en: 'Story 3: The AES-GCM Nonce Reuse Catastrophe' },
    character: 'Kerem (Sistem Mühendisi)',
    domain: 'aead',
    narrative: {
      tr: 'Kerem, bir mikroservis kümesinde yüksek hız için AES-256-GCM kullanır ancak sanal makine anlık görüntüsü (VM snapshot) geri yüklendiğinde sayaç tabanlı nonce değeri başa sarar.',
      en: 'Kerem deploys AES-256-GCM in a microservice cluster, but when a VM snapshot rolls back, the counter-based nonce resets to a previously used value.',
    },
    threat: {
      tr: 'Aynı anahtar ve aynı nonce ile iki farklı mesaj şifrelendiğinde saldırgan C₁ ⊕ C₂ = P₁ ⊕ P₂ eşitliğini elde eder ve GHASH kimlik doğrulama anahtarını (H) matematiksel olarak kurtarıp sahte mesajlar üretebilir.',
      en: 'Encrypting two messages with the same (key, nonce) reveals C₁ ⊕ C₂ = P₁ ⊕ P₂ and lets an attacker recover the GHASH authentication key H to forge arbitrary tags.',
    },
    defense: {
      tr: 'KMS tabanlı oturum anahtarı türetme (HKDF + yeni rastgele tuz), XChaCha20-Poly1305 (192-bit nonce) veya AES-GCM-SIV (nonce-misuse resistant) kullanımı.',
      en: 'Derive fresh per-boot/per-session keys via HKDF, or adopt XChaCha20-Poly1305 (192-bit nonce) or nonce-misuse-resistant AES-GCM-SIV.',
    },
    lesson: {
      tr: 'Algoritmanın kendisi kırılmasa bile sistem/altyapı düzeyinde nonce benzersizliği ihlal edilirse tüm güvenlik çöker.',
      en: 'Even an unbroken cipher collapses if infrastructure state rollbacks violate nonce uniqueness.',
    },
  },
  {
    id: 'hndl-pqc',
    title: { tr: 'Hikâye 4: "Şimdi Topla, Sonra Çöz" (Harvest Now, Decrypt Later)', en: 'Story 4: "Harvest Now, Decrypt Later" (HNDL)' },
    character: 'Dr. Selin (Sağlık Verisi Mimarı)',
    domain: 'pqc',
    narrative: {
      tr: 'Dr. Selin, 30 yıl boyunca gizli kalması gereken genetik araştırma verilerini kurumlar arası TLS bağlantısıyla aktarmaktadır.',
      en: 'Dr. Selin transfers genomic research records that must remain confidential for 30+ years across inter-institutional TLS links.',
    },
    threat: {
      tr: 'Bir saldırgan bugün şifreli TLS trafiğini kaydedip saklayabilir; 10–15 yıl sonra yeterli ölçekte bir kuantum bilgisayar ortaya çıkarsa klasik X25519/RSA anahtar değişimini kırarak geçmiş veriyi çözebilir.',
      en: 'An adversary can record encrypted traffic today and decrypt it a decade later if cryptographically relevant quantum computers break classical RSA/ECDH.',
    },
    defense: {
      tr: 'Hibrit kuantum sonrası anahtar anlaşması (X25519 + ML-KEM-768, FIPS 203) ve kriptografik çeviklik (crypto-agility) mimarisi bugünden devreye alınır.',
      en: 'Deploy hybrid post-quantum key agreement (X25519 + ML-KEM-768, FIPS 203) and crypto-agility today for long-lived secrets.',
    },
    lesson: {
      tr: 'Kuantum bilgisayarın kesin tarihi belirsiz olsa da uzun ömürlü gizli veriler için PQC geçişi şimdiden planlanmalıdır.',
      en: 'Even though quantum timelines remain uncertain, long-term confidentiality requires PQC protection before quantum computers arrive.',
    },
  },
];

export const PHILOSOPHY_DILEMMAS: PhilosophyDilemma[] = [
  {
    id: 'math-vs-institution',
    title: { tr: 'Güven Matematikten mi, Kurumdan mı Doğar?', en: 'Does Trust Come from Mathematics or Institutions?' },
    question: {
      tr: 'Kusursuz bir eliptik eğri matematiği, kötü yönetilen bir Sertifika Otoritesi (CA) veya arka kapılı bir donanım karşısında tek başına güven sağlayabilir mi?',
      en: 'Can flawless elliptic-curve math guarantee trust on its own if a Certificate Authority (CA) is mismanaged or hardware is backdoored?',
    },
    analysis: {
      tr: 'Kriptografi güveni yok etmez; güveni yoğunlaştırır ve sınırlarını görünür kılar. Matematiksel varsayımlar (ör. LWE, ECDLP) yanında PKI yönetişimi, tedarik zinciri doğrulaması, açık kaynak denetimi ve hukuki şeffaflık bir bütün oluşturur.',
      en: 'Cryptography does not eliminate trust—it concentrates and formalizes trust boundaries. Mathematical hardness assumptions must be paired with PKI governance, open-source audits, and hardware transparency.',
    },
    principle: { tr: 'Katmanlı Güven Sınırları', en: 'Layered Trust Boundaries' },
  },
  {
    id: 'kerckhoffs-transparency',
    title: { tr: 'Kerckhoffs İlkesi: Gizlilik mi, Şeffaflık mı?', en: 'Kerckhoffs’s Principle: Secrecy vs. Transparency' },
    question: {
      tr: 'Bir güvenlik algoritmasını herkese açık yayımlamak saldırganlara yardım etmez mi?',
      en: 'Doesn’t publishing a cryptographic algorithm openly help attackers?',
    },
    analysis: {
      tr: 'Tersine: gizli tutulan algoritmalar yalnızca birkaç kişi tarafından incelenir ve kritik hatalar yıllarca fark edilmez. Açık standartlar (AES, SHA-3, ML-KEM) binlerce bağımsız kriptanalistin saldırılarına dayanarak güven kazanır.',
      en: 'Quite the opposite: secret algorithms receive minimal scrutiny and harbor hidden flaws. Open standards (AES, SHA-3, ML-KEM) earn confidence by surviving scrutiny from thousands of independent cryptanalysts.',
    },
    principle: { tr: 'Açık Tasarım, Gizli Anahtar', en: 'Open Design, Secret Key' },
  },
  {
    id: 'proof-vs-implementation',
    title: { tr: 'Matematiksel Kanıt ile Gerçek Uygulama Arasındaki Uçurum', en: 'The Gap Between Mathematical Proof and Real Implementation' },
    question: {
      tr: 'Teoride kanıtlanmış güvenli bir protokol pratikte neden kırılır?',
      en: 'Why do provably secure protocols still fail in real-world deployments?',
    },
    analysis: {
      tr: 'Çoğu gerçek dünya ihlali matematiğin kırılmasından değil; zayıf rastgelelik, nonce tekrarı, zamanlama/önbellek yan kanalları, bellek hataları (C/C++ buffer overflow) veya sertifika doğrulamasının kapatılmasından kaynaklanır.',
      en: 'Most real breaches come not from breaking the math, but from weak RNGs, nonce reuse, timing/cache side channels, memory bugs, or disabled certificate validation.',
    },
    principle: { tr: 'Teori + Sabit Zamanlı Mühendislik', en: 'Theory + Constant-Time Engineering' },
  },
  {
    id: 'privacy-vs-accountability',
    title: { tr: 'Mahremiyet ve Hesap Verebilirlik Dengesi', en: 'Privacy vs. Accountability' },
    question: {
      tr: 'Hem bireysel mahremiyeti koruyup hem de denetlenebilirlik sağlamak mümkün mü?',
      en: 'Can systems preserve individual privacy while maintaining auditability?',
    },
    analysis: {
      tr: 'Sıfır Bilgi İspatları (ZKP), seçici açıklama (selective disclosure) ve kör imzalar; kullanıcının tüm kimliğini ifşa etmeden kurallara uyduğunu matematiksel olarak kanıtlamasına olanak tanır.',
      en: 'Zero-Knowledge Proofs (ZKP), selective disclosure, and blind signatures let users mathematically prove compliance without exposing their full identity.',
    },
    principle: { tr: 'En Az İfşa (Data Minimization)', en: 'Cryptographic Data Minimization' },
  },
];

export const FORECAST_ITEMS: ForecastItem[] = [
  {
    id: 'hybrid-pqc-tls',
    title: { tr: 'Hibrit PQC (X25519 + ML-KEM) Web & API Standartlaşması', en: 'Hybrid PQC (X25519 + ML-KEM) Web & API Rollout' },
    horizon: '1-3y',
    confidence: 'high',
    assumptions: {
      tr: 'Tarayıcılar, CDN’ler ve TLS kütüphanelerinin FIPS 203 desteğini varsayılan hâle getirmesi.',
      en: 'Browsers, CDNs, and major TLS libraries enabling FIPS 203 hybrid key exchange by default.',
    },
    barriers: {
      tr: 'Eski middlebox/güvenlik duvarı cihazlarının büyük ClientHello paketlerini düşürmesi.',
      en: 'Legacy middleboxes and firewalls dropping larger fragmented ClientHello packets.',
    },
    impact: {
      tr: '"Şimdi Topla, Sonra Çöz" tehdidine karşı internet trafiğinin büyük bölümünde anında koruma.',
      en: 'Immediate protection against Harvest-Now-Decrypt-Later across mainstream internet traffic.',
    },
    reviewDate: '2027-06',
  },
  {
    id: 'crypto-agility-enterprise',
    title: { tr: 'Kurumsal Kriptografik Çeviklik & Otomatik CBOM', en: 'Enterprise Crypto-Agility & Automated CBOM' },
    horizon: '1-3y',
    confidence: 'high',
    assumptions: {
      tr: 'Yazılım malzeme listelerine (SBOM) kriptografik envanterin (CBOM) eklenmesi.',
      en: 'Adoption of Cryptography Bill of Materials (CBOM) alongside SBOM in CI/CD pipelines.',
    },
    barriers: {
      tr: 'Gömülü sistemler ve eski finansal altyapılarda sert kodlanmış RSA-1024/2048 bağımlılıkları.',
      en: 'Hardcoded legacy RSA dependencies in embedded devices and financial mainframes.',
    },
    impact: {
      tr: 'Algoritma geçiş sürelerinin yıllardan haftalara inmesi.',
      en: 'Cutting algorithm migration timelines from years down to weeks.',
    },
    reviewDate: '2027-12',
  },
  {
    id: 'zk-identity',
    title: { tr: 'ZKP Tabanlı Dijital Kimlik ve Doğrulanabilir Yetkilendirme', en: 'ZKP-Based Digital Identity & Verifiable Credentials' },
    horizon: '3-7y',
    confidence: 'medium',
    assumptions: {
      tr: 'Mobil cihazlarda milisaniye düzeyinde ZKP üretimi ve uluslararası eID standart uyumu.',
      en: 'Millisecond client-side ZK proving on smartphones and international eID standards alignment.',
    },
    barriers: {
      tr: 'Kullanıcı anahtar kurtarma (recovery) deneyimi ve devre güvenliği denetimleri.',
      en: 'User-friendly key recovery UX and formal auditing of ZK arithmetic circuits.',
    },
    impact: {
      tr: 'Yaş, vatandaşlık veya yetki doğrulamasında takip edilemez (unlinkable) mahremiyet.',
      en: 'Unlinkable privacy-preserving verification for age, credentials, and access control.',
    },
    reviewDate: '2028-06',
  },
  {
    id: 'privacy-ai',
    title: { tr: 'Mahremiyet Koruyan AI: TEE + MPC + FHE Çıkarım Hatları', en: 'Privacy-Preserving AI: TEE + MPC + FHE Inference' },
    horizon: '3-7y',
    confidence: 'medium',
    assumptions: {
      tr: 'GPU/ASIC hızlandırmalı FHE ve uzaktan doğrulanabilir gizli hesaplama (Confidential Computing) donanımlarının yaygınlaşması.',
      en: 'Mainstream Confidential Computing GPUs and specialized FHE accelerator ASICs.',
    },
    barriers: {
      tr: 'Tam Homomorfik Şifrelemenin (FHE) hâlâ düz hesaplamaya göre 100×–10.000× ek yük getirmesi.',
      en: 'FHE still incurring 100×–10,000× overhead compared to plaintext neural inference.',
    },
    impact: {
      tr: 'Tıbbi ve finansal verilerin şifresi sunucuda açılmadan AI modelleriyle işlenebilmesi.',
      en: 'Running AI inference over encrypted medical and financial data without exposing plaintext.',
    },
    reviewDate: '2028-12',
  },
  {
    id: 'crqc-horizon',
    title: { tr: 'Kriptografik Ölçekte Kuantum Bilgisayarlar & Kuantum Ağlar', en: 'Cryptographically Relevant Quantum Computers & Quantum Networks' },
    horizon: '7+y',
    confidence: 'exploratory',
    assumptions: {
      tr: 'Milyonlarca fiziksel kübit ve düşük hata oranlı mantıksal kübit hata düzeltmesinin (fault-tolerance) başarılması.',
      en: 'Breakthroughs in fault-tolerant logical qubits scaling to millions of physical qubits.',
    },
    barriers: {
      tr: 'Kübit tutarlılık süresi (decoherence), kriyojenik ölçekleme ve yüksek kapı hata oranları. Kesin tarih öngörülemez!',
      en: 'Qubit decoherence, cryogenic scaling, and gate error rates. Exact arrival date is scientifically uncertain!',
    },
    impact: {
      tr: 'RSA/ECC’nin tamamen emekliye ayrılması; PQC ve belirli kritik hatlarda fotonik/kuantum RNG & QKD kullanımı.',
      en: 'Full retirement of RSA/ECC; universal PQC and specialized photonic/quantum RNG & QKD links.',
    },
    reviewDate: '2029-01',
  },
];

export const PQC_SIZE_COMPARISON = [
  { name: 'X25519 (Classical)', type: 'KEM/KE', pk: 32, sk: 32, sigOrCt: 32, quantumSafe: false },
  { name: 'RSA-2048 (Classical)', type: 'Enc/Sig', pk: 294, sk: 1192, sigOrCt: 256, quantumSafe: false },
  { name: 'ECDSA P-256 (Classical)', type: 'Signature', pk: 64, sk: 32, sigOrCt: 64, quantumSafe: false },
  { name: 'Ed25519 (Classical)', type: 'Signature', pk: 32, sk: 32, sigOrCt: 64, quantumSafe: false },
  { name: 'ML-KEM-768 (FIPS 203)', type: 'PQC KEM', pk: 1184, sk: 2400, sigOrCt: 1088, quantumSafe: true },
  { name: 'ML-DSA-65 (FIPS 204)', type: 'PQC Sig', pk: 1952, sk: 4032, sigOrCt: 3309, quantumSafe: true },
  { name: 'SLH-DSA-128s (FIPS 205)', type: 'PQC Hash Sig', pk: 32, sk: 64, sigOrCt: 7856, quantumSafe: true },
];
