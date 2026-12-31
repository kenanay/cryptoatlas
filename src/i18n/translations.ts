import type { Lang } from '../types/crypto';

export const UI_TEXT = {
  appName: { tr: 'CryptoAtlas', en: 'CryptoAtlas' },
  subtitle: {
    tr: 'Kriptoloji Eğitim, Araştırma ve Simülasyon Laboratuvarı',
    en: 'Cryptology Research, Education & Simulation Laboratory',
  },
  disclaimer: {
    tr: 'Bu bilgiler tamamen eğitim amaçlıdır.',
    en: 'This information is for educational purposes only.',
  },
  developer: {
    tr: 'Geliştirici: Kenan AY',
    en: 'Developer: Kenan AY',
  },
  nav: {
    academy: { tr: 'Akademi', en: 'Academy' },
    lessons: { tr: 'Dersler (20)', en: 'Lessons (20)' },
    timeline: { tr: 'Zaman Çizelgesi', en: 'Timeline' },
    math: { tr: 'Matematik', en: 'Math' },
    algorithms: { tr: 'Algoritmalar', en: 'Algorithms' },
    lab: { tr: 'Laboratuvar', en: 'Lab' },
    hardware: { tr: 'Donanım', en: 'Hardware' },
    blockchain: { tr: 'Blockchain', en: 'Blockchain' },
    ai: { tr: 'AI Güvenliği', en: 'AI Security' },
    standards: { tr: 'Standartlar', en: 'Standards' },
    glossary: { tr: 'Sözlük', en: 'Glossary' },
    futures: { tr: 'Gelecek & Felsefe', en: 'Futures & Philosophy' },
  },
  common: {
    searchPlaceholder: { tr: 'Kavram, kod (CRY-005) veya terim ara...', en: 'Search concept, code (CRY-005), or term...' },
    educationalWarning: {
      tr: 'Eğitim Amaçlıdır — Gerçek üretim anahtarları veya hassas veriler girmeyin.',
      en: 'Educational Only — Do not enter real production keys or sensitive secrets.',
    },
    runExperiment: { tr: 'Deneyi Çalıştır', en: 'Run Experiment' },
    reset: { tr: 'Sıfırla', en: 'Reset' },
    exportJson: { tr: 'JSON Dışa Aktar', en: 'Export JSON' },
    exportCsv: { tr: 'CSV Dışa Aktar', en: 'Export CSV' },
    copyCode: { tr: 'Kodu Kopyala', en: 'Copy Code' },
    copied: { tr: 'Kopyalandı!', en: 'Copied!' },
    formula: { tr: 'Matematiksel Formül', en: 'Mathematical Formula' },
    example: { tr: 'Örnek', en: 'Example' },
    tip: { tr: 'İpucu & Dikkat', en: 'Tip & Caution' },
    standard: { tr: 'Standart Referansı', en: 'Standard Reference' },
    prerequisites: { tr: 'Ön Koşullar', en: 'Prerequisites' },
    close: { tr: 'Kapat', en: 'Close' },
    step: { tr: 'Adım', en: 'Step' },
    nextStep: { tr: 'Sonraki Adım', en: 'Next Step' },
    prevStep: { tr: 'Önceki Adım', en: 'Previous Step' },
    play: { tr: 'Oynat', en: 'Play' },
    pause: { tr: 'Duraklat', en: 'Pause' },
    verify: { tr: 'Doğrula', en: 'Verify' },
    tamper: { tr: 'Veriyi Boz (Saldırı Simülasyonu)', en: 'Tamper Data (Attack Simulation)' },
    fidelity: { tr: 'Sadakat Seviyesi', en: 'Fidelity Level' },
    assumptions: { tr: 'Açık Varsayımlar', en: 'Explicit Assumptions' },
    experimentLog: { tr: 'Deney Günlüğü', en: 'Experiment Log' },
    noLogs: { tr: 'Henüz deney çalıştırılmadı. Parametreleri değiştirip bir deney başlatın.', en: 'No experiments run yet. Adjust parameters and run a simulation.' },
    clearLog: { tr: 'Günlüğü Temizle', en: 'Clear Log' },
    openLab: { tr: 'Laboratuvarda Dene', en: 'Try in Lab' },
    clickForInfo: { tr: 'Detaylı bilgi ve formül için tıklayın', en: 'Click for detailed info & formula' },
    notFoundTitle: { tr: 'Sayfa Bulunamadı (404)', en: 'Page Not Found (404)' },
    notFoundDesc: {
      tr: 'Aradığınız kriptoloji modülü bulunamadı. Ana akademi sayfasına dönebilirsiniz.',
      en: 'The cryptology module you requested could not be found. Return to the main Academy.',
    },
    backHome: { tr: 'Akademiye Dön', en: 'Back to Academy' },
  },
} as const;

export function t(obj: { tr: string; en: string }, lang: Lang): string {
  return obj[lang];
}
