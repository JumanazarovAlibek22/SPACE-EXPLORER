import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

export default function DiscoveryModal({ topic, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (topic) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [topic, onClose]);

  return (
    <AnimatePresence>
      {topic && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#03040B]/85 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border-[#8B5CF6]/35 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close topic details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#03040B]/70 text-[#F8FAFC] backdrop-blur-md hover:border-[#00D4FF] hover:text-[#00D4FF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-56 w-full overflow-hidden bg-[#03040B]">
              <img src={topic.image} alt={topic.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10182A] via-[#10182A]/35 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#03040B]/60 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#38BDF8] uppercase backdrop-blur-md">
                  <Sparkles className="h-3 w-3" /> {topic.category}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  {topic.title}
                </h2>
              </div>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <p className="text-sm font-medium text-[#38BDF8] sm:text-base">{topic.summary}</p>
              <div className="space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
                {topic.explanation.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-[#8B5CF6]/25 bg-[#080D1B]/75 p-5">
                <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-[#C4B5FD] uppercase">
                  Essential Facts
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#CBD5E1]">
                  {topic.keyFacts.map((fact, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: topic.accent }}
                      />
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
