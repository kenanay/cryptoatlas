import { useMemo, useState } from 'react';
import { Calculator, Activity, Dice5, RefreshCw } from 'lucide-react';
import type { Lang } from '../types/crypto';
import {
  mod,
  modPow,
  extendedGcd,
  modInverse,
  isPrime,
  isCurveValid,
  ecCurvePoints,
  ecMultiply,
  computeEntropy,
  birthdayMonteCarlo,
  birthdayExactProbability,
} from '../engine/mathEngine';
import { primeFactorize, solveCrt, finiteFieldTable } from '../engine/advancedSimEngine';
import { CryptoTerm } from '../components/CryptoTerm';
import { useAppContext } from '../context/AppContext';

export function MathLabPage({ lang }: { lang: Lang }) {
  const { addLog } = useAppContext();

  // SIM-01 / SIM-02: Modular arithmetic & Extended Euclid
  const [modA, setModA] = useState(3);
  const [modN, setModN] = useState(11);
  const [expB, setExpB] = useState(5);
  const [expE, setExpE] = useState(7);

  const gcdRes = useMemo(() => extendedGcd(Math.max(1, modA), Math.max(2, modN)), [modA, modN]);
  const invRes = useMemo(() => modInverse(modA, Math.max(2, modN)), [modA, modN]);
  const powRes = useMemo(() => modPow(expB, expE, Math.max(2, modN)), [expB, expE, modN]);

  // SIM-04: Elliptic Curve over F_p (y^2 = x^3 + ax + b mod p)
  const [ecP, setEcP] = useState(17);
  const [ecA, setEcA] = useState(2);
  const [ecB, setEcB] = useState(2);
  const [ecK, setEcK] = useState(4);
  const [selectedPointIdx, setSelectedPointIdx] = useState(0);

  const ecValid = useMemo(() => isCurveValid(ecA, ecB, ecP), [ecA, ecB, ecP]);
  const ecPoints = useMemo(() => (ecValid ? ecCurvePoints(ecA, ecB, ecP) : []), [ecValid, ecA, ecB, ecP]);
  const basePoint = ecPoints[Math.min(selectedPointIdx, Math.max(0, ecPoints.length - 1))] ?? null;
  const ecMultRes = useMemo(
    () => (basePoint ? ecMultiply(ecK, basePoint, ecA, ecP) : { result: null, trace: [] }),
    [ecK, basePoint, ecA, ecP]
  );

  // SIM-10: Birthday Paradox
  const [bBits, setBBits] = useState(8);
  const [bQueries, setBQueries] = useState(20);
  const [bSeed, setBSeed] = useState(42);
  const bResult = useMemo(() => birthdayMonteCarlo(bBits, bQueries, 2000, bSeed), [bBits, bQueries, bSeed]);

  const birthdayCurve = useMemo(() => {
    const maxQ = Math.min(Math.pow(2, bBits), Math.max(40, Math.ceil(Math.sqrt(Math.pow(2, bBits)) * 3)));
    const pts: { q: number; p: number }[] = [];
    const steps = 25;
    for (let i = 0; i <= steps; i++) {
      const q = Math.round((i / steps) * maxQ);
      pts.push({ q, p: birthdayExactProbability(bBits, q) });
    }
    return { pts, maxQ };
  }, [bBits]);

  // SIM-11: Shannon & Min-Entropy
  const [entropyInput, setEntropyInput] = useState('CryptoAtlas-2026-KenanAY');
  const entropyStats = useMemo(() => computeEntropy(entropyInput), [entropyInput]);

  // SIM-03: Prime Check, CRT & Finite Field F_p
  const [primeCandidate, setPrimeCandidate] = useState(221);
  const [crtR1, setCrtR1] = useState(2);
  const [crtM1, setCrtM1] = useState(3);
  const [crtR2, setCrtR2] = useState(3);
  const [crtM2, setCrtM2] = useState(5);
  const [crtR3, setCrtR3] = useState(2);
  const [crtM3, setCrtM3] = useState(7);
  const [ffPrime, setFfPrime] = useState(7);

  const primeFactors = useMemo(() => primeFactorize(primeCandidate), [primeCandidate]);
  const crtSol = useMemo(() => solveCrt([crtR1, crtR2, crtR3], [crtM1, crtM2, crtM3]), [crtR1, crtM1, crtR2, crtM2, crtR3, crtM3]);
  const ffTable = useMemo(() => finiteFieldTable(ffPrime), [ffPrime]);

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400">
          <Calculator className="h-4 w-4" />
          <span>CRY-002 & CRY-003 • MATH & PROBABILITY LAB</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Matematiksel Altyapı ve Olasılık Laboratuvarı' : 'Mathematical Foundations & Probability Lab'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Modüler aritmetik, Genişletilmiş Öklid algoritması, sonlu cisimler üzerinde eliptik eğri nokta çarpımı, doğum günü çakışma olasılığı ve Shannon/Min-Entropi modellerini canlı parametrelerle keşfedin.'
            : 'Explore modular arithmetic, Extended Euclidean steps, elliptic curve point multiplication over finite fields, birthday collision probability, and Shannon/Min-Entropy with live interactive controls.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CryptoTerm id="modular-arithmetic" lang={lang} />
          <CryptoTerm id="ecc" lang={lang} />
          <CryptoTerm id="birthday-paradox" lang={lang} />
          <CryptoTerm id="entropy" lang={lang} />
          <CryptoTerm id="probability" lang={lang} />
        </div>
      </div>

      {/* SIM-01 & SIM-02: Modular Arithmetic & Extended Euclid */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-emerald-400">SIM-01 & SIM-02 • S2 Deterministik Model</span>
            <h2 className="text-xl font-bold text-white">
              {lang === 'tr' ? 'Modüler Aritmetik & Genişletilmiş Öklid Algoritması' : 'Modular Arithmetic & Extended Euclidean Algorithm'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              addLog({
                simId: 'SIM-01/02',
                title: 'Modular Inverse & Pow',
                fidelity: 'S2',
                params: { a: modA, n: modN, base: expB, exp: expE },
                result: `gcd=${gcdRes.gcd}, inv=${invRes ?? 'none'}, pow=${powRes}`,
                passed: invRes !== null,
              })
            }
            className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
          >
            {lang === 'tr' ? 'Günlüğe Kaydet' : 'Log Result'}
          </button>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-xs">
                <span className="text-slate-400">a ({lang === 'tr' ? 'sayı' : 'value'})</span>
                <input
                  type="number"
                  value={modA}
                  onChange={(e) => setModA(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </label>
              <label className="block text-xs">
                <span className="text-slate-400">n ({lang === 'tr' ? 'modül' : 'modulus'} ≥ 2)</span>
                <input
                  type="number"
                  min={2}
                  max={10000}
                  value={modN}
                  onChange={(e) => setModN(Math.max(2, Number(e.target.value) || 2))}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                <div className="text-[11px] text-slate-400">a mod n</div>
                <div className="mt-1 font-mono text-lg font-bold text-cyan-300">{mod(modA, Math.max(2, modN))}</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                <div className="text-[11px] text-slate-400">EBOB / GCD(a, n)</div>
                <div className="mt-1 font-mono text-lg font-bold text-emerald-300">{gcdRes.gcd}</div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
                <div className="text-[11px] text-slate-400">a⁻¹ mod n</div>
                <div className="mt-1 font-mono text-lg font-bold text-amber-300">
                  {invRes !== null ? invRes : lang === 'tr' ? 'Yok' : 'None'}
                </div>
              </div>
            </div>

            {invRes !== null ? (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-3 font-mono text-xs text-emerald-200">
                ✓ {modA} × {invRes} = {modA * invRes} ≡ 1 (mod {modN})
              </div>
            ) : (
              <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-3 text-xs text-rose-200">
                {lang === 'tr'
                  ? `EBOB(${modA}, ${modN}) = ${gcdRes.gcd} ≠ 1 olduğu için modüler ters mevcut değildir!`
                  : `Modular inverse does not exist because gcd(${modA}, ${modN}) = ${gcdRes.gcd} ≠ 1!`}
              </div>
            )}

            {/* Modular Exponentiation */}
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
              <div className="text-xs font-semibold text-slate-300">
                {lang === 'tr' ? 'Modüler Üs Alma (RSA & DH Temeli): b^e mod n' : 'Modular Exponentiation (RSA & DH Core): b^e mod n'}
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-sm">
                <input
                  type="number"
                  value={expB}
                  onChange={(e) => setExpB(Number(e.target.value) || 0)}
                  className="w-20 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-white"
                  aria-label="base"
                />
                <span className="text-slate-400">^</span>
                <input
                  type="number"
                  min={0}
                  value={expE}
                  onChange={(e) => setExpE(Math.max(0, Number(e.target.value) || 0))}
                  className="w-20 rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-white"
                  aria-label="exponent"
                />
                <span className="text-slate-400">mod {modN} =</span>
                <span className="rounded-lg bg-cyan-500/20 px-3 py-1 font-bold text-cyan-300">{powRes}</span>
              </div>
            </div>
          </div>

          {/* Euclidean Steps Table */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {lang === 'tr' ? 'Öklid Bölme Adımları (a = b·q + r)' : 'Euclidean Division Steps (a = b·q + r)'}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead className="border-b border-slate-800 text-slate-400">
                  <tr>
                    <th className="py-1.5 pr-3">#</th>
                    <th className="py-1.5 pr-3">a</th>
                    <th className="py-1.5 pr-3">b</th>
                    <th className="py-1.5 pr-3">q</th>
                    <th className="py-1.5">r</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-200">
                  {gcdRes.steps.map((s, idx) => (
                    <tr key={idx}>
                      <td className="py-1.5 pr-3 text-slate-500">{idx + 1}</td>
                      <td className="py-1.5 pr-3">{s.a}</td>
                      <td className="py-1.5 pr-3">{s.b}</td>
                      <td className="py-1.5 pr-3 text-cyan-300">{s.q}</td>
                      <td className="py-1.5 text-emerald-300">{s.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SIM-04: Elliptic Curve over F_p */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-violet-400">SIM-04 • S2 Sonlu Cisim Eliptik Eğrisi</span>
            <h2 className="text-xl font-bold text-white">
              {lang === 'tr'
                ? 'Eliptik Eğri Nokta İşlemleri: y² ≡ x³ + ax + b (mod p)'
                : 'Elliptic Curve Point Operations: y² ≡ x³ + ax + b (mod p)'}
            </h2>
          </div>
          <span className="rounded-lg bg-slate-950 px-3 py-1 font-mono text-xs text-slate-300">
            |E(𝔽_{ecP})| = {ecPoints.length + 1} ({ecPoints.length} + 𝒪)
          </span>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <label className="block text-xs">
                <span className="text-slate-400">p ({lang === 'tr' ? 'asal' : 'prime'})</span>
                <select
                  value={ecP}
                  onChange={(e) => {
                    setEcP(Number(e.target.value));
                    setSelectedPointIdx(0);
                  }}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                >
                  {[11, 13, 17, 19, 23, 29].map((prime) => (
                    <option key={prime} value={prime}>
                      {prime}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-xs">
                <span className="text-slate-400">a</span>
                <input
                  type="number"
                  value={ecA}
                  onChange={(e) => setEcA(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </label>
              <label className="block text-xs">
                <span className="text-slate-400">b</span>
                <input
                  type="number"
                  value={ecB}
                  onChange={(e) => setEcB(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white"
                />
              </label>
            </div>

            {!ecValid ? (
              <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-3 text-xs text-rose-200">
                {lang === 'tr'
                  ? 'Tekil eğri! 4a³ + 27b² ≡ 0 (mod p). Lütfen a veya b değerini değiştirin.'
                  : 'Singular curve! 4a³ + 27b² ≡ 0 (mod p). Adjust a or b.'}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-xs">
                    <span className="text-slate-400">{lang === 'tr' ? 'Başlangıç Noktası P' : 'Generator Point P'}</span>
                    <select
                      value={selectedPointIdx}
                      onChange={(e) => setSelectedPointIdx(Number(e.target.value))}
                      className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-xs text-white"
                    >
                      {ecPoints.map((pt, idx) => (
                        <option key={`${pt.x}-${pt.y}`} value={idx}>
                          ({pt.x}, {pt.y})
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-xs">
                    <span className="text-slate-400">
                      {lang === 'tr' ? `Skaler k (gizli anahtar): ${ecK}` : `Scalar k (private key): ${ecK}`}
                    </span>
                    <input
                      type="range"
                      min={1}
                      max={20}
                      value={ecK}
                      onChange={(e) => setEcK(Number(e.target.value))}
                      className="mt-2.5 w-full accent-violet-400"
                    />
                  </label>
                </div>

                <div className="rounded-xl border border-violet-500/30 bg-violet-950/20 p-4 font-mono text-xs">
                  <div className="text-violet-300">
                    Q = {ecK} · P({basePoint?.x}, {basePoint?.y}) ={' '}
                    <span className="text-base font-bold text-white">
                      {ecMultRes.result ? `(${ecMultRes.result.x}, ${ecMultRes.result.y})` : '𝒪 (Infinity)'}
                    </span>
                  </div>
                  <div className="mt-2 text-[11px] text-slate-400">
                    {lang === 'tr'
                      ? 'Skaler çarpım kolaydır; ancak büyük bir 256-bit eğride Q ve P’den k’yı bulmak (ECDLP) klasik bilgisayarlar için çözülemez düzeyde zordur.'
                      : 'Scalar multiplication is fast, whereas recovering k from P and Q on a 256-bit curve (ECDLP) is classically infeasible.'}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* SVG Finite Field Lattice Plot */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
            <svg viewBox="0 0 320 260" className="h-64 w-full" role="img" aria-label="Elliptic curve points over F_p">
              {/* Axes */}
              <line x1="30" y1="230" x2="305" y2="230" stroke="#334155" strokeWidth="1" />
              <line x1="30" y1="15" x2="30" y2="230" stroke="#334155" strokeWidth="1" />
              <text x="165" y="252" fill="#64748b" fontSize="10" textAnchor="middle">
                x (mod {ecP})
              </text>
              <text x="12" y="125" fill="#64748b" fontSize="10" textAnchor="middle" transform="rotate(-90 12 125)">
                y (mod {ecP})
              </text>

              {/* All Curve Points */}
              {ecPoints.map((pt) => {
                const cx = 38 + (pt.x / (ecP - 1)) * 260;
                const cy = 222 - (pt.y / (ecP - 1)) * 200;
                const isBase = basePoint && pt.x === basePoint.x && pt.y === basePoint.y;
                const isResult = ecMultRes.result && pt.x === ecMultRes.result.x && pt.y === ecMultRes.result.y;
                return (
                  <circle
                    key={`${pt.x}-${pt.y}`}
                    cx={cx}
                    cy={cy}
                    r={isResult ? 6 : isBase ? 5.5 : 3}
                    fill={isResult ? '#34d399' : isBase ? '#a78bfa' : '#38bdf8'}
                    opacity={isResult || isBase ? 1 : 0.65}
                  >
                    <title>({pt.x}, {pt.y})</title>
                  </circle>
                );
              })}
            </svg>
            <div className="mt-2 flex items-center justify-center gap-4 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-violet-400" /> P ({lang === 'tr' ? 'Üreteç' : 'Base'})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /> Q = k·P
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400" /> {lang === 'tr' ? 'Diğer noktalar' : 'Curve points'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SIM-10 & SIM-11: Birthday Paradox & Shannon Entropy */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Birthday Paradox */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-xs text-amber-400">SIM-10 • S2 Monte Carlo + Teori</span>
              <h2 className="mt-0.5 flex items-center gap-2 text-lg font-bold text-white">
                <Dice5 className="h-5 w-5 text-amber-400" />
                <span>{lang === 'tr' ? 'Doğum Günü Çakışma Olasılığı' : 'Birthday Collision Probability'}</span>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setBSeed((s) => s + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1 text-xs text-slate-300 hover:border-amber-400"
            >
              <RefreshCw className="h-3 w-3" /> Seed: {bSeed}
            </button>
          </div>

          <div className="mt-4 space-y-3">
            <label className="block text-xs">
              <span className="text-slate-400">
                {lang === 'tr' ? `Hash Çıktı Boyutu n = ${bBits} bit (2^${bBits} = ${Math.pow(2, bBits)} olası değer)` : `Hash Output Size n = ${bBits} bits (2^${bBits} = ${Math.pow(2, bBits)} outcomes)`}
              </span>
              <input
                type="range"
                min={4}
                max={12}
                value={bBits}
                onChange={(e) => setBBits(Number(e.target.value))}
                className="mt-1 w-full accent-amber-400"
              />
            </label>
            <label className="block text-xs">
              <span className="text-slate-400">
                {lang === 'tr' ? `Sorgu / Örnek Sayısı q = ${bQueries}` : `Number of Queries q = ${bQueries}`}
              </span>
              <input
                type="range"
                min={2}
                max={100}
                value={bQueries}
                onChange={(e) => setBQueries(Number(e.target.value))}
                className="mt-1 w-full accent-emerald-400"
              />
            </label>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] text-slate-400">{lang === 'tr' ? 'Deneysel (2000)' : 'Empirical (2000)'}</div>
              <div className="mt-1 text-base font-bold text-amber-300">{(bResult.empirical * 100).toFixed(1)}%</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] text-slate-400">{lang === 'tr' ? 'Kesin Teori' : 'Exact Theory'}</div>
              <div className="mt-1 text-base font-bold text-emerald-300">{(bResult.exact * 100).toFixed(1)}%</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] text-slate-400">1-e^(-q²/2^(n+1))</div>
              <div className="mt-1 text-base font-bold text-cyan-300">{(bResult.approx * 100).toFixed(1)}%</div>
            </div>
          </div>

          {/* Mini SVG Curve */}
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-3">
            <svg viewBox="0 0 300 110" className="h-28 w-full">
              <line x1="25" y1="90" x2="290" y2="90" stroke="#334155" strokeWidth="1" />
              <line x1="25" y1="10" x2="25" y2="90" stroke="#334155" strokeWidth="1" />
              <line x1="25" y1="50" x2="290" y2="50" stroke="#475569" strokeDasharray="3 3" strokeWidth="1" />
              <polyline
                fill="none"
                stroke="#34d399"
                strokeWidth="2"
                points={birthdayCurve.pts
                  .map((pt) => {
                    const x = 25 + (pt.q / birthdayCurve.maxQ) * 265;
                    const y = 90 - pt.p * 80;
                    return `${x},${y}`;
                  })
                  .join(' ')}
              />
              <circle
                cx={25 + (Math.min(bQueries, birthdayCurve.maxQ) / birthdayCurve.maxQ) * 265}
                cy={90 - bResult.exact * 80}
                r="4.5"
                fill="#fbbf24"
              />
              <text x="20" y="53" fill="#94a3b8" fontSize="8" textAnchor="end">50%</text>
              <text x="290" y="104" fill="#64748b" fontSize="8" textAnchor="end">q = {birthdayCurve.maxQ}</text>
            </svg>
            <p className="text-[11px] text-slate-500">
              {lang === 'tr'
                ? 'Varsayım: İdeal uniform n-bit hash çıktısı. Simülasyon seed’i yalnızca tekrarlanabilir eğitim içindir.'
                : 'Assumption: Ideal uniform n-bit hash output. Simulation seed is for reproducibility only.'}
            </p>
          </div>
        </section>

        {/* Shannon & Min-Entropy */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
          <span className="font-mono text-xs text-cyan-400">SIM-11 • Bilgi Teorisi / Information Theory</span>
          <h2 className="mt-0.5 flex items-center gap-2 text-lg font-bold text-white">
            <Activity className="h-5 w-5 text-cyan-400" />
            <span>{lang === 'tr' ? 'Shannon & Min-Entropi Hesaplayıcı' : 'Shannon & Min-Entropy Calculator'}</span>
          </h2>

          <label className="mt-4 block text-xs">
            <span className="text-slate-400">
              {lang === 'tr' ? 'Metin veya sentetik örnek dizi girin:' : 'Enter sample text or synthetic string:'}
            </span>
            <input
              type="text"
              value={entropyInput}
              onChange={(e) => setEntropyInput(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </label>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {[
              { label: 'AAAAAAAA', val: 'AAAAAAAA' },
              { label: '01010101', val: '01010101' },
              { label: 'a1B2c3D4!@#', val: 'a1B2c3D4!@#' },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setEntropyInput(preset.val)}
                className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 font-mono text-[11px] text-slate-300 hover:border-cyan-400"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center font-mono">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] text-slate-400">H(X) / sembol</div>
              <div className="mt-1 text-base font-bold text-cyan-300">{entropyStats.shannonBitsPerSymbol.toFixed(2)} b</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] text-slate-400">H_min / sembol</div>
              <div className="mt-1 text-base font-bold text-violet-300">{entropyStats.minEntropyBitsPerSymbol.toFixed(2)} b</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
              <div className="text-[10px] text-slate-400">{lang === 'tr' ? 'Toplam H' : 'Total H'}</div>
              <div className="mt-1 text-base font-bold text-emerald-300">{entropyStats.totalShannonBits.toFixed(1)} b</div>
            </div>
          </div>

          <div className="mt-4 space-y-1.5">
            {entropyStats.distribution.slice(0, 6).map((item) => (
              <div key={item.symbol} className="flex items-center gap-2 font-mono text-xs">
                <span className="w-8 rounded bg-slate-950 px-1.5 py-0.5 text-center text-slate-200">
                  {item.symbol === ' ' ? '␣' : item.symbol}
                </span>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full bg-cyan-400" style={{ width: `${item.prob * 100}%` }} />
                </div>
                <span className="w-14 text-right text-slate-400">{(item.prob * 100).toFixed(1)}%</span>
              </div>
            ))}
          </div>

          <p className="mt-3 rounded-xl border border-amber-500/25 bg-amber-950/20 p-2.5 text-[11px] text-amber-200/90">
            {lang === 'tr'
              ? 'Uyarı: Karakter frekansından hesaplanan entropi yalnızca görsel bir yaklaşımdır; kriptografik entropi gerçek üretim sürecine (kaynak modeline) bağlıdır.'
              : 'Caution: Empirical symbol entropy is a descriptive metric only; true cryptographic entropy depends on the underlying generation process.'}
          </p>
        </section>
      </div>

      {/* SIM-03: Primes, CRT & Finite Field F_p */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-5">
        <div>
          <span className="font-mono text-xs text-emerald-400">SIM-03 • ASAL ÇARPANLAR, ÇİN KALAN TEOREMİ (CRT) & SONLU CİSİM 𝔽_p</span>
          <h2 className="text-xl font-bold text-white">
            {lang === 'tr' ? 'Asal Sayılar, Çin Kalan Teoremi ve Sonlu Cisim Çarpım Tablosu' : 'Primes, Chinese Remainder Theorem (CRT) & Finite Field 𝔽_p'}
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            {/* Prime Factorization */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-2">
              <div className="text-xs font-bold text-cyan-300">
                {lang === 'tr' ? 'Asallık & Çarpanlara Ayırma (RSA Temeli)' : 'Primality & Factorization (RSA Basis)'}
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={2}
                  max={1000000}
                  value={primeCandidate}
                  onChange={(e) => setPrimeCandidate(Math.max(2, Number(e.target.value) || 2))}
                  className="w-36 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-sm text-white"
                />
                <span className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${isPrime(primeCandidate) ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                  {isPrime(primeCandidate) ? (lang === 'tr' ? 'ASAL' : 'PRIME') : (lang === 'tr' ? 'BİLEŞİK' : 'COMPOSITE')}
                </span>
              </div>
              <div className="font-mono text-xs text-slate-300">
                {primeCandidate} = {primeFactors.join(' × ')}
              </div>
            </div>

            {/* Chinese Remainder Theorem */}
            <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-3">
              <div className="text-xs font-bold text-violet-300">
                {lang === 'tr' ? 'Çin Kalan Teoremi (CRT — RSA-CRT Hızlandırma Temeli)' : 'Chinese Remainder Theorem (CRT — RSA-CRT Acceleration)'}
              </div>
              <div className="space-y-2 font-mono text-xs">
                {[
                  [crtR1, setCrtR1, crtM1, setCrtM1],
                  [crtR2, setCrtR2, crtM2, setCrtM2],
                  [crtR3, setCrtR3, crtM3, setCrtM3],
                ].map(([r, setR, m, setM], i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-slate-400">x ≡</span>
                    <input type="number" value={r as number} onChange={(e) => (setR as (v: number) => void)(Number(e.target.value) || 0)} className="w-16 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-white" />
                    <span className="text-slate-400">(mod</span>
                    <input type="number" min={2} value={m as number} onChange={(e) => (setM as (v: number) => void)(Math.max(2, Number(e.target.value) || 2))} className="w-16 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-white" />
                    <span className="text-slate-400">)</span>
                  </div>
                ))}
              </div>
              {crtSol.ok ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-2.5 font-mono text-xs text-emerald-200">
                  ✓ x ≡ <strong>{crtSol.x}</strong> (mod {crtSol.modulus})
                </div>
              ) : (
                <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-2.5 text-xs text-rose-200">
                  {crtSol.error}
                </div>
              )}
            </div>
          </div>

          {/* Finite Field F_p Multiplication Table */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-300">
                {lang === 'tr' ? `Sonlu Cisim 𝔽_${ffPrime} Çarpım Tablosu` : `Finite Field 𝔽_${ffPrime} Multiplication Table`}
              </span>
              <select
                value={ffPrime}
                onChange={(e) => setFfPrime(Number(e.target.value))}
                className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 font-mono text-xs text-white"
              >
                {[3, 5, 7, 11].map((p) => (
                  <option key={p} value={p}>𝔽_{p}</option>
                ))}
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-center font-mono text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-cyan-400">
                    <th className="p-1.5">×</th>
                    {ffTable.mul.map((_, idx) => <th key={idx} className="p-1.5">{idx}</th>)}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {ffTable.mul.map((row, r) => (
                    <tr key={r}>
                      <td className="p-1.5 font-bold text-cyan-400">{r}</td>
                      {row.map((val, c) => (
                        <td
                          key={c}
                          className={`p-1.5 ${val === 1 ? 'rounded bg-emerald-500/20 font-bold text-emerald-300' : 'text-slate-300'}`}
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500">
              {lang === 'tr'
                ? 'Yeşil "1" hücreleri her sıfır-dışı elemanın benzersiz çarpımsal tersine sahip olduğunu gösterir.'
                : 'Highlighted "1" cells show every non-zero element has a unique multiplicative inverse in 𝔽_p.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
