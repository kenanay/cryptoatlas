import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Lang, LocalizedText } from '../types/crypto';

export interface FlowStep {
  id: string;
  label: LocalizedText;
  sublabel?: LocalizedText;
  detail: LocalizedText;
  accent?: 'emerald' | 'cyan' | 'amber' | 'violet' | 'rose';
}

interface FlowInfographicProps {
  title: LocalizedText;
  steps: FlowStep[];
  lang: Lang;
}

const ACCENT_MAP = {
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-300',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-300',
  rose: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
};

export function FlowInfographic({ title, steps, lang }: FlowInfographicProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const active = steps[selectedIdx] ?? steps[0];

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">{title[lang]}</h3>
        <span className="text-xs text-slate-500">
          {lang === 'tr' ? 'Detay için adımlara tıklayın' : 'Click any step to inspect'}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {steps.map((step, idx) => {
          const isSelected = idx === selectedIdx;
          const accentClass = ACCENT_MAP[step.accent ?? 'emerald'];
          return (
            <div key={step.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`rounded-xl border px-3.5 py-2.5 text-left transition focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                  isSelected
                    ? `${accentClass} ring-1 ring-inset ring-white/20`
                    : 'border-slate-700/80 bg-slate-950/60 text-slate-300 hover:border-slate-600'
                }`}
              >
                <div className="font-mono text-[10px] opacity-70">0{idx + 1}</div>
                <div className="text-xs font-semibold">{step.label[lang]}</div>
                {step.sublabel && <div className="mt-0.5 text-[11px] opacity-75">{step.sublabel[lang]}</div>}
              </button>
              {idx < steps.length - 1 && <ArrowRight className="h-4 w-4 shrink-0 text-slate-600" aria-hidden="true" />}
            </div>
          );
        })}
      </div>

      {active && (
        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-sm text-slate-300">
          <span className="mr-2 font-mono text-xs font-bold text-emerald-400">
            [{active.label[lang]}]
          </span>
          {active.detail[lang]}
        </div>
      )}
    </div>
  );
}
