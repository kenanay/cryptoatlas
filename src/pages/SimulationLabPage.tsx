import { useEffect, useMemo, useState } from 'react';
import {
  FlaskConical,
  Lock,
  Hash,
  KeyRound,
  FileSignature,
  GlobeLock,
  Download,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import type { Lang } from '../types/crypto';
import {
  caesarCipher,
  vigenereCipher,
  letterFrequencies,
  hammingDistanceHex,
  modPow,
} from '../engine/mathEngine';
import {
  sha256Hex,
  aesGcmEncryptDemo,
  aesGcmDecryptDemo,
  ecdsaSignAndVerifyDemo,
  type AesGcmBundle,
  type EcdsaDemoResult,
} from '../engine/cryptoEngine';
import { useAppContext } from '../context/AppContext';
import { UI_TEXT, t } from '../i18n/translations';
import { CryptoTerm } from '../components/CryptoTerm';
import {
  AesRoundLab,
  ChaChaQuarterLab,
  KeyRotationLab,
  PasswordKdfLab,
  PkiChainLab,
} from '../components/AdvancedSimTabs';

type SimTab = 'avalanche' | 'aead' | 'aes' | 'chacha' | 'ecdsa' | 'dh' | 'pki' | 'tls' | 'rotation' | 'kdf' | 'classical';

export function SimulationLabPage({ lang }: { lang: Lang }) {
  const { logs, addLog, clearLogs, exportLogsJson, exportLogsCsv } = useAppContext();
  const [tab, setTab] = useState<SimTab>('avalanche');

  // SIM-09: Hash Avalanche
  const [hashInputA, setHashInputA] = useState('abc');
  const [hashInputB, setHashInputB] = useState('abd');
  const [hashA, setHashA] = useState('');
  const [hashB, setHashB] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([sha256Hex(hashInputA), sha256Hex(hashInputB)]).then(([a, b]) => {
      if (active) {
        setHashA(a);
        setHashB(b);
      }
    });
    return () => {
      active = false;
    };
  }, [hashInputA, hashInputB]);

  const avalancheStats = useMemo(() => hammingDistanceHex(hashA, hashB), [hashA, hashB]);

  // SIM-08: AES-256-GCM (AEAD)
  const [aeadPlain, setAeadPlain] = useState('CryptoAtlas: Gizli eğitim mesajı / Secret lab payload');
  const [aeadAad, setAeadAad] = useState('header:v1:session=42');
  const [aeadBundle, setAeadBundle] = useState<AesGcmBundle | null>(null);
  const [aeadVerify, setAeadVerify] = useState<{ ok: boolean; plaintext?: string; error?: string } | null>(null);

  const runAeadEncrypt = async () => {
    const bundle = await aesGcmEncryptDemo(aeadPlain, aeadAad);
    setAeadBundle(bundle);
    const verified = await aesGcmDecryptDemo(bundle);
    setAeadVerify(verified);
    addLog({
      simId: 'SIM-08',
      title: 'AES-256-GCM Encrypt & Verify',
      fidelity: 'S3',
      params: { plaintextLen: aeadPlain.length, aad: aeadAad },
      result: verified.ok ? 'Tag valid & decrypted' : 'Failed',
      passed: verified.ok,
    });
  };

  const runAeadTamper = async () => {
    if (!aeadBundle) return;
    // Flip first hex char of ciphertext
    const flippedFirst = aeadBundle.ciphertextHex[0] === 'a' ? 'b' : 'a';
    const tampered: AesGcmBundle = {
      ...aeadBundle,
      ciphertextHex: flippedFirst + aeadBundle.ciphertextHex.slice(1),
    };
    const res = await aesGcmDecryptDemo(tampered);
    setAeadVerify(res);
    addLog({
      simId: 'SIM-08-NEG',
      title: 'AES-256-GCM Tamper Rejection Test',
      fidelity: 'S3',
      params: { tamperedCiphertextBit: true },
      result: res.ok ? 'UNEXPECTED PASS' : 'REJECTED tampered ciphertext (Expected)',
      passed: !res.ok,
    });
  };

  // SIM-13: ECDSA Digital Signature
  const [sigMsg, setSigMsg] = useState('Approve release v1.0 — CryptoAtlas');
  const [sigTampered, setSigTampered] = useState('Approve release v1.0 — TAMPERED');
  const [sigResult, setSigResult] = useState<EcdsaDemoResult | null>(null);

  const runEcdsa = async () => {
    const res = await ecdsaSignAndVerifyDemo(sigMsg, sigTampered);
    setSigResult(res);
    addLog({
      simId: 'SIM-13',
      title: 'ECDSA P-256 Sign & Negative Verify',
      fidelity: 'S3',
      params: { msgLen: sigMsg.length },
      result: `original=${res.verifiedOriginal}, tampered=${res.verifiedTampered}`,
      passed: res.verifiedOriginal && !res.verifiedTampered,
    });
  };

  // SIM-12: Diffie-Hellman Toy Model
  const [dhP, setDhP] = useState(23);
  const [dhG, setDhG] = useState(5);
  const [dhAliceSec, setDhAliceSec] = useState(6);
  const [dhBobSec, setDhBobSec] = useState(15);
  const alicePub = modPow(dhG, dhAliceSec, dhP);
  const bobPub = modPow(dhG, dhBobSec, dhP);
  const aliceShared = modPow(bobPub, dhAliceSec, dhP);
  const bobShared = modPow(alicePub, dhBobSec, dhP);

  // SIM-15: TLS 1.3 Handshake & Deniz's Certificate Story
  const [tlsStep, setTlsStep] = useState(0);
  const [tlsAttackMode, setTlsAttackMode] = useState(false);

  const tlsSteps = [
    {
      title: { tr: '1. ClientHello (Deniz → Sunucu)', en: '1. ClientHello (Deniz → Server)' },
      desc: {
        tr: 'Tarayıcı TLS 1.3 desteği, X25519 geçici açık anahtar payı ve AEAD şifre paketlerini gönderir.',
        en: 'Browser sends TLS 1.3 version, ephemeral X25519 key share, and AEAD cipher suites.',
      },
    },
    {
      title: { tr: '2. ServerHello + Anahtar Türetme', en: '2. ServerHello + Key Derivation' },
      desc: {
        tr: 'Sunucu kendi geçici X25519 payını döner. Her iki taraf ECDHE + HKDF ile el sıkışma anahtarlarını türetir (Forward Secrecy).',
        en: 'Server returns its ephemeral X25519 share. Both sides derive handshake keys via ECDHE + HKDF (Forward Secrecy).',
      },
    },
    {
      title: { tr: '3. Sertifika & PKI Güven Zinciri Doğrulama', en: '3. Certificate & PKI Chain Verification' },
      desc: tlsAttackMode
        ? {
            tr: 'ALARM! Sunucu sertifikası "portal.okul.edu.tr" yerine bilinmeyen bir kendinden imzalı CA ile geldi! Tarayıcı MITM uyarısı verir ve Deniz bağlantıyı DERHAL DURDURUR.',
            en: 'ALERT! Server certificate is self-signed / hostname mismatch for "portal.school.edu"! Browser raises MITM warning and Deniz ABORTS immediately.',
          }
        : {
            tr: 'Sertifika güvenilir Kök CA zincirine bağlı, süresi geçerli, SAN alan adı eşleşiyor ve CertificateVerify imzası doğrulandı ✓',
            en: 'Certificate chains to a trusted Root CA, validity dates pass, SAN hostname matches, and CertificateVerify signature succeeds ✓',
          },
    },
    {
      title: { tr: '4. Finished + Şifreli Uygulama Verisi (AEAD)', en: '4. Finished + Encrypted App Data (AEAD)' },
      desc: tlsAttackMode
        ? {
            tr: 'Bağlantı kesildi — hiçbir parola veya çerez saldırgana gönderilmedi.',
            en: 'Connection terminated — zero credentials or cookies leaked to the attacker.',
          }
        : {
            tr: 'Her iki taraf el sıkışma özetini HMAC ile doğrular. Artık tüm HTTP verisi AES-256-GCM / ChaCha20-Poly1305 ile korunur.',
            en: 'Both sides confirm handshake transcript HMAC. All HTTP traffic is now protected by AES-256-GCM / ChaCha20-Poly1305.',
          },
    },
  ];

  // SIM-05: Classical Ciphers + El-Kindi Frequency Analysis
  const [classicMode, setClassicMode] = useState<'caesar' | 'vigenere'>('caesar');
  const [classicText, setClassicText] = useState('CRYPTOATLAS IS AN EDUCATIONAL CRYPTOLOGY LABORATORY BY KENAN AY');
  const [caesarShift, setCaesarShift] = useState(3);
  const [vigKey, setVigKey] = useState('ATLAS');

  const classicOutput = useMemo(
    () => (classicMode === 'caesar' ? caesarCipher(classicText, caesarShift) : vigenereCipher(classicText, vigKey, false)),
    [classicMode, classicText, caesarShift, vigKey]
  );
  const freqData = useMemo(() => letterFrequencies(classicOutput), [classicOutput]);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
          <FlaskConical className="h-4 w-4" />
          <span>CRY-022 • INTERACTIVE SIMULATION LABORATORY (S2 & S3)</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Kriptoloji Deney ve Simülasyon Laboratuvarı' : 'Cryptology Experiment & Simulation Laboratory'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Tarayıcınızın gerçek Web Crypto API motoru (S3) ve deterministik matematiksel modeller (S2) üzerinde pozitif ve negatif güvenlik testleri çalıştırın.'
            : 'Run positive and negative security experiments directly on your browser’s real Web Crypto API (S3) and deterministic mathematical models (S2).'}
        </p>
      </div>

      {/* Simulator Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'avalanche', icon: Hash, label: { tr: 'SIM-09 Hash Çığ Etkisi', en: 'SIM-09 Hash Avalanche' } },
          { id: 'aead', icon: Lock, label: { tr: 'SIM-08 AES-GCM (AEAD)', en: 'SIM-08 AES-GCM (AEAD)' } },
          { id: 'aes', icon: Lock, label: { tr: 'SIM-06 AES & ECB Riski', en: 'SIM-06 AES & ECB Risk' } },
          { id: 'chacha', icon: FlaskConical, label: { tr: 'SIM-07 ChaCha20 ARX', en: 'SIM-07 ChaCha20 ARX' } },
          { id: 'ecdsa', icon: FileSignature, label: { tr: 'SIM-13 ECDSA İmza', en: 'SIM-13 ECDSA Signature' } },
          { id: 'dh', icon: KeyRound, label: { tr: 'SIM-12 Diffie-Hellman', en: 'SIM-12 Diffie-Hellman' } },
          { id: 'pki', icon: GlobeLock, label: { tr: 'SIM-14 PKI Zinciri', en: 'SIM-14 PKI Chain' } },
          { id: 'tls', icon: GlobeLock, label: { tr: 'SIM-15 TLS 1.3', en: 'SIM-15 TLS 1.3' } },
          { id: 'rotation', icon: KeyRound, label: { tr: 'SIM-16 Anahtar Rotasyonu', en: 'SIM-16 Key Rotation' } },
          { id: 'kdf', icon: AlertTriangle, label: { tr: 'SIM-22 Parola KDF Maliyeti', en: 'SIM-22 Password KDF Cost' } },
          { id: 'classical', icon: AlertTriangle, label: { tr: 'SIM-05 Klasik & El-Kindi', en: 'SIM-05 Classical & Al-Kindi' } },
        ].map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as SimTab)}
            className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              tab === id
                ? 'bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/15'
                : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-emerald-500/40'
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label[lang]}</span>
          </button>
        ))}
      </div>

      {/* SIM-09: Hash Avalanche */}
      {tab === 'avalanche' && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs text-emerald-400">SIM-09 • S3 Web Crypto SHA-256 (FIPS 180-4)</span>
              <h2 className="text-xl font-bold text-white">
                {lang === 'tr' ? 'SHA-256 Çığ Etkisi (Avalanche Effect) & NIST Test Vektörü' : 'SHA-256 Avalanche Effect & NIST Test Vector'}
              </h2>
            </div>
            <CryptoTerm id="avalanche" lang={lang} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-xs">
              <span className="text-slate-400">{lang === 'tr' ? 'Girdi A' : 'Input A'}</span>
              <input
                type="text"
                value={hashInputA}
                onChange={(e) => setHashInputA(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
              />
              <div className="mt-2 break-all rounded-lg bg-slate-950 p-2.5 font-mono text-[11px] text-cyan-300">{hashA}</div>
            </label>
            <label className="block text-xs">
              <span className="text-slate-400">{lang === 'tr' ? 'Girdi B (1 karakter değiştirin)' : 'Input B (change 1 character)'}</span>
              <input
                type="text"
                value={hashInputB}
                onChange={(e) => setHashInputB(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
              />
              <div className="mt-2 break-all rounded-lg bg-slate-950 p-2.5 font-mono text-[11px] text-emerald-300">{hashB}</div>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-950 p-4">
            <div>
              <div className="text-xs text-slate-400">
                {lang === 'tr' ? 'Değişen Bit Sayısı (Hamming Mesafesi)' : 'Flipped Bits (Hamming Distance)'}
              </div>
              <div className="mt-1 font-mono text-2xl font-extrabold text-emerald-400">
                {avalancheStats.diffBits} / {avalancheStats.totalBits} bit ({avalancheStats.pct.toFixed(1)}%)
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                addLog({
                  simId: 'SIM-09',
                  title: 'SHA-256 Avalanche',
                  fidelity: 'S3',
                  params: { inputA: hashInputA, inputB: hashInputB },
                  result: `${avalancheStats.diffBits}/${avalancheStats.totalBits} bits (${avalancheStats.pct.toFixed(1)}%)`,
                  passed: true,
                })
              }
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25"
            >
              {lang === 'tr' ? 'Deneyi Günlüğe Kaydet' : 'Log Experiment'}
            </button>
          </div>

          {/* 256-bit Visual Diff Grid */}
          <div>
            <div className="mb-2 text-xs text-slate-400">
              {lang === 'tr'
                ? '256-Bit Görsel Fark Matrisi (Zümrüt = Değişen Bit, Koyu = Aynı Bit)'
                : '256-Bit Visual Diff Matrix (Emerald = Flipped Bit, Dark = Same Bit)'}
            </div>
            <div className="grid grid-cols-16 gap-1 sm:grid-cols-32">
              {avalancheStats.bitDiffs.map((diff, i) => (
                <div
                  key={i}
                  title={`Bit ${i}: ${diff ? 'Changed' : 'Same'}`}
                  className={`h-3 rounded-xs ${diff ? 'bg-emerald-400' : 'bg-slate-800'}`}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SIM-08: AES-256-GCM AEAD */}
      {tab === 'aead' && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs text-emerald-400">SIM-08 • S3 Web Crypto AES-256-GCM</span>
              <h2 className="text-xl font-bold text-white">
                {lang === 'tr' ? 'AEAD Şifreleme & Bütünlük Saldırısı (Negatif Test)' : 'AEAD Encryption & Tamper Rejection (Negative Test)'}
              </h2>
            </div>
            <div className="flex gap-2">
              <CryptoTerm id="aead" lang={lang} />
              <CryptoTerm id="nonce" lang={lang} />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-xs">
              <span className="text-slate-400">{lang === 'tr' ? 'Düz Metin (Plaintext)' : 'Plaintext'}</span>
              <input
                type="text"
                value={aeadPlain}
                onChange={(e) => setAeadPlain(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>
            <label className="block text-xs">
              <span className="text-slate-400">AAD ({lang === 'tr' ? 'Ek Kimlik Doğrulamalı Veri' : 'Additional Authenticated Data'})</span>
              <input
                type="text"
                value={aeadAad}
                onChange={(e) => setAeadAad(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={runAeadEncrypt}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
            >
              {lang === 'tr' ? '1. Rastgele Anahtar/Nonce ile Şifrele & Doğrula' : '1. Encrypt with Fresh Key/Nonce & Verify'}
            </button>
            <button
              type="button"
              disabled={!aeadBundle}
              onClick={runAeadTamper}
              className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-4 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/25 disabled:opacity-40"
            >
              {t(UI_TEXT.common.tamper, lang)}
            </button>
          </div>

          {aeadBundle && (
            <div className="space-y-2 rounded-2xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs">
              <div><span className="text-slate-500">Ephemeral 256-bit Key: </span><span className="break-all text-amber-300">{aeadBundle.keyHex}</span></div>
              <div><span className="text-slate-500">96-bit Nonce (IV): </span><span className="text-cyan-300">{aeadBundle.ivHex}</span></div>
              <div><span className="text-slate-500">Ciphertext + 128-bit GCM Tag: </span><span className="break-all text-emerald-300">{aeadBundle.ciphertextHex}</span></div>
            </div>
          )}

          {aeadVerify && (
            <div
              className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                aeadVerify.ok
                  ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-950/25 text-rose-200'
              }`}
            >
              {aeadVerify.ok ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />}
              <div>
                <div className="font-bold">
                  {aeadVerify.ok
                    ? lang === 'tr' ? 'AEAD Doğrulama Başarılı!' : 'AEAD Verification Succeeded!'
                    : lang === 'tr' ? 'AEAD REDDEDİLDİ (Beklenen Güvenlik Davranışı!)' : 'AEAD REJECTED (Expected Security Behavior!)'}
                </div>
                <div className="mt-1 text-xs opacity-90">
                  {aeadVerify.ok
                    ? `${lang === 'tr' ? 'Çözülen Metin:' : 'Decrypted:'} ${aeadVerify.plaintext}`
                    : lang === 'tr'
                    ? 'Şifreli metinde tek bir bit değiştirildiği için GCM etiketi uyuşmadı; sahte veri reddedildi.'
                    : 'Flipping a single bit caused GCM authentication tag verification to fail and reject forged ciphertext.'}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* SIM-13: ECDSA Signature */}
      {tab === 'ecdsa' && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs text-emerald-400">SIM-13 • S3 Web Crypto ECDSA P-256 + SHA-256</span>
              <h2 className="text-xl font-bold text-white">
                {lang === 'tr' ? 'Dijital İmza Oluşturma ve Değiştirilmiş Veri Reddi' : 'Digital Signature Signing & Tampered Message Rejection'}
              </h2>
            </div>
            <CryptoTerm id="digital-signature" lang={lang} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-xs">
              <span className="text-slate-400">{lang === 'tr' ? 'İmzalanacak Orijinal Mesaj' : 'Original Message to Sign'}</span>
              <input
                type="text"
                value={sigMsg}
                onChange={(e) => setSigMsg(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </label>
            <label className="block text-xs">
              <span className="text-slate-400">{lang === 'tr' ? 'Değiştirilmiş (Saldırı) Mesajı' : 'Tampered Message (Negative Test)'}</span>
              <input
                type="text"
                value={sigTampered}
                onChange={(e) => setSigTampered(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-rose-200"
              />
            </label>
          </div>

          <button
            type="button"
            onClick={runEcdsa}
            className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            {lang === 'tr' ? 'ECDSA P-256 Anahtar Üret, İmzala ve Test Et' : 'Generate ECDSA P-256 Keys, Sign & Verify'}
          </button>

          {sigResult && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs">
                <div className="text-slate-500">Signature (64-byte raw r||s hex):</div>
                <div className="mt-1 break-all text-cyan-300">{sigResult.signatureHex}</div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-3 text-xs text-emerald-200">
                  <strong>{lang === 'tr' ? 'Orijinal Mesaj Doğrulaması:' : 'Original Message Verification:'}</strong>{' '}
                  {sigResult.verifiedOriginal ? '✓ VALID (true)' : '✗ INVALID'}
                </div>
                <div className="rounded-xl border border-rose-500/40 bg-rose-950/20 p-3 text-xs text-rose-200">
                  <strong>{lang === 'tr' ? 'Değiştirilmiş Mesaj Doğrulaması:' : 'Tampered Message Verification:'}</strong>{' '}
                  {sigResult.verifiedTampered ? 'UNEXPECTED TRUE' : '✓ REJECTED (false — Expected)'}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* SIM-12: Diffie-Hellman */}
      {tab === 'dh' && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs text-cyan-400">SIM-12 • S2 Oyuncak Model (Yalnız Eğitim)</span>
              <h2 className="text-xl font-bold text-white">
                {lang === 'tr' ? 'Diffie–Hellman Anahtar Anlaşması (Alice, Bob ve Dinleyici Eve)' : 'Diffie–Hellman Key Exchange (Alice, Bob & Eavesdropper Eve)'}
              </h2>
            </div>
            <CryptoTerm id="diffie-hellman" lang={lang} />
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <label className="text-xs">
              <span className="text-slate-400">Asal p (public)</span>
              <select value={dhP} onChange={(e) => setDhP(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white">
                {[23, 47, 59, 83, 107].map((v) => <option key={v} value={v}>{v}</option>)}
              </select>
            </label>
            <label className="text-xs">
              <span className="text-slate-400">Üreteç g (public)</span>
              <input type="number" min={2} max={dhP - 2} value={dhG} onChange={(e) => setDhG(Math.max(2, Number(e.target.value) || 2))} className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white" />
            </label>
            <label className="text-xs">
              <span className="text-emerald-400">Alice gizli (a)</span>
              <input type="number" min={2} max={50} value={dhAliceSec} onChange={(e) => setDhAliceSec(Math.max(2, Number(e.target.value) || 2))} className="mt-1 w-full rounded-xl border border-emerald-500/40 bg-slate-950 px-3 py-2 font-mono text-sm text-white" />
            </label>
            <label className="text-xs">
              <span className="text-cyan-400">Bob gizli (b)</span>
              <input type="number" min={2} max={50} value={dhBobSec} onChange={(e) => setDhBobSec(Math.max(2, Number(e.target.value) || 2))} className="mt-1 w-full rounded-xl border border-cyan-500/40 bg-slate-950 px-3 py-2 font-mono text-sm text-white" />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/15 p-4 font-mono text-xs space-y-1.5">
              <div className="font-bold text-emerald-300">Alice</div>
              <div>A = {dhG}^{dhAliceSec} mod {dhP} = <strong className="text-white">{alicePub}</strong></div>
              <div>S = B^a mod p = {bobPub}^{dhAliceSec} mod {dhP} = <strong className="text-emerald-300">{aliceShared}</strong></div>
            </div>
            <div className="rounded-2xl border border-rose-500/30 bg-rose-950/15 p-4 font-mono text-xs space-y-1.5">
              <div className="font-bold text-rose-300">Eve ({lang === 'tr' ? 'Ağ Dinleyicisi' : 'Eavesdropper'})</div>
              <div>{lang === 'tr' ? 'Gördükleri:' : 'Sees:'} p={dhP}, g={dhG}, A={alicePub}, B={bobPub}</div>
              <div className="text-rose-200/80">
                {lang === 'tr' ? 'Gerçek 256-bit ECDH/X25519’da a veya b’yi bulmak imkânsızdır.' : 'On real 256-bit X25519, recovering a or b is infeasible.'}
              </div>
            </div>
            <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/15 p-4 font-mono text-xs space-y-1.5">
              <div className="font-bold text-cyan-300">Bob</div>
              <div>B = {dhG}^{dhBobSec} mod {dhP} = <strong className="text-white">{bobPub}</strong></div>
              <div>S = A^b mod p = {alicePub}^{dhBobSec} mod {dhP} = <strong className="text-cyan-300">{bobShared}</strong></div>
            </div>
          </div>

          {/* SVG Sequence Diagram */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
            <svg viewBox="0 0 560 135" className="h-32 w-full" role="img" aria-label="Diffie-Hellman exchange diagram">
              <rect x="15" y="12" width="110" height="32" rx="8" fill="#064e3b" stroke="#34d399" />
              <text x="70" y="32" fill="#ecfdf5" fontSize="12" fontWeight="bold" textAnchor="middle">Alice (a={dhAliceSec})</text>

              <rect x="225" y="12" width="110" height="32" rx="8" fill="#4c0519" stroke="#fb7185" />
              <text x="280" y="32" fill="#ffe4e6" fontSize="12" fontWeight="bold" textAnchor="middle">Eve (Public)</text>

              <rect x="435" y="12" width="110" height="32" rx="8" fill="#164e63" stroke="#22d3ee" />
              <text x="490" y="32" fill="#ecfeff" fontSize="12" fontWeight="bold" textAnchor="middle">Bob (b={dhBobSec})</text>

              <line x1="70" y1="44" x2="70" y2="128" stroke="#34d399" strokeDasharray="3 3" />
              <line x1="280" y1="44" x2="280" y2="128" stroke="#fb7185" strokeDasharray="3 3" />
              <line x1="490" y1="44" x2="490" y2="128" stroke="#22d3ee" strokeDasharray="3 3" />

              <line x1="75" y1="68" x2="482" y2="68" stroke="#34d399" strokeWidth="2" />
              <polygon points="485,68 477,64 477,72" fill="#34d399" />
              <text x="280" y="63" fill="#6ee7b7" fontSize="11" textAnchor="middle">A = g^a mod p = {alicePub}</text>

              <line x1="485" y1="96" x2="78" y2="96" stroke="#22d3ee" strokeWidth="2" />
              <polygon points="75,96 83,92 83,100" fill="#22d3ee" />
              <text x="280" y="91" fill="#67e8f9" fontSize="11" textAnchor="middle">B = g^b mod p = {bobPub}</text>

              <text x="70" y="122" fill="#34d399" fontSize="11" fontWeight="bold" textAnchor="middle">S = {aliceShared}</text>
              <text x="280" y="122" fill="#fda4af" fontSize="11" textAnchor="middle">S = ???</text>
              <text x="490" y="122" fill="#22d3ee" fontSize="11" fontWeight="bold" textAnchor="middle">S = {bobShared}</text>
            </svg>
          </div>
        </section>
      )}

      {/* SIM-15: TLS 1.3 & Deniz Story */}
      {tab === 'tls' && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="font-mono text-xs text-cyan-400">SIM-15 • RFC 8446 TLS 1.3 & PKI</span>
              <h2 className="text-xl font-bold text-white">
                {lang === 'tr' ? 'TLS 1.3 El Sıkışma & Deniz’in Sertifika Senaryosu' : 'TLS 1.3 Handshake & Deniz’s Certificate Scenario'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setTlsAttackMode((v) => !v)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                tlsAttackMode
                  ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                  : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
              }`}
            >
              {tlsAttackMode
                ? lang === 'tr' ? 'Mod: Sahte Sertifika / MITM Saldırısı' : 'Mode: Forged Certificate / MITM Attack'
                : lang === 'tr' ? 'Mod: Geçerli PKI Güven Zinciri' : 'Mode: Valid PKI Chain of Trust'}
            </button>
          </div>

          <div className="grid gap-3 md:grid-cols-4">
            {tlsSteps.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setTlsStep(idx)}
                className={`rounded-2xl border p-4 text-left transition ${
                  tlsStep === idx
                    ? tlsAttackMode && idx >= 2
                      ? 'border-rose-500 bg-rose-950/30 text-rose-100'
                      : 'border-emerald-400 bg-emerald-950/30 text-white'
                    : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="font-mono text-[10px] opacity-70">STEP 0{idx + 1}</div>
                <div className="mt-1 text-xs font-bold">{s.title[lang]}</div>
              </button>
            ))}
          </div>

          <div
            className={`rounded-2xl border p-5 text-sm leading-relaxed ${
              tlsAttackMode && tlsStep >= 2
                ? 'border-rose-500/50 bg-rose-950/25 text-rose-100'
                : 'border-cyan-500/30 bg-slate-950 text-slate-200'
            }`}
          >
            <div className="font-bold text-white">{tlsSteps[tlsStep].title[lang]}</div>
            <p className="mt-2">{tlsSteps[tlsStep].desc[lang]}</p>
          </div>
        </section>
      )}

      {/* SIM-06, SIM-07, SIM-14, SIM-16, SIM-22 */}
      {tab === 'aes' && <AesRoundLab lang={lang} />}
      {tab === 'chacha' && <ChaChaQuarterLab lang={lang} />}
      {tab === 'pki' && <PkiChainLab lang={lang} />}
      {tab === 'rotation' && <KeyRotationLab lang={lang} />}
      {tab === 'kdf' && <PasswordKdfLab lang={lang} />}

      {/* SIM-05: Classical Ciphers & Al-Kindi Frequency Analysis */}
      {tab === 'classical' && (
        <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono text-xs text-rose-400">SIM-05 • YALNIZ TARİHSEL EĞİTİM (GÜVENLİ DEĞİL)</span>
              <h2 className="text-xl font-bold text-white">
                {lang === 'tr' ? 'Sezar & Vigenère Şifresi + El-Kindi Frekans Analizi' : 'Caesar & Vigenère Cipher + Al-Kindi Frequency Analysis'}
              </h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setClassicMode('caesar')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${classicMode === 'caesar' ? 'bg-amber-400 text-slate-950' : 'bg-slate-950 text-slate-300'}`}
              >
                Caesar
              </button>
              <button
                type="button"
                onClick={() => setClassicMode('vigenere')}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${classicMode === 'vigenere' ? 'bg-amber-400 text-slate-950' : 'bg-slate-950 text-slate-300'}`}
              >
                Vigenère
              </button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-xs">
              <span className="text-slate-400">{lang === 'tr' ? 'Düz Metin' : 'Plaintext'}</span>
              <textarea
                rows={3}
                value={classicText}
                onChange={(e) => setClassicText(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 p-3 font-mono text-xs text-white"
              />
            </label>
            <div className="space-y-3">
              {classicMode === 'caesar' ? (
                <label className="block text-xs">
                  <span className="text-slate-400">Shift k = {caesarShift}</span>
                  <input type="range" min={0} max={25} value={caesarShift} onChange={(e) => setCaesarShift(Number(e.target.value))} className="mt-1 w-full accent-amber-400" />
                </label>
              ) : (
                <label className="block text-xs">
                  <span className="text-slate-400">{lang === 'tr' ? 'Anahtar Kelime' : 'Keyword'}</span>
                  <input type="text" value={vigKey} onChange={(e) => setVigKey(e.target.value)} className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white" />
                </label>
              )}
              <div className="rounded-xl border border-amber-500/30 bg-slate-950 p-3 font-mono text-xs text-amber-200 break-words">
                {classicOutput}
              </div>
            </div>
          </div>

          {/* Frequency Bar Chart */}
          <div>
            <div className="mb-2 text-xs font-semibold text-slate-400">
              {lang === 'tr' ? 'El-Kindi Şifreli Metin Harf Frekans Dağılımı (A–Z)' : 'Al-Kindi Ciphertext Letter Frequency Distribution (A–Z)'}
            </div>
            <div className="flex h-32 items-end gap-1 rounded-2xl border border-slate-800 bg-slate-950 p-3">
              {freqData.map((d) => (
                <div key={d.letter} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t bg-amber-400/80 transition-all"
                    style={{ height: `${Math.min(100, d.pct * 4.5)}%` }}
                    title={`${d.letter}: ${d.count} (${d.pct.toFixed(1)}%)`}
                  />
                  <span className="font-mono text-[9px] text-slate-400">{d.letter}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experiment Log & JSON/CSV Export */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
            {t(UI_TEXT.common.experimentLog, lang)} ({logs.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={logs.length === 0}
              onClick={exportLogsJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-200 hover:border-emerald-400 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" /> {t(UI_TEXT.common.exportJson, lang)}
            </button>
            <button
              type="button"
              disabled={logs.length === 0}
              onClick={exportLogsCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-400 disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" /> {t(UI_TEXT.common.exportCsv, lang)}
            </button>
            <button
              type="button"
              disabled={logs.length === 0}
              onClick={clearLogs}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-950/20 px-3 py-1.5 text-xs text-rose-300 disabled:opacity-40"
            >
              <Trash2 className="h-3.5 w-3.5" /> {t(UI_TEXT.common.clearLog, lang)}
            </button>
          </div>
        </div>

        {logs.length === 0 ? (
          <p className="mt-3 text-xs text-slate-500">{t(UI_TEXT.common.noLogs, lang)}</p>
        ) : (
          <div className="mt-3 space-y-2 max-h-56 overflow-y-auto">
            {logs.map((log) => (
              <div key={log.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">{log.simId}</span>
                  <span className="text-slate-200">{log.title}</span>
                  <span className="text-slate-500">[{log.fidelity}]</span>
                </div>
                <span className="text-cyan-300">{log.result}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
