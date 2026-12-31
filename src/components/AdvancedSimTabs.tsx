import { useMemo, useState } from 'react';
import { RefreshCw, ShieldAlert, CheckCircle2, XCircle, KeyRound, Lock } from 'lucide-react';
import type { Lang } from '../types/crypto';
import {
  aesSingleRoundDemo,
  chacha20QuarterRound,
  toHex32,
  estimateKdfCosts,
} from '../engine/advancedSimEngine';
import { CryptoTerm } from './CryptoTerm';
import { FlowInfographic } from './FlowInfographic';
import { useAppContext } from '../context/AppContext';

// SIM-06: AES Round Visualizer + ECB vs GCM Pattern Leakage
export function AesRoundLab({ lang }: { lang: Lang }) {
  const [plain, setPlain] = useState('CryptoAtlasLab!!');
  const [key, setKey] = useState('KenanAY-Key-2026');
  const [stage, setStage] = useState<'initial' | 'subBytes' | 'shiftRows' | 'mixColumns' | 'addRoundKey'>('subBytes');

  const snapshot = useMemo(() => aesSingleRoundDemo(plain, key), [plain, key]);
  const bytes = snapshot[stage];

  // Synthetic 6x6 icon grid (1 = foreground, 0 = background) for ECB vs GCM visual comparison
  const iconGrid = [
    0,0,1,1,0,0,
    0,1,1,1,1,0,
    1,1,0,0,1,1,
    1,1,1,1,1,1,
    0,1,1,1,1,0,
    0,0,1,1,0,0,
  ];
  const gcmNoise = [
    3,8,1,6,9,2,
    7,4,0,9,3,5,
    2,6,8,1,4,7,
    9,0,5,7,2,8,
    4,3,9,2,6,1,
    6,7,2,5,0,4,
  ];

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-cyan-400">SIM-06 • S2 AES 4×4 DURUM MATRİSİ & ECB DESEN SIZINTISI</span>
          <h2 className="text-xl font-bold text-white">
            {lang === 'tr' ? 'AES Tur Görselleştirme & ECB vs GCM Karşılaştırması' : 'AES Round Visualizer & ECB vs. GCM Pattern Leakage'}
          </h2>
        </div>
        <CryptoTerm id="ecb-mode" lang={lang} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-xs">
          <span className="text-slate-400">{lang === 'tr' ? '16-Bayt Blok Girdisi' : '16-Byte Block Input'}</span>
          <input
            type="text"
            maxLength={16}
            value={plain}
            onChange={(e) => setPlain(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
          />
        </label>
        <label className="text-xs">
          <span className="text-slate-400">{lang === 'tr' ? '16-Bayt Tur Anahtarı (Sentetik)' : '16-Byte Round Key (Synthetic)'}</span>
          <input
            type="text"
            maxLength={16}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
          />
        </label>
      </div>

      {/* Stage Selector */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['initial', '0. State'],
            ['subBytes', '1. SubBytes (S-Box)'],
            ['shiftRows', '2. ShiftRows'],
            ['mixColumns', '3. MixColumns GF(2⁸)'],
            ['addRoundKey', '4. AddRoundKey (XOR)'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setStage(id)}
            className={`rounded-xl px-3 py-1.5 font-mono text-xs font-bold transition ${
              stage === id ? 'bg-cyan-500 text-slate-950' : 'border border-slate-700 bg-slate-950 text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 4x4 Hex Matrix */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <div className="mb-3 font-mono text-xs text-slate-400">4×4 AES State Matrix ({stage})</div>
          <div className="grid grid-cols-4 gap-2">
            {bytes.map((b, i) => (
              <div
                key={i}
                className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 py-3 text-center font-mono text-sm font-bold text-cyan-200"
              >
                {b.toString(16).padStart(2, '0').toUpperCase()}
              </div>
            ))}
          </div>
        </div>

        {/* ECB vs GCM Pattern Leakage Visual */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
          <div className="mb-3 text-xs font-bold text-white">
            {lang === 'tr' ? 'ECB Desen Sızıntısı vs AES-GCM (Sentetik Görsel)' : 'ECB Pattern Leakage vs. AES-GCM (Synthetic Grid)'}
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="mb-1.5 font-mono text-[10px] text-slate-400">Plaintext</div>
              <div className="mx-auto grid w-24 grid-cols-6 gap-0.5">
                {iconGrid.map((v, i) => (
                  <div key={i} className={`h-3.5 w-3.5 rounded-[2px] ${v ? 'bg-emerald-400' : 'bg-slate-800'}`} />
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1.5 font-mono text-[10px] text-rose-400">AES-ECB (LEAKS!)</div>
              <div className="mx-auto grid w-24 grid-cols-6 gap-0.5">
                {iconGrid.map((v, i) => (
                  <div key={i} className={`h-3.5 w-3.5 rounded-[2px] ${v ? 'bg-rose-400' : 'bg-indigo-950'}`} />
                ))}
              </div>
            </div>
            <div>
              <div className="mb-1.5 font-mono text-[10px] text-emerald-400">AES-GCM (SAFE)</div>
              <div className="mx-auto grid w-24 grid-cols-6 gap-0.5">
                {gcmNoise.map((v, i) => (
                  <div
                    key={i}
                    className="h-3.5 w-3.5 rounded-[2px]"
                    style={{ backgroundColor: `hsl(${v * 36}, 65%, ${30 + (v % 4) * 12}%)` }}
                  />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-slate-400">
            {lang === 'tr'
              ? 'ECB aynı blokları aynı şifreli değere eşlediği için şekil görünür kalır; AES-GCM benzersiz nonce ve sayaçla çıktıyı gürültüye dönüştürür.'
              : 'ECB maps identical blocks identically so the shape leaks; AES-GCM produces indistinguishable pseudo-random ciphertext.'}
          </p>
        </div>
      </div>
    </section>
  );
}

// SIM-07: RFC 8439 ChaCha20 Quarter-Round Visualizer
export function ChaChaQuarterLab({ lang }: { lang: Lang }) {
  const { addLog } = useAppContext();
  const [aHex, setAHex] = useState('11111111');
  const [bHex, setBHex] = useState('01020304');
  const [cHex, setCHex] = useState('9b8d6f43');
  const [dHex, setDHex] = useState('01234567');

  const res = useMemo(
    () =>
      chacha20QuarterRound(
        parseInt(aHex, 16) || 0,
        parseInt(bHex, 16) || 0,
        parseInt(cHex, 16) || 0,
        parseInt(dHex, 16) || 0
      ),
    [aHex, bHex, cHex, dHex]
  );

  const isRfcVector =
    res.a === 0xea2a92f4 && res.b === 0xcb1cf8ce && res.c === 0x4581472e && res.d === 0x5881c4bb;

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-violet-400">SIM-07 • RFC 8439 §2.1.1 CHACHA20 ARX QUARTER-ROUND</span>
          <h2 className="text-xl font-bold text-white">
            {lang === 'tr' ? 'ChaCha20 ARX Çeyrek Tur (Add-Rotate-XOR) Simülatörü' : 'ChaCha20 ARX Quarter-Round Simulator'}
          </h2>
        </div>
        <button
          type="button"
          onClick={() =>
            addLog({
              simId: 'SIM-07',
              title: 'ChaCha20 Quarter-Round',
              fidelity: 'S2',
              params: { a: aHex, b: bHex, c: cHex, d: dHex },
              result: `${toHex32(res.a)}, ${toHex32(res.b)}, ${toHex32(res.c)}, ${toHex32(res.d)}`,
              passed: isRfcVector,
            })
          }
          className="rounded-xl border border-violet-500/40 bg-violet-500/15 px-3 py-1.5 text-xs font-bold text-violet-200"
        >
          {lang === 'tr' ? 'Günlüğe Kaydet' : 'Log Vector'}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['a', aHex, setAHex],
          ['b', bHex, setBHex],
          ['c', cHex, setCHex],
          ['d', dHex, setDHex],
        ].map(([lbl, val, setter]) => (
          <label key={lbl as string} className="text-xs">
            <span className="font-mono text-slate-400">{lbl as string} (32-bit hex)</span>
            <input
              type="text"
              maxLength={8}
              value={val as string}
              onChange={(e) => (setter as (v: string) => void)(e.target.value.replace(/[^0-9a-fA-F]/g, ''))}
              className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
            />
          </label>
        ))}
      </div>

      {isRfcVector && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/25 px-3.5 py-2 font-mono text-xs text-emerald-200">
          ✓ RFC 8439 §2.1.1 Official Test Vector Matched Exactly!
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950 p-4">
        <table className="w-full text-left font-mono text-xs">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th className="py-1.5 pr-4">ARX Step</th>
              <th className="py-1.5 pr-3">a</th>
              <th className="py-1.5 pr-3">b</th>
              <th className="py-1.5 pr-3">c</th>
              <th className="py-1.5">d</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-200">
            {res.steps.map((s, idx) => (
              <tr key={idx}>
                <td className="py-2 pr-4 text-violet-300">{s.op}</td>
                <td className="py-2 pr-3">{toHex32(s.a)}</td>
                <td className="py-2 pr-3">{toHex32(s.b)}</td>
                <td className="py-2 pr-3">{toHex32(s.c)}</td>
                <td className="py-2">{toHex32(s.d)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// SIM-16: Key Lifecycle & KMS Key Rotation Simulator
export function KeyRotationLab({ lang }: { lang: Lang }) {
  const [keys, setKeys] = useState([
    { version: 1, status: 'ACTIVE' as 'ACTIVE' | 'DECRYPT_ONLY' | 'REVOKED', fingerprint: 'kms-v1-8f3a91c2' },
  ]);
  const [records, setRecords] = useState([
    { id: 'REC-01', keyVersion: 1, label: 'User Profile #101' },
    { id: 'REC-02', keyVersion: 1, label: 'Invoice #204' },
  ]);

  const activeKey = keys.find((k) => k.status === 'ACTIVE') ?? keys[keys.length - 1];

  const rotateKey = () => {
    const nextVer = keys.length + 1;
    const fp = `kms-v${nextVer}-${Math.random().toString(16).slice(2, 10)}`;
    setKeys((prev) => [
      ...prev.map((k) => (k.status === 'ACTIVE' ? { ...k, status: 'DECRYPT_ONLY' as const } : k)),
      { version: nextVer, status: 'ACTIVE', fingerprint: fp },
    ]);
  };

  const encryptNewRecord = () => {
    const id = `REC-0${records.length + 1}`;
    setRecords((prev) => [...prev, { id, keyVersion: activeKey.version, label: `Synthetic Record #${300 + prev.length}` }]);
  };

  const rewrapAll = () => {
    setRecords((prev) => prev.map((r) => ({ ...r, keyVersion: activeKey.version })));
  };

  const revokeOldest = () => {
    setKeys((prev) =>
      prev.map((k) => (k.status === 'DECRYPT_ONLY' ? { ...k, status: 'REVOKED' as const } : k))
    );
  };

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-emerald-400">SIM-16 • NIST SP 800-57 ANAHTAR YAŞAM DÖNGÜSÜ & ROTASYON</span>
          <h2 className="mt-0.5 flex items-center gap-2 text-xl font-bold text-white">
            <KeyRound className="h-5 w-5 text-emerald-400" />
            <span>{lang === 'tr' ? 'KMS Anahtar Rotasyonu, Yeniden Sarmalama & İptal' : 'KMS Key Rotation, Re-Wrapping & Revocation'}</span>
          </h2>
        </div>
        <CryptoTerm id="envelope-encryption" lang={lang} />
      </div>

      <FlowInfographic
        lang={lang}
        title={{ tr: 'Anahtar Yaşam Döngüsü (NIST SP 800-57)', en: 'Cryptographic Key Lifecycle (NIST SP 800-57)' }}
        steps={[
          {
            id: 'gen',
            label: { tr: 'Anahtar Üretimi', en: 'Key Generation' },
            detail: { tr: 'Donanım TRNG / OS CSPRNG ile HSM/KMS içinde tahmin edilemez anahtar üretilir.', en: 'Unpredictable key generated inside KMS/HSM using hardware TRNG/CSPRNG.' },
            accent: 'cyan',
          },
          {
            id: 'store',
            label: { tr: 'Güvenli Saklama', en: 'Secure Storage' },
            detail: { tr: 'Anahtarlar asla kaynak koduna, tarayıcı depolamasına veya loglara yazılmaz.', en: 'Keys are never committed to source control, client storage, or application logs.' },
            accent: 'violet',
          },
          {
            id: 'use',
            label: { tr: 'Yetkili Kullanım', en: 'Authorized Use' },
            detail: { tr: 'Ayrık görevler (separation of duties) ve denetim kayıtlarıyla yalnızca izinli işlemler yapılır.', en: 'Enforced via least-privilege IAM policies, separation of duties, and audit logs.' },
            accent: 'emerald',
          },
          {
            id: 'rot',
            label: { tr: 'Rotasyon / İptal', en: 'Rotation / Revoke' },
            detail: { tr: 'Sürüm yükseltilir, kayıtlar yeniden sarmalanır (re-wrap) ve eski anahtar güvenle imha edilir.', en: 'Rotate to a new key version, re-wrap envelopes, and revoke/destroy retired keys.' },
            accent: 'amber',
          },
        ]}
      />

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={rotateKey} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400">
          <RefreshCw className="h-3.5 w-3.5" /> {lang === 'tr' ? 'Yeni Anahtar Sürümü Üret (Rotate)' : 'Rotate Key (New Version)'}
        </button>
        <button type="button" onClick={encryptNewRecord} className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-bold text-cyan-200">
          <Lock className="h-3.5 w-3.5" /> {lang === 'tr' ? 'Aktif Anahtarla Yeni Kayıt Şifrele' : 'Encrypt New Record'}
        </button>
        <button type="button" onClick={rewrapAll} className="rounded-xl border border-violet-500/40 bg-violet-500/15 px-3.5 py-2 text-xs font-bold text-violet-200">
          {lang === 'tr' ? 'Tüm Kayıtları Güncel Sürüme Taşı (Re-wrap)' : 'Re-wrap All to Active Key'}
        </button>
        <button type="button" onClick={revokeOldest} className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2 text-xs font-bold text-rose-200">
          {lang === 'tr' ? 'Eski Anahtarları İptal Et (Revoke)' : 'Revoke Old Keys'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-2">
          <div className="font-mono text-xs font-bold text-slate-400">KMS / HSM Keyring</div>
          {keys.map((k) => (
            <div key={k.version} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs">
              <span className="text-white">v{k.version} ({k.fingerprint})</span>
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                  k.status === 'ACTIVE'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : k.status === 'DECRYPT_ONLY'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-rose-500/20 text-rose-300'
                }`}
              >
                {k.status}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-2">
          <div className="font-mono text-xs font-bold text-slate-400">{lang === 'tr' ? 'Şifreli Kayıtlar & Erişim Durumu' : 'Encrypted Records & Decryptability'}</div>
          {records.map((r) => {
            const keyObj = keys.find((k) => k.version === r.keyVersion);
            const readable = keyObj && keyObj.status !== 'REVOKED';
            return (
              <div key={r.id} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-xs">
                <div>
                  <span className="text-cyan-300">{r.id}</span> <span className="text-slate-300">{r.label}</span>
                  <span className="ml-2 text-slate-500">[kid:v{r.keyVersion}]</span>
                </div>
                {readable ? (
                  <span className="inline-flex items-center gap-1 text-emerald-400"><CheckCircle2 className="h-3.5 w-3.5" /> OK</span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-rose-400"><XCircle className="h-3.5 w-3.5" /> REVOKED</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// SIM-22: Password KDF & Brute-Force Cost Calculator
export function PasswordKdfLab({ lang }: { lang: Lang }) {
  const [bits, setBits] = useState(44);
  const estimates = useMemo(() => estimateKdfCosts(bits, lang), [bits, lang]);

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-amber-400">SIM-22 • RFC 9106 PAROLA TÜRETME & KABA KUVVET MALİYETİ</span>
          <h2 className="text-xl font-bold text-white">
            {lang === 'tr' ? 'Parola Entropisi & KDF Maliyet Karşılaştırması (SHA-256 vs Argon2id)' : 'Password Entropy & KDF Cost Comparator (SHA-256 vs. Argon2id)'}
          </h2>
        </div>
        <CryptoTerm id="kdf" lang={lang} />
      </div>

      <label className="block text-xs">
        <span className="text-slate-300">
          {lang === 'tr'
            ? `Parola / Anahtar Entropisi: n = ${bits} bit (Anahtar uzayı 2^${bits} ≈ ${Math.pow(2, bits).toExponential(2)} | Tek tahmin olasılığı 2^-${bits})`
            : `Password / Key Entropy: n = ${bits} bits (Keyspace 2^${bits} ≈ ${Math.pow(2, bits).toExponential(2)} | Single-guess P = 2^-${bits})`}
        </span>
        <input
          type="range"
          min={24}
          max={80}
          value={bits}
          onChange={(e) => setBits(Number(e.target.value))}
          className="mt-2 w-full accent-amber-400"
        />
      </label>

      <div className="grid gap-3 md:grid-cols-2">
        {estimates.map((e) => (
          <div
            key={e.algorithm}
            className={`rounded-2xl border p-4 ${
              e.memoryHard ? 'border-emerald-500/35 bg-emerald-950/15' : 'border-rose-500/30 bg-rose-950/15'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-white">{e.algorithm}</span>
              <span className={`rounded px-2 py-0.5 font-mono text-[10px] ${e.memoryHard ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                {e.memoryHard ? 'Memory-Hard' : 'GPU-Fast'}
              </span>
            </div>
            <div className="mt-2 font-mono text-lg font-extrabold text-cyan-300">{e.humanReadable}</div>
            <div className="mt-1 text-[11px] text-slate-400">
              {lang === 'tr' ? 'Örnek GPU hızı:' : 'Illustrative GPU rate:'} ~{e.guessesPerSecGpu.toLocaleString()} {lang === 'tr' ? 'deneme/sn' : 'guesses/sec'}
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-950/15 p-3 text-[11px] text-amber-200/90">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <span>
          {lang === 'tr'
            ? 'Varsayım: Tek bir üst düzey GPU kümesi için mertebe tahmini ve uniform rastgele parola uzayı. Sözlük/sızdırılmış parolalar çok daha hızlı kırılır.'
            : 'Assumption: Order-of-magnitude single high-end GPU rate over a uniform keyspace. Dictionary or breached passwords fall vastly faster.'}
        </span>
      </div>
    </section>
  );
}

// SIM-14: Interactive PKI & X.509 Certificate Chain of Trust Inspector
export function PkiChainLab({ lang }: { lang: Lang }) {
  const [rootTrusted, setRootTrusted] = useState(true);
  const [intermediateRevoked, setIntermediateRevoked] = useState(false);
  const [leafExpired, setLeafExpired] = useState(false);
  const [sanMatches, setSanMatches] = useState(true);

  const chainValid = rootTrusted && !intermediateRevoked && !leafExpired && sanMatches;

  return (
    <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-xs text-cyan-400">SIM-14 • RFC 5280 X.509 PKI GÜVEN ZİNCİRİ İNCELEYİCİ</span>
          <h2 className="text-xl font-bold text-white">
            {lang === 'tr' ? 'Sertifika Güven Zinciri Doğrulama Simülatörü' : 'X.509 Certificate Chain of Trust Simulator'}
          </h2>
        </div>
        <CryptoTerm id="pki" lang={lang} />
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        {/* Root CA */}
        <div className={`rounded-2xl border p-4 text-xs space-y-2 ${rootTrusted ? 'border-emerald-500/40 bg-emerald-950/15' : 'border-rose-500/50 bg-rose-950/25'}`}>
          <div className="font-mono font-bold text-white">1. Root CA (Trust Store)</div>
          <div className="text-slate-400">CN=CryptoAtlas Edu Root CA</div>
          <label className="flex items-center gap-2 pt-1 text-slate-200">
            <input type="checkbox" checked={rootTrusted} onChange={(e) => setRootTrusted(e.target.checked)} className="accent-emerald-400" />
            <span>{lang === 'tr' ? 'Tarayıcı Güven Deposunda Kayıtlı' : 'Present in OS/Browser Trust Store'}</span>
          </label>
        </div>

        {/* Intermediate CA */}
        <div className={`rounded-2xl border p-4 text-xs space-y-2 ${!intermediateRevoked ? 'border-emerald-500/40 bg-emerald-950/15' : 'border-rose-500/50 bg-rose-950/25'}`}>
          <div className="font-mono font-bold text-white">2. Intermediate CA</div>
          <div className="text-slate-400">CN=Edu TLS Issuing CA G2</div>
          <label className="flex items-center gap-2 pt-1 text-slate-200">
            <input type="checkbox" checked={intermediateRevoked} onChange={(e) => setIntermediateRevoked(e.target.checked)} className="accent-rose-400" />
            <span>{lang === 'tr' ? 'OCSP / CRL ile İptal Edildi (Revoked)' : 'Revoked via OCSP / CRL'}</span>
          </label>
        </div>

        {/* Leaf Server Cert */}
        <div className={`rounded-2xl border p-4 text-xs space-y-2 ${!leafExpired && sanMatches ? 'border-emerald-500/40 bg-emerald-950/15' : 'border-rose-500/50 bg-rose-950/25'}`}>
          <div className="font-mono font-bold text-white">3. Leaf Server Cert</div>
          <div className="text-slate-400">SAN=portal.okul.edu.tr</div>
          <label className="flex items-center gap-2 pt-1 text-slate-200">
            <input type="checkbox" checked={sanMatches} onChange={(e) => setSanMatches(e.target.checked)} className="accent-emerald-400" />
            <span>{lang === 'tr' ? 'SAN Alan Adı Eşleşiyor' : 'SAN Hostname Matches'}</span>
          </label>
          <label className="flex items-center gap-2 text-slate-200">
            <input type="checkbox" checked={leafExpired} onChange={(e) => setLeafExpired(e.target.checked)} className="accent-rose-400" />
            <span>{lang === 'tr' ? 'Sertifika Süresi Dolmuş' : 'Certificate Expired'}</span>
          </label>
        </div>
      </div>

      <div
        className={`flex items-start gap-3 rounded-2xl border p-4 text-xs ${
          chainValid
            ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-100'
            : 'border-rose-500/50 bg-rose-950/25 text-rose-100'
        }`}
      >
        {chainValid ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" /> : <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />}
        <div>
          <div className="font-bold">
            {chainValid
              ? lang === 'tr' ? '✓ X.509 Güven Zinciri GEÇERLİ' : '✓ X.509 Chain of Trust VALID'
              : lang === 'tr' ? '✗ SERTİFİKA REDDEDİLDİ — Bağlantı Durduruldu!' : '✗ CERTIFICATE REJECTED — Connection Aborted!'}
          </div>
          <p className="mt-1 opacity-90">
            {chainValid
              ? lang === 'tr'
                ? 'Kök CA güvenilir, Ara CA iptal edilmemiş, süre geçerli ve SAN alan adı eşleşiyor.'
                : 'Root CA is trusted, Intermediate is unrevoked, dates are valid, and SAN matches the target host.'
              : lang === 'tr'
              ? 'Zincirdeki tek bir halkanın bile geçersiz olması (bilinmeyen Kök CA, iptal, süre dolumu veya SAN uyuşmazlığı) tüm bağlantıyı geçersiz kılar.'
              : 'Failure at any single link (untrusted root, revocation, expiry, or SAN mismatch) invalidates the entire certificate chain.'}
          </p>
        </div>
      </div>
    </section>
  );
}
