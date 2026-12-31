import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Ruler,
  Scale,
  Gauge,
  Thermometer,
  Wind,
  RotateCw,
  Clock,
  Moon,
  Sparkles,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ErrorBoundary from '../components/ErrorBoundary';
import PlanetPreviewScene from '../three/PlanetPreviewScene';
import { PLANETS } from '../data/planets';

export default function PlanetDetailPage() {
  const { id } = useParams();
  const idx = PLANETS.findIndex((p) => p.id === id);

  if (idx === -1) {
    return <Navigate to="/planets" replace />;
  }

  const planet = PLANETS[idx];
  const prevPlanet = PLANETS[(idx - 1 + PLANETS.length) % PLANETS.length];
  const nextPlanet = PLANETS[(idx + 1) % PLANETS.length];

  const specs = [
    { label: 'Diameter', value: planet.diameter, icon: Ruler },
    { label: 'Mass', value: planet.mass, icon: Scale },
    { label: 'Gravity', value: planet.gravity, icon: Gauge },
    { label: 'Temperature', value: planet.temperature, icon: Thermometer },
    { label: 'Atmosphere', value: planet.atmosphere, icon: Wind },
    { label: 'Rotation Period', value: planet.rotationPeriod, icon: RotateCw },
    { label: 'Orbital Period', value: planet.orbitalPeriod, icon: Clock },
    { label: 'Number of Moons', value: String(planet.moons), icon: Moon },
  ];

  return (
    <PageTransition>
      <div className="mx-auto max-w-7xl px-4 pt-26 pb-24 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          to="/planets"
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#94A3B8] uppercase transition-colors hover:text-[#00D4FF]"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Planets
        </Link>

        {/* Main Split Layout */}
        <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Large Interactive 3D Planet Visual */}
          <motion.div
            key={`visual-${planet.id}`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative h-[360px] overflow-hidden border-[#38BDF8]/25 sm:h-[460px] lg:sticky lg:top-24 lg:col-span-5"
          >
            <ErrorBoundary
              fallback={
                <img
                  src={planet.image}
                  alt={planet.name}
                  className="h-full w-full object-cover"
                />
              }
            >
              <PlanetPreviewScene planet={planet} />
            </ErrorBoundary>
            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-[#03040B]/70 px-3 py-1 text-[10px] tracking-wider text-[#94A3B8] uppercase backdrop-blur-md">
              Drag to rotate • Scroll to zoom
            </div>
          </motion.div>

          {/* Right: Information & Animated Spec Cards */}
          <div className="lg:col-span-7">
            <motion.div
              key={`info-${planet.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span
                className="inline-block rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase"
                style={{
                  borderColor: `${planet.accentColor}55`,
                  backgroundColor: `${planet.accentColor}1A`,
                  color: planet.accentColor,
                }}
              >
                {planet.type}
              </span>

              <h1 className="mt-4 font-display text-4xl font-black text-[#F8FAFC] sm:text-5xl">
                {planet.name}
              </h1>
              <p className="mt-1 text-base font-medium text-[#38BDF8]">{planet.subtitle}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {planet.description}
              </p>
            </motion.div>

            {/* Animated Spec Cards */}
            <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
              {specs.map((spec, i) => {
                const Icon = spec.icon;
                return (
                  <motion.div
                    key={spec.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.42, delay: i * 0.045 }}
                    className="glass-card p-4 transition-colors hover:border-[#38BDF8]/40"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-[#94A3B8] uppercase">
                      <Icon className="h-3.5 w-3.5 text-[#38BDF8]" />
                      {spec.label}
                    </div>
                    <p className="mt-2 font-heading text-base font-semibold text-[#F8FAFC]">
                      {spec.value}
                    </p>
                  </motion.div>
                );
              })}
            </div>

            {/* Key Facts */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="glass-card mt-6 border-[#8B5CF6]/25 p-6"
            >
              <h2 className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.18em] text-[#C4B5FD] uppercase">
                <Sparkles className="h-4 w-4" /> Notable Facts
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                {planet.facts.map((fact, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: planet.accentColor }}
                    />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Previous / Next Planet Navigation */}
        <div className="mt-14 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
          <Link
            to={`/planets/${prevPlanet.id}`}
            className="glass-card glass-card-hover flex items-center gap-4 p-5"
          >
            <ArrowLeft className="h-5 w-5 text-[#38BDF8]" />
            <div>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#64748B] uppercase">
                Previous Planet
              </span>
              <p className="font-display text-lg font-bold text-[#F8FAFC]">{prevPlanet.name}</p>
            </div>
          </Link>

          <Link
            to={`/planets/${nextPlanet.id}`}
            className="glass-card glass-card-hover flex items-center justify-end gap-4 p-5 text-right"
          >
            <div>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#64748B] uppercase">
                Next Planet
              </span>
              <p className="font-display text-lg font-bold text-[#F8FAFC]">{nextPlanet.name}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-[#38BDF8]" />
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
