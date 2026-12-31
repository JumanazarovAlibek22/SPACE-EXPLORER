import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sun, Moon, Menu, X, Compass } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/solar-system', label: 'Solar System' },
  { to: '/planets', label: 'Planets' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/missions', label: 'Missions' },
  { to: '/discover', label: 'Discover' },
];

export default function Header({ onOpenSearch, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#38BDF8]/20 bg-[#03040B]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-white/10 bg-[#03040B]/50 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Animated Planet Icon */}
        <Link to="/" className="group flex items-center gap-3 focus:outline-none">
          <div className="relative flex h-9 w-9 items-center justify-center">
            <div className="h-5 w-5 rounded-full bg-gradient-to-tr from-[#38BDF8] via-[#00D4FF] to-[#8B5CF6] shadow-[0_0_16px_rgba(0,212,255,0.65)] transition-transform duration-300 group-hover:scale-110" />
            <div className="animate-orbit-spin absolute inset-0 rounded-full border border-[#38BDF8]/45 border-t-[#00D4FF]">
              <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#00D4FF] shadow-[0_0_8px_#00D4FF]" />
            </div>
          </div>
          <span className="font-display text-sm font-bold tracking-[0.2em] text-[#F8FAFC] sm:text-base">
            SPACE <span className="text-[#38BDF8]">EXPLORER</span>
          </span>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                  isActive
                    ? 'text-[#00D4FF]'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-white/5'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute right-2.5 bottom-0 left-2.5 h-[2px] rounded-full bg-gradient-to-r from-[#38BDF8] via-[#00D4FF] to-[#8B5CF6] shadow-[0_0_10px_#00D4FF]"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right: Search, Theme Toggle, Explore Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global search"
            title="Search (Ctrl+K)"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#10182A]/70 text-[#94A3B8] transition-all hover:border-[#38BDF8]/50 hover:text-[#00D4FF] hover:shadow-[0_0_14px_rgba(0,212,255,0.2)] cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle cosmic theme"
            title={theme === 'dark' ? 'Switch to Nebula Light Accent' : 'Switch to Deep Void Dark'}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#10182A]/70 text-[#94A3B8] transition-all hover:border-[#8B5CF6]/50 hover:text-[#C4B5FD] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => navigate('/solar-system')}
            className="cyan-glow-btn hidden items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold tracking-wider text-[#03040B] uppercase sm:inline-flex cursor-pointer"
          >
            <Compass className="h-3.5 w-3.5" />
            Explore
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#10182A]/70 text-[#F8FAFC] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#080D1B]/95 backdrop-blur-2xl lg:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#38BDF8]/15 text-[#00D4FF] border border-[#38BDF8]/30'
                        : 'text-[#CBD5E1] hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate('/solar-system');
                }}
                className="cyan-glow-btn mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold tracking-wider text-[#03040B] uppercase cursor-pointer"
              >
                <Compass className="h-4 w-4" />
                Explore 3D Solar System
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
