import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, BookMarked, Layers, GraduationCap, FileCheck2 } from 'lucide-react';
import type { Lang } from '../types/crypto';
import { TAXONOMY_CATEGORIES } from '../data/taxonomy';
import { BILINGUAL_LESSONS } from '../data/lessons';
import { GLOSSARY_TERMS } from '../data/glossary';
import { STANDARDS_REGISTRY } from '../data/standards';
import { useAppContext } from '../context/AppContext';

interface CommandSearchModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

export function CommandSearchModal({ lang, open, onClose }: CommandSearchModalProps) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { openTermById } = useAppContext();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (s: string) => !q || s.toLowerCase().includes(q);

    const terms = GLOSSARY_TERMS.filter(
      (g) => match(g.term.tr) || match(g.term.en) || match(g.shortDef[lang]) || match(g.category)
    ).slice(0, 6);

    const lessons = BILINGUAL_LESSONS.filter(
      (l) => match(l.title.tr) || match(l.title.en) || match(l.cryCode)
    ).slice(0, 5);

    const categories = TAXONOMY_CATEGORIES.filter(
      (c) => match(c.code) || match(c.title.tr) || match(c.title.en)
    ).slice(0, 5);

    const standards = STANDARDS_REGISTRY.filter(
      (s) => match(s.docNumber) || match(s.title.tr) || match(s.title.en)
    ).slice(0, 4);

    return { terms, lessons, categories, standards };
  }, [query, lang]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/80 px-4 pt-16 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'tr' ? 'Hızlı arama' : 'Quick search'}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-800 px-4 py-3">
          <Search className="h-4 w-4 text-emerald-400" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'tr'
                ? 'Terim, ders, CRY kodu veya standart ara (ör. FIPS 203, Merkle, AES)...'
                : 'Search terms, lessons, CRY codes, or standards (e.g. FIPS 203, Merkle, AES)...'
            }
            className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-4 overflow-y-auto p-4 text-xs">
          {results.terms.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-emerald-400">
                <BookMarked className="h-3 w-3" /> {lang === 'tr' ? 'Sözlük Terimleri' : 'Glossary Terms'}
              </div>
              <div className="space-y-1">
                {results.terms.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      openTermById(g.id);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-slate-200 hover:bg-slate-800"
                  >
                    <div>
                      <span className="font-bold text-white">{g.term[lang]}</span>
                      <span className="ml-2 text-slate-400">{g.shortDef[lang].slice(0, 72)}…</span>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.lessons.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-400">
                <GraduationCap className="h-3 w-3" /> {lang === 'tr' ? 'Dersler' : 'Lessons'}
              </div>
              <div className="space-y-1">
                {results.lessons.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/${lang}/lessons`);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-slate-200 hover:bg-slate-800"
                  >
                    <span>
                      <span className="mr-2 font-mono text-cyan-300">{l.level}</span>
                      {l.title[lang]}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.categories.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-violet-400">
                <Layers className="h-3 w-3" /> {lang === 'tr' ? 'Taksonomi' : 'Taxonomy'}
              </div>
              <div className="space-y-1">
                {results.categories.map((c) => (
                  <button
                    key={c.uuid}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/${lang}/${c.route}`);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-slate-200 hover:bg-slate-800"
                  >
                    <span>
                      <span className="mr-2 font-mono text-violet-300">{c.code}</span>
                      {c.title[lang]}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.standards.length > 0 && (
            <div>
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-amber-400">
                <FileCheck2 className="h-3 w-3" /> {lang === 'tr' ? 'Standartlar' : 'Standards'}
              </div>
              <div className="space-y-1">
                {results.standards.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate(`/${lang}/standards`);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-slate-200 hover:bg-slate-800"
                  >
                    <span>
                      <span className="mr-2 font-mono text-amber-300">{s.docNumber}</span>
                      {s.title[lang]}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
