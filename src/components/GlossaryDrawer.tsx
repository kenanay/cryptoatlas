import { useEffect } from 'react';
import { X, BookOpen, Lightbulb, Calculator, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { UI_TEXT, t } from '../i18n/translations';
import { GLOSSARY_TERMS } from '../data/glossary';
import type { Lang } from '../types/crypto';

export function GlossaryDrawer({ lang }: { lang: Lang }) {
  const { activeTerm, closeTerm, openTermById } = useAppContext();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeTerm();
    };
    if (activeTerm) {
      window.addEventListener('keydown', onKey);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTerm, closeTerm]);

  if (!activeTerm) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-drawer-title"
      onClick={closeTerm}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-800 p-5">
          <div>
            <span className="inline-block rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-xs text-emerald-300">
              {activeTerm.category}
            </span>
            <h2 id="glossary-drawer-title" className="mt-2 text-lg font-bold text-white">
              {activeTerm.term[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeTerm}
            aria-label={t(UI_TEXT.common.close, lang)}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto p-5 text-sm">
          <p className="font-medium text-emerald-200">{activeTerm.shortDef[lang]}</p>

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <BookOpen className="h-4 w-4 text-cyan-400" />
              <span>{lang === 'tr' ? 'Detaylı Açıklama' : 'Detailed Explanation'}</span>
            </div>
            <p className="leading-relaxed text-slate-300">{activeTerm.detailedDef[lang]}</p>
          </div>

          {activeTerm.formula && (
            <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/30 p-4">
              <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                <Calculator className="h-4 w-4" />
                <span>{t(UI_TEXT.common.formula, lang)}</span>
              </div>
              <code className="block break-words font-mono text-xs text-cyan-100">{activeTerm.formula}</code>
            </div>
          )}

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <div className="mb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {t(UI_TEXT.common.example, lang)}
            </div>
            <p className="text-slate-300">{activeTerm.example[lang]}</p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 p-4">
            <div className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Lightbulb className="h-4 w-4" />
              <span>{t(UI_TEXT.common.tip, lang)}</span>
            </div>
            <p className="text-amber-100/90">{activeTerm.tip[lang]}</p>
          </div>

          {activeTerm.standardRef && (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="font-semibold text-slate-300">{t(UI_TEXT.common.standard, lang)}:</span>
              <span className="font-mono text-emerald-300">{activeTerm.standardRef}</span>
            </div>
          )}

          {activeTerm.prerequisites.length > 0 && (
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {t(UI_TEXT.common.prerequisites, lang)}
              </div>
              <div className="flex flex-wrap gap-2">
                {activeTerm.prerequisites.map((preId) => {
                  const target = GLOSSARY_TERMS.find((g) => g.id === preId);
                  if (!target) return null;
                  return (
                    <button
                      key={preId}
                      type="button"
                      onClick={() => openTermById(preId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300"
                    >
                      <span>{target.term[lang]}</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
