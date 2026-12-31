import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CheckCircle2, Building2 } from 'lucide-react';

const STATUS_STYLE = {
  Historical: 'border-[#94A3B8]/40 bg-[#94A3B8]/15 text-[#CBD5E1]',
  Ongoing: 'border-[#00D4FF]/40 bg-[#00D4FF]/15 text-[#00D4FF]',
  Planned: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]',
};

export default function MissionModal({ mission, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (mission) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mission, onClose]);

  return (
    <AnimatePresence>
      {mission && (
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
            className="glass-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border-[#38BDF8]/30 shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close mission details"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#03040B]/70 text-[#F8FAFC] backdrop-blur-md hover:border-[#00D4FF] hover:text-[#00D4FF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative h-60 w-full overflow-hidden bg-[#03040B]">
              <img src={mission.image} alt={mission.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10182A] via-[#10182A]/30 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${
                    STATUS_STYLE[mission.status] || STATUS_STYLE.Ongoing
                  }`}
                >
                  {mission.status}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                  {mission.name}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap gap-4 text-xs text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-[#38BDF8]" />
                  {mission.launchDate}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-[#8B5CF6]" />
                  {mission.agency}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                {mission.details}
              </p>

              <div className="mt-6 rounded-2xl border border-white/10 bg-[#080D1B]/70 p-5">
                <h3 className="font-heading text-xs font-semibold tracking-[0.16em] text-[#38BDF8] uppercase">
                  Key Highlights
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {mission.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D4FF]" />
                      <span>{item}</span>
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
