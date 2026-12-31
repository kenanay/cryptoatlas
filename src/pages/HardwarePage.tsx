import { useState } from 'react';
import { Cpu, Shield, Activity, Layers, HardDrive } from 'lucide-react';
import type { Lang } from '../types/crypto';
import { FlowInfographic } from '../components/FlowInfographic';
import { CryptoTerm } from '../components/CryptoTerm';

export function HardwarePage({ lang }: { lang: Lang }) {
  const [traceMode, setTraceMode] = useState<'naive' | 'constant-time'>('naive');

  // Synthetic timing/power trace samples (purely educational visualization)
  const naiveTrace = [42, 44, 78, 41, 83, 45, 79, 43, 86, 40, 44, 81, 42, 85, 43, 41];
  const constantTrace = [54, 55, 54, 56, 55, 54, 55, 55, 54, 56, 55, 54, 55, 55, 54, 55];
  const activeTrace = traceMode === 'naive' ? naiveTrace : constantTrace;

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-400">
          <Cpu className="h-4 w-4" />
          <span>CRY-013 & CRY-008 • HARDWARE & SILICON INTERACTION</span>
        </div>
        <h1 className="mt-1 text-3xl font-extrabold text-white">
          {lang === 'tr' ? 'Donanım Düzeyinde Kriptoloji ve Yazılım Etkileşimi' : 'Hardware-Level Cryptology & Software Interaction'}
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-400">
          {lang === 'tr'
            ? 'Bir şifreleme çağrısının uygulama API’sinden işlemci yazmaçlarına (AES-NI, ARMv8, RISC-V), donanım entropi kaynaklarına (TRNG) ve donanım güven köküne (TPM/HSM/TEE) kadar nasıl aktığını inceleyin.'
            : 'Trace how cryptographic operations flow from application APIs down to CPU registers (AES-NI, ARMv8, RISC-V), hardware entropy (TRNG), and roots of trust (TPM/HSM/TEE).'}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <CryptoTerm id="aes-ni" lang={lang} />
          <CryptoTerm id="side-channel" lang={lang} />
          <CryptoTerm id="entropy" lang={lang} />
        </div>
      </div>

      {/* App-to-Silicon Flow */}
      <FlowInfographic
        lang={lang}
        title={{ tr: 'Uygulamadan Silikona Kriptografik Katman Mimarisi', en: 'Application-to-Silicon Cryptographic Stack' }}
        steps={[
          {
            id: 'app',
            label: { tr: 'Uygulama API', en: 'App / High-Level API' },
            sublabel: { tr: 'Web Crypto / TLS', en: 'Web Crypto / TLS' },
            detail: {
              tr: 'Geliştirici doğrudan düşük seviye blok şifre değil, yüksek seviye AEAD/KEM arayüzleri çağırır; gizli anahtarlar loglara veya yerel depolamaya yazılmaz.',
              en: 'Applications call misuse-resistant AEAD/KEM APIs rather than raw primitives; secrets are never logged or written to browser storage.',
            },
            accent: 'cyan',
          },
          {
            id: 'lib',
            label: { tr: 'Kripto Kütüphanesi', en: 'Audited Crypto Library' },
            sublabel: { tr: 'OpenSSL / RustCrypto', en: 'OpenSSL / RustCrypto' },
            detail: {
              tr: 'Denetlenmiş kütüphane sabit zamanlı (constant-time) kod yollarını seçer, çalışma zamanında CPU özelliklerini (CPUID) algılar ve bellek temizliği yapar.',
              en: 'Audited libraries enforce constant-time paths, auto-detect CPU instructions at runtime, and zeroize sensitive stack/heap buffers.',
            },
            accent: 'violet',
          },
          {
            id: 'os',
            label: { tr: 'İşletim Sistemi & RNG', en: 'OS Kernel & CSPRNG' },
            sublabel: { tr: 'getrandom / DRBG', en: 'getrandom / DRBG' },
            detail: {
              tr: 'İşletim sistemi donanım gürültüsünü (TRNG/jitter) toplayıp NIST SP 800-90A DRBG üzerinden kriptografik rastgele baytlar sunar.',
              en: 'The OS harvests hardware entropy (TRNG/jitter) and feeds a NIST SP 800-90A DRBG for unpredictable keys and nonces.',
            },
            accent: 'amber',
          },
          {
            id: 'cpu',
            label: { tr: 'CPU & Bellek / SIMD', en: 'CPU Registers & SIMD' },
            sublabel: { tr: 'AES-NI / ARM / RISC-V', en: 'AES-NI / ARM / RISC-V' },
            detail: {
              tr: 'Veri RAM’den XMM/NEON yazmaçlarına taşınır. AES-NI gibi özel komutlar tablo araması (cache lookup) yapmadan sabit döngüde tur yürütür.',
              en: 'Data moves from RAM into vector registers. Dedicated AES-NI / ARMv8 / RISC-V Zkn instructions execute rounds in constant cycles without cache lookups.',
            },
            accent: 'emerald',
          },
          {
            id: 'hsm',
            label: { tr: 'Donanım Güven Kökü', en: 'Hardware Root of Trust' },
            sublabel: { tr: 'TPM / HSM / TEE / SE', en: 'TPM / HSM / TEE / SE' },
            detail: {
              tr: 'Kritik anahtarlar hiç RAM’e çıkmadan HSM, TPM 2.0, Secure Element veya TEE içinde saklanır ve imza/çözme işlemleri izole silikonda yapılır.',
              en: 'Root keys never leave HSM, TPM 2.0, Secure Element, or TEE enclaves; signing and decryption happen inside tamper-resistant silicon.',
            },
            accent: 'rose',
          },
        ]}
      />

      {/* SIM-21: Synthetic Side-Channel Visualizer */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900/75 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono text-xs text-amber-400">SIM-21 • SENTETİK YAN KANAL İZİ (SAVUNMA ANALİZİ)</span>
            <h2 className="mt-0.5 flex items-center gap-2 text-xl font-bold text-white">
              <Activity className="h-5 w-5 text-amber-400" />
              <span>{lang === 'tr' ? 'Zamanlama / Güç Yan Kanalı: Saf Kod vs Sabit Zamanlı Donanım' : 'Timing / Power Side-Channel: Naive Code vs Constant-Time Hardware'}</span>
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setTraceMode('naive')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                traceMode === 'naive' ? 'bg-rose-500 text-slate-950' : 'border border-slate-700 bg-slate-950 text-slate-300'
              }`}
            >
              {lang === 'tr' ? 'Zayıf: Gizli Dallanma / S-Box Cache' : 'Vulnerable: Secret Branch / S-Box Cache'}
            </button>
            <button
              type="button"
              onClick={() => setTraceMode('constant-time')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                traceMode === 'constant-time' ? 'bg-emerald-500 text-slate-950' : 'border border-slate-700 bg-slate-950 text-slate-300'
              }`}
            >
              {lang === 'tr' ? 'Güvenli: Sabit Zamanlı / AES-NI' : 'Secure: Constant-Time / AES-NI'}
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950 p-5">
          <div className="flex h-40 items-end gap-2">
            {activeTrace.map((val, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-1.5">
                <div
                  className={`w-full rounded-t transition-all duration-300 ${
                    traceMode === 'naive'
                      ? val > 65
                        ? 'bg-rose-400'
                        : 'bg-amber-400/70'
                      : 'bg-emerald-400/85'
                  }`}
                  style={{ height: `${val}%` }}
                />
                <span className="font-mono text-[10px] text-slate-500">b{idx}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-slate-300">
            {traceMode === 'naive'
              ? lang === 'tr'
                ? 'Sentetik izde yüksek sıçramalar (kırmızı) gizli anahtarın "1" bitlerinin işlendiği anlarda ekstra çarpma veya önbellek ıskalaması (cache miss) yaşandığını ele verir!'
                : 'High spikes (red) in the synthetic trace leak exactly which clock cycles processed a "1" bit of the secret key due to secret-dependent branches or cache misses!'
              : lang === 'tr'
              ? 'Sabit zamanlı uygulama (bit-masking, Montgomery ladder veya donanım AES-NI) tüm anahtar bitleri için özdeş döngü ve düz güç/zamanlama profili üretir.'
              : 'Constant-time execution (bit-masking, Montgomery ladder, or hardware AES-NI) produces a flat timing/power profile independent of secret key bits.'}
          </p>
        </div>
      </section>

      {/* Hardware Anchors & Recommended Lab Specs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Shield className="h-4 w-4 text-emerald-400" />
            <span>{lang === 'tr' ? 'Donanım Güven Bileşenleri' : 'Hardware Security Building Blocks'}</span>
          </div>
          <div className="space-y-3 text-xs">
            {[
              {
                name: 'TRNG & DRBG',
                desc: {
                  tr: 'Termal gürültü, halka osilatörü veya fotonik kaynaklardan gerçek fiziksel entropi üretimi.',
                  en: 'Physical entropy harvesting from thermal noise, ring oscillators, or photonic sources.',
                },
              },
              {
                name: 'TPM 2.0 & Secure Element',
                desc: {
                  tr: 'Cihaz kimliği, ölçülmüş önyükleme (Measured Boot) ve dışarı aktarılamayan anahtar saklama.',
                  en: 'Device identity, Measured Boot attestation, and non-exportable key storage.',
                },
              },
              {
                name: 'HSM (Hardware Security Module)',
                desc: {
                  tr: 'FIPS 140-3 fiziksel kurcalama korumalı yüksek hacimli CA ve bankacılık anahtar kasası.',
                  en: 'FIPS 140-3 tamper-responsive vault for high-throughput CA and enterprise root keys.',
                },
              },
              {
                name: 'TEE (SGX / SEV / TrustZone)',
                desc: {
                  tr: 'İşletim sisteminden bile yalıtılmış şifreli bellek alanları ve uzaktan doğrulama (Remote Attestation).',
                  en: 'Encrypted memory enclaves isolated even from the host OS, supporting Remote Attestation.',
                },
              },
            ].map((item) => (
              <div key={item.name} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <div className="font-mono font-bold text-cyan-300">{item.name}</div>
                <p className="mt-1 text-slate-400">{item.desc[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <HardDrive className="h-4 w-4 text-violet-400" />
            <span>{lang === 'tr' ? 'Kriptoloji Laboratuvarı Donanım Profilleri' : 'Cryptology Lab Hardware Profiles'}</span>
          </div>
          <div className="space-y-3 text-xs">
            {[
              {
                tier: { tr: 'Başlangıç (İlk Sürüm — Özel Donanım Gerekmez)', en: 'Starter (No Special Hardware Needed)' },
                spec: '4 Core CPU • 8 GB RAM • 20 GB Disk',
                note: { tr: 'Tarayıcı tabanlı CryptoAtlas simülasyonları, Python/Rust test vektörleri.', en: 'Browser-based CryptoAtlas labs, Python/Rust test vectors.' },
              },
              {
                tier: { tr: 'İleri Düzey Mühendislik', en: 'Advanced Engineering' },
                spec: '8 Core CPU (AES-NI / ARMv8) • 16–32 GB RAM • 100 GB SSD',
                note: { tr: 'Sanallaştırma, fuzzing, PQC kıyaslama ve büyük ölçekli ZKP devre derleme.', en: 'Virtualization, fuzzing, PQC benchmarking, and ZKP circuit compilation.' },
              },
              {
                tier: { tr: 'Araştırma & Donanım Deneyi', en: 'Research & Hardware Lab' },
                spec: '32–64 GB RAM • Optional GPU • FPGA Dev Board • Edu Oscilloscope • TPM/HSM Test Kit',
                note: { tr: 'Yalnız sahip olunan eğitim kartları üzerinde savunma amaçlı yan kanal ve FHE hızlandırma.', en: 'Defensive side-channel analysis on owned educational boards and FHE/ZK GPU acceleration.' },
              },
            ].map((row, idx) => (
              <div key={idx} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3.5">
                <div className="flex items-center gap-2 font-bold text-white">
                  <Layers className="h-3.5 w-3.5 text-emerald-400" />
                  <span>{row.tier[lang]}</span>
                </div>
                <div className="mt-1 font-mono text-[11px] text-emerald-300">{row.spec}</div>
                <p className="mt-1 text-slate-400">{row.note[lang]}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
