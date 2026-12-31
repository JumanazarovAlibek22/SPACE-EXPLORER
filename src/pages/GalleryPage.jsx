import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Image as ImageIcon, Maximize2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import LightboxModal from '../components/LightboxModal';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/gallery';

export default function GalleryPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const [category, setCategory] = useState(
    initialCategory && GALLERY_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && GALLERY_CATEGORIES.includes(paramCat)) {
      setCategory(paramCat);
    }
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GALLERY_ITEMS.filter((item) => {
      const matchCat = category === 'All' || item.category === category;
      const matchQ =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [category, query]);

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
            <ImageIcon className="h-3.5 w-3.5" /> NASA Space Archive
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-5xl">
            Space Gallery
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            Curated public-domain photography and visualizations of galaxies, nebulas, black holes,
            planets, historic missions, and astronauts.
          </p>
        </motion.div>

        {/* Search & Category Filter */}
        <div className="mt-10 flex flex-col gap-5">
          <div className="relative mx-auto w-full max-w-lg">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#38BDF8]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search gallery images..."
              className="glass-card w-full py-3 pr-4 pl-11 text-sm text-[#F8FAFC] placeholder-[#64748B] focus:border-[#00D4FF]/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                  category === cat
                    ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#00D4FF] shadow-[0_0_16px_rgba(0,212,255,0.22)]'
                    : 'border-white/15 bg-[#10182A]/60 text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Image Grid */}
        {filtered.length === 0 ? (
          <div className="glass-card mt-12 p-12 text-center text-sm text-[#94A3B8]">
            No space images matched your search. Try another keyword or choose "All".
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.28) }}
                onClick={() => setSelectedItem(item)}
                className="glass-card glass-card-hover group relative flex flex-col overflow-hidden text-left cursor-pointer"
              >
                <div className="relative h-60 w-full overflow-hidden bg-[#03040B]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#10182A] via-transparent to-transparent opacity-85" />
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#03040B]/70 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#00D4FF] uppercase backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#03040B]/75 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="font-heading text-base font-bold text-[#F8FAFC] group-hover:text-[#00D4FF] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#94A3B8]">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>

      <LightboxModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </PageTransition>
  );
}
