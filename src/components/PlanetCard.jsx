import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function PlanetCard({ planet, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.36), ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        to={`/planets/${planet.id}`}
        className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden"
      >
        {/* Planet Image with Zoom Hover */}
        <div className="relative h-52 overflow-hidden bg-[#03040B]">
          <img
            src={planet.image}
            alt={planet.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10182A] via-transparent to-transparent opacity-90" />
          <span
            className="absolute top-3 right-3 rounded-full border border-white/15 bg-[#03040B]/70 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F8FAFC] uppercase backdrop-blur-md"
          >
            {planet.type}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold tracking-wide text-[#F8FAFC] group-hover:text-[#00D4FF] transition-colors">
              {planet.name}
            </h3>
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: planet.accentColor, boxShadow: `0 0 12px ${planet.glowColor}` }}
            />
          </div>
          <p className="mt-1 text-xs font-medium text-[#38BDF8]">{planet.distanceFromSun}</p>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#94A3B8]">
            {planet.shortDescription}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold tracking-wider text-[#F8FAFC] uppercase">
            <span className="group-hover:text-[#00D4FF] transition-colors">View Details</span>
            <ArrowRight className="h-4 w-4 text-[#38BDF8] transition-transform duration-300 group-hover:translate-x-1.5" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
