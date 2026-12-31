import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Camera } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#03040B]/92 p-4 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border-[#38BDF8]/30 shadow-[0_30px_100px_rgba(0,0,0,0.85)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image viewer"
              className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#03040B]/75 text-white backdrop-blur-md transition-colors hover:border-[#00D4FF] hover:text-[#00D4FF] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex max-h-[65vh] items-center justify-center bg-[#03040B]">
              <img
                src={item.image}
                alt={item.title}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>

            <div className="border-t border-white/10 bg-[#080D1B]/90 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-[#F8FAFC] sm:text-xl">
                  {item.title}
                </h2>
                <span className="rounded-full border border-[#38BDF8]/35 bg-[#38BDF8]/15 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#00D4FF] uppercase">
                  {item.category}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">{item.description}</p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                <Camera className="h-3.5 w-3.5" /> Credit: {item.credit}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
