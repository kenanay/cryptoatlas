import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import type { Lang } from '../types/crypto';
import { UI_TEXT, t } from '../i18n/translations';

export function NotFoundPage({ lang }: { lang: Lang }) {
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-rose-500/10 text-rose-400">
        <ShieldAlert className="h-7 w-7" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold text-white">{t(UI_TEXT.common.notFoundTitle, lang)}</h1>
      <p className="mt-2 text-sm text-slate-400">{t(UI_TEXT.common.notFoundDesc, lang)}</p>
      <Link
        to={`/${lang}`}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t(UI_TEXT.common.backHome, lang)}</span>
      </Link>
    </div>
  );
}
