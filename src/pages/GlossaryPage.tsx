import { useState } from 'react';
import { BookMarked, Search, Info } from 'lucide-react';
import type { Lang } from '../types/crypto';
import { GLOSSARY_TERMS } from '../data/glossary';
import { useAppContext } from '../context/AppContext';

export function GlossaryPage({ lang }: { lang: Lang }) {
  const { openTermById } = useAppContext();
  const [query, setQuery] = useState('');

  const filtered = GLOSSARY_TERMS.filter((g) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      g.term[lang].toLowerCase().includes(q) ||
      g.shortDef[lang].toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
            <BookMarked className="h-4 w-4" />
            <span>INTERACTIVE CRYPTOLOGY GLOSSARY • TR / EN</span>
          </div>
          <h1 className="mt-1 text-3xl font-extrabold text-white">
            {lang === 'tr' ? 'Standart Kriptoloji Terimleri ve Açılır İpuçları' : 'Standard Cryptology Terms & Contextual Hints'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            {lang === 'tr'
              ? 'Herhangi bir terime tıklayarak matematiksel formülünü, resmî standart numarasını, kullanım ipucunu ve ön koşul kavramlarını açılır panelde inceleyin.'
              : 'Click any term to open its interactive drawer with mathematical formulas, official standard references, practical cautions, and prerequisites.'}
          </p>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'tr' ? 'Terim ara (AEAD, PQC, Merkle...)' : 'Search term (AEAD, PQC, Merkle...)'}
            className="w-64 rounded-xl border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 focus:border-emerald-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openTermById(item.id)}
            className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-5 text-left transition hover:border-emerald-500/50 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-emerald-400">{item.category}</span>
                <Info className="h-4 w-4 text-slate-500 group-hover:text-emerald-400" />
              </div>
              <h2 className="mt-2 text-base font-bold text-white group-hover:text-emerald-300">
                {item.term[lang]}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.shortDef[lang]}</p>
              {item.formula && (
                <code className="mt-3 block truncate rounded-lg bg-slate-950 px-2.5 py-1.5 font-mono text-[11px] text-cyan-300">
                  {item.formula}
                </code>
              )}
            </div>
            <div className="mt-4 text-[11px] font-semibold text-emerald-400/90">
              {lang === 'tr' ? 'Açılır kartı incele →' : 'Open detailed card →'}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
