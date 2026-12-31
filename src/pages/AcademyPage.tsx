import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, FlaskConical, ShieldCheck, BookOpen, Sparkles, Cpu, Layers } from 'lucide-react';
import type { Lang, LevelCode } from '../types/crypto';
import { TAXONOMY_CATEGORIES } from '../data/taxonomy';
import { STORY_SCENARIOS } from '../data/futuresAndStories';
import { UI_TEXT, t } from '../i18n/translations';
import { FlowInfographic } from '../components/FlowInfographic';
import { CryptoTerm } from '../components/CryptoTerm';

const LEVEL_COLORS: Record<LevelCode, string> = {
  L0: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  L1: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  L2: 'border-blue-500/40 bg-blue-500/10 text-blue-300',
  L3: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
  L4: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
};

export function AcademyPage({ lang }: { lang: Lang }) {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<LevelCode | 'ALL'>('ALL');
  const [activeStory, setActiveStory] = useState(STORY_SCENARIOS[0].id);

  const filtered = TAXONOMY_CATEGORIES.filter((cat) => {
    if (levelFilter !== 'ALL' && cat.level !== levelFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      cat.code.toLowerCase().includes(q) ||
      cat.title[lang].toLowerCase().includes(q) ||
      cat.summary[lang].toLowerCase().includes(q) ||
      cat.tags.some((tag) => tag.toLowerCase().includes(q))
    );
  });

  const selectedStory = STORY_SCENARIOS.find((s) => s.id === activeStory) ?? STORY_SCENARIOS[0];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950/30 p-6 sm:p-10">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {lang === 'tr'
                ? 'Kriptografi + Kriptanaliz • Çift Dilli (TR/EN) Açık Laboratuvar'
                : 'Cryptography + Cryptanalysis • Bilingual (TR/EN) Open Laboratory'}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            CryptoAtlas
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
            {lang === 'tr'
              ? 'Tarihsel gelişimden kuantum sonrası kriptografiye; modüler aritmetik ve olasılık modellerinden Web Crypto deneylerine, donanım AES-NI katmanlarından Blockchain ve AI ajan güvenliğine kadar uçtan uca etkileşimli kriptoloji platformu.'
              : 'An end-to-end interactive cryptology laboratory spanning historical evolution to post-quantum standards—linking mathematics, probability, live Web Crypto simulations, hardware silicon layers, blockchain structures, and AI agent security.'}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-400">
            <span>{lang === 'tr' ? 'Hızlı terimler:' : 'Quick concepts:'}</span>
            <CryptoTerm id="kerckhoffs" lang={lang} />
            <CryptoTerm id="aead" lang={lang} />
            <CryptoTerm id="entropy" lang={lang} />
            <CryptoTerm id="pqc" lang={lang} />
            <CryptoTerm id="merkle-tree" lang={lang} />
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <Link
              to={`/${lang}/lab`}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
            >
              <FlaskConical className="h-4 w-4" />
              <span>{lang === 'tr' ? 'Simülasyon Laboratuvarına Gir' : 'Enter Simulation Lab'}</span>
            </Link>
            <Link
              to={`/${lang}/math`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
            >
              <span>{lang === 'tr' ? 'Matematik & Olasılık' : 'Math & Probability'}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={`/${lang}/timeline`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300"
            >
              <span>{lang === 'tr' ? 'Tarihsel Gelişim' : 'Historical Timeline'}</span>
            </Link>
          </div>
        </div>

        {/* Metric Pills */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { value: '24', label: { tr: 'CRY Taksonomi Kategorisi', en: 'CRY Taxonomy Categories' }, icon: Layers },
            { value: '12+', label: { tr: 'Canlı Simülasyon & Deney', en: 'Live Simulations & Labs' }, icon: FlaskConical },
            { value: '7', label: { tr: 'Programlama Dili Örneği', en: 'Programming Languages' }, icon: Cpu },
            { value: '18', label: { tr: 'Doğrulanmış NIST/IETF Standardı', en: 'Verified NIST/IETF Standards' }, icon: BookOpen },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-slate-800/90 bg-slate-950/70 p-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-extrabold text-emerald-400">{stat.value}</span>
                <stat.icon className="h-4 w-4 text-slate-500" />
              </div>
              <div className="mt-1 text-xs text-slate-400">{stat.label[lang]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Core Learning Pipeline Flow */}
      <FlowInfographic
        lang={lang}
        title={{ tr: 'CryptoAtlas Öğrenme ve Kanıt Hattı', en: 'CryptoAtlas Learning & Evidence Pipeline' }}
        steps={[
          {
            id: 'history',
            label: { tr: 'Tarih / Bağlam', en: 'History / Context' },
            sublabel: { tr: 'Neden icat edildi?', en: 'Why was it invented?' },
            detail: {
              tr: 'Her kriptografik yöntem bir önceki yöntemin kırılması veya yeni bir iletişim ihtiyacının doğmasıyla ortaya çıktı (Sezar → El-Kindi → Shannon → DH → AES → PQC).',
              en: 'Every cryptographic primitive emerged from breaking an earlier method or meeting a new communication need (Caesar → Al-Kindi → Shannon → DH → AES → PQC).',
            },
            accent: 'amber',
          },
          {
            id: 'math',
            label: { tr: 'Matematik / Olasılık', en: 'Math / Probability' },
            sublabel: { tr: 'Güvenlik varsayımı', en: 'Hardness assumption' },
            detail: {
              tr: 'Modüler aritmetik, sonlu cisimler, eliptik eğriler, kafesler (Module-LWE), Shannon/min-entropi ve doğum günü sınırları açık varsayımlarla incelenir.',
              en: 'Modular arithmetic, finite fields, elliptic curves, Module-LWE lattices, Shannon/min-entropy, and birthday bounds are modeled with explicit assumptions.',
            },
            accent: 'cyan',
          },
          {
            id: 'code',
            label: { tr: 'Algoritma & Kod', en: 'Algorithm & Code' },
            sublabel: { tr: 'C, C++, Rust, Python...', en: 'C, C++, Rust, Python...' },
            detail: {
              tr: 'Denetlenmiş kütüphaneler (Web Crypto, OpenSSL EVP, RustCrypto, hashlib, Julia SHA, MATLAB) ve resmî NIST test vektörleriyle pratik uygulama.',
              en: 'Practical implementations using audited libraries (Web Crypto, OpenSSL EVP, RustCrypto, hashlib, Julia SHA, MATLAB) verified against official NIST vectors.',
            },
            accent: 'violet',
          },
          {
            id: 'lab',
            label: { tr: 'Deney / Doğrulama', en: 'Experiment / Verify' },
            sublabel: { tr: 'Pozitif & Negatif test', en: 'Positive & Negative tests' },
            detail: {
              tr: 'AEAD bozuk etiket reddi, değiştirilmiş imza reddi, Merkle ispatı ve yan kanal farkları tarayıcıda canlı çalıştırılır ve JSON/CSV olarak dışa aktarılır.',
              en: 'Test AEAD tag rejection, tampered signature failure, Merkle proofs, and side-channel differences live in-browser and export logs as JSON/CSV.',
            },
            accent: 'emerald',
          },
        ]}
      />

      {/* Interactive Narrative Stories */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Sparkles className="h-4 w-4" />
              <span>{lang === 'tr' ? 'Hikâyesel Senaryolar & Vaka Analizleri' : 'Narrative Scenarios & Case Studies'}</span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-white">
              {lang === 'tr' ? 'Gerçek Dünya Kriptoloji Hikâyeleri' : 'Real-World Cryptology Stories'}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {STORY_SCENARIOS.map((story) => (
              <button
                key={story.id}
                type="button"
                onClick={() => setActiveStory(story.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  story.id === activeStory
                    ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/50'
                    : 'bg-slate-950 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                {story.character}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 lg:col-span-2">
            <h3 className="text-base font-bold text-white">{selectedStory.title[lang]}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{selectedStory.narrative[lang]}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-3">
                <div className="text-xs font-bold uppercase text-rose-300">
                  {lang === 'tr' ? 'Tehdit / Risk' : 'Threat / Risk'}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-rose-100/90">{selectedStory.threat[lang]}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3">
                <div className="text-xs font-bold uppercase text-emerald-300">
                  {lang === 'tr' ? 'Doğru Savunma' : 'Correct Defense'}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-emerald-100/90">{selectedStory.defense[lang]}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-amber-500/30 bg-amber-950/15 p-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-300">
                {lang === 'tr' ? 'Çıkarılacak Kriptoloji Dersi' : 'Key Cryptology Takeaway'}
              </div>
              <p className="mt-2 text-sm font-medium leading-relaxed text-amber-100">
                “{selectedStory.lesson[lang]}”
              </p>
            </div>
            <Link
              to={`/${lang}/${selectedStory.domain === 'ai-agent' ? 'ai' : selectedStory.domain === 'pqc' ? 'futures' : 'lab'}`}
              className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/15 px-3 py-2 text-xs font-bold text-amber-200 transition hover:bg-amber-500/25"
            >
              <span>{t(UI_TEXT.common.openLab, lang)}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 24-Category Knowledge Taxonomy Explorer */}
      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs font-semibold text-emerald-400">CRY-001 — CRY-024</span>
            <h2 className="text-2xl font-bold text-white">
              {lang === 'tr' ? 'Bilgi Taksonomisi ve Müfredat Haritası' : 'Knowledge Taxonomy & Curriculum Map'}
            </h2>
            <p className="text-sm text-slate-400">
              {lang === 'tr'
                ? 'Seviye (L0 Farkındalık → L4 Araştırma) veya anahtar kelimeyle tüm kriptoloji alanlarını filtreleyin.'
                : 'Filter all 24 cryptology domains by level (L0 Awareness → L4 Research) or keyword.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(UI_TEXT.common.searchPlaceholder, lang)}
                className="w-64 rounded-xl border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
              />
            </div>
            {(['ALL', 'L0', 'L1', 'L2', 'L3', 'L4'] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-semibold transition ${
                  levelFilter === lvl
                    ? 'bg-emerald-500 text-slate-950'
                    : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                }`}
              >
                {lvl}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cat) => (
            <Link
              key={cat.uuid}
              to={`/${lang}/${cat.route}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/70 p-5 transition hover:border-emerald-500/50 hover:bg-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-emerald-400">{cat.code}</span>
                  <span className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${LEVEL_COLORS[cat.level]}`}>
                    {cat.level}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-white group-hover:text-emerald-300">
                  {cat.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{cat.summary[lang]}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-800/80 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="rounded bg-slate-950 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      #{tag}
                    </span>
                  ))}
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-emerald-400" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
