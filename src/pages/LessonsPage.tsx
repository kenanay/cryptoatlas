import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Lightbulb, CheckCircle2, XCircle, ArrowRight, Download, Printer } from 'lucide-react';
import type { Lang, LevelCode } from '../types/crypto';
import { BILINGUAL_LESSONS } from '../data/lessons';

const STORAGE_KEY = 'cryptoatlas:completedLessons:v1';

export function LessonsPage({ lang }: { lang: Lang }) {
  const [levelFilter, setLevelFilter] = useState<LevelCode | 'ALL'>('ALL');
  const [selectedId, setSelectedId] = useState(BILINGUAL_LESSONS[0].id);
  const [revealedHints, setRevealedHints] = useState<Record<string, number>>({});
  const [chosenAnswers, setChosenAnswers] = useState<Record<string, number>>({});
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) return new Set(JSON.parse(raw) as string[]);
    } catch {
      // ignore storage errors
    }
    return new Set();
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
    } catch {
      // ignore storage errors
    }
  }, [completedIds]);

  const exportProgressJson = () => {
    const payload = {
      platform: 'CryptoAtlas',
      developer: 'Kenan AY',
      exportedAt: new Date().toISOString(),
      completedCount: completedIds.size,
      totalLessons: BILINGUAL_LESSONS.length,
      completedLessons: BILINGUAL_LESSONS.filter((l) => completedIds.has(l.id)).map((l) => ({
        id: l.id,
        cryCode: l.cryCode,
        level: l.level,
        title: l.title[lang],
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cryptoatlas-learning-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const filtered =
    levelFilter === 'ALL'
      ? BILINGUAL_LESSONS
      : BILINGUAL_LESSONS.filter((l) => l.level === levelFilter);

  const active = BILINGUAL_LESSONS.find((l) => l.id === selectedId) ?? BILINGUAL_LESSONS[0];
  const hintCount = revealedHints[active.id] ?? 0;
  const chosen = chosenAnswers[active.id];
  const isCorrect = chosen === active.correctIndex;

  const handleChoose = (idx: number) => {
    setChosenAnswers((prev) => ({ ...prev, [active.id]: idx }));
    if (idx === active.correctIndex) {
      setCompletedIds((prev) => new Set(prev).add(active.id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-400">
            <GraduationCap className="h-4 w-4" />
            <span>20 STRUCTURED BILINGUAL LESSONS • L0 → L4</span>
          </div>
          <h1 className="mt-1 text-3xl font-extrabold text-white">
            {lang === 'tr' ? 'Yapılandırılmış Kriptoloji Dersleri ve Kademeli İpuçları' : 'Structured Cryptology Lessons & Progressive Hints'}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            {lang === 'tr'
              ? '20 çift dilli derste kavramları sırayla öğrenin; takıldığınız sorularda cevabı doğrudan görmeden kademeli ipucu açın.'
              : 'Progress through 20 bilingual lessons with gradual hint reveals and immediate conceptual feedback on every self-check.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 px-4 py-2.5 text-right">
            <div className="font-mono text-xs text-emerald-300">
              {lang === 'tr' ? 'Tamamlanan Ders' : 'Completed Lessons'}
            </div>
            <div className="font-mono text-xl font-extrabold text-white">
              {completedIds.size} / {BILINGUAL_LESSONS.length}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={exportProgressJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-400"
            >
              <Download className="h-3.5 w-3.5 text-emerald-400" />
              <span>{lang === 'tr' ? 'Rapor (JSON)' : 'Report (JSON)'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400"
            >
              <Printer className="h-3.5 w-3.5 text-cyan-400" />
              <span>{lang === 'tr' ? 'Yazdır / PDF' : 'Print / PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Level Filter */}
      <div className="flex flex-wrap gap-2">
        {(['ALL', 'L0', 'L1', 'L2', 'L3', 'L4'] as const).map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`rounded-xl px-3 py-1.5 font-mono text-xs font-bold transition ${
              levelFilter === lvl
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-emerald-500/40'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Lesson Tree */}
        <div className="space-y-2 lg:col-span-5 max-h-[640px] overflow-y-auto pr-1">
          {filtered.map((lesson) => {
            const done = completedIds.has(lesson.id);
            const isSel = lesson.id === active.id;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setSelectedId(lesson.id)}
                className={`flex w-full items-center justify-between gap-2 rounded-2xl border p-3.5 text-left transition ${
                  isSel
                    ? 'border-emerald-400 bg-emerald-500/15 text-white'
                    : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 font-mono text-[10px]">
                    <span className="text-emerald-400">{lesson.cryCode}</span>
                    <span className="rounded bg-slate-950 px-1.5 py-0.5 text-cyan-300">{lesson.level}</span>
                  </div>
                  <div className="mt-1 text-xs font-bold">{lesson.title[lang]}</div>
                </div>
                {done && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />}
              </button>
            );
          })}
        </div>

        {/* Right Active Lesson Workspace */}
        <div className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300">
              {active.cryCode} • {active.level}
            </span>
            <Link
              to={`/${lang}/${active.labRoute}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20"
            >
              <span>{lang === 'tr' ? 'İlgili Laboratuvara Git' : 'Open Related Lab'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <h2 className="text-xl font-extrabold text-white">{active.title[lang]}</h2>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-2 text-sm">
            <div className="text-xs font-bold uppercase tracking-wider text-cyan-400">
              {lang === 'tr' ? 'Öğrenme Hedefi' : 'Learning Objective'}
            </div>
            <p className="text-slate-200">{active.objective[lang]}</p>
            <p className="pt-2 text-xs leading-relaxed text-slate-400">{active.summary[lang]}</p>
          </div>

          {/* Progressive Hints */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
                <Lightbulb className="h-4 w-4" />
                {lang === 'tr' ? 'Kademeli İpuçları' : 'Progressive Hints'}
              </span>
              {hintCount < active.progressiveHints.length && (
                <button
                  type="button"
                  onClick={() => setRevealedHints((prev) => ({ ...prev, [active.id]: hintCount + 1 }))}
                  className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
                >
                  {lang === 'tr'
                    ? `İpucu Aç (${hintCount}/${active.progressiveHints.length})`
                    : `Reveal Hint (${hintCount}/${active.progressiveHints.length})`}
                </button>
              )}
            </div>
            {active.progressiveHints.slice(0, hintCount).map((hint, idx) => (
              <div key={idx} className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-3 text-xs text-amber-100">
                {hint[lang]}
              </div>
            ))}
          </div>

          {/* Self-Check Question */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {lang === 'tr' ? 'Kavram Kontrol Sorusu' : 'Concept Check'}
            </div>
            <p className="text-sm font-semibold text-white">{active.question[lang]}</p>

            <div className="space-y-2">
              {active.options.map((opt, idx) => {
                const selected = chosen === idx;
                const showCorrect = chosen !== undefined && idx === active.correctIndex;
                const showWrong = selected && idx !== active.correctIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChoose(idx)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                      showCorrect
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-100'
                        : showWrong
                        ? 'border-rose-400 bg-rose-500/20 text-rose-100'
                        : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-600'
                    }`}
                  >
                    <span>{opt[lang]}</span>
                    {showCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
                    {showWrong && <XCircle className="h-4 w-4 text-rose-400" />}
                  </button>
                );
              })}
            </div>

            {chosen !== undefined && (
              <div
                className={`rounded-xl border p-3 text-xs ${
                  isCorrect
                    ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-200'
                    : 'border-rose-500/40 bg-rose-950/25 text-rose-200'
                }`}
              >
                <strong>{isCorrect ? (lang === 'tr' ? '✓ Doğru! ' : '✓ Correct! ') : (lang === 'tr' ? '✗ Tekrar Düşünün: ' : '✗ Not quite: ')}</strong>
                {active.rationale[lang]}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
