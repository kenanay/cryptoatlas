import { useState } from 'react';
import { Clock, ShieldAlert, ShieldCheck, BookOpen, User } from 'lucide-react';
import type { Lang, TimelineEvent } from '../types/crypto';
import { TIMELINE_EVENTS } from '../data/timeline';
import { CryptoTerm } from '../components/CryptoTerm';
import { FlowInfographic } from '../components/FlowInfographic';

const STATUS_BADGE: Record<TimelineEvent['securityStatus'], { tr: string; en: string; cls: string }> = {
  broken: { tr: 'Kırıldı (Yalnız Tarihsel)', en: 'Broken (Historical Only)', cls: 'border-rose-500/40 bg-rose-500/10 text-rose-300' },
  legacy: { tr: 'Eski / Sınırlı Kullanım', en: 'Legacy / Restricted', cls: 'border-amber-500/40 bg-amber-500/10 text-amber-300' },
  secure: { tr: 'Modern Standart', en: 'Modern Standard', cls: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300' },
  'standardized-pqc': { tr: 'PQC Standardı (2024)', en: 'PQC Standard (2024)', cls: 'border-violet-500/40 bg-violet-500/10 text-violet-300' },
};

const ERAS: { id: TimelineEvent['era'] | 'all'; label: { tr: string; en: string } }[] = [
  { id: 'all', label: { tr: 'Tüm Dönemler', en: 'All Eras' } },
  { id: 'classical', label: { tr: 'Klasik', en: 'Classical' } },
  { id: 'mechanical', label: { tr: 'Mekanik', en: 'Mechanical' } },
  { id: 'information', label: { tr: 'Bilgi Teorisi', en: 'Information Theory' } },
  { id: 'public-key', label: { tr: 'Açık Anahtar', en: 'Public Key' } },
  { id: 'modern', label: { tr: 'Modern / Web', en: 'Modern / Web' } },
  { id: 'pqc', label: { tr: 'Kuantum Sonrası', en: 'Post-Quantum' } },
];

export function TimelinePage({ lang }: { lang: Lang }) {
  const [era, setEra] = useState<TimelineEvent['era'] | 'all'>('all');

  const events = era === 'all' ? TIMELINE_EVENTS : TIMELINE_EVENTS.filter((e) => e.era === era);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
          <Clock className="h-4 w-4" />
          <span>CRY-001 • TIMELINE</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Kriptolojinin Tarihsel Gelişimi' : 'Historical Evolution of Cryptology'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Antik ikame şifrelerinden El-Kindi’nin frekans analizine, Shannon’ın bilgi teorisinden açık anahtar devrimine ve 2024 NIST kuantum sonrası standartlarına kadar her kırılma noktası.'
            : 'Trace every paradigm shift from ancient substitution and Al-Kindi’s frequency analysis to Shannon’s information theory, public-key cryptography, and 2024 NIST post-quantum standards.'}
        </p>
      </div>

      <FlowInfographic
        lang={lang}
        title={{ tr: 'Dört Büyük Kriptoloji Çağı', en: 'Four Major Cryptology Eras' }}
        steps={[
          {
            id: 'c1',
            label: { tr: '1. Klasik & Mekanik', en: '1. Classical & Mechanical' },
            sublabel: { tr: 'MÖ 50 – 1945', en: '50 BCE – 1945' },
            detail: {
              tr: 'Harf ikamesi, yer değiştirme ve rotor makineleri. El-Kindi frekans analizi ve Bletchley Park kriptanalizi ile kırıldı.',
              en: 'Letter substitution, transposition, and rotor machines; broken by Al-Kindi frequency analysis and Bletchley Park cryptanalysis.',
            },
            accent: 'rose',
          },
          {
            id: 'c2',
            label: { tr: '2. Shannon & Simetrik', en: '2. Shannon & Symmetric' },
            sublabel: { tr: '1949 – 2001', en: '1949 – 2001' },
            detail: {
              tr: 'Entropi, karışıklık ve yayılım ilkeleriyle biçimsel kriptografi dönemi; DES’ten AES ve modern AEAD kiplerine geçiş.',
              en: 'Formal mathematical cryptography via entropy, confusion, and diffusion; progression from DES to AES and modern AEAD.',
            },
            accent: 'amber',
          },
          {
            id: 'c3',
            label: { tr: '3. Açık Anahtar & İnternet', en: '3. Public Key & Internet' },
            sublabel: { tr: '1976 – 2018', en: '1976 – 2018' },
            detail: {
              tr: 'Diffie-Hellman, RSA, Eliptik Eğriler, Merkle ağaçları, PKI ve TLS 1.3 ile küresel ölçekte güvenli iletişim.',
              en: 'Diffie-Hellman, RSA, Elliptic Curves, Merkle trees, PKI, and TLS 1.3 enabling global-scale authenticated communication.',
            },
            accent: 'cyan',
          },
          {
            id: 'c4',
            label: { tr: '4. Kuantum Sonrası (PQC)', en: '4. Post-Quantum (PQC)' },
            sublabel: { tr: '2024+', en: '2024+' },
            detail: {
              tr: 'NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) ve FIPS 205 (SLH-DSA) ile kafes ve hash tabanlı kuantuma dirençli mimari.',
              en: 'NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), and FIPS 205 (SLH-DSA) establishing lattice and hash-based quantum resilience.',
            },
            accent: 'violet',
          },
        ]}
      />

      {/* Era Filters */}
      <div className="flex flex-wrap gap-2">
        {ERAS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setEra(item.id)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              era === item.id
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-emerald-500/40'
            }`}
          >
            {item.label[lang]}
          </button>
        ))}
      </div>

      {/* Vertical Timeline */}
      <div className="relative space-y-6 border-l-2 border-slate-800 pl-6">
        {events.map((ev) => {
          const badge = STATUS_BADGE[ev.securityStatus];
          return (
            <article
              key={ev.id}
              className="relative rounded-2xl border border-slate-800 bg-slate-900/75 p-5 transition hover:border-slate-700"
            >
              <span
                className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 border-emerald-400 bg-slate-950"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300">
                    {ev.year}
                  </span>
                  <h2 className="text-lg font-bold text-white">{ev.title[lang]}</h2>
                </div>
                <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${badge.cls}`}>
                  {ev.securityStatus === 'broken' ? <ShieldAlert className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                  {badge[lang]}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5 text-cyan-400" />
                  <strong className="text-slate-300">{ev.researchers}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-violet-400" />
                  <span>{ev.primarySource}</span>
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-300">{ev.context[lang]}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
                  <div className="font-semibold text-slate-400">
                    {lang === 'tr' ? 'Önceki Yöntem' : 'Previous Method'}
                  </div>
                  <div className="mt-1 text-slate-200">{ev.previousMethod[lang]}</div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 text-xs">
                  <div className="font-semibold text-slate-400">
                    {lang === 'tr' ? 'Değişim Nedeni' : 'Driver for Change'}
                  </div>
                  <div className="mt-1 text-slate-200">{ev.reasonForChange[lang]}</div>
                </div>
                <div className="rounded-xl border border-cyan-500/25 bg-cyan-950/20 p-3 text-xs">
                  <div className="font-semibold text-cyan-300">
                    {lang === 'tr' ? 'Matematiksel Özet' : 'Mathematical Core'}
                  </div>
                  <code className="mt-1 block font-mono text-cyan-100">{ev.mathNote[lang]}</code>
                </div>
              </div>

              {ev.relatedTerms.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] text-slate-500">
                    {lang === 'tr' ? 'İlgili kavramlar:' : 'Related terms:'}
                  </span>
                  {ev.relatedTerms.map((termId) => (
                    <CryptoTerm key={termId} id={termId} lang={lang} />
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
