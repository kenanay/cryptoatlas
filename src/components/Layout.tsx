import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Shield,
  Menu,
  X,
  Globe,
  Search,
  Sun,
  Moon,
  AlertTriangle,
  BookOpen,
  GraduationCap,
  Clock,
  Calculator,
  Code2,
  FlaskConical,
  Cpu,
  Blocks,
  Bot,
  FileCheck2,
  BookMarked,
  Sparkles,
} from 'lucide-react';
import type { Lang } from '../types/crypto';
import { UI_TEXT, t } from '../i18n/translations';
import { GlossaryDrawer } from './GlossaryDrawer';
import { CommandSearchModal } from './CommandSearchModal';

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer
      lang={lang}
      data-testid="cryptoatlas-footer"
      className="mt-16 border-t border-slate-800/90 bg-slate-950/90 py-8 text-sm text-slate-400"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2 font-semibold text-slate-200">
            <Shield className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>CryptoAtlas</span>
            <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[11px] text-emerald-300">
              v1.0 • TR / EN
            </span>
          </div>
          <p className="text-xs text-amber-300/90">{t(UI_TEXT.disclaimer, lang)}</p>
        </div>

        <div className="flex flex-col items-center gap-1 sm:items-end">
          <p className="font-semibold text-emerald-300">{t(UI_TEXT.developer, lang)}</p>
          <p className="text-xs text-slate-500">
            {lang === 'tr'
              ? 'Açık Kaynak Kriptoloji Eğitim & Simülasyon Laboratuvarı'
              : 'Open-Source Cryptology Education & Simulation Laboratory'}
          </p>
        </div>
      </div>
    </footer>
  );
}

interface LayoutProps {
  lang: Lang;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  { key: 'academy', path: '', icon: BookOpen },
  { key: 'lessons', path: 'lessons', icon: GraduationCap },
  { key: 'timeline', path: 'timeline', icon: Clock },
  { key: 'math', path: 'math', icon: Calculator },
  { key: 'algorithms', path: 'algorithms', icon: Code2 },
  { key: 'lab', path: 'lab', icon: FlaskConical },
  { key: 'hardware', path: 'hardware', icon: Cpu },
  { key: 'blockchain', path: 'blockchain', icon: Blocks },
  { key: 'ai', path: 'ai', icon: Bot },
  { key: 'standards', path: 'standards', icon: FileCheck2 },
  { key: 'glossary', path: 'glossary', icon: BookMarked },
  { key: 'futures', path: 'futures', icon: Sparkles },
] as const;

export function Layout({ lang, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle('light-theme', lightMode);
  }, [lightMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleLanguage = () => {
    const nextLang: Lang = lang === 'tr' ? 'en' : 'tr';
    const stripped = location.pathname.replace(/^\/(tr|en)/, '');
    navigate(`/${nextLang}${stripped}`);
  };

  return (
    <div lang={lang} className="flex min-h-screen flex-col bg-slate-950 bg-crypto-grid text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-slate-950"
      >
        {lang === 'tr' ? 'Ana içeriğe atla' : 'Skip to main content'}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to={`/${lang}`} className="flex items-center gap-2.5 focus:outline-none">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-emerald-400 shadow-lg shadow-emerald-500/10">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold tracking-tight text-white">CryptoAtlas</span>
                <span className="hidden rounded border border-cyan-500/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 sm:inline">
                  LAB
                </span>
              </div>
              <div className="hidden text-[11px] text-slate-400 md:block">
                {t(UI_TEXT.subtitle, lang)}
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              aria-label={lang === 'tr' ? 'Hızlı arama aç' : 'Open quick search'}
            >
              <Search className="h-3.5 w-3.5 text-cyan-400" />
              <span className="hidden sm:inline">{lang === 'tr' ? 'Ara' : 'Search'}</span>
              <kbd className="hidden rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400 md:inline">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setLightMode((v) => !v)}
              className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:border-amber-400 hover:text-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-400"
              aria-label={lang === 'tr' ? 'Koyu / Aydınlık tema değiştir' : 'Toggle Dark / Light theme'}
              title={lang === 'tr' ? 'Koyu / Sınıf Aydınlık Tema' : 'Dark / Classroom Light Theme'}
            >
              {lightMode ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-emerald-400 hover:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              aria-label="Switch language"
            >
              <Globe className="h-3.5 w-3.5 text-emerald-400" />
              <span>{lang === 'tr' ? 'TR → EN' : 'EN → TR'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg border border-slate-700 bg-slate-900 p-2 text-slate-300 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden border-t border-slate-800/60 bg-slate-950/70 lg:block">
          <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 py-1.5 sm:px-6 lg:px-8">
            {NAV_ITEMS.map(({ key, path, icon: Icon }) => {
              const to = path ? `/${lang}/${path}` : `/${lang}`;
              return (
                <NavLink
                  key={key}
                  to={to}
                  end={path === ''}
                  className={({ isActive }) =>
                    `inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                      isActive
                        ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-inset ring-emerald-500/40'
                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                    }`
                  }
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_TEXT.nav[key], lang)}</span>
                </NavLink>
              );
            })}
          </div>
        </nav>

        {/* Mobile Nav */}
        {mobileOpen && (
          <nav aria-label="Mobile" className="border-t border-slate-800 bg-slate-900 p-3 lg:hidden">
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {NAV_ITEMS.map(({ key, path, icon: Icon }) => {
                const to = path ? `/${lang}/${path}` : `/${lang}`;
                return (
                  <NavLink
                    key={key}
                    to={to}
                    end={path === ''}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium ${
                        isActive
                          ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                          : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{t(UI_TEXT.nav[key], lang)}</span>
                  </NavLink>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Educational Banner */}
      <div className="border-b border-amber-500/20 bg-amber-500/5">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 text-[11px] text-amber-200/90 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
            <span>{t(UI_TEXT.common.educationalWarning, lang)}</span>
          </div>
          <span className="hidden font-mono text-slate-400 sm:inline">{t(UI_TEXT.developer, lang)}</span>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>

      <Footer lang={lang} />
      <GlossaryDrawer lang={lang} />
      <CommandSearchModal lang={lang} open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
