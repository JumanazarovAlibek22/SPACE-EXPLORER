import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Tag,
  X,
  ArrowRight,
  Info,
} from 'lucide-react';
import { PLANETS, SUN_DATA } from '../data/planets';
import PageTransition from '../components/PageTransition';
import ErrorBoundary from '../components/ErrorBoundary';
import SolarSystemScene from '../three/SolarSystemScene';

export default function SolarSystemPage() {
  const [paused, setPaused] = useState(false);
  const [showLabels, setShowLabels] = useState(true);
  const [selectedBody, setSelectedBody] = useState(null);
  const sceneRef = useRef(null);

  return (
    <PageTransition>
      <div className="relative h-screen w-full overflow-hidden bg-[#03040B] pt-18">
        {/* 3D Canvas */}
        <div className="absolute inset-0">
          <ErrorBoundary>
            <SolarSystemScene
              ref={sceneRef}
              paused={paused}
              showLabels={showLabels}
              selectedBody={selectedBody}
              onSelectBody={setSelectedBody}
            />
          </ErrorBoundary>
        </div>

        {/* Top-Left HUD Title & Disclaimer */}
        <div className="pointer-events-none fixed top-22 left-4 z-20 max-w-xs sm:left-6">
          <div className="glass-card pointer-events-auto border-[#38BDF8]/25 px-4 py-3">
            <h1 className="font-display text-sm font-bold tracking-[0.16em] text-[#F8FAFC] uppercase sm:text-base">
              3D Solar System
            </h1>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#94A3B8]">
              <Info className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
              Visual sizes & distances are not physically to scale.
            </p>
          </div>

          {/* Quick Select Pills */}
          <div className="pointer-events-auto mt-3 hidden flex-wrap gap-1.5 md:flex">
            <button
              type="button"
              onClick={() => setSelectedBody(SUN_DATA)}
              className={`rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md transition-all cursor-pointer ${
                selectedBody?.id === 'sun'
                  ? 'border-[#F59E0B] bg-[#F59E0B]/25 text-[#FDE68A]'
                  : 'border-white/15 bg-[#080D1B]/75 text-[#CBD5E1] hover:border-[#F59E0B]/60'
              }`}
            >
              Sun
            </button>
            {PLANETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSelectedBody(p)}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium backdrop-blur-md transition-all cursor-pointer ${
                  selectedBody?.id === p.id
                    ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#00D4FF]'
                    : 'border-white/15 bg-[#080D1B]/75 text-[#CBD5E1] hover:border-[#38BDF8]/60'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Control Panel */}
        <div className="fixed bottom-5 left-1/2 z-20 -translate-x-1/2">
          <div className="glass-card flex items-center gap-1.5 border-[#38BDF8]/30 px-2.5 py-2 sm:gap-2 sm:px-3.5">
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-xl bg-[#38BDF8]/15 px-3 py-2 text-xs font-semibold text-[#00D4FF] transition-colors hover:bg-[#38BDF8]/25 cursor-pointer"
              title={paused ? 'Resume animation' : 'Pause animation'}
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              <span className="hidden sm:inline">{paused ? 'Resume' : 'Pause'}</span>
            </button>

            <div className="h-5 w-px bg-white/15" />

            <button
              type="button"
              onClick={() => sceneRef.current?.zoomIn()}
              aria-label="Zoom in"
              title="Zoom in"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-[#00D4FF] cursor-pointer"
            >
              <ZoomIn className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => sceneRef.current?.zoomOut()}
              aria-label="Zoom out"
              title="Zoom out"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-[#00D4FF] cursor-pointer"
            >
              <ZoomOut className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setSelectedBody(null);
                sceneRef.current?.resetCamera();
              }}
              aria-label="Reset camera"
              title="Reset camera"
              className="flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Reset</span>
            </button>

            <div className="h-5 w-px bg-white/15" />

            <button
              type="button"
              onClick={() => setShowLabels((prev) => !prev)}
              aria-label="Toggle planet labels"
              title="Toggle labels"
              className={`flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                showLabels
                  ? 'bg-[#8B5CF6]/20 text-[#C4B5FD]'
                  : 'text-[#94A3B8] hover:bg-white/10 hover:text-white'
              }`}
            >
              <Tag className="h-4 w-4" />
              <span className="hidden sm:inline">Labels</span>
            </button>
          </div>
        </div>

        {/* Right Info Panel on Planet Selection */}
        <AnimatePresence>
          {selectedBody && (
            <motion.aside
              key={selectedBody.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card fixed top-22 right-4 z-30 max-h-[calc(100vh-160px)] w-[calc(100vw-32px)] max-w-sm overflow-y-auto border-[#00D4FF]/35 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.7)] sm:right-6"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-[#38BDF8] uppercase">
                    {selectedBody.type}
                  </span>
                  <h2 className="mt-0.5 font-display text-2xl font-bold text-[#F8FAFC]">
                    {selectedBody.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedBody(null)}
                  aria-label="Close panel"
                  className="rounded-lg p-1.5 text-[#94A3B8] hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-3">
                  <span className="text-[#64748B] uppercase tracking-wider text-[10px]">Diameter</span>
                  <p className="mt-1 font-semibold text-[#F8FAFC]">{selectedBody.diameter}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-3">
                  <span className="text-[#64748B] uppercase tracking-wider text-[10px]">Distance</span>
                  <p className="mt-1 font-semibold text-[#F8FAFC]">{selectedBody.distanceFromSun}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-3">
                  <span className="text-[#64748B] uppercase tracking-wider text-[10px]">Orbital Period</span>
                  <p className="mt-1 font-semibold text-[#F8FAFC]">{selectedBody.orbitalPeriod}</p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#080D1B]/75 p-3">
                  <span className="text-[#64748B] uppercase tracking-wider text-[10px]">Temperature</span>
                  <p className="mt-1 font-semibold text-[#F8FAFC]">{selectedBody.temperature}</p>
                </div>
              </div>

              <div className="mt-4">
                <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#C4B5FD] uppercase">
                  Interesting Facts
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#CBD5E1]">
                  {selectedBody.facts.map((fact, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D4FF]" />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedBody.id !== 'sun' && (
                <Link
                  to={`/planets/${selectedBody.id}`}
                  className="cyan-glow-btn mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold tracking-wider text-[#03040B] uppercase"
                >
                  Open Full Planet Page <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </PageTransition>
  );
}
