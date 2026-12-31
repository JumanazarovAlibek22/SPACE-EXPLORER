import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Sparkles, ChevronDown, Rocket, Orbit, Telescope } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import PlanetCard from '../components/PlanetCard';
import ErrorBoundary from '../components/ErrorBoundary';
import HeroEarthScene from '../three/HeroEarthScene';
import { PLANETS } from '../data/planets';
import { MISSIONS } from '../data/missions';
import { DISCOVERIES } from '../data/discoveries';

export default function HomePage() {
  return (
    <PageTransition>
      {/* FULL-SCREEN HERO SECTION */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-18">
        {/* Background 3D Earth Canvas */}
        <div className="absolute inset-0 z-0 opacity-95">
          <ErrorBoundary fallback={null}>
            <HeroEarthScene />
          </ErrorBoundary>
        </div>

        {/* Left vignette so typography is razor-sharp */}
        <div
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'linear-gradient(90deg, rgba(3,4,11,0.92) 0%, rgba(3,4,11,0.68) 42%, rgba(3,4,11,0.18) 72%, rgba(3,4,11,0.35) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32"
          style={{
            background: 'linear-gradient(to top, #03040B 0%, transparent 100%)',
          }}
        />

        {/* Hero Left Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/35 bg-[#10182A]/70 px-4 py-1.5 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#00D4FF] shadow-[0_0_10px_#00D4FF]" />
              <span className="font-display text-[11px] font-semibold tracking-[0.24em] text-[#38BDF8] uppercase">
                THE UNIVERSE IS WAITING
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-4xl font-black leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-[64px]"
            >
              EXPLORE THE
              <br />
              <span className="neon-text-gradient">UNKNOWN UNIVERSE</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg"
            >
              Discover distant planets, explore mysterious galaxies, and experience the wonders of space.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/solar-system"
                className="cyan-glow-btn inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[#03040B] uppercase sm:text-sm"
              >
                <Compass className="h-4 w-4" />
                START EXPLORING
              </Link>

              <Link
                to="/discover"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#38BDF8]/40 bg-[#10182A]/60 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F8FAFC] uppercase backdrop-blur-md transition-all hover:border-[#00D4FF] hover:bg-[#38BDF8]/15 hover:shadow-[0_0_24px_rgba(0,212,255,0.2)] sm:text-sm"
              >
                DISCOVER MORE
                <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7 sm:gap-8"
            >
              <div>
                <p className="font-display text-2xl font-bold text-[#00D4FF] sm:text-3xl">150+</p>
                <p className="mt-1 text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                  Discoveries
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">8</p>
                <p className="mt-1 text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                  Planets
                </p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#8B5CF6] sm:text-3xl">∞</p>
                <p className="mt-1 text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                  Infinite Possibilities
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#featured-worlds"
          aria-label="Scroll to explore more"
          className="animate-scroll-bounce absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-semibold tracking-[0.22em] text-[#94A3B8] uppercase hover:text-[#00D4FF]"
        >
          <span>Scroll</span>
          <ChevronDown className="h-4 w-4 text-[#38BDF8]" />
        </a>
      </section>

      {/* FEATURED PLANETS PREVIEW */}
      <section id="featured-worlds" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#38BDF8] uppercase">
              <Orbit className="h-3.5 w-3.5" /> Our Neighborhood
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
              Featured Worlds
            </h2>
          </div>
          <Link
            to="/planets"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#00D4FF] hover:underline"
          >
            View All 8 Planets <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANETS.slice(2, 6).map((planet, idx) => (
            <PlanetCard key={planet.id} planet={planet} index={idx} />
          ))}
        </div>
      </section>

      {/* 3D SOLAR SYSTEM SPOTLIGHT BANNER */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="glass-card relative overflow-hidden border-[#38BDF8]/30 p-8 sm:p-12">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-[90px]"
              style={{ background: 'radial-gradient(circle, #00D4FF 0%, #8B5CF6 60%, transparent 100%)' }}
            />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#00D4FF]/35 bg-[#00D4FF]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#00D4FF] uppercase">
                  <Sparkles className="h-3.5 w-3.5" /> Interactive 3D Experience
                </span>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#F8FAFC] sm:text-4xl">
                  Command Our Live 3D Solar System
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                  Orbit around the glowing Sun, zoom into Saturn’s icy rings, inspect Earth’s drifting clouds,
                  pause time, and click any planet for scientifically grounded telemetry.
                </p>
              </div>
              <Link
                to="/solar-system"
                className="cyan-glow-btn shrink-0 inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-xs font-bold tracking-[0.16em] text-[#03040B] uppercase sm:text-sm"
              >
                Launch 3D Explorer <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* MISSIONS & DISCOVERIES DUAL GRID */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <ScrollReveal>
            <div className="glass-card glass-card-hover flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/15 text-[#00D4FF]">
                  <Rocket className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                  Space Missions
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Trace humanity’s greatest journeys—from Apollo’s lunar footsteps to Voyager, the James Webb
                  Space Telescope, and the upcoming Artemis expeditions.
                </p>
                <div className="mt-5 space-y-2.5">
                  {MISSIONS.slice(0, 3).map((m) => (
                    <div key={m.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080D1B]/60 px-4 py-2.5 text-sm">
                      <span className="font-medium text-[#F8FAFC]">{m.name}</span>
                      <span className="text-xs text-[#38BDF8]">{m.status}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Link
                to="/missions"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#00D4FF] hover:underline"
              >
                Explore All Missions <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="glass-card glass-card-hover flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C4B5FD]">
                  <Telescope className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-[#F8FAFC]">
                  Cosmic Discoveries & Quiz
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Decode black holes, exoplanets, dark matter, and supernovas—then test your mastery in our
                  interactive 15-question Space Quiz.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {DISCOVERIES.map((d) => (
                    <span
                      key={d.id}
                      className="rounded-full border border-white/15 bg-[#080D1B]/70 px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1]"
                    >
                      {d.title}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Link
                  to="/discover"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#C4B5FD] hover:underline"
                >
                  Open Discoveries <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/discover#quiz"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D4FF] hover:underline"
                >
                  Take the 15-Question Quiz <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
