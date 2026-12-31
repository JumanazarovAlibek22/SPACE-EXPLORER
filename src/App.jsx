import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import CosmicBackground from './components/CosmicBackground';
import GlobalSearch from './components/GlobalSearch';
import { useTheme } from './hooks/useTheme';

import HomePage from './pages/HomePage';
import SolarSystemPage from './pages/SolarSystemPage';
import PlanetsPage from './pages/PlanetsPage';
import PlanetDetailPage from './pages/PlanetDetailPage';
import GalleryPage from './pages/GalleryPage';
import MissionsPage from './pages/MissionsPage';
import DiscoverPage from './pages/DiscoverPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);

  const isFullScreen3D = location.pathname === '/solar-system';

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg-main)] text-[var(--text-main)]">
      <ScrollToTop />
      {!isFullScreen3D && <CosmicBackground />}

      <Header
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <GlobalSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/solar-system" element={<SolarSystemPage />} />
            <Route path="/planets" element={<PlanetsPage />} />
            <Route path="/planets/:id" element={<PlanetDetailPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/missions" element={<MissionsPage />} />
            <Route path="/discover" element={<DiscoverPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </AnimatePresence>
      </main>

      {!isFullScreen3D && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
