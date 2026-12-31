export type Lang = 'tr' | 'en';

export type LocalizedText = {
  tr: string;
  en: string;
};

export type LevelCode = 'L0' | 'L1' | 'L2' | 'L3' | 'L4';

export type FidelityLevel = 'S0' | 'S1' | 'S2' | 'S3' | 'S4';

export interface TaxonomyCategory {
  uuid: string;
  code: string; // CRY-001 .. CRY-024
  title: LocalizedText;
  summary: LocalizedText;
  level: LevelCode;
  route: string;
  tags: string[];
  subtopics: LocalizedText[];
}

export interface TimelineEvent {
  id: string;
  year: string;
  era: 'classical' | 'mechanical' | 'information' | 'public-key' | 'modern' | 'pqc';
  title: LocalizedText;
  researchers: string;
  primarySource: string;
  previousMethod: LocalizedText;
  reasonForChange: LocalizedText;
  securityStatus: 'broken' | 'legacy' | 'secure' | 'standardized-pqc';
  context: LocalizedText;
  relatedTerms: string[];
  mathNote: LocalizedText;
}

export interface GlossaryTerm {
  id: string;
  term: LocalizedText;
  category: string;
  shortDef: LocalizedText;
  detailedDef: LocalizedText;
  formula?: string;
  example: LocalizedText;
  standardRef?: string;
  prerequisites: string[];
  tip: LocalizedText;
}

export interface StandardRecord {
  id: string;
  docNumber: string;
  title: LocalizedText;
  org: 'NIST' | 'IETF' | 'ISO' | 'IACR';
  publishedYear: string;
  status: 'Final' | 'Active' | 'Superseded' | 'Draft';
  category: string;
  summary: LocalizedText;
  url: string;
  lastChecked: string;
}

export interface AlgorithmCard {
  id: string;
  cryCode: string;
  name: string;
  family: 'classical' | 'symmetric' | 'asymmetric' | 'hash' | 'kdf' | 'pqc' | 'privacy';
  securityGoal: LocalizedText;
  mathBasis: LocalizedText;
  parameters: string;
  standard: string;
  status: 'educational-only' | 'recommended' | 'legacy' | 'pqc-standard';
  hardwareNote: LocalizedText;
  pitfalls: LocalizedText;
  testVector?: {
    input: string;
    expected: string;
  };
}

export interface CodeExample {
  id: string;
  language: 'python' | 'c' | 'cpp' | 'rust' | 'julia' | 'matlab' | 'javascript';
  label: string;
  topic: LocalizedText;
  note: LocalizedText;
  code: string;
  expectedOutput: string;
}

export interface StoryScenario {
  id: string;
  title: LocalizedText;
  character: string;
  domain: 'tls' | 'ai-agent' | 'aead' | 'pqc';
  narrative: LocalizedText;
  threat: LocalizedText;
  defense: LocalizedText;
  lesson: LocalizedText;
}

export interface ForecastItem {
  id: string;
  title: LocalizedText;
  horizon: '1-3y' | '3-7y' | '7+y';
  confidence: 'high' | 'medium' | 'exploratory';
  assumptions: LocalizedText;
  barriers: LocalizedText;
  impact: LocalizedText;
  reviewDate: string;
}

export interface PhilosophyDilemma {
  id: string;
  title: LocalizedText;
  question: LocalizedText;
  analysis: LocalizedText;
  principle: LocalizedText;
}

export interface ExperimentLogEntry {
  id: string;
  timestamp: string;
  simId: string;
  title: string;
  fidelity: FidelityLevel;
  params: Record<string, string | number | boolean>;
  result: string;
  passed?: boolean;
}
