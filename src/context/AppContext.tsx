import React, { createContext, useContext, useState, useCallback } from 'react';
import type { ExperimentLogEntry, GlossaryTerm, Lang } from '../types/crypto';
import { GLOSSARY_TERMS } from '../data/glossary';

interface AppContextValue {
  activeTerm: GlossaryTerm | null;
  openTermById: (id: string) => void;
  closeTerm: () => void;
  logs: ExperimentLogEntry[];
  addLog: (entry: Omit<ExperimentLogEntry, 'id' | 'timestamp'>) => void;
  clearLogs: () => void;
  exportLogsJson: () => void;
  exportLogsCsv: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null);
  const [logs, setLogs] = useState<ExperimentLogEntry[]>([]);

  const openTermById = useCallback((id: string) => {
    const found = GLOSSARY_TERMS.find((g) => g.id === id);
    if (found) setActiveTerm(found);
  }, []);

  const closeTerm = useCallback(() => setActiveTerm(null), []);

  const addLog = useCallback((entry: Omit<ExperimentLogEntry, 'id' | 'timestamp'>) => {
    const newEntry: ExperimentLogEntry = {
      ...entry,
      id: `${entry.simId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
    };
    setLogs((prev) => [newEntry, ...prev].slice(0, 50));
  }, []);

  const clearLogs = useCallback(() => setLogs([]), []);

  const downloadFile = (content: string, filename: string, mime: string) => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportLogsJson = useCallback(() => {
    downloadFile(
      JSON.stringify({ platform: 'CryptoAtlas', developer: 'Kenan AY', logs }, null, 2),
      'cryptoatlas-experiment-log.json',
      'application/json'
    );
  }, [logs]);

  const exportLogsCsv = useCallback(() => {
    const header = 'timestamp,simId,title,fidelity,passed,params,result';
    const rows = logs.map((l) => {
      const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
      return [
        esc(l.timestamp),
        esc(l.simId),
        esc(l.title),
        esc(l.fidelity),
        l.passed === undefined ? '' : String(l.passed),
        esc(JSON.stringify(l.params)),
        esc(l.result),
      ].join(',');
    });
    downloadFile([header, ...rows].join('\n'), 'cryptoatlas-experiment-log.csv', 'text/csv');
  }, [logs]);

  return (
    <AppContext.Provider
      value={{
        activeTerm,
        openTermById,
        closeTerm,
        logs,
        addLog,
        clearLogs,
        exportLogsJson,
        exportLogsCsv,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used inside AppProvider');
  return ctx;
}

export function useLangFromPath(pathname: string): Lang {
  if (pathname.startsWith('/en')) return 'en';
  return 'tr';
}
