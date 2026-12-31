import { Info } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/glossary';
import { useAppContext } from '../context/AppContext';
import type { Lang } from '../types/crypto';

interface CryptoTermProps {
  id: string;
  lang: Lang;
  label?: string;
}

export function CryptoTerm({ id, lang, label }: CryptoTermProps) {
  const { openTermById } = useAppContext();
  const term = GLOSSARY_TERMS.find((g) => g.id === id);
  if (!term) return <span>{label ?? id}</span>;

  return (
    <button
      type="button"
      onClick={() => openTermById(id)}
      title={term.shortDef[lang]}
      className="inline-flex items-center gap-1 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-xs font-medium text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-500/20 focus:outline-none focus:ring-2 focus:ring-emerald-400"
    >
      <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label ?? term.term[lang]}</span>
    </button>
  );
}
