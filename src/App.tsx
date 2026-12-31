import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useLangFromPath } from './context/AppContext';
import { Layout } from './components/Layout';
import { AcademyPage } from './pages/AcademyPage';
import { LessonsPage } from './pages/LessonsPage';
import { TimelinePage } from './pages/TimelinePage';
import { MathLabPage } from './pages/MathLabPage';
import { AlgorithmsPage } from './pages/AlgorithmsPage';
import { SimulationLabPage } from './pages/SimulationLabPage';
import { HardwarePage } from './pages/HardwarePage';
import { BlockchainPage } from './pages/BlockchainPage';
import { AiSecurityPage } from './pages/AiSecurityPage';
import { StandardsPage } from './pages/StandardsPage';
import { GlossaryPage } from './pages/GlossaryPage';
import { FuturesPhilosophyPage } from './pages/FuturesPhilosophyPage';
import { NotFoundPage } from './pages/NotFoundPage';

function AppRoutes() {
  const location = useLocation();
  const lang = useLangFromPath(location.pathname);

  return (
    <Layout lang={lang}>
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
