import { Link } from 'react-router-dom';
import { Orbit, Rocket, Sparkles, Compass } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#080D1B]/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-[#38BDF8] to-[#8B5CF6] shadow-[0_0_16px_rgba(56,189,248,0.45)]">
                <Orbit className="h-4 w-4 text-[#03040B]" />
              </div>
              <span className="font-display text-sm font-bold tracking-[0.2em] text-[#F8FAFC]">
                SPACE <span className="text-[#38BDF8]">EXPLORER</span>
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#94A3B8]">
              An interactive 3D space exploration platform built with React Three Fiber, Framer Motion,
              and public-domain NASA imagery. Designed to spark curiosity across the cosmos.
            </p>
            <p className="mt-3 text-xs text-[#64748B]">
              Imagery courtesy of NASA / JPL-Caltech / ESA / STScI. 3D planetary sizes and orbital distances are scaled for visual clarity.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link to="/solar-system" className="inline-flex items-center gap-2 hover:text-[#00D4FF] transition-colors">
                  <Compass className="h-3.5 w-3.5" /> 3D Solar System
                </Link>
              </li>
              <li>
                <Link to="/planets" className="inline-flex items-center gap-2 hover:text-[#00D4FF] transition-colors">
                  <Orbit className="h-3.5 w-3.5" /> Planets Catalog
                </Link>
              </li>
              <li>
                <Link to="/missions" className="inline-flex items-center gap-2 hover:text-[#00D4FF] transition-colors">
                  <Rocket className="h-3.5 w-3.5" /> Space Missions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-xs font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase">
              Discover
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <Link to="/gallery" className="hover:text-[#00D4FF] transition-colors">
                  Space Gallery
                </Link>
              </li>
              <li>
                <Link to="/discover" className="inline-flex items-center gap-2 hover:text-[#00D4FF] transition-colors">
                  <Sparkles className="h-3.5 w-3.5" /> Cosmic Discoveries
                </Link>
              </li>
              <li>
                <Link to="/discover#quiz" className="hover:text-[#00D4FF] transition-colors">
                  Interactive Space Quiz
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#64748B] sm:flex-row">
          <span>© {new Date().getFullYear()} Space Explorer. Built for cosmic discovery.</span>
          <span className="font-mono tracking-wider text-[#38BDF8]/80">TRANSMISSION ACTIVE • 1.0 AU</span>
        </div>
      </div>
    </footer>
  );
}
