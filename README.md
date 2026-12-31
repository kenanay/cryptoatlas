# CryptoAtlas — Kriptoloji Eğitim, Araştırma ve Simülasyon Laboratuvarı

**Cryptology Research, Education & Simulation Laboratory**  
**Geliştirici / Developer: Kenan AY**

> ⚠️ **Bu bilgiler tamamen eğitim amaçlıdır. / This information is for educational purposes only.**  
> Gerçek üretim anahtarları, hassas kişisel veriler veya gerçek finansal fonlar kullanılmaz.

---

## Canlı Ortamlar / Live Deployments

- **GitHub Pages:** https://kenanay.github.io/cryptoatlas/
- **Vercel Production:** https://cryptoatlas-umber.vercel.app

---

## Öne Çıkan Özellikler / Key Features

- **Tam Çift Dilli (TR / EN):** `/tr/...` ve `/en/...` rotaları, anlık dil geçişi, 404 dahil tüm ekranlarda zorunlu alt bilgi.
- **24 Kategorilik Bilgi Taksonomisi (`CRY-001` – `CRY-024`):** `L0` farkındalıktan `L4` araştırma düzeyine kadar aranabilir müfredat haritası.
- **20 Yapılandırılmış Çift Dilli Ders:** Kademeli ipuçları, kavram kontrol soruları ve ilerleme takibi.
- **22 Simülasyon Kataloğu (Canlı Web Crypto S3 + Deterministik S2):**
  - Modüler aritmetik, Genişletilmiş Öklid, Asal çarpan / Çin Kalan Teoremi (CRT) / Sonlu Cisim $\mathbb{F}_p$, Eliptik Eğri ($Q = k \cdot P$)
  - Doğum Günü Çakışma Olasılığı (Monte Carlo + Teori), Shannon & Min-Entropi
  - Sezar & Vigenère + El-Kindi Frekans Analizi, AES 4×4 Tur & ECB Desen Sızıntısı, ChaCha20 ARX (RFC 8439 §2.1.1)
  - Gerçek Web Crypto **AES-256-GCM (AEAD)** & bozuk etiket reddi, **SHA-256 Çığ Etkisi** (NIST `"abc"` vektörü), **ECDSA P-256** imza & negatif test
  - Diffie-Hellman, **X.509 PKI Güven Zinciri**, **TLS 1.3 & Deniz'in Sertifika Hikâyesi**, KMS Anahtar Rotasyonu, Parola KDF Maliyet Hesaplayıcı
  - **Merkle Ağacı** üyelik ispatı, **Blockchain Hash Zinciri & Sentetik PoW**, **AI Ajan Manifest & Prompt Injection Kapısı**, Donanım AES-NI & Yan Kanal İzleri, **PQC (FIPS 203/204/205)** boyut karşılaştırması.
- **7 Programlama Dilinde Kod Laboratuvarı:** Python, Rust, C (OpenSSL), C++ (OpenSSL), Julia, MATLAB/Octave ve JavaScript (Web Crypto).
- **32 Standart Sözlük Terimi & Hızlı Arama (`Cmd/Ctrl + K`):** Uygulama içi açılır terim kartları, formüller ve standart bağlantıları.
- **18 Doğrulanmış Standart Kaydı:** NIST FIPS (197, 180-4, 202, 186-5, 203, 204, 205), SP 800 serisi ve IETF RFC'ler.

---

## Kurulum ve Kalite Kapıları / Local Setup & Quality Gates

```bash
npm ci
npm run typecheck
npm run test
npm run build
npm run dev
```

---

## Lisans ve Sorumluluk / Disclaimer

Bu proje tamamen açık kriptoloji eğitimi ve savunma odaklı araştırma amaçlıdır.  
**Geliştirici / Developer: Kenan AY**
