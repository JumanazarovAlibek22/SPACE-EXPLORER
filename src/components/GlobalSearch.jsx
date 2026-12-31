import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Orbit, Rocket, Sparkles, Image as ImageIcon, ArrowRight } from 'lucide-react';
import { PLANETS } from '../data/planets';
import { MISSIONS } from '../data/missions';
import { DISCOVERIES } from '../data/discoveries';
import { GALLERY_ITEMS } from '../data/gallery';

const TYPE_META = {
  Planet: { icon: Orbit, color: 'text-[#38BDF8] bg-[#38BDF8]/15 border-[#38BDF8]/30' },
  Mission: { icon: Rocket, color: 'text-[#00D4FF] bg-[#00D4FF]/15 border-[#00D4FF]/30' },
  Discovery: { icon: Sparkles, color: 'text-[#8B5CF6] bg-[#8B5CF6]/15 border-[#8B5CF6]/30' },
  Gallery: { icon: ImageIcon, color: 'text-[#F59E0B] bg-[#F59E0B]/15 border-[#F59E0B]/30' },
};

export default function GlobalSearch({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const allItems = useMemo(() => {
    const planets = PLANETS.map((p) => ({
      id: `p-${p.id}`,
      title: p.name,
      subtitle: `${p.type} • ${p.distanceFromSun}`,
      type: 'Planet',
      to: `/planets/${p.id}`,
      keywords: `${p.name} ${p.subtitle} ${p.type} ${p.shortDescription}`,
    }));
    const missions = MISSIONS.map((m) => ({
      id: `m-${m.id}`,
      title: m.name,
      subtitle: `${m.status} • ${m.agency}`,
      type: 'Mission',
      to: `/missions?open=${m.id}`,
      keywords: `${m.name} ${m.agency} ${m.status} ${m.shortDescription}`,
    }));
    const discoveries = DISCOVERIES.map((d) => ({
      id: `d-${d.id}`,
      title: d.title,
      subtitle: d.category,
      type: 'Discovery',
      to: `/discover?topic=${d.id}`,
      keywords: `${d.title} ${d.category} ${d.tagline} ${d.summary}`,
    }));
    const gallery = GALLERY_ITEMS.filter((g) => g.category === 'Galaxies' || g.category === 'Nebulas').map(
      (g) => ({
        id: `g-${g.id}`,
        title: g.title,
        subtitle: `${g.category} • ${g.credit}`,
        type: 'Gallery',
        to: `/gallery?category=${encodeURIComponent(g.category)}`,
        keywords: `${g.title} ${g.category} ${g.description}`,
      })
    );
    return [...planets, ...missions, ...discoveries, ...gallery];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems.filter((item) => item.keywords.toLowerCase().includes(q)).slice(0, 12);
  }, [query, allItems]);

  const handleSelect = (item) => {
    onClose();
    navigate(item.to);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#03040B]/80 px-4 pt-20 backdrop-blur-md sm:pt-28"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card w-full max-w-2xl overflow-hidden border-[#38BDF8]/30 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-5 w-5 text-[#38BDF8]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search planets, missions, galaxies, discoveries..."
                className="w-full bg-transparent text-base text-[#F8FAFC] placeholder-[#64748B] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-[#94A3B8] hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3">
              <div className="mb-2 px-2 text-[11px] font-semibold tracking-[0.16em] text-[#64748B] uppercase">
                {query.trim() ? `Results (${results.length})` : 'Suggested Explorations'}
              </div>

              {results.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#94A3B8]">
                  No cosmic objects matched <span className="text-[#F8FAFC]">"{query}"</span>. Try searching for
                  "Saturn", "James Webb", "Black Holes", or "Andromeda".
                </div>
              ) : (
                <div className="space-y-1">
                  {results.map((item) => {
                    const meta = TYPE_META[item.type] || TYPE_META.Planet;
                    const Icon = meta.icon;
                    return (
                      <motion.button
                        key={item.id}
                        type="button"
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        onClick={() => handleSelect(item)}
                        className="group flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-colors hover:bg-[#38BDF8]/10 cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${meta.color}`}>
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[#F8FAFC] group-hover:text-[#00D4FF] transition-colors">
                              {item.title}
                            </p>
                            <p className="truncate text-xs text-[#94A3B8]">{item.subtitle}</p>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <span className="hidden rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-medium tracking-wider text-[#94A3B8] uppercase sm:inline">
                            {item.type}
                          </span>
                          <ArrowRight className="h-4 w-4 text-[#64748B] transition-transform group-hover:translate-x-1 group-hover:text-[#00D4FF]" />
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
