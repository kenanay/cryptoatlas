import { useState } from 'react';
import { Sparkles, Scale, ShieldAlert, BarChart3 } from 'lucide-react';
import type { ForecastItem, Lang } from '../types/crypto';
import { FORECAST_ITEMS, PHILOSOPHY_DILEMMAS, PQC_SIZE_COMPARISON } from '../data/futuresAndStories';
import { CryptoTerm } from '../components/CryptoTerm';

export function FuturesPhilosophyPage({ lang }: { lang: Lang }) {
  const [horizon, setHorizon] = useState<ForecastItem['horizon'] | 'all'>('all');
  const [pqcMetric, setPqcMetric] = useState<'pk' | 'sigOrCt'>('sigOrCt');

  const visibleForecasts = horizon === 'all' ? FORECAST_ITEMS : FORECAST_ITEMS.filter((f) => f.horizon === horizon);
  const maxBytes = Math.max(...PQC_SIZE_COMPARISON.map((row) => row[pqcMetric]));

  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-violet-400">
          <Sparkles className="h-4 w-4" />
          <span>CRY-018, CRY-023 & CRY-024 • FUTURES, PQC & PHILOSOPHY</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Gelecek Kripto Teknolojileri, PQC ve Felsefi Yaklaşım' : 'Future Cryptology Technologies, PQC & Philosophy'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Kuantum sonrası geçiş maliyetlerini sayısal olarak karşılaştırın; zaman ufku öngörülerini kesinleşmiş standartlardan ayırarak inceleyin ve kriptolojinin felsefi temellerini sorgulayın.'
            : 'Quantitatively compare post-quantum byte overheads, examine horizon forecasts with explicit uncertainty, and explore the philosophical foundations of trust.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CryptoTerm id="pqc" lang={lang} />
          <CryptoTerm id="crypto-agility" lang={lang} />
          <CryptoTerm id="kerckhoffs" lang={lang} />
          <CryptoTerm id="zkp" lang={lang} />
        </div>
      </div>

      {/* SIM-19: PQC Size Comparison */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs text-violet-400">SIM-19 • KLASİK VS KUANTUM SONRASI BOYUT ANALİZİ</span>
            <h2 className="mt-0.5 flex items-center gap-2 text-xl font-bold text-white">
              <BarChart3 className="h-5 w-5 text-violet-400" />
              <span>{lang === 'tr' ? 'Klasik ve PQC Algoritma Boyut Karşılaştırması (Bayt)' : 'Classical vs. Post-Quantum Byte Size Comparison'}</span>
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPqcMetric('pk')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold ${pqcMetric === 'pk' ? 'bg-violet-500 text-slate-950' : 'border border-slate-700 bg-slate-950 text-slate-300'}`}
            >
              {lang === 'tr' ? 'Açık Anahtar (Public Key)' : 'Public Key'}
            </button>
            <button
              type="button"
              onClick={() => setPqcMetric('sigOrCt')}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold ${pqcMetric === 'sigOrCt' ? 'bg-violet-500 text-slate-950' : 'border border-slate-700 bg-slate-950 text-slate-300'}`}
            >
              {lang === 'tr' ? 'İmza / Şifreli Kapsül (Sig/CT)' : 'Signature / Ciphertext'}
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-950 p-5">
          {PQC_SIZE_COMPARISON.map((row) => {
            const val = row[pqcMetric];
            const widthPct = Math.max(2, (val / maxBytes) * 100);
            return (
              <div key={row.name} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-200">{row.name}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                        row.quantumSafe ? 'bg-violet-500/20 text-violet-300' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {row.quantumSafe ? 'PQC' : 'Classical'}
                    </span>
                  </div>
                  <span className="font-mono text-cyan-300">{val.toLocaleString()} B</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800/80">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      row.quantumSafe ? 'bg-gradient-to-r from-violet-500 to-cyan-400' : 'bg-slate-500'
                    }`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Horizon Forecasts */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {lang === 'tr' ? 'Gelecek Kripto Süreçleri ve Teknoloji Öngörüleri' : 'Future Cryptology Scenarios & Horizons'}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === 'tr'
                ? 'Öngörüler gerçekleşmiş standart olarak değil, açık varsayımlar ve teknik engellerle birlikte sunulur.'
                : 'Forecasts are presented with explicit assumptions, technical barriers, and confidence levels—never as guaranteed events.'}
            </p>
          </div>
          <div className="flex gap-2">
            {(['all', '1-3y', '3-7y', '7+y'] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setHorizon(h)}
                className={`rounded-xl px-3 py-1.5 font-mono text-xs font-bold ${
                  horizon === h ? 'bg-emerald-500 text-slate-950' : 'border border-slate-800 bg-slate-900 text-slate-300'
                }`}
              >
                {h === 'all' ? (lang === 'tr' ? 'Tüm Ufuklar' : 'All Horizons') : h}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleForecasts.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-violet-500/15 px-2.5 py-1 font-mono text-xs font-bold text-violet-300">
                  {item.horizon}
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  {lang === 'tr' ? 'Güven:' : 'Confidence:'}{' '}
                  <strong className="uppercase text-cyan-300">{item.confidence}</strong> • Rev {item.reviewDate}
                </span>
              </div>
              <h3 className="text-base font-bold text-white">{item.title[lang]}</h3>
              <div className="space-y-2 text-xs text-slate-300">
                <div><strong className="text-slate-400">{lang === 'tr' ? 'Varsayımlar: ' : 'Assumptions: '}</strong>{item.assumptions[lang]}</div>
                <div><strong className="text-amber-300">{lang === 'tr' ? 'Teknik Engeller: ' : 'Barriers: '}</strong>{item.barriers[lang]}</div>
                <div><strong className="text-emerald-300">{lang === 'tr' ? 'Olası Etki: ' : 'Expected Impact: '}</strong>{item.impact[lang]}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Philosophical Foundations */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Scale className="h-5 w-5 text-emerald-400" />
          <h2 className="text-2xl font-bold text-white">
            {lang === 'tr' ? 'Kriptolojinin Felsefi Yaklaşımı ve Güven İkilemleri' : 'Philosophical Foundations & Trust Dilemmas'}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PHILOSOPHY_DILEMMAS.map((d) => (
            <article key={d.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-2.5">
              <span className="inline-block rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                {d.principle[lang]}
              </span>
              <h3 className="text-base font-bold text-white">{d.title[lang]}</h3>
              <p className="text-xs italic text-cyan-200">“{d.question[lang]}”</p>
              <p className="text-xs leading-relaxed text-slate-300">{d.analysis[lang]}</p>
            </article>
          ))}
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-950/80 p-4 text-xs text-slate-400">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <p>
            {lang === 'tr'
              ? 'Not: Kuantum bilgisayarların mevcut açık anahtarlı sistemleri ne zaman kırabileceği bilimsel olarak kesin değildir. Olasılık tahminleri açık uzman varsayımı olmadan kesinlik gibi sunulmaz.'
              : 'Note: The exact arrival timeline of cryptographically relevant quantum computers is scientifically uncertain. Forecasts distinguish established standards from speculative scenarios.'}
          </p>
        </div>
      </section>
    </div>
  );
}
