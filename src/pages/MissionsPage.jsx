import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Calendar, ArrowRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import MissionModal from '../components/MissionModal';
import { MISSIONS } from '../data/missions';

const STATUS_FILTERS = ['All', 'Historical', 'Ongoing', 'Planned'];

const STATUS_BADGE = {
  Historical: 'border-[#94A3B8]/40 bg-[#94A3B8]/15 text-[#CBD5E1]',
  Ongoing: 'border-[#00D4FF]/40 bg-[#00D4FF]/15 text-[#00D4FF]',
  Planned: 'border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C4B5FD]',
};

export default function MissionsPage() {
  const [searchParams] = useSearchParams();
  const [filter, setFilter] = useState('All');
  const [selectedMission, setSelectedMission] = useState(null);

  useEffect(() => {
    const openId = searchParams.get('open');
    if (openId) {
      const found = MISSIONS.find((m) => m.id === openId);
      if (found) setSelectedMission(found);
    }
  }, [searchParams]);

  const filtered = filter === 'All' ? MISSIONS : MISSIONS.filter((m) => m.status === filter);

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
            <Rocket className="h-3.5 w-3.5" /> Exploration Timeline
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-5xl">
            Space Missions
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#94A3B8] sm:text-base">
            From historic lunar landings to active interstellar probes and upcoming return missions
            to the Moon.
          </p>
        </motion.div>

        {/* Status Filters */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                filter === s
                  ? 'border-[#00D4FF] bg-[#00D4FF]/20 text-[#00D4FF] shadow-[0_0_16px_rgba(0,212,255,0.22)]'
                  : 'border-white/15 bg-[#10182A]/60 text-[#94A3B8] hover:border-[#38BDF8]/50 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Mission Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((mission, idx) => (
            <motion.article
              key={mission.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.3) }}
              className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden"
            >
              <div className="relative h-52 overflow-hidden bg-[#03040B]">
                <img
                  src={mission.image}
                  alt={mission.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10182A] via-transparent to-transparent" />
                <span
                  className={`absolute top-3 right-3 rounded-full border px-3 py-1 text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md ${
                    STATUS_BADGE[mission.status] || STATUS_BADGE.Ongoing
                  }`}
                >
                  {mission.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-lg font-bold text-[#F8FAFC] group-hover:text-[#00D4FF] transition-colors">
                  {mission.name}
                </h2>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#38BDF8]">
                  <Calendar className="h-3.5 w-3.5 shrink-0" />
                  <span>{mission.launchDate}</span>
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#94A3B8]">
                  {mission.shortDescription}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedMission(mission)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-4 py-2.5 text-xs font-semibold tracking-wider text-[#00D4FF] uppercase transition-all hover:bg-[#38BDF8]/20 hover:border-[#00D4FF] cursor-pointer"
                >
                  Learn More <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <MissionModal mission={selectedMission} onClose={() => setSelectedMission(null)} />
    </PageTransition>
  );
}
