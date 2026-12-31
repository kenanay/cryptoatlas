import { useState } from 'react';
import { Bot, ShieldCheck, ShieldAlert, FileCheck, Lock } from 'lucide-react';
import type { Lang } from '../types/crypto';
import { FlowInfographic } from '../components/FlowInfographic';
import { CryptoTerm } from '../components/CryptoTerm';
import { useAppContext } from '../context/AppContext';

type AgentScenarioId = 'valid' | 'hash-mismatch' | 'forged-sig' | 'prompt-injection';

export function AiSecurityPage({ lang }: { lang: Lang }) {
  const { addLog } = useAppContext();
  const [scenario, setScenario] = useState<AgentScenarioId>('valid');

  const scenarios: Record<
    AgentScenarioId,
    {
      label: { tr: string; en: string };
      hashOk: boolean;
      sigOk: boolean;
      policyOk: boolean;
      decision: 'ALLOW' | 'DENY';
      explanation: { tr: string; en: string };
    }
  > = {
    valid: {
      label: { tr: '1. Geçerli İmzalı Model & Yetkili Görev', en: '1. Valid Signed Model & Authorized Scope' },
      hashOk: true,
      sigOk: true,
      policyOk: true,
      decision: 'ALLOW',
      explanation: {
        tr: 'SHA-256 manifest özeti eşleşti, Ed25519/ML-DSA yayıncı imzası ve kısa ömürlü token doğrulandı, görev politikası uygun → Model güvenle yüklenir.',
        en: 'SHA-256 manifest matches, publisher Ed25519/ML-DSA signature & short-lived token pass, and policy scope permits action → Model loads safely.',
      },
    },
    'hash-mismatch': {
      label: { tr: '2. Değiştirilmiş Ağırlık Dosyası (Hash Hatası)', en: '2. Tampered Weights (SHA-256 Mismatch)' },
      hashOk: false,
      sigOk: true,
      policyOk: true,
      decision: 'DENY',
      explanation: {
        tr: 'Ayna sunucuda model.safetensors dosyasına arka kapı eklendi! Hesaplanan SHA-256 manifestteki değerle uyuşmadığı için ajan yüklemeyi 1. kapıda durdurur.',
        en: 'A compromised mirror modified model.safetensors! Computed SHA-256 disagrees with the signed manifest, so Gate 1 halts execution immediately.',
      },
    },
    'forged-sig': {
      label: { tr: '3. Sahte İmza / Süresi Dolmuş Token', en: '3. Forged Signature / Expired Token' },
      hashOk: true,
      sigOk: false,
      policyOk: true,
      decision: 'DENY',
      explanation: {
        tr: 'Dosya kendi manifestiyle uyuşsa bile manifest güvenilir yayıncı anahtarıyla imzalanmamış veya OIDC/MCP oturum token’ı süresi dolmuş → 2. kapı reddeder.',
        en: 'Even though the file matches its manifest, the manifest signature is untrusted or the short-lived agent token expired → Gate 2 denies.',
      },
    },
    'prompt-injection': {
      label: { tr: '4. Geçerli İmza + Prompt Injection Saldırısı', en: '4. Valid Signature + Prompt Injection' },
      hashOk: true,
      sigOk: true,
      policyOk: false,
      decision: 'DENY',
      explanation: {
        tr: 'KRİTİK DERS: Belge geçerli bir anahtarla imzalanmış olsa bile içindeki metin ajana yetkisiz araç çağırmasını (prompt injection) emrediyor! Kriptografik imza anlamsal güven kanıtı değildir; 3. Politika/Yetki Kapısı işlemi engeller.',
        en: 'CRITICAL LESSON: Even with a valid cryptographic signature, the document contains a prompt injection attempting an unauthorized tool call! Signatures prove provenance, NOT semantic safety—Gate 3 (Policy & Scope) blocks it.',
      },
    },
  };

  const current = scenarios[scenario];

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-violet-400">
          <Bot className="h-4 w-4" />
          <span>CRY-019 • AI & AGENT CRYPTOGRAPHIC SECURITY</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Yapay Zekâ Modelleri ve Otonom Ajanlar İçin Kriptoloji' : 'Cryptology for AI Models & Autonomous Agents'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Model ağırlığı imzalama, SBOM, ajan kimliği, MCP protokol güvenliği, TEE/FHE gizli çıkarım ve kriptografik doğrulama ile anlamsal güven (prompt injection) arasındaki sınır.'
            : 'Model artifact signing, SBOM, agent identity, MCP security, TEE/FHE confidential inference, and the crucial boundary between cryptographic authenticity and semantic trust.'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CryptoTerm id="digital-signature" lang={lang} />
          <CryptoTerm id="sha256" lang={lang} />
          <CryptoTerm id="tls13" lang={lang} />
          <CryptoTerm id="zkp" lang={lang} />
        </div>
      </div>

      <FlowInfographic
        lang={lang}
        title={{ tr: 'AI Ajan Doğrulama ve Güven Sınırı Akışı', en: 'AI Agent Verification & Trust Boundary Flow' }}
        steps={[
          {
            id: 'art',
            label: { tr: 'İmzalı Artifact / Manifest', en: 'Signed Artifact / Manifest' },
            detail: { tr: 'Model ağırlıkları, veri seti veya araç tanımı SHA-256 özetleri ve SBOM ile paketlenir.', en: 'Model weights, datasets, or tool definitions ship with SHA-256 digests and SBOM.' },
            accent: 'cyan',
          },
          {
            id: 'id',
            label: { tr: 'Kimlik & İmza Doğrulama', en: 'Verify Identity & Signature' },
            detail: { tr: 'Yayıncının açık anahtarı, kısa ömürlü token ve replay önleyici nonce kontrol edilir.', en: 'Publisher public key, short-lived delegation token, and anti-replay nonce are validated.' },
            accent: 'violet',
          },
          {
            id: 'pol',
            label: { tr: 'Politika & Yetki Kontrolü', en: 'Policy & Scope Check' },
            detail: { tr: 'İmza geçerli olsa dahi araç çağrısı izin verilen görev kapsamı ve insan onayı kurallarına tabidir.', en: 'Even valid signatures are constrained by least-privilege tool scope and policy boundaries.' },
            accent: 'amber',
          },
          {
            id: 'dec',
            label: { tr: 'İzin Ver / Reddet', en: 'Allow / Deny + Signed Audit' },
            detail: { tr: 'Karar kriptografik olarak imzalanmış denetim günlüğüne (signed audit log) yazılır.', en: 'The decision is recorded in a cryptographically signed audit log.' },
            accent: 'emerald',
          },
        ]}
      />

      {/* SIM-20 Interactive Agent Manifest Simulator */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-xs text-violet-400">SIM-20 • ARAŞTIRMA AJANI MANİFEST DOĞRULAMA DENEYİ</span>
            <h2 className="text-xl font-bold text-white">
              {lang === 'tr' ? '4 Senaryolu Ajan Güvenlik Kapısı Simülasyonu' : '4-Scenario Agent Security Gate Simulation'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() =>
              addLog({
                simId: 'SIM-20',
                title: `AI Agent Gate: ${scenario}`,
                fidelity: 'S2',
                params: { hashOk: current.hashOk, sigOk: current.sigOk, policyOk: current.policyOk },
                result: current.decision,
                passed: scenario === 'valid' ? current.decision === 'ALLOW' : current.decision === 'DENY',
              })
            }
            className="rounded-xl border border-violet-500/40 bg-violet-500/15 px-3.5 py-1.5 text-xs font-bold text-violet-200 hover:bg-violet-500/25"
          >
            {lang === 'tr' ? 'Senaryoyu Günlüğe Kaydet' : 'Log Scenario'}
          </button>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2">
          {(Object.keys(scenarios) as AgentScenarioId[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScenario(key)}
              className={`rounded-xl border p-3.5 text-left text-xs font-semibold transition ${
                scenario === key
                  ? 'border-violet-400 bg-violet-500/20 text-white'
                  : 'border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
              }`}
            >
              {scenarios[key].label[lang]}
            </button>
          ))}
        </div>

        {/* 3 Verification Gates */}
        <div className="grid gap-3 md:grid-cols-3">
          {[
            { name: lang === 'tr' ? 'Kapı 1: SHA-256 Bütünlük' : 'Gate 1: SHA-256 Integrity', ok: current.hashOk },
            { name: lang === 'tr' ? 'Kapı 2: İmza & Token Kimliği' : 'Gate 2: Signature & Token', ok: current.sigOk },
            { name: lang === 'tr' ? 'Kapı 3: Anlamsal Politika Sınırı' : 'Gate 3: Semantic Policy Scope', ok: current.policyOk },
          ].map((gate, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-4 font-mono text-xs ${
                gate.ok
                  ? 'border-emerald-500/40 bg-emerald-950/20 text-emerald-200'
                  : 'border-rose-500/50 bg-rose-950/30 text-rose-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold">{gate.name}</span>
                {gate.ok ? <ShieldCheck className="h-4 w-4 text-emerald-400" /> : <ShieldAlert className="h-4 w-4 text-rose-400" />}
              </div>
              <div className="mt-1 text-[11px]">{gate.ok ? 'PASS' : 'FAIL — BLOCKED'}</div>
            </div>
          ))}
        </div>

        <div
          className={`rounded-2xl border p-4 text-sm ${
            current.decision === 'ALLOW'
              ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-100'
              : 'border-rose-500/40 bg-rose-950/25 text-rose-100'
          }`}
        >
          <div className="font-mono text-xs font-extrabold uppercase tracking-wider">
            {lang === 'tr' ? 'SONUÇ KARARI:' : 'FINAL DECISION:'} {current.decision}
          </div>
          <p className="mt-1.5 leading-relaxed">{current.explanation[lang]}</p>
        </div>
      </section>

      {/* Privacy-Preserving AI Methods */}
      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            icon: Lock,
            title: 'TEE & Remote Attestation',
            desc: {
              tr: 'Model ağırlıkları ve kullanıcı istemleri (prompt) şifreli donanım enclave’i içinde çalışır; istemci donanım imzasıyla ortamı doğrular.',
              en: 'Model weights and user prompts execute inside encrypted hardware enclaves verified via cryptographic remote attestation.',
            },
          },
          {
            icon: FileCheck,
            title: 'Federated Learning + Secure Aggregation',
            desc: {
              tr: 'Ham eğitim verisi cihazdan çıkmaz; yalnız kriptografik maskeli gradyan güncellemeleri merkezde toplanır.',
              en: 'Raw training data stays on-device; only cryptographically masked gradient updates are aggregated.',
            },
          },
          {
            icon: ShieldAlert,
            title: 'Differential Privacy != Encryption',
            desc: {
              tr: 'Diferansiyel mahremiyet istatistiksel gürültü ekleyerek birey çıkarımını sınırlar; şifreleme yerine değil, şifrelemeyle birlikte kullanılır.',
              en: 'Differential privacy adds calibrated statistical noise to bound membership inference; it complements rather than replaces encryption.',
            },
          },
        ].map((card) => (
          <div key={card.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <card.icon className="h-5 w-5 text-violet-400" />
            <h3 className="mt-2 font-mono text-sm font-bold text-white">{card.title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{card.desc[lang]}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
