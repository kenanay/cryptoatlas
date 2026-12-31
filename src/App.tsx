import { lazy, Suspense } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useLangFromPath } from './context/AppContext';
import { Layout } from './components/Layout';

const AcademyPage = lazy(() => import('./pages/AcademyPage').then((m) => ({ default: m.AcademyPage })));
const LessonsPage = lazy(() => import('./pages/LessonsPage').then((m) => ({ default: m.LessonsPage })));
const TimelinePage = lazy(() => import('./pages/TimelinePage').then((m) => ({ default: m.TimelinePage })));
const MathLabPage = lazy(() => import('./pages/MathLabPage').then((m) => ({ default: m.MathLabPage })));
const AlgorithmsPage = lazy(() => import('./pages/AlgorithmsPage').then((m) => ({ default: m.AlgorithmsPage })));
const SimulationLabPage = lazy(() => import('./pages/SimulationLabPage').then((m) => ({ default: m.SimulationLabPage })));
const HardwarePage = lazy(() => import('./pages/HardwarePage').then((m) => ({ default: m.HardwarePage })));
const BlockchainPage = lazy(() => import('./pages/BlockchainPage').then((m) => ({ default: m.BlockchainPage })));
const AiSecurityPage = lazy(() => import('./pages/AiSecurityPage').then((m) => ({ default: m.AiSecurityPage })));
const StandardsPage = lazy(() => import('./pages/StandardsPage').then((m) => ({ default: m.StandardsPage })));
const GlossaryPage = lazy(() => import('./pages/GlossaryPage').then((m) => ({ default: m.GlossaryPage })));
const FuturesPhilosophyPage = lazy(() =>
  import('./pages/FuturesPhilosophyPage').then((m) => ({ default: m.FuturesPhilosophyPage }))
);
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function PageLoader() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const lang = useLangFromPath(location.pathname);

  return (
    <Layout lang={lang}>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Navigate to="/tr" replace />} />

          {/* Turkish Routes */}
          <Route path="/tr" element={<AcademyPage lang="tr" />} />
          <Route path="/tr/lessons" element={<LessonsPage lang="tr" />} />
          <Route path="/tr/timeline" element={<TimelinePage lang="tr" />} />
          <Route path="/tr/math" element={<MathLabPage lang="tr" />} />
          <Route path="/tr/algorithms" element={<AlgorithmsPage lang="tr" />} />
          <Route path="/tr/lab" element={<SimulationLabPage lang="tr" />} />
          <Route path="/tr/hardware" element={<HardwarePage lang="tr" />} />
          <Route path="/tr/blockchain" element={<BlockchainPage lang="tr" />} />
          <Route path="/tr/ai" element={<AiSecurityPage lang="tr" />} />
          <Route path="/tr/standards" element={<StandardsPage lang="tr" />} />
          <Route path="/tr/glossary" element={<GlossaryPage lang="tr" />} />
          <Route path="/tr/futures" element={<FuturesPhilosophyPage lang="tr" />} />

          {/* English Routes */}
          <Route path="/en" element={<AcademyPage lang="en" />} />
          <Route path="/en/lessons" element={<LessonsPage lang="en" />} />
          <Route path="/en/timeline" element={<TimelinePage lang="en" />} />
          <Route path="/en/math" element={<MathLabPage lang="en" />} />
          <Route path="/en/algorithms" element={<AlgorithmsPage lang="en" />} />
          <Route path="/en/lab" element={<SimulationLabPage lang="en" />} />
          <Route path="/en/hardware" element={<HardwarePage lang="en" />} />
          <Route path="/en/blockchain" element={<BlockchainPage lang="en" />} />
          <Route path="/en/ai" element={<AiSecurityPage lang="en" />} />
          <Route path="/en/standards" element={<StandardsPage lang="en" />} />
          <Route path="/en/glossary" element={<GlossaryPage lang="en" />} />
          <Route path="/en/futures" element={<FuturesPhilosophyPage lang="en" />} />

          {/* 404 Fallback — still wrapped in Layout with mandatory Footer */}
          <Route path="*" element={<NotFoundPage lang={lang} />} />
        </Routes>
      </Suspense>
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AppProvider>
  );
}
