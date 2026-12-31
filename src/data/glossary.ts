import type { GlossaryTerm } from '../types/crypto';

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'kerckhoffs',
    term: { tr: 'Kerckhoffs İlkesi', en: 'Kerckhoffs’s Principle' },
    category: 'CRY-001',
    shortDef: {
      tr: 'Bir kriptosistemin güvenliği algoritmanın gizliliğine değil, yalnızca anahtarın gizliliğine dayanmalıdır.',
      en: 'A cryptosystem should remain secure even if everything about the system, except the key, is public knowledge.',
    },
    detailedDef: {
      tr: '1883’te Auguste Kerckhoffs tarafından formüle edilmiştir. "Gizlilik yoluyla güvenlik" (security through obscurity) yerine açık, hakemli ve kamuya açık analizden geçmiş algoritmalar tercih edilir.',
      en: 'Formulated by Auguste Kerckhoffs in 1883. Rejects "security through obscurity" in favor of open, publicly scrutinized algorithms where only the secret key is protected.',
    },
    example: {
      tr: 'AES’in tüm turları ve S-Box tablosu herkese açıktır; güvenliği 128/256-bit gizli anahtarın tahmin edilemezliğinden gelir.',
      en: 'All AES rounds and S-Box tables are public; security rests solely on the secrecy of the 128/256-bit key.',
    },
    standardRef: 'Kerckhoffs (1883) / Shannon Maxim',
    prerequisites: [],
    tip: {
      tr: 'Kendi gizli şifreleme algoritmanızı icat etmek yerine NIST/IETF tarafından denetlenmiş açık standartları kullanın.',
      en: 'Never invent proprietary secret ciphers; use openly audited NIST/IETF standards.',
    },
  },
  {
    id: 'modular-arithmetic',
    term: { tr: 'Modüler Aritmetik', en: 'Modular Arithmetic' },
    category: 'CRY-002',
    shortDef: {
      tr: 'Sayıların belirli bir modül n değerine bölünmesinden kalanlarla yapılan "saat aritmetiği".',
      en: 'Clock arithmetic where numbers wrap around upon reaching a fixed modulus n.',
    },
    detailedDef: {
      tr: 'a ≡ b (mod n), (a - b) farkının n ile tam bölündüğünü ifade eder. Eğer EBOB(a, n) = 1 ise a’nın mod n altında çarpımsal tersi vardır ve Genişletilmiş Öklid algoritmasıyla bulunur.',
      en: 'a ≡ b (mod n) means n divides (a - b). When gcd(a, n) = 1, a has a unique multiplicative inverse modulo n computable via the Extended Euclidean algorithm.',
    },
    formula: 'a ≡ b (mod n)  ⇔  n | (a - b),   a · a⁻¹ ≡ 1 (mod n)',
    example: {
      tr: '17 mod 5 = 2; 3 × 4 = 12 ≡ 1 (mod 11), dolayısıyla 3’ün mod 11 tersi 4’tür.',
      en: '17 mod 5 = 2; 3 × 4 = 12 ≡ 1 (mod 11), so the modular inverse of 3 mod 11 is 4.',
    },
    standardRef: 'CRY-002 Temel Matematik',
    prerequisites: [],
    tip: {
      tr: 'RSA, Diffie-Hellman ve Eliptik Eğrilerin tamamı sonlu modüler yapılar üzerinde çalışır.',
      en: 'RSA, Diffie-Hellman, and Elliptic Curves all operate over finite modular structures.',
    },
  },
  {
    id: 'entropy',
    term: { tr: 'Shannon Entropisi & Min-Entropi', en: 'Shannon Entropy & Min-Entropy' },
    category: 'CRY-003',
    shortDef: {
      tr: 'Bir rastgele kaynağın ortalama (Shannon) veya en kötü durum (min-entropi) belirsizlik ölçüsü.',
      en: 'Measures average (Shannon) or worst-case (min-entropy) unpredictability of a random source.',
    },
    detailedDef: {
      tr: 'Shannon entropisi veri sıkıştırma ve ortalama bilgi için kullanılır; kriptografide saldırganın en olası çıktıyı tahmin etmesini sınırlayan Min-Entropi (H_min) daha kritiktir.',
      en: 'Shannon entropy measures average information; in cryptography, Min-Entropy (H_min) is stricter because it bounds an attacker guessing the single most likely outcome.',
    },
    formula: 'H(X) = -Σ p_i log₂(p_i),    H_min(X) = -log₂(max_i p_i)',
    example: {
      tr: 'Hilesiz 8-bit uniform baytta H = H_min = 8 bit. Bir çıktı %50 olasılıkla geliyorsa H_min = 1 bittir.',
      en: 'A fair uniform byte has H = H_min = 8 bits. If one outcome occurs 50% of the time, H_min = 1 bit.',
    },
    standardRef: 'NIST SP 800-90B',
    prerequisites: ['probability'],
    tip: {
      tr: 'İstatistiksel rastgelelik testleri (ör. ki-kare) tek başına kriptografik güvenlik kanıtı değildir; gerçek fiziksel/kaynak modeli gerekir.',
      en: 'Statistical tests alone do not prove cryptographic security; a physical entropy source model is required.',
    },
  },
  {
    id: 'birthday-paradox',
    term: { tr: 'Doğum Günü Çakışma Sınırı', en: 'Birthday Collision Bound' },
    category: 'CRY-003',
    shortDef: {
      tr: 'İdeal bir n-bit hash fonksiyonunda çakışma bulmak için yaklaşık 2^(n/2) sorgu yeterlidir.',
      en: 'Finding a collision in an ideal n-bit hash requires roughly 2^(n/2) queries rather than 2^n.',
    },
    detailedDef: {
      tr: 'q adet rastgele çıktı üretildiğinde ikili çift sayısı q(q-1)/2 olduğundan çakışma olasılığı karekök hızında büyür. Bu nedenle 128-bit çakışma direnci için en az 256-bit hash (SHA-256) gerekir.',
      en: 'Because q samples form q(q-1)/2 pairs, collision probability grows at a square-root rate. Thus 128-bit collision resistance requires at least a 256-bit hash like SHA-256.',
    },
    formula: 'P(collision) ≈ 1 - exp(-q(q-1) / 2^(n+1))',
    example: {
      tr: 'n = 8 bit (256 olası değer) uzayında sadece q = 20 sorguda çakışma olasılığı %53’ü aşar!',
      en: 'In an 8-bit space (256 values), just q = 20 queries already exceed a 53% collision probability!',
    },
    standardRef: 'FIPS 180-4 / CRY-003',
    prerequisites: ['entropy'],
    tip: {
      tr: '256-bit hash’in çakışma güvenliği 256 bit değil, 128 bittir (doğum günü sınırı).',
      en: 'A 256-bit hash provides 128-bit collision resistance, not 256-bit, due to the birthday bound.',
    },
  },
  {
    id: 'aead',
    term: { tr: 'AEAD (Kimlik Doğrulamalı Şifreleme)', en: 'AEAD (Authenticated Encryption)' },
    category: 'CRY-005',
    shortDef: {
      tr: 'Gizlilik ve bütünlüğü tek bir mekanizmada birlikte sağlayan modern şifreleme standardı (AES-GCM, ChaCha20-Poly1305).',
      en: 'Modern encryption providing both confidentiality and integrity/authenticity together (e.g., AES-GCM, ChaCha20-Poly1305).',
    },
    detailedDef: {
      tr: 'Associated Data (AAD) şifrelenmez ama doğrulama etiketi (tag) ile korunur. Şifreli metinde veya etikette tek bir bit bile değişirse çözme işlemi reddedilir.',
      en: 'Additional Authenticated Data (AAD) is authenticated without encryption. If even a single bit of ciphertext, AAD, or tag is altered, decryption fails cleanly.',
    },
    formula: '(Ciphertext, Tag) = AEAD_Enc(Key, Nonce, Plaintext, AAD)',
    example: {
      tr: 'TLS 1.3 yalnızca AEAD şifre paketlerine (AES-256-GCM, ChaCha20-Poly1305) izin verir.',
      en: 'TLS 1.3 mandates AEAD cipher suites exclusively (AES-256-GCM, ChaCha20-Poly1305).',
    },
    standardRef: 'NIST SP 800-38D / RFC 8439',
    prerequisites: ['nonce'],
    tip: {
      tr: 'Asla yalnız CBC veya ECB ile kimlik doğrulamasız şifreleme kullanmayın; her zaman AEAD tercih edin.',
      en: 'Never use unauthenticated ECB or raw CBC; always default to AEAD.',
    },
  },
  {
    id: 'nonce',
    term: { tr: 'Nonce / IV (Tek Kullanımlık Sayı)', en: 'Nonce / IV (Number Used Once)' },
    category: 'CRY-005',
    shortDef: {
      tr: 'Aynı anahtar altında asla tekrar edilmemesi gereken başlangıç değeri.',
      en: 'An initialization value that must never repeat under the same cryptographic key.',
    },
    detailedDef: {
      tr: 'AES-GCM ve ChaCha20-Poly1305 gibi kiplerde aynı (Anahtar, Nonce) çiftinin iki kez kullanılması gizliliği ve kimlik doğrulama anahtarını felaket düzeyinde kırar.',
      en: 'Reusing the same (Key, Nonce) pair in AES-GCM or ChaCha20-Poly1305 catastrophically breaks both confidentiality (XOR of plaintexts) and authentication key secrecy.',
    },
    formula: 'C₁ ⊕ C₂ = (P₁ ⊕ KS) ⊕ (P₂ ⊕ KS) = P₁ ⊕ P₂',
    example: {
      tr: 'AES-GCM için standart nonce 96 bittir (12 bayt); rastgele üretimde ~2³² mesajda bir anahtar rotasyonu gerekir.',
      en: 'Standard AES-GCM nonce is 96 bits (12 bytes); random nonces require key rotation well before 2³² messages.',
    },
    standardRef: 'NIST SP 800-38D',
    prerequisites: ['aead'],
    tip: {
      tr: 'Nonce gizli olmak zorunda değildir, ancak aynı anahtarla benzersiz olması zorunludur.',
      en: 'A nonce does not need to be secret, but it MUST be unique per key.',
    },
  },
  {
    id: 'avalanche',
    term: { tr: 'Çığ Etkisi (Avalanche Effect)', en: 'Avalanche Effect' },
    category: 'CRY-007',
    shortDef: {
      tr: 'Girdideki tek bir bit değişikliğinin çıktının yaklaşık %50 bitini öngörülemez biçimde değiştirmesi.',
      en: 'Flipping a single input bit causes roughly 50% of output bits to change unpredictably.',
    },
    detailedDef: {
      tr: 'Kriptografik hash fonksiyonları (SHA-256) ve blok şifreleri (AES) için temel tasarım ölçütüdür. Girdi ile çıktı arasında korelasyon kurulmasını engeller.',
      en: 'A fundamental diffusion property of cryptographic hashes (SHA-256) and block ciphers (AES), preventing input-output correlation.',
    },
    formula: 'E[HammingDistance(H(x), H(x ⊕ e_i))] ≈ n / 2',
    example: {
      tr: '"abc" ile "abd" girdilerinin SHA-256 özetleri arasında 256 bitten yaklaşık 128’i farklıdır.',
      en: 'SHA-256 digests of "abc" and "abd" differ in roughly 128 out of 256 bits.',
    },
    standardRef: 'FIPS 180-4 / Shannon Diffusion',
    prerequisites: ['sha256'],
    tip: {
      tr: 'Laboratuvar bölümündeki SIM-09 Hash Avalanche deneyinde 1 bit değişikliğini canlı olarak gözlemleyebilirsiniz.',
      en: 'Observe a 1-bit flip live in the SIM-09 Hash Avalanche lab.',
    },
  },
  {
    id: 'sha256',
    term: { tr: 'SHA-256 (Kriptografik Özet)', en: 'SHA-256 (Cryptographic Hash)' },
    category: 'CRY-007',
    shortDef: {
      tr: 'Herhangi bir uzunluktaki veriyi sabit 256-bit (64 hex karakter) parmak izine dönüştüren tek yönlü fonksiyon.',
      en: 'One-way function mapping arbitrary-length data to a fixed 256-bit (64 hex char) digest.',
    },
    detailedDef: {
      tr: 'Ön-görüntü direnci, ikinci ön-görüntü direnci ve çakışma direnci sağlar. Hash şifreleme değildir: tersi alınamaz ve gizli anahtar içermez.',
      en: 'Provides preimage, second-preimage, and collision resistance. Hashing is NOT encryption: it is non-reversible and keyless.',
    },
    formula: 'SHA-256("abc") = ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    example: {
      tr: 'Yazılım indirme doğrulaması, Merkle ağaçları, Git commit kimlikleri ve dijital imza özetleme.',
      en: 'Software download integrity, Merkle trees, Git commit IDs, and hashing messages before signing.',
    },
    standardRef: 'NIST FIPS 180-4',
    prerequisites: ['avalanche'],
    tip: {
      tr: 'Parola saklamak için asla düz SHA-256 kullanmayın; bellek-zorlu Argon2id veya scrypt kullanın.',
      en: 'Never store passwords with raw SHA-256; use memory-hard Argon2id or scrypt.',
    },
  },
  {
    id: 'diffie-hellman',
    term: { tr: 'Diffie–Hellman (DH / ECDH)', en: 'Diffie–Hellman (DH / ECDH)' },
    category: 'CRY-006',
    shortDef: {
      tr: 'Açık bir kanal üzerinden iki tarafın ortak gizli anahtar üretmesini sağlayan anahtar anlaşması protokolü.',
      en: 'Key agreement protocol enabling two parties to establish a shared secret over a public channel.',
    },
    detailedDef: {
      tr: 'Alice g^a, Bob g^b gönderir; ikisi de g^(ab) değerini hesaplar. Dinleyici Eve g^a ve g^b’yi görse de ayrık logaritma zorluğu nedeniyle g^(ab)’yi bulamaz. Aktif MITM saldırısına karşı imzayla doğrulanmalıdır.',
      en: 'Alice sends g^a, Bob sends g^b; both compute g^(ab). Eavesdropper Eve cannot derive g^(ab) due to the discrete log problem. Must be authenticated to stop MITM attacks.',
    },
    formula: 'S = (g^b)^a mod p = (g^a)^b mod p',
    example: {
      tr: 'TLS 1.3’te X25519 (Eliptik Eğri Diffie-Hellman) ile her oturum için geçici anahtar anlaşması yapılır.',
      en: 'TLS 1.3 uses X25519 (Elliptic Curve Diffie-Hellman) to negotiate ephemeral session keys.',
    },
    standardRef: 'RFC 7748 (X25519) / RFC 3526',
    prerequisites: ['modular-arithmetic'],
    tip: {
      tr: 'Kimlik doğrulamasız DH, ortadaki adam (MITM) saldırısına açıktır; mutlaka sertifika veya imza ile eşleştirin.',
      en: 'Unauthenticated DH is vulnerable to MITM; always pair with signatures or certificates.',
    },
  },
  {
    id: 'ecc',
    term: { tr: 'Eliptik Eğri Kriptografisi (ECC)', en: 'Elliptic Curve Cryptography (ECC)' },
    category: 'CRY-006',
    shortDef: {
      tr: 'Sonlu cisimler üzerindeki eliptik eğri nokta toplama grubuna dayanan kompakt açık anahtar kriptografisi.',
      en: 'Compact public-key cryptography based on the point-addition group of elliptic curves over finite fields.',
    },
    detailedDef: {
      tr: 'Skaler çarpım Q = k·P hızlıdır; ancak P ve Q bilindiğinde k’yı bulmak (ECDLP) klasik bilgisayarlar için üstel zorluktadır.',
      en: 'Scalar multiplication Q = k·P is fast, while recovering k from P and Q (ECDLP) is exponentially hard for classical computers.',
    },
    formula: 'E(𝔽_p): y² ≡ x³ + ax + b (mod p),   Q = k · P',
    example: {
      tr: 'Curve25519 (X25519/Ed25519) ve NIST P-256 modern web ve blockchain sistemlerinin temelidir.',
      en: 'Curve25519 (X25519/Ed25519) and NIST P-256 underpin modern web and blockchain security.',
    },
    standardRef: 'RFC 7748 / RFC 8032 / FIPS 186-5',
    prerequisites: ['modular-arithmetic'],
    tip: {
      tr: 'ECDSA imzalarında k rastgele sayısı (nonce) iki kez kullanılırsa özel anahtar anında açığa çıkar! Ed25519 deterministik nonce ile bu hatayı önler.',
      en: 'Reusing nonce k in ECDSA immediately leaks the private key! Ed25519 avoids this with deterministic nonces.',
    },
  },
  {
    id: 'digital-signature',
    term: { tr: 'Dijital İmza', en: 'Digital Signature' },
    category: 'CRY-010',
    shortDef: {
      tr: 'Özel anahtarla oluşturulan, açık anahtarla herkesin doğrulayabildiği kriptografik bütünlük ve kaynak kanıtı.',
      en: 'Cryptographic proof of authenticity and integrity created with a private key and verified with a public key.',
    },
    detailedDef: {
      tr: 'Veri değiştirilirse veya farklı bir anahtarla imzalanırsa doğrulama başarısız olur. Gizlilik (şifreleme) sağlamaz; mesajın kaynağını ve değişmediğini kanıtlar.',
      en: 'Verification fails if the message is modified or signed with a different key. Provides authenticity and integrity, NOT confidentiality.',
    },
    formula: 'σ = Sign(sk, H(m)),   Verify(pk, m, σ) ∈ {true, false}',
    example: {
      tr: 'TLS sertifikaları, Git commit imzaları, yazılım paketleri ve AI model manifest doğrulaması.',
      en: 'TLS certificates, Git commit signing, software releases, and AI model manifest verification.',
    },
    standardRef: 'FIPS 186-5 / RFC 8032 (Ed25519) / FIPS 204 (ML-DSA)',
    prerequisites: ['sha256', 'ecc'],
    tip: {
      tr: 'Kriptografik imza yalnızca kimliği ve bütünlüğü doğrular; içeriğin zararsız veya anlamsal olarak güvenli olduğunu garanti etmez.',
      en: 'A signature proves origin and integrity only—not that the signed content is semantically safe.',
    },
  },
  {
    id: 'pki',
    term: { tr: 'PKI ve Güven Zinciri', en: 'PKI & Chain of Trust' },
    category: 'CRY-010',
    shortDef: {
      tr: 'Açık anahtarları gerçek kimliklere (alan adı, kurum) bağlayan sertifika otoriteleri (CA) ve X.509 altyapısı.',
      en: 'Public Key Infrastructure binding public keys to identities via Certificate Authorities (CAs) and X.509 certificates.',
    },
    detailedDef: {
      tr: 'Tarayıcılar yerleşik Kök CA listesinden başlayarak Ara CA ve sunucu sertifikasını imza zinciri, geçerlilik tarihi ve alan adı (SAN) açısından doğrular.',
      en: 'Browsers validate a leaf server certificate up through intermediate CAs to a trusted Root CA, checking signatures, expiry, revocation, and SAN hostname.',
    },
    example: {
      tr: 'HTTPS bağlantısında alan adı uyuşmazlığı veya süresi dolmuş sertifika uyarısı asla atlanmamalıdır.',
      en: 'Never bypass browser warnings for hostname mismatches or untrusted/expired certificates.',
    },
    standardRef: 'RFC 5280 (X.509 PKI)',
    prerequisites: ['digital-signature'],
    tip: {
      tr: 'Açık anahtar matematiği kusursuz olsa bile yanlış bir açık anahtara güvenirseniz MITM saldırısına maruz kalırsınız.',
      en: 'Even perfect public-key math fails if you trust the wrong public key—PKI solves key binding.',
    },
  },
  {
    id: 'forward-secrecy',
    term: { tr: 'İleri Gizlilik (Forward Secrecy)', en: 'Forward Secrecy (PFS)' },
    category: 'CRY-011',
    shortDef: {
      tr: 'Uzun vadeli sunucu anahtarı gelecekte ele geçirilse bile geçmiş oturumların çözülememesi özelliği.',
      en: 'Guarantees that compromise of long-term keys does not compromise past session keys.',
    },
    detailedDef: {
      tr: 'Her oturum için geçici (ephemeral) ECDHE/ML-KEM anahtar çiftleri üretilir ve oturum sonunda RAM’den silinir. TLS 1.3’te zorunludur.',
      en: 'Achieved by generating fresh ephemeral ECDHE/ML-KEM keys per session and discarding them afterward. Mandatory in TLS 1.3.',
    },
    example: {
      tr: 'TLS 1.3 + X25519 veya Signal Double Ratchet protokolü.',
      en: 'TLS 1.3 with X25519, or the Signal Double Ratchet protocol.',
    },
    standardRef: 'RFC 8446 (TLS 1.3)',
    prerequisites: ['diffie-hellman'],
    tip: {
      tr: 'Statik RSA anahtar aktarımı ileri gizlilik sağlamadığı için TLS 1.3’ten tamamen çıkarılmıştır.',
      en: 'Static RSA key transport was removed from TLS 1.3 specifically because it lacks forward secrecy.',
    },
  },
  {
    id: 'merkle-tree',
    term: { tr: 'Merkle Ağacı', en: 'Merkle Tree' },
    category: 'CRY-015',
    shortDef: {
      tr: 'Yaprakların özetlenip ikili olarak kök özetine (Merkle Root) indirgenmesiyle O(log N) üyelik ispatı sunan veri yapısı.',
      en: 'Hash tree summarizing leaf records into a single Merkle Root, enabling O(log N) inclusion proofs.',
    },
    detailedDef: {
      tr: 'Tek bir yaprak verisi değiştiğinde üst düğümlerden köke kadar tüm özetler değişir. Büyük veri kümelerinde tüm veriyi indirmeden tek bir kaydın varlığını doğrulamayı sağlar.',
      en: 'Altering any leaf changes every parent hash up to the root. Allows compact cryptographic proof that a transaction belongs to a block without downloading all transactions.',
    },
    formula: 'H_parent = Hash(0x01 || H_left || H_right),   Proof size = O(log₂ N)',
    example: {
      tr: 'Blockchain blok başlıkları, Certificate Transparency günlükleri ve IPFS içerik adresleme.',
      en: 'Blockchain block headers, Certificate Transparency logs, and IPFS content addressing.',
    },
    standardRef: 'Ralph Merkle (1979) / RFC 6962',
    prerequisites: ['sha256'],
    tip: {
      tr: 'İkinci ön-görüntü saldırılarını önlemek için yaprak (0x00) ve iç düğüm (0x01) özetlerinde alan ayrımı (domain separation) yapılır.',
      en: 'Use domain separation (0x00 for leaves, 0x01 for internal nodes) to prevent second-preimage tree attacks.',
    },
  },
  {
    id: 'pqc',
    term: { tr: 'Kuantum Sonrası Kriptografi (PQC)', en: 'Post-Quantum Cryptography (PQC)' },
    category: 'CRY-018',
    shortDef: {
      tr: 'Hem klasik hem de büyük ölçekli kuantum bilgisayarlara karşı güvenli olacak şekilde tasarlanan kriptografik algoritmalar.',
      en: 'Cryptographic algorithms designed to resist both classical and large-scale quantum computers.',
    },
    detailedDef: {
      tr: 'Shor algoritması RSA ve ECC’yi kırabilir. NIST 2024’te kafes tabanlı ML-KEM (FIPS 203), ML-DSA (FIPS 204) ve hash tabanlı SLH-DSA (FIPS 205) standartlarını yayımladı.',
      en: 'Shor’s algorithm threatens RSA and ECC. In 2024 NIST standardized lattice-based ML-KEM (FIPS 203), ML-DSA (FIPS 204), and hash-based SLH-DSA (FIPS 205).',
    },
    formula: 'Module-LWE: b = A·s + e (mod q)',
    example: {
      tr: 'Chrome ve Cloudflare’de kullanılan X25519MLKEM768 hibrit TLS anahtar anlaşması.',
      en: 'Hybrid X25519MLKEM768 TLS key agreement deployed in modern browsers and CDNs.',
    },
    standardRef: 'NIST FIPS 203, 204, 205 (2024)',
    prerequisites: ['ecc', 'kem'],
    tip: {
      tr: 'PQC standart bir kuantum bilgisayar gerektirmez; normal klasik CPU’larda çalışır.',
      en: 'PQC runs on ordinary classical CPUs—it does not require quantum hardware.',
    },
  },
  {
    id: 'crypto-agility',
    term: { tr: 'Kriptografik Çeviklik (Crypto-Agility)', en: 'Crypto-Agility' },
    category: 'CRY-024',
    shortDef: {
      tr: 'Sistem mimarisini baştan yazmadan kriptografik algoritmaları ve anahtar boyutlarını güvenle değiştirebilme yeteneği.',
      en: 'Architectural ability to swap cryptographic algorithms and parameters safely without major system rewrites.',
    },
    detailedDef: {
      tr: 'Klasik algoritmalardan PQC’ye geçişte veya bir algoritmada zafiyet bulunduğunda hızlı güncelleme yapılmasını sağlar.',
      en: 'Essential for smooth migration from classical crypto to PQC or rapid response when a primitive is weakened.',
    },
    example: {
      tr: 'Algoritma kimliklerini sürümlemek, anahtar sarmalama katmanları ve protokol müzakeresi kullanmak.',
      en: 'Versioning algorithm IDs, abstracting KMS interfaces, and supporting protocol negotiation.',
    },
    standardRef: 'NIST IR 8547 / ENISA',
    prerequisites: ['pqc'],
    tip: {
      tr: 'Algoritma adlarını ve sabit bayt uzunluklarını veritabanı şemasına sert kodlamayın.',
      en: 'Avoid hardcoding algorithm names or fixed key/signature byte lengths into database schemas.',
    },
  },
  {
    id: 'side-channel',
    term: { tr: 'Yan Kanal Sızıntısı (Side-Channel)', en: 'Side-Channel Leakage' },
    category: 'CRY-013',
    shortDef: {
      tr: 'Matematiksel olarak güçlü bir algoritmanın çalışma süresi, önbellek erişimi veya güç tüketiminden gizli anahtar sızdırması.',
      en: 'Leaking secret keys via execution timing, cache access patterns, power draw, or EM emissions rather than breaking the math.',
    },
    detailedDef: {
      tr: 'Gizli veriye bağlı if dallanmaları veya dizi indekslemeleri zamanlama/cache farkı yaratır. Sabit zamanlı (constant-time) kodlama, donanım AES-NI ve masking ile önlenir.',
      en: 'Secret-dependent branches or table lookups create timing/cache differences. Mitigated by constant-time code, hardware AES-NI, and masking.',
    },
    example: {
      tr: 'MAC etiketi karşılaştırırken erken dönen `==` yerine sabit zamanlı XOR birikimli karşılaştırma kullanmak.',
      en: 'Comparing MAC tags with constant-time XOR accumulation instead of early-exit string equality.',
    },
    standardRef: 'Kocher (1996) / FIPS 140-3',
    prerequisites: ['aes-ni'],
    tip: {
      tr: 'Güvenli matematik tek başına yetmez; uygulama donanım düzeyinde de sabit zamanlı olmalıdır.',
      en: 'Strong math is not enough; implementations must also be constant-time at the hardware level.',
    },
  },
  {
    id: 'aes-ni',
    term: { tr: 'AES-NI & Donanım Hızlandırma', en: 'AES-NI & Hardware Acceleration' },
    category: 'CRY-013',
    shortDef: {
      tr: 'AES turlarını doğrudan işlemci komutlarıyla sabit sürede çalıştıran donanım uzantısı.',
      en: 'CPU instruction set extension executing AES rounds directly in silicon in constant time.',
    },
    detailedDef: {
      tr: 'Hem performansı katlar hem de yazılım S-Box bellek erişimlerinden kaynaklanan önbellek zamanlama (cache-timing) yan kanal saldırılarını ortadan kaldırır.',
      en: 'Boosts throughput dramatically while eliminating cache-timing side channels caused by software S-Box lookup tables.',
    },
    example: {
      tr: 'x86 AESENC/AESDEC, ARMv8 Crypto Extensions (AESE/AESD) ve RISC-V Zkn uzantıları.',
      en: 'x86 AESENC/AESDEC, ARMv8 Crypto Extensions (AESE/AESD), and RISC-V Zkn extensions.',
    },
    standardRef: 'Intel AES-NI / ARMv8-A / RISC-V Zkn',
    prerequisites: ['side-channel'],
    tip: {
      tr: 'Modern kripto kütüphaneleri (OpenSSL, RustCrypto, BoringSSL) donanım desteğini çalışma zamanında otomatik algılar.',
      en: 'Modern audited libraries (OpenSSL, RustCrypto, BoringSSL) auto-detect hardware crypto extensions at runtime.',
    },
  },
  {
    id: 'kem',
    term: { tr: 'KEM (Anahtar Kapsülleme Mekanizması)', en: 'KEM (Key Encapsulation Mechanism)' },
    category: 'CRY-006',
    shortDef: {
      tr: 'Açık anahtarla doğrudan mesaj şifrelemek yerine rastgele bir simetrik oturum anahtarı üretip kapsülleyen modern yapı.',
      en: 'Modern public-key primitive that generates and encapsulates a random symmetric session key rather than encrypting arbitrary messages.',
    },
    detailedDef: {
      tr: 'ML-KEM (FIPS 203) ve HPKE (RFC 9180) KEM mimarisini kullanır. Kapsüllenen simetrik anahtar daha sonra AEAD (AES-GCM/ChaCha20) ile veriyi şifreler.',
      en: 'Used by ML-KEM (FIPS 203) and HPKE (RFC 9180). The encapsulated shared secret then feeds an AEAD cipher for bulk data.',
    },
    formula: '(ct, ss) = Encaps(pk),   ss = Decaps(sk, ct)',
    example: {
      tr: 'ML-KEM-768 + HKDF + AES-256-GCM hibrit şifreleme hattı.',
      en: 'ML-KEM-768 + HKDF + AES-256-GCM hybrid encryption pipeline.',
    },
    standardRef: 'NIST FIPS 203 / RFC 9180 (HPKE)',
    prerequisites: ['aead', 'pqc'],
    tip: {
      tr: 'Büyük dosyaları asla doğrudan RSA veya PQC ile şifrelemeyin; KEM + AEAD hibrit modeli kullanın.',
      en: 'Never encrypt large payloads directly with asymmetric crypto; always use KEM + AEAD.',
    },
  },
  {
    id: 'kdf',
    term: { tr: 'KDF & Parola Türetme (HKDF / Argon2id)', en: 'KDF & Password Hashing (HKDF / Argon2id)' },
    category: 'CRY-007',
    shortDef: {
      tr: 'Yüksek entropili anahtarlardan alt anahtar türeten (HKDF) veya insan parolalarını bellek-zorlu yavaşlatan (Argon2id) fonksiyonlar.',
      en: 'Functions deriving subkeys from high-entropy secrets (HKDF) or hardening human passwords with memory-hard cost (Argon2id).',
    },
    detailedDef: {
      tr: 'HKDF hızlıdır ve yüksek entropili paylaşılan sırlardan (ör. ECDH) oturum anahtarları türetir. Argon2id ise tuz (salt) ve yüksek RAM maliyetiyle GPU/ASIC parola kırmasını yavaşlatır.',
      en: 'HKDF is fast and derives session keys from high-entropy secrets (e.g., ECDH). Argon2id uses salt plus high RAM cost to resist GPU/ASIC password cracking.',
    },
    formula: 'Argon2id(password, salt, memory_MiB, iterations, parallelism)',
    example: {
      tr: 'TLS 1.3 anahtar takvimi için HKDF; kullanıcı giriş parolası saklama için Argon2id.',
      en: 'HKDF for TLS 1.3 key schedule; Argon2id for user authentication password storage.',
    },
    standardRef: 'RFC 5869 (HKDF) / RFC 9106 (Argon2)',
    prerequisites: ['sha256'],
    tip: {
      tr: 'HKDF ile Argon2id birbirinin yerine kullanılmaz: düşük entropili parolalarda her zaman Argon2id/scrypt gerekir.',
      en: 'Do not confuse HKDF and Argon2id: low-entropy human passwords always require Argon2id or scrypt.',
    },
  },
  {
    id: 'frequency-analysis',
    term: { tr: 'Frekans Analizi', en: 'Frequency Analysis' },
    category: 'CRY-012',
    shortDef: {
      tr: 'Şifreli metindeki karakter sıklıklarını doğal dilin bilinen harf dağılımıyla karşılaştıran klasik kriptanaliz tekniği.',
      en: 'Classical cryptanalysis comparing ciphertext character frequencies against known natural-language distributions.',
    },
    detailedDef: {
      tr: '9. yüzyılda El-Kindi tarafından geliştirildi. Türkçe’de A, E, İ, N, R; İngilizce’de E, T, A, O, I harfleri en sık görülür.',
      en: 'Pioneered by Al-Kindi in the 9th century. In English E, T, A, O, I dominate; in Turkish A, E, İ, N, R dominate.',
    },
    example: {
      tr: 'Laboratuvarda Sezar şifresini frekans grafiğine bakarak anahtarı bilmeden çözebilirsiniz.',
      en: 'Crack a Caesar ciphertext in the Lab purely by inspecting its frequency bar chart.',
    },
    standardRef: 'El-Kindi (~850)',
    prerequisites: [],
    tip: {
      tr: 'Modern şifreler çıktıyı istatistiksel olarak uniform (düz) dağılıma yakınlaştırarak frekans analizini etkisiz kılar.',
      en: 'Modern ciphers produce statistically uniform output, completely neutralizing frequency analysis.',
    },
  },
  {
    id: 'zkp',
    term: { tr: 'Sıfır Bilgi İspatı (ZKP)', en: 'Zero-Knowledge Proof (ZKP)' },
    category: 'CRY-017',
    shortDef: {
      tr: 'Bir bilginin kendisini açıklamadan o bilgiye sahip olduğunu veya bir hesaplamanın doğru yapıldığını matematiksel olarak kanıtlama.',
      en: 'Proving possession of a secret or correctness of a computation without revealing the underlying secret.',
    },
    detailedDef: {
      tr: 'Üç temel özelliği vardır: Tamlık (completeness), Sağlamlık (soundness) ve Sıfır Bilgi (zero-knowledge). zk-SNARK ve zk-STARK sistemleri kimlik doğrulama ve blockchain ölçeklemesinde kullanılır.',
      en: 'Satisfies Completeness, Soundness, and Zero-Knowledge. zk-SNARKs and zk-STARKs power privacy-preserving identity and blockchain rollups.',
    },
    example: {
      tr: 'Doğum tarihini paylaşmadan 18 yaşından büyük olduğunu kriptografik olarak kanıtlamak.',
      en: 'Cryptographically proving you are over 18 without revealing your exact birth date.',
    },
    standardRef: 'Goldwasser-Micali-Rackoff (1985) / ZKProof',
    prerequisites: ['modular-arithmetic', 'sha256'],
    tip: {
      tr: 'ZKP devre (circuit) hataları geçersiz ispatların kabul edilmesine yol açabilir; biçimsel doğrulama kritiktir.',
      en: 'Under-constrained ZK circuits can allow forged proofs; formal auditing of constraints is critical.',
    },
  },
  {
    id: 'tls13',
    term: { tr: 'TLS 1.3 Protokolü', en: 'TLS 1.3 Protocol' },
    category: 'CRY-011',
    shortDef: {
      tr: 'Web ve API iletişiminde gizlilik, bütünlük ve kimlik doğrulaması sağlayan modern taşıma katmanı güvenlik standardı.',
      en: 'Modern transport security protocol providing confidentiality, integrity, and authentication for the web and APIs.',
    },
    detailedDef: {
      tr: '1-RTT el sıkışma, zorunlu geçici ECDHE/PQC anahtar anlaşması (Forward Secrecy), şifrelenmiş sertifika değişimi ve yalnız AEAD şifre paketleri sunar.',
      en: 'Features a 1-RTT handshake, mandatory ephemeral ECDHE/PQC key exchange (Forward Secrecy), encrypted certificates, and AEAD-only cipher suites.',
    },
    example: {
      tr: 'Tarayıcınızda HTTPS adres çubuğundaki bağlantı güvenliği TLS 1.3 ile sağlanır.',
      en: 'Every modern HTTPS connection in your browser is secured by TLS 1.3.',
    },
    standardRef: 'IETF RFC 8446',
    prerequisites: ['aead', 'pki', 'forward-secrecy'],
    tip: {
      tr: 'TLS 1.3 yalnızca aktarım halindeki (in-transit) veriyi korur; sunucuda depolanan veri için ayrı koruma gerekir.',
      en: 'TLS 1.3 protects data in transit only; data at rest requires separate encryption and access controls.',
    },
  },
  {
    id: 'caesar',
    term: { tr: 'Sezar Şifresi', en: 'Caesar Cipher' },
    category: 'CRY-004',
    shortDef: {
      tr: 'Her harfi alfabede sabit bir kaydırma değeriyle değiştiren en basit klasik ikame şifresi.',
      en: 'The simplest classical substitution cipher shifting each letter by a fixed alphabet offset.',
    },
    detailedDef: {
      tr: 'Yalnızca modüler aritmetik ve kriptanaliz girişi için eğitim aracı olarak kullanılır. Gerçek gizlilik sağlamaz.',
      en: 'Used solely to teach modular arithmetic and cryptanalysis basics; offers zero real security.',
    },
    formula: 'C = (P + k) mod 26,   P = (C - k) mod 26',
    example: {
      tr: 'k = 3 için "KRIPTO" → "NULSWR".',
      en: 'With k = 3, "CRYPTO" → "FUBSWR".',
    },
    standardRef: 'Tarihsel / Historical (CRY-004)',
    prerequisites: ['modular-arithmetic'],
    tip: {
      tr: 'Klasik şifreler hiçbir zaman gerçek veri korumada kullanılmamalıdır.',
      en: 'Classical ciphers must never be used to protect real data.',
    },
  },
  {
    id: 'rsa',
    term: { tr: 'RSA Kriptosistemi', en: 'RSA Cryptosystem' },
    category: 'CRY-006',
    shortDef: {
      tr: 'İki büyük asal sayının çarpımını çarpanlarına ayırmanın zorluğuna dayanan klasik açık anahtar algoritması.',
      en: 'Classic public-key algorithm based on the difficulty of factoring the product of two large primes.',
    },
    detailedDef: {
      tr: 'Ders kitabı RSA (padding olmadan) güvensizdir. Gerçek kullanımda şifreleme için OAEP, imza için PSS dolgusu ve en az 2048/3072 bit anahtar gerekir.',
      en: 'Textbook RSA (without padding) is insecure. Real deployments require OAEP for encryption, PSS for signatures, and at least 2048/3072-bit moduli.',
    },
    formula: 'n = p·q,   c = m^e mod n,   m = c^d mod n',
    example: {
      tr: 'Eski PKI sertifikaları ve belge imzalama sistemlerinde yaygındır; yeni tasarımlarda Ed25519/PQC tercih edilir.',
      en: 'Common in legacy PKI and document signing; modern designs prefer Ed25519/X25519 and PQC.',
    },
    standardRef: 'RFC 8017 (PKCS #1 v2.2) / FIPS 186-5',
    prerequisites: ['modular-arithmetic'],
    tip: {
      tr: 'Ders kitabı RSA çarpımsal olarak şekillendirilebilir (malleable) olduğundan asla dolgusuz kullanılmaz.',
      en: 'Textbook RSA is multiplicatively malleable—never use RSA without OAEP/PSS padding.',
    },
  },
  {
    id: 'probability',
    term: { tr: 'Olasılık ve Anahtar Uzayı', en: 'Probability & Keyspace' },
    category: 'CRY-003',
    shortDef: {
      tr: 'Uniform n-bit anahtar uzayında tek tahmin başarı olasılığı 2⁻ⁿ, q farklı tahminde min(q / 2ⁿ, 1) olur.',
      en: 'In a uniform n-bit keyspace, one guess succeeds with probability 2⁻ⁿ, and q distinct guesses with min(q / 2ⁿ, 1).',
    },
    detailedDef: {
      tr: '128-bit güvenlikte 2¹²⁸ ≈ 3.4 × 10³⁸ olasılık vardır; kaba kuvvet araması fiziksel enerji sınırları gereği imkânsızdır.',
      en: 'At 128-bit security, 2¹²⁸ ≈ 3.4 × 10³⁸ keys make brute-force search physically infeasible.',
    },
    formula: 'P(1 guess) = 2⁻ⁿ,   P(q distinct guesses) = min(q / 2ⁿ, 1)',
    example: {
      tr: '16-bit anahtar 65.536 denemede kesin kırılır; 128-bit anahtar evrenin yaşı boyunca kırılamaz.',
      en: 'A 16-bit key falls in 65,536 tries; a 128-bit uniform key is unreachable over the age of the universe.',
    },
    standardRef: 'NIST SP 800-57',
    prerequisites: [],
    tip: {
      tr: 'Bu formül yalnızca anahtarın gerçek uniform rastgelelikle üretildiği varsayımı altında geçerlidir!',
      en: 'This bound only holds under the assumption that keys are generated uniformly at random!',
    },
  },
  {
    id: 'hmac',
    term: { tr: 'HMAC (Anahtarlı Özet Doğrulama Kodu)', en: 'HMAC (Hash-Based Message Authentication Code)' },
    category: 'CRY-007',
    shortDef: {
      tr: 'Gizli anahtar ve kriptografik hash birleşimiyle mesaj bütünlüğü ve kimlik doğrulaması sağlayan standart.',
      en: 'Standard combining a secret key and cryptographic hash to provide message integrity and authenticity.',
    },
    detailedDef: {
      tr: 'Düz H(key || msg) yapısı SHA-256’da uzunluk uzatma (length-extension) saldırısına açıktır. HMAC iç ve dış dolgu (ipad/opad) ile iki katmanlı özet alarak bu zafiyeti tamamen giderir.',
      en: 'Raw H(key || msg) is vulnerable to length-extension attacks on SHA-256. HMAC uses nested inner/outer padding (ipad/opad) to eliminate this flaw.',
    },
    formula: 'HMAC(K, m) = H((K′ ⊕ opad) || H((K′ ⊕ ipad) || m))',
    example: {
      tr: 'API webhook imzalama, JWT (HS256), TLS Finished doğrulaması ve HKDF yapı taşı.',
      en: 'API webhook signing, JWT (HS256), TLS Finished verification, and HKDF building block.',
    },
    standardRef: 'RFC 2104 / FIPS 198-1',
    prerequisites: ['sha256'],
    tip: {
      tr: 'HMAC etiketlerini karşılaştırırken zamanlama yan kanalını önlemek için daima sabit zamanlı (constant-time) karşılaştırma kullanın.',
      en: 'Always compare HMAC tags using constant-time comparison to prevent timing side-channels.',
    },
  },
  {
    id: 'ecb-mode',
    term: { tr: 'ECB Kipi ve Desen Sızıntısı', en: 'ECB Mode & Pattern Leakage' },
    category: 'CRY-005',
    shortDef: {
      tr: 'Her düz metin bloğunu aynı anahtarla bağımsız şifreleyen, aynı girdiden aynı çıktıyı üreterek desen sızdıran güvensiz blok kipi.',
      en: 'Insecure block cipher mode encrypting identical plaintext blocks into identical ciphertext blocks, leaking structural patterns.',
    },
    detailedDef: {
      tr: 'Electronic Codebook (ECB) nonce/IV kullanmaz. Görüntü veya tekrarlayan veriler ECB ile şifrelendiğinde orijinal şekil ve blok tekrarları şifreli veride görünür kalır.',
      en: 'Electronic Codebook (ECB) uses no nonce/IV. Encrypting structured data or images preserves visible patterns in the ciphertext.',
    },
    formula: 'C_i = E_K(P_i)   ⇒   P_i = P_j  ⇒  C_i = C_j',
    example: {
      tr: 'Ünlü "ECB Pengueni" örneğinde AES-ECB ile şifrelenmiş görselde penguen silüeti açıkça seçilebilir.',
      en: 'In the famous "ECB Penguin" demo, the penguin silhouette remains clearly visible after AES-ECB encryption.',
    },
    standardRef: 'NIST SP 800-38A (Kaçının / Avoid)',
    prerequisites: ['aead'],
    tip: {
      tr: 'Gerçek uygulamalarda asla ECB kullanmayın; her zaman benzersiz nonce ile AES-GCM veya ChaCha20-Poly1305 kullanın.',
      en: 'Never use ECB in production; always use AES-GCM or ChaCha20-Poly1305 with a unique nonce.',
    },
  },
  {
    id: 'fhe',
    term: { tr: 'Homomorfik Şifreleme (FHE)', en: 'Fully Homomorphic Encryption (FHE)' },
    category: 'CRY-017',
    shortDef: {
      tr: 'Şifreli veriyi şifresini açmadan doğrudan üzerinde toplama ve çarpma işlemleri yapabilmeye olanak tanıyan ileri kriptografi.',
      en: 'Advanced cryptography enabling arithmetic computations directly on encrypted data without decrypting it first.',
    },
    detailedDef: {
      tr: 'Kafes (RLWE) tabanlı BGV, BFV ve CKKS şemaları, bulut sunucularının veriyi hiç görmeden AI çıkarımı veya istatistik hesaplaması yapmasını sağlar; ancak hesaplama maliyeti yüksektir.',
      en: 'Lattice-based schemes (BGV, BFV, CKKS) allow untrusted servers to run analytics or AI inference on ciphertexts without seeing plaintext, at significant compute overhead.',
    },
    formula: 'Dec(Enc(a) ⊕ Enc(b)) = a + b,   Dec(Enc(a) ⊗ Enc(b)) = a · b',
    example: {
      tr: 'Hastane verilerinin şifreli hâlde bulut AI modelinden geçirilip sonucun yalnız hastanede çözülmesi.',
      en: 'Running encrypted hospital records through a cloud AI model so only the hospital can decrypt the diagnosis.',
    },
    standardRef: 'HomomorphicEncryption.org / ISO',
    prerequisites: ['pqc'],
    tip: {
      tr: 'FHE gizliliği korur ancak gürültü (noise) büyümesini yönetmek için "bootstrapping" adımı yüksek CPU/GPU gücü gerektirir.',
      en: 'FHE preserves confidentiality, but noise management via bootstrapping demands heavy compute.',
    },
  },
  {
    id: 'mpc',
    term: { tr: 'Çok Taraflı Güvenli Hesaplama (MPC)', en: 'Secure Multi-Party Computation (MPC)' },
    category: 'CRY-017',
    shortDef: {
      tr: 'Birden çok tarafın kendi gizli girdilerini birbirine açıklamadan ortak bir fonksiyonun sonucunu hesaplaması.',
      en: 'Allows multiple parties to jointly compute a function over their private inputs without revealing those inputs.',
    },
    detailedDef: {
      tr: 'Shamir Gizli Paylaşımı, eşik imzaları (Threshold Signatures) ve federated learning güvenli toplama (secure aggregation) süreçlerinde kullanılır.',
      en: 'Powers Shamir Secret Sharing, threshold signatures (t-of-n custody), and secure aggregation in federated learning.',
    },
    formula: 'f(x₁, x₂, ..., x_n) hesaplanır; hiçbir taraf diğerinin x_i değerini görmez',
    example: {
      tr: 'Üç kurumun kendi müşteri listelerini paylaşmadan ortak kesişim (Private Set Intersection) bulması.',
      en: 'Three organizations computing a Private Set Intersection without exposing their customer lists.',
    },
    standardRef: 'Yao (1982) / Shamir (1979)',
    prerequisites: ['modular-arithmetic'],
    tip: {
      tr: 'Eşik kriptografisinde (t-of-n MPC) tek bir sunucu ele geçirilse dahi gizli anahtarın tamamı asla tek yerde oluşmaz.',
      en: 'In t-of-n threshold MPC, the full private key never exists in a single machine at any time.',
    },
  },
  {
    id: 'envelope-encryption',
    term: { tr: 'Zarf Şifreleme (Envelope Encryption)', en: 'Envelope Encryption' },
    category: 'CRY-009',
    shortDef: {
      tr: 'Veriyi yerel bir Veri Anahtarı (DEK) ile şifreleyip, DEK’i KMS/HSM içindeki Anahtar Şifreleme Anahtarı (KEK) ile sarmalama mimarisi.',
      en: 'Pattern encrypting data with a local Data Encryption Key (DEK) and wrapping the DEK with a KMS/HSM Key Encryption Key (KEK).',
    },
    detailedDef: {
      tr: 'Büyük veritabanlarını HSM’e göndermeden hızlı yerel AEAD şifrelemesi sağlar ve KEK rotasyonunu tüm veriyi yeniden şifrelemeden kolaylaştırır.',
      en: 'Enables fast local AEAD encryption without sending bulk data to an HSM, and simplifies KEK rotation without re-encrypting all data.',
    },
    formula: 'Ciphertext = AEAD(DEK, Data),   WrappedDEK = Wrap(KEK, DEK)',
    example: {
      tr: 'Bulut depolama sistemleri ve veritabanı alan düzeyinde şifreleme (AWS KMS / Cloud KMS / Vault).',
      en: 'Cloud object storage and database field-level encryption (KMS / HSM / Vault).',
    },
    standardRef: 'NIST SP 800-57 / SP 800-38F',
    prerequisites: ['aead'],
    tip: {
      tr: 'KEK’i döndürürken yalnız küçük WrappedDEK kayıtlarını yeniden sarmalamanız yeterlidir.',
      en: 'Rotating a KEK only requires re-wrapping small DEK envelopes rather than terabytes of data.',
    },
  },
  {
    id: 'csprng',
    term: { tr: 'TRNG & CSPRNG (Kriptografik Rastgelelik)', en: 'TRNG & CSPRNG (Cryptographic Randomness)' },
    category: 'CRY-008',
    shortDef: {
      tr: 'Fiziksel gürültüden entropi üreten TRNG ile bunu yüksek hızda tahmin edilemez bit akışına çeviren CSPRNG/DRBG.',
      en: 'Physical entropy sources (TRNG) paired with cryptographically secure pseudorandom generators (CSPRNG/DRBG).',
    },
    detailedDef: {
      tr: 'Standart `Math.random()` veya `random.Random()` tahmin edilebilir olduğundan anahtar/nonce üretiminde ASLA kullanılmaz; OS CSPRNG (`crypto.getRandomValues`, `os.urandom`, `getrandom`) zorunludur.',
      en: 'Standard PRNGs like `Math.random()` are predictable and MUST NEVER generate keys/nonces; always use OS CSPRNG (`crypto.getRandomValues`, `os.urandom`).',
    },
    example: {
      tr: 'Tarayıcıda `crypto.getRandomValues(new Uint8Array(32))` ile 256-bit anahtar üretimi.',
      en: 'Generating a 256-bit key in browsers via `crypto.getRandomValues(new Uint8Array(32))`.',
    },
    standardRef: 'NIST SP 800-90A/B/C',
    prerequisites: ['entropy'],
    tip: {
      tr: 'Simülasyonlarda tekrarlanabilirlik için kullanılan sabit seed’ler ile gerçek kriptografik rastgelelik her zaman kesin biçimde ayrılmalıdır.',
      en: 'Strictly separate deterministic simulation seeds from cryptographic key generation randomness.',
    },
  },
  {
    id: 'ascon',
    term: { tr: 'Ascon (Hafif Kriptografi — SP 800-232)', en: 'Ascon (Lightweight Crypto — SP 800-232)' },
    category: 'CRY-005',
    shortDef: {
      tr: 'IoT sensörleri, RFID ve düşük güçlü mikrodenetleyiciler için NIST tarafından 2025’te standartlaştırılan sünger tabanlı hafif AEAD ve hash ailesi.',
      en: 'Sponge-based lightweight AEAD and hash family finalized by NIST in 2025 for IoT sensors, RFID, and constrained microcontrollers.',
    },
    detailedDef: {
      tr: 'Ascon-AEAD128, Ascon-Hash256 ve Ascon-XOF128 bileşenlerini içerir; küçük silikon alanı ve fiziksel yan kanal korumasına uygun yapısıyla AES’in ağır kaldığı gömülü cihazlarda kullanılır.',
      en: 'Includes Ascon-AEAD128, Ascon-Hash256, and Ascon-XOF128, offering tiny silicon footprint and efficient side-channel masking for embedded devices.',
    },
    example: {
      tr: 'Tıbbi implantlar, akıllı sayaçlar ve endüstriyel IoT düğümlerinde kimlik doğrulamalı şifreleme.',
      en: 'Authenticated encryption in medical implants, smart meters, and industrial IoT nodes.',
    },
    standardRef: 'NIST SP 800-232 (Aug 2025)',
    prerequisites: ['aead'],
    tip: {
      tr: 'Sınırlı RAM/enerjili gömülü cihazlarda özel zayıf şifre yazmak yerine standart Ascon-AEAD128 kullanın.',
      en: 'Use NIST SP 800-232 Ascon-AEAD128 on constrained IoT hardware instead of custom ad-hoc ciphers.',
    },
  },
  {
    id: 'hqc',
    term: { tr: 'HQC (Kod Tabanlı Yedek PQC KEM)', en: 'HQC (Code-Based Backup PQC KEM)' },
    category: 'CRY-018',
    shortDef: {
      tr: 'Kafes tabanlı ML-KEM’e matematiksel çeşitlilik sağlamak üzere NIST tarafından seçilen kod tabanlı kuantum sonrası anahtar kapsülleme mekanizması.',
      en: 'Code-based post-quantum KEM selected by NIST as an official backup to lattice-based ML-KEM for mathematical diversity.',
    },
    detailedDef: {
      tr: 'Hamming Quasi-Cyclic (HQC), kafes (Module-LWE) yerine hata düzeltme kodlarının sendrom çözme zorluğuna dayanır. NIST IR 8547 (2026) geçiş yol haritasında yer alır.',
      en: 'Hamming Quasi-Cyclic (HQC) relies on quasi-cyclic syndrome decoding rather than lattices, hedging against future lattice breakthroughs in NIST IR 8547.',
    },
    example: {
      tr: 'Crypto-agility planlamasında ML-KEM’e alternatif ikinci PQC anahtar değişim yedeği.',
      en: 'Secondary PQC key-establishment hedge alongside ML-KEM in crypto-agility plans.',
    },
    standardRef: 'NIST IR 8547 (2026) / HQC',
    prerequisites: ['pqc', 'kem'],
    tip: {
      tr: 'Farklı matematiksel varsayımlara sahip algoritmalar bulundurmak (kafes + kod + hash) uzun vadeli riskleri azaltır.',
      en: 'Diversifying mathematical hardness assumptions (lattices + codes + hashes) reduces systemic cryptographic risk.',
    },
  },
  {
    id: 'mls',
    term: { tr: 'MLS (Messaging Layer Security — RFC 9420)', en: 'MLS (Messaging Layer Security — RFC 9420)' },
    category: 'CRY-011',
    shortDef: {
      tr: 'Binlerce katılımcılı uçtan uca şifreli sohbet gruplarında TreeKEM ile O(log N) anahtar yönetimi sağlayan IETF standardı.',
      en: 'IETF standard enabling scalable O(log N) end-to-end encrypted group messaging via TreeKEM.',
    },
    detailedDef: {
      tr: 'Hem İleri Gizlilik (Forward Secrecy) hem de Ele Geçirme Sonrası Güvenlik (Post-Compromise Security) sunar; HPKE ve AEAD üzerine kuruludur.',
      en: 'Guarantees both Forward Secrecy and Post-Compromise Security for large asynchronous groups atop HPKE and AEAD.',
    },
    formula: 'Grup anahtar güncelleme maliyeti: O(log₂ N)',
    example: {
      tr: 'Kurumsal ve federasyonlu güvenli mesajlaşma uygulamalarında büyük grup sohbetleri.',
      en: 'Large-scale enterprise and federated E2EE group messaging platforms.',
    },
    standardRef: 'IETF RFC 9420',
    prerequisites: ['forward-secrecy', 'kem'],
    tip: {
      tr: 'İkili (1-1) Double Ratchet protokolünü büyük gruplara kopyalamak O(N) maliyetlidir; MLS bunu O(log N)’e indirir.',
      en: 'Pairwise ratcheting scales at O(N) in large groups; MLS reduces key updates to O(log N).',
    },
  },
  {
    id: 'passkeys',
    term: { tr: 'Passkeys / WebAuthn (FIDO2)', en: 'Passkeys / WebAuthn (FIDO2)' },
    category: 'CRY-010',
    shortDef: {
      tr: 'Parola yerine donanım destekli açık anahtar imzası ve alan adı (origin) bağlaması kullanan oltalama dirençli kimlik doğrulama.',
      en: 'Phishing-resistant authentication using hardware-backed public-key signatures bound cryptographically to the site origin.',
    },
    detailedDef: {
      tr: 'Özel anahtar cihazın Secure Enclave / TPM / güvenlik anahtarından çıkmaz. Sahte oltalama (phishing) sitesi farklı alan adına sahip olduğundan tarayıcı imzayı otomatik reddeder.',
      en: 'Private keys stay inside TPM/Secure Enclave/hardware keys. Because signatures bind to the exact origin domain, phishing sites cannot replay credentials.',
    },
    example: {
      tr: 'FaceID, parmak izi veya YubiKey ile parolasız ve oltalama dirençli oturum açma.',
      en: 'Passwordless, phishing-resistant sign-in via TouchID, FaceID, or FIDO2 security keys.',
    },
    standardRef: 'W3C WebAuthn / FIDO2',
    prerequisites: ['digital-signature', 'pki'],
    tip: {
      tr: 'SMS OTP oltalama saldırılarına açıktır; kritik hesaplarda mutlaka FIDO2/Passkey tercih edin.',
      en: 'SMS OTP can be phished; prefer FIDO2/Passkeys for high-value accounts.',
    },
  },
];
