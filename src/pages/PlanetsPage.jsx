import { useState } from 'react';
import { motion } from 'framer-motion';
import { Orbit } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PlanetCard from '../components/PlanetCard';
import { PLANETS } from '../data/planets';

const FILTERS = ['All', 'Terrestrial Planet', 'Gas Giant', 'Ice Giant'];

export default function PlanetsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered =
    activeFilter === 'All' ? PLANETS : PLANETS.filter((p) => p.type === activeFilter);

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#10182A]/70 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#38BDF8] uppercase">
            <Orbit className="h-3.5 w-3.5" /> Planetary Catalog
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-5xl">
            Planets of Our Solar System
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            From scorched Mercury to supersonic Neptune, select any world to explore its 3D model,
            atmosphere, physical data, and remarkable scientific facts.
          </p>
        </motion.div>

        {/* Filter Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActiveFilter(f)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                activeFilter === f
                  ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#00D4FF] shadow-[0_0_16px_rgba(0,212,255,0.25)]'
                  : 'border-white/15 bg-[#10182A]/60 text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-white'
              }`}
            >
              {f === 'All' ? 'All Worlds (8)' : f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((planet, idx) => (
            <PlanetCard key={planet.id} planet={planet} index={idx} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}
