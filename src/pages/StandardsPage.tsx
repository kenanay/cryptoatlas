import { useState } from 'react';
import { FileCheck2, ExternalLink, Search, BookOpen } from 'lucide-react';
import type { Lang, StandardRecord } from '../types/crypto';
import { STANDARDS_REGISTRY } from '../data/standards';
import { FlowInfographic } from '../components/FlowInfographic';

const RESEARCH_SOURCES = [
  { name: 'NIST CSRC', url: 'https://csrc.nist.gov/', desc: { tr: 'FIPS ve SP 800 kriptografi standartları', en: 'FIPS & SP 800 cryptographic standards' } },
  { name: 'IETF RFC Editor', url: 'https://www.rfc-editor.org/', desc: { tr: 'TLS, QUIC, HPKE, EdDSA, Argon2 RFC belgeleri', en: 'TLS, QUIC, HPKE, EdDSA, Argon2 RFC specs' } },
  { name: 'IACR ePrint Archive', url: 'https://eprint.iacr.org/', desc: { tr: 'Güncel kriptoloji ön baskıları ve araştırma makaleleri', en: 'Latest cryptology preprints and research papers' } },
  { name: 'ENISA', url: 'https://www.enisa.europa.eu/', desc: { tr: 'Avrupa Siber Güvenlik Ajansı kripto rehberleri', en: 'European Union Agency for Cybersecurity crypto guidance' } },
  { name: 'CRYPTREC', url: 'https://www.cryptrec.go.jp/en/', desc: { tr: 'Japonya kriptografi değerlendirme listeleri', en: 'Japan cryptography evaluation & cipher lists' } },
  { name: 'CVE Program', url: 'https://www.cve.org/', desc: { tr: 'Kripto kütüphane zafiyet ve güvenlik kayıtları', en: 'Cryptographic library vulnerability records' } },
];

export function StandardsPage({ lang }: { lang: Lang }) {
  const [orgFilter, setOrgFilter] = useState<StandardRecord['org'] | 'ALL'>('ALL');
  const [query, setQuery] = useState('');

  const filtered = STANDARDS_REGISTRY.filter((s) => {
    if (orgFilter !== 'ALL' && s.org !== orgFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      s.docNumber.toLowerCase().includes(q) ||
      s.title[lang].toLowerCase().includes(q) ||
      s.summary[lang].toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
          <FileCheck2 className="h-4 w-4" />
          <span>CRY-020 & CRY-021 • STANDARDS & RESEARCH REGISTRY</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Kriptoloji Standartları ve Araştırma Kaynakları' : 'Cryptology Standards & Research Registry'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'NIST FIPS, NIST SP 800 serisi ve IETF RFC standartlarının sürümlü kayıtları; hakemli araştırmalar ile deneysel ön baskılar arasındaki doğrulama disiplini.'
            : 'Versioned registry of NIST FIPS, NIST SP 800, and IETF RFC specifications alongside primary peer-reviewed and preprint research portals.'}
        </p>
      </div>

      <FlowInfographic
        lang={lang}
        title={{ tr: 'Standart & Araştırma Doğrulama Hattı (Kanıta Dayalı Yayın)', en: 'Standards & Research Verification Pipeline' }}
        steps={[
          {
            id: 'preprint',
            label: { tr: 'Ön Baskı / Taslak', en: 'Preprint / Draft' },
            sublabel: { tr: 'IACR ePrint / IETF Draft', en: 'IACR ePrint / IETF Draft' },
            detail: { tr: 'Henüz hakem onayı almamış deneysel araştırmalar açıkça "Experimental / Draft" olarak işaretlenir.', en: 'Unreviewed preprints and drafts are explicitly tagged as Experimental / Draft.' },
            accent: 'amber',
          },
          {
            id: 'peer',
            label: { tr: 'Hakemli İnceleme', en: 'Peer Review & Cryptanalysis' },
            sublabel: { tr: 'CRYPTO / NIST Yarışması', en: 'CRYPTO / NIST Process' },
            detail: { tr: 'Çok yıllık kamuya açık kriptanaliz, test vektörleri ve yan kanal incelemesinden geçer.', en: 'Undergoes multi-year public cryptanalysis, test vector checks, and side-channel scrutiny.' },
            accent: 'cyan',
          },
          {
            id: 'std',
            label: { tr: 'Resmî Standart', en: 'Final Standard' },
            sublabel: { tr: 'FIPS / RFC', en: 'FIPS / RFC' },
            detail: { tr: 'Belge numarası, yayın tarihi, errata ve yerine geçen standart bilgisiyle sürümlenir.', en: 'Tracked with document ID, publication date, errata, and superseding references.' },
            accent: 'emerald',
          },
          {
            id: 'audit',
            label: { tr: 'İnsan Onaylı Yayın', en: 'Human-Approved Publish' },
            sublabel: { tr: 'Haftalık Tarama', en: 'Weekly Review' },
            detail: { tr: 'Otomatik kaynak taraması değişiklikleri raporlar; insan doğrulaması olmadan eğitim içeriği güncellenmez.', en: 'Automated scans flag upstream changes; human verification approves educational updates.' },
            accent: 'violet',
          },
        ]}
      />

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(['ALL', 'NIST', 'IETF'] as const).map((org) => (
            <button
              key={org}
              type="button"
              onClick={() => setOrgFilter(org)}
              className={`rounded-xl px-3.5 py-1.5 font-mono text-xs font-bold transition ${
                orgFilter === org ? 'bg-emerald-500 text-slate-950' : 'border border-slate-800 bg-slate-900 text-slate-300'
              }`}
            >
              {org}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'tr' ? 'FIPS 203, RFC 8446, Argon2...' : 'Search FIPS 203, RFC 8446, Argon2...'}
            className="w-64 rounded-xl border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
          />
        </div>
      </div>

      {/* Standards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((std) => (
          <article key={std.id} className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-cyan-500/15 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                  {std.docNumber}
                </span>
                <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  {std.status} • {std.publishedYear}
                </span>
              </div>
              <h2 className="mt-3 text-sm font-bold text-white">{std.title[lang]}</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{std.summary[lang]}</p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-800 pt-3 text-[11px]">
              <span className="font-mono text-slate-500">{std.category}</span>
              <a
                href={std.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-400 hover:text-emerald-300"
              >
                <span>{lang === 'tr' ? 'Resmî Kaynak' : 'Official Source'}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Primary Research Portals */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <BookOpen className="h-4 w-4 text-cyan-400" />
          <span>{lang === 'tr' ? 'Birincil Kriptoloji Araştırma ve Standart Portalları' : 'Primary Cryptology Research & Standards Portals'}</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RESEARCH_SOURCES.map((src) => (
            <a
              key={src.name}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-cyan-500/50"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-cyan-300 group-hover:text-cyan-200">{src.name}</span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" />
              </div>
              <p className="mt-1 text-xs text-slate-400">{src.desc[lang]}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
