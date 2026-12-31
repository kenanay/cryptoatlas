import { useState } from 'react';
import { Code2, Copy, Check, Play, ShieldAlert, ShieldCheck, Cpu } from 'lucide-react';
import type { AlgorithmCard, Lang } from '../types/crypto';
import { ALGORITHM_CARDS, CODE_EXAMPLES } from '../data/algorithmsAndCode';
import { sha256Hex } from '../engine/cryptoEngine';
import { FlowInfographic } from '../components/FlowInfographic';
import { CryptoTerm } from '../components/CryptoTerm';
import { UI_TEXT, t } from '../i18n/translations';

const FAMILIES: { id: AlgorithmCard['family'] | 'all'; label: { tr: string; en: string } }[] = [
  { id: 'all', label: { tr: 'Tümü', en: 'All' } },
  { id: 'symmetric', label: { tr: 'Simetrik (AEAD)', en: 'Symmetric (AEAD)' } },
  { id: 'asymmetric', label: { tr: 'Asimetrik', en: 'Asymmetric' } },
  { id: 'hash', label: { tr: 'Hash', en: 'Hash' } },
  { id: 'kdf', label: { tr: 'Parola / KDF', en: 'Password / KDF' } },
  { id: 'pqc', label: { tr: 'Kuantum Sonrası (PQC)', en: 'Post-Quantum (PQC)' } },
  { id: 'privacy', label: { tr: 'Mahremiyet (ZK/FHE)', en: 'Privacy (ZK/FHE)' } },
  { id: 'classical', label: { tr: 'Klasik (Eğitim)', en: 'Classical (Edu)' } },
];

export function AlgorithmsPage({ lang }: { lang: Lang }) {
  const [family, setFamily] = useState<AlgorithmCard['family'] | 'all'>('all');
  const [selectedLangId, setSelectedLangId] = useState(CODE_EXAMPLES[0].id);
  const [copied, setCopied] = useState(false);
  const [liveVerifyOutput, setLiveVerifyOutput] = useState<string | null>(null);

  const visibleAlgs = family === 'all' ? ALGORITHM_CARDS : ALGORITHM_CARDS.filter((a) => a.family === family);
  const activeCode = CODE_EXAMPLES.find((c) => c.id === selectedLangId) ?? CODE_EXAMPLES[0];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeCode.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleLiveVerify = async () => {
    const hash = await sha256Hex('abc');
    const expected = 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad';
    setLiveVerifyOutput(
      hash === expected
        ? `✓ PASS (Web Crypto FIPS 180-4): SHA-256("abc") = ${hash}`
        : `✗ MISMATCH: ${hash}`
    );
  };

  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
          <Code2 className="h-4 w-4" />
          <span>CRY-005..007 & CRY-014 • PRIMITIVES & CODE LAB</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Kriptografik Yöntemler ve Çok Dilli Kod Laboratuvarı' : 'Cryptographic Primitives & Multi-Language Code Lab'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Algoritmaları güvenlik özelliği, matematiksel varsayım, donanım etkileşimi ve sık yapılan hatalara göre karşılaştırın; Python, Rust, C, C++, Julia, MATLAB ve JavaScript örneklerini inceleyin.'
            : 'Compare primitives by security goal, mathematical basis, hardware interaction, and pitfalls; inspect verified examples in Python, Rust, C, C++, Julia, MATLAB, and JavaScript.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CryptoTerm id="aead" lang={lang} />
          <CryptoTerm id="sha256" lang={lang} />
          <CryptoTerm id="kdf" lang={lang} />
          <CryptoTerm id="kem" lang={lang} />
          <CryptoTerm id="zkp" lang={lang} />
        </div>
      </div>

      {/* AEAD Flow Infographic */}
      <FlowInfographic
        lang={lang}
        title={{ tr: 'Modern AEAD Şifreleme & Doğrulama Akışı', en: 'Modern AEAD Encryption & Verification Flow' }}
        steps={[
          {
            id: 'pt',
            label: { tr: 'Düz Metin + AAD', en: 'Plaintext + AAD' },
            sublabel: { tr: 'Gizli veri + Başlık', en: 'Secret + Header' },
            detail: {
              tr: 'Düz metin gizlenir; AAD (ör. protokol başlığı) açık kalır ama kimlik doğrulama etiketine dahil edilerek değiştirilmesi engellenir.',
              en: 'Plaintext is encrypted; AAD (e.g. packet headers) remains readable yet authenticated so any modification fails verification.',
            },
            accent: 'cyan',
          },
          {
            id: 'aead',
            label: { tr: 'AEAD + Anahtar + Nonce', en: 'AEAD + Key + Nonce' },
            sublabel: { tr: 'AES-GCM / ChaCha20', en: 'AES-GCM / ChaCha20' },
            detail: {
              tr: 'Benzersiz 96-bit Nonce ve 256-bit gizli anahtar ile şifreleme ve MAC etiketi tek atomik işlemde üretilir.',
              en: 'A unique 96-bit Nonce and 256-bit key produce both ciphertext and authentication tag in one atomic primitive.',
            },
            accent: 'violet',
          },
          {
            id: 'ct',
            label: { tr: 'Şifreli Metin + Tag', en: 'Ciphertext + Tag' },
            sublabel: { tr: '128-bit bütünlük etiketi', en: '128-bit integrity tag' },
            detail: {
              tr: 'Ağ üzerinden Nonce, Şifreli Metin ve 16 baytlık doğrulama etiketi (Tag) iletilir. Gizli anahtar asla gönderilmez.',
              en: 'Nonce, Ciphertext, and the 16-byte authentication Tag travel over the wire. The secret key never leaves trusted boundaries.',
            },
            accent: 'amber',
          },
          {
            id: 'dec',
            label: { tr: 'Doğrula / Çöz', en: 'Verify / Decrypt' },
            sublabel: { tr: 'Hatalıysa reddet!', en: 'Reject on tamper!' },
            detail: {
              tr: 'Alıcı önce etiketi sabit zamanda doğrular; 1 bit bile değişmişse hata döner ve düz metin asla açığa çıkarılmaz.',
              en: 'The receiver verifies the tag in constant time; if even 1 bit changed, decryption aborts without releasing plaintext.',
            },
            accent: 'emerald',
          },
        ]}
      />

      {/* NIST SP 800-57 Security Strength Equivalence Chart */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
        <div>
          <span className="font-mono text-xs text-cyan-400">NIST SP 800-57 • KLASİK & KUANTUM GÜVENLİK EŞDEĞERLİK GRAFİĞİ</span>
          <h2 className="mt-0.5 text-xl font-bold text-white">
            {lang === 'tr' ? 'Kriptografik Güvenlik Düzeyi Karşılaştırması (Bit Eşdeğerliği)' : 'Cryptographic Security Strength Equivalence (Bits)'}
          </h2>
        </div>
        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950 p-4">
          {[
            { name: 'AES-128 / X25519 / Ed25519 / SHA-256 (Collision)', classical: 128, quantum: 64, note: 'Grover halves symmetric/hash; Shor breaks X25519/Ed25519' },
            { name: 'RSA-3072 (Classical)', classical: 128, quantum: 0, note: 'Broken by Shor on CRQC' },
            { name: 'ML-KEM-768 / ML-DSA-65 (NIST Level 3)', classical: 192, quantum: 192, note: 'Post-Quantum Resistant (FIPS 203/204)' },
            { name: 'AES-256-GCM / ChaCha20-Poly1305', classical: 256, quantum: 128, note: '128-bit post-quantum symmetric security' },
          ].map((row) => (
            <div key={row.name} className="space-y-1 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono font-bold text-slate-200">{row.name}</span>
                <span className="font-mono text-[11px] text-slate-400">
                  {lang === 'tr' ? 'Klasik' : 'Classical'}: <strong className="text-cyan-300">{row.classical}b</strong> |{' '}
                  {lang === 'tr' ? 'Kuantum' : 'Quantum'}: <strong className={row.quantum >= 128 ? 'text-emerald-300' : 'text-rose-300'}>{row.quantum}b</strong>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full bg-cyan-400" style={{ width: `${(row.classical / 256) * 100}%` }} />
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full ${row.quantum >= 128 ? 'bg-emerald-400' : 'bg-rose-500'}`}
                    style={{ width: `${Math.max(2, (row.quantum / 256) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Primitives Catalog */}
      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {FAMILIES.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFamily(f.id)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                family === f.id
                  ? 'bg-emerald-500 text-slate-950'
                  : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-emerald-500/40'
              }`}
            >
              {f.label[lang]}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleAlgs.map((alg) => (
            <article key={alg.id} className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] text-emerald-400">{alg.cryCode}</span>
                  <h2 className="text-lg font-bold text-white">{alg.name}</h2>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    alg.status === 'educational-only'
                      ? 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                      : alg.status === 'pqc-standard'
                      ? 'border-violet-500/40 bg-violet-500/10 text-violet-300'
                      : 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                  }`}
                >
                  {alg.status === 'educational-only' ? <ShieldAlert className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                  {alg.standard}
                </span>
              </div>

              <div className="mt-3 space-y-2.5 text-xs">
                <div>
                  <span className="font-semibold text-slate-400">{lang === 'tr' ? 'Güvenlik Hedefi: ' : 'Security Goal: '}</span>
                  <span className="text-emerald-200">{alg.securityGoal[lang]}</span>
                </div>
                <div>
                  <span className="font-semibold text-slate-400">{lang === 'tr' ? 'Matematiksel Temel: ' : 'Math Basis: '}</span>
                  <span className="text-slate-200">{alg.mathBasis[lang]}</span>
                </div>
                <div className="rounded-lg bg-slate-950 px-3 py-1.5 font-mono text-[11px] text-cyan-300">
                  {alg.parameters}
                </div>
                <div className="flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
                  <Cpu className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  <span className="text-slate-300">{alg.hardwareNote[lang]}</span>
                </div>
                <div className="rounded-lg border border-amber-500/25 bg-amber-950/15 p-2.5 text-amber-200/90">
                  <strong>{lang === 'tr' ? 'Kritik Uyarı: ' : 'Pitfall: '}</strong>
                  {alg.pitfalls[lang]}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Multi-Language Code Laboratory */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs text-cyan-400">CRY-014 • 7 DİLDE KRİPTOLOJİ KOD LABORATUVARI</span>
            <h2 className="mt-0.5 text-xl font-bold text-white">
              {lang === 'tr'
                ? 'Programlama Dilleri Örnek Kodları (Python, Rust, C, C++, Julia, MATLAB, JS)'
                : 'Multi-Language Code Examples (Python, Rust, C, C++, Julia, MATLAB, JS)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleLiveVerify}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            <Play className="h-3.5 w-3.5" />
            <span>{lang === 'tr' ? 'Tarayıcıda "abc" Vektörünü Doğrula' : 'Verify "abc" Vector in Browser'}</span>
          </button>
        </div>

        {liveVerifyOutput && (
          <div className="mt-3 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-4 py-2.5 font-mono text-xs text-emerald-200">
            {liveVerifyOutput}
          </div>
        )}

        {/* Language Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {CODE_EXAMPLES.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => setSelectedLangId(ex.id)}
              className={`rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition ${
                ex.id === selectedLangId
                  ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50'
                  : 'border border-slate-800 bg-slate-950 text-slate-400 hover:text-slate-200'
              }`}
            >
              {ex.label}
            </button>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/80 px-4 py-3">
            <div>
              <div className="text-sm font-bold text-white">{activeCode.topic[lang]}</div>
              <div className="text-xs text-slate-400">{activeCode.note[lang]}</div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-emerald-400"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? t(UI_TEXT.common.copied, lang) : t(UI_TEXT.common.copyCode, lang)}</span>
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-emerald-100">
            <code>{activeCode.code}</code>
          </pre>
          <div className="border-t border-slate-800 bg-slate-900/40 px-4 py-3">
            <div className="font-mono text-[11px] font-semibold uppercase text-slate-400">
              {lang === 'tr' ? 'Beklenen Çıktı / Test Vektörü:' : 'Expected Output / Test Vector:'}
            </div>
            <pre className="mt-1 overflow-x-auto font-mono text-xs text-cyan-300">{activeCode.expectedOutput}</pre>
          </div>
        </div>
      </section>
    </div>
  );
}
