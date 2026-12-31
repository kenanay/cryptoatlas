import { useEffect, useState } from 'react';
import { Blocks, CheckCircle2, XCircle, AlertTriangle, Database } from 'lucide-react';
import type { Lang } from '../types/crypto';
import {
  buildMerkleTree,
  getMerkleProof,
  verifyMerkleProof,
  type MerkleTreeResult,
} from '../engine/cryptoEngine';
import { FlowInfographic } from '../components/FlowInfographic';
import { CryptoTerm } from '../components/CryptoTerm';
import { useAppContext } from '../context/AppContext';

export function BlockchainPage({ lang }: { lang: Lang }) {
  const { addLog } = useAppContext();
  const [txs, setTxs] = useState([
    'TX-1: Alice → Bob (10 synthetic units)',
    'TX-2: Bob → Deniz (4 synthetic units)',
    'TX-3: Deniz → Selin (2 synthetic units)',
    'TX-4: Selin → Kerem (1 synthetic unit)',
  ]);
  const [tree, setTree] = useState<MerkleTreeResult | null>(null);
  const [selectedLeaf, setSelectedLeaf] = useState(0);
  const [verifyTarget, setVerifyTarget] = useState('TX-1: Alice → Bob (10 synthetic units)');
  const [proofStatus, setProofStatus] = useState<{ valid: boolean; computedRoot: string } | null>(null);

  useEffect(() => {
    let active = true;
    buildMerkleTree(txs).then((res) => {
      if (active) setTree(res);
    });
    return () => {
      active = false;
    };
  }, [txs]);

  useEffect(() => {
    setVerifyTarget(txs[selectedLeaf] ?? '');
  }, [selectedLeaf, txs]);

  useEffect(() => {
    if (!tree) return;
    let active = true;
    const proof = getMerkleProof(tree.levels, selectedLeaf);
    verifyMerkleProof(verifyTarget, proof, tree.root).then((res) => {
      if (active) setProofStatus(res);
    });
    return () => {
      active = false;
    };
  }, [tree, selectedLeaf, verifyTarget]);

  const shortHash = (h?: string) => (h ? `${h.slice(0, 10)}…${h.slice(-6)}` : '...');

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
          <Blocks className="h-4 w-4" />
          <span>CRY-015 & CRY-016 • AUTHENTICATED DATA STRUCTURES & BLOCKCHAIN</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Blockchain Mantığı, Merkle Ağaçları ve Veri Yapısı Güvenliği' : 'Blockchain Logic, Merkle Trees & Data Structure Security'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Hash zincirleri, Merkle üyelik ispatları, dijital imzalar ve konsensüs mekanizmalarının kriptografik temelini sentetik işlemlerle test edin.'
            : 'Explore the cryptographic foundations of hash chains, Merkle inclusion proofs, digital signatures, and consensus with synthetic transactions.'}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <CryptoTerm id="merkle-tree" lang={lang} />
          <CryptoTerm id="sha256" lang={lang} />
          <CryptoTerm id="digital-signature" lang={lang} />
          <CryptoTerm id="zkp" lang={lang} />
        </div>
      </div>

      {/* Crucial Educational Distinction */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-500/35 bg-amber-950/20 p-4 text-xs text-amber-100">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <div>
          <strong>{lang === 'tr' ? 'Kritik Kavram Ayrımı: ' : 'Critical Distinction: '}</strong>
          {lang === 'tr'
            ? 'Blockchain şifreleme ile eş anlamlı değildir! Halka açık defterler otomatik gizlilik sağlamaz; bütünlük (hash + Merkle) ve kaynak doğrulama (dijital imza) sağlar. Bu laboratuvar gerçek fon veya yatırım içermez.'
            : 'Blockchain is NOT synonymous with encryption! Public ledgers do not provide automatic confidentiality—they provide tamper-evident integrity (hashes/Merkle trees) and authenticity (signatures). Zero real funds or financial advice.'}
        </div>
      </div>

      <FlowInfographic
        lang={lang}
        title={{ tr: 'Merkle Ağacı & Blok Bütünlüğü Akışı', en: 'Merkle Tree & Block Integrity Flow' }}
        steps={[
          {
            id: 'tx',
            label: { tr: 'İşlemler (Leaves)', en: 'Transactions (Leaves)' },
            detail: { tr: 'Her işlem önce gönderici özel anahtarıyla dijital olarak imzalanır.', en: 'Each transaction is first digitally signed by the sender’s private key.' },
            accent: 'cyan',
          },
          {
            id: 'lh',
            label: { tr: 'Yaprak Hash (0x00)', en: 'Leaf Hashes (0x00)' },
            detail: { tr: 'Alan ayrımı (domain separation) ile her yaprak SHA-256’dan geçirilir.', en: 'Each leaf is hashed via SHA-256 with domain separation (0x00 prefix).' },
            accent: 'violet',
          },
          {
            id: 'mp',
            label: { tr: 'Üst Düğümler (0x01)', en: 'Merkle Parents (0x01)' },
            detail: { tr: 'Komşu özetler ikili olarak birleştirilip tekrar özetlenir.', en: 'Adjacent hashes are paired and hashed upward with 0x01 prefix.' },
            accent: 'amber',
          },
          {
            id: 'root',
            label: { tr: 'Merkle Kökü & İspat', en: 'Merkle Root & Proof' },
            detail: { tr: 'Tek 32-baytlık kök blok başlığına yazılır; O(log N) üyelik ispatı sağlanır.', en: 'A single 32-byte root enters the block header, enabling O(log N) inclusion proofs.' },
            accent: 'emerald',
          },
        ]}
      />

      {/* SIM-17 Interactive Merkle Tree Explorer */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-emerald-400">SIM-17 • S3 Canlı Web Crypto SHA-256 Merkle Ağacı</span>
            <h2 className="text-xl font-bold text-white">
              {lang === 'tr' ? 'İnteraktif Merkle Ağacı & Üyelik İspatı Deneyi' : 'Interactive Merkle Tree & Inclusion Proof Lab'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              tree &&
              addLog({
                simId: 'SIM-17',
                title: 'Merkle Proof Verification',
                fidelity: 'S3',
                params: { leafIndex: selectedLeaf, target: verifyTarget },
                result: `root=${tree.root.slice(0, 12)}..., valid=${proofStatus?.valid}`,
                passed: proofStatus?.valid,
              })
            }
            className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25"
          >
            {lang === 'tr' ? 'Günlüğe Kaydet' : 'Log Proof'}
          </button>
        </div>

        {/* Editable 4 Leaves */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {txs.map((tx, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-800 bg-slate-950 p-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-mono font-bold text-cyan-300">Leaf #{idx}</span>
                <button
                  type="button"
                  onClick={() => setSelectedLeaf(idx)}
                  className={`rounded px-2 py-0.5 font-semibold ${
                    selectedLeaf === idx ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {lang === 'tr' ? 'İspatla' : 'Prove'}
                </button>
              </div>
              <input
                type="text"
                value={tx}
                onChange={(e) => {
                  const next = [...txs];
                  next[idx] = e.target.value;
                  setTxs(next);
                }}
                className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1.5 font-mono text-[11px] text-white"
              />
              <div className="mt-2 truncate font-mono text-[10px] text-slate-400">
                H: {shortHash(tree?.levels[0]?.[idx])}
              </div>
            </div>
          ))}
        </div>

        {/* Visual Tree Hierarchy */}
        {tree && (
          <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950/90 p-5 text-center font-mono">
            <div className="mx-auto max-w-md rounded-xl border border-emerald-500/50 bg-emerald-950/30 p-3">
              <div className="text-[10px] font-bold uppercase text-emerald-400">Merkle Root (SHA-256)</div>
              <div className="mt-1 break-all text-xs text-emerald-200">{tree.root}</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {tree.levels[1]?.map((parentHash, idx) => (
                <div key={idx} className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-2.5">
                  <div className="text-[10px] text-amber-400">Parent Node P{idx}</div>
                  <div className="mt-0.5 text-xs text-amber-200">{shortHash(parentHash)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inclusion Proof Verifier + Tamper Test */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-bold text-white">
              {lang === 'tr'
                ? `Üyelik İspatı Doğrulayıcı (Seçili Yaprak #${selectedLeaf} — Veriyi değiştirerek reddi test edin)`
                : `Inclusion Proof Verifier (Selected Leaf #${selectedLeaf} — Edit text below to test rejection)`}
            </div>
            <button
              type="button"
              onClick={() => setVerifyTarget(`${txs[selectedLeaf]} [TAMPERED]`)}
              className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-200 hover:bg-rose-500/25"
            >
              {lang === 'tr' ? 'Yaprağı Boz (Negatif Test)' : 'Tamper Leaf (Negative Test)'}
            </button>
          </div>
          <input
            type="text"
            value={verifyTarget}
            onChange={(e) => setVerifyTarget(e.target.value)}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 font-mono text-xs text-white"
          />
          {proofStatus && (
            <div
              className={`flex items-center gap-2 rounded-xl border p-3 text-xs ${
                proofStatus.valid
                  ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200'
                  : 'border-rose-500/40 bg-rose-950/25 text-rose-200'
              }`}
            >
              {proofStatus.valid ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <XCircle className="h-4 w-4 text-rose-400" />}
              <span>
                {proofStatus.valid
                  ? lang === 'tr'
                    ? '✓ Merkle Üyelik İspatı GEÇERLİ! Hesaplanan kök blok başlığındaki Merkle köküyle birebir eşleşti.'
                    : '✓ Merkle Inclusion Proof VALID! Recomputed root matches the block header Merkle root.'
                  : lang === 'tr'
                  ? '✗ REDDEDİLDİ! Yaprak değiştirildiği için hesaplanan kök uyuşmadı (Bütünlük koruması başarılı).'
                  : '✗ REJECTED! Tampered leaf produced a different root (Integrity check caught tampering).'}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Authenticated Data Structures Reference */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'Merkle Patricia Trie',
            desc: { tr: 'Anahtar-değer durum ağaçlarında hem hızlı arama hem kriptografik durum kökü.', en: 'Key-value state tries combining efficient lookup with cryptographic state roots.' },
          },
          {
            title: 'Sparse Merkle Tree',
            desc: { tr: 'Hem üyelik (inclusion) hem de üye-olmama (non-inclusion) ispatı sunan sabit derinlikli ağaç.', en: 'Fixed-depth tree supporting both inclusion and non-inclusion proofs.' },
          },
          {
            title: 'Append-Only Log',
            desc: { tr: 'Certificate Transparency (RFC 6962) gibi sistemlerde geçmiş kayıtların sessizce silinmesini önler.', en: 'Prevents silent deletion or backdating in Certificate Transparency (RFC 6962) logs.' },
          },
          {
            title: 'Envelope Encryption',
            desc: { tr: 'Veritabanı alanları yerel DEK ile, DEK ise KMS/HSM içindeki KEK ile sarmalanır.', en: 'Database fields encrypted with local DEK, wrapped by a KMS/HSM Key Encryption Key.' },
          },
        ].map((ds) => (
          <div key={ds.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-bold text-cyan-300">
              <Database className="h-3.5 w-3.5" />
              <span>{ds.title}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">{ds.desc[lang]}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
