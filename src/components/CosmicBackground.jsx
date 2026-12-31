import { useMemo } from 'react';

function seededRandom(seed) {
  let x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export default function CosmicBackground({ dense = false }) {
  const stars = useMemo(() => {
    const count = dense ? 140 : 95;
    return Array.from({ length: count }, (_, i) => {
      const size = seededRandom(i * 3.1) > 0.85 ? 2.5 : seededRandom(i * 1.7) > 0.5 ? 1.7 : 1.1;
      const tint =
        i % 9 === 0 ? '#38BDF8' : i % 13 === 0 ? '#C4B5FD' : i % 17 === 0 ? '#FDE68A' : '#F8FAFC';
      return {
        id: i,
        top: `${seededRandom(i * 11.3) * 100}%`,
        left: `${seededRandom(i * 7.9) * 100}%`,
        size,
        tint,
        duration: `${3 + seededRandom(i * 2.3) * 5}s`,
        delay: `${seededRandom(i * 5.7) * 5}s`,
      };
    });
  }, [dense]);

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        top: `${10 + seededRandom(i * 19.1) * 80}%`,
        left: `${seededRandom(i * 13.7) * 100}%`,
        size: 2 + seededRandom(i * 4.3) * 3,
        duration: `${6 + seededRandom(i * 6.1) * 6}s`,
        delay: `${seededRandom(i * 8.9) * 4}s`,
        color: i % 2 === 0 ? 'rgba(56,189,248,0.45)' : 'rgba(139,92,246,0.45)',
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Ambient nebula radial glows */}
      <div
        className="animate-pulse-glow absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #1E3A8A 0%, transparent 70%)' }}
      />
      <div
        className="animate-pulse-glow absolute top-1/3 -right-40 h-[560px] w-[560px] rounded-full opacity-25 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, #8B5CF6 0%, transparent 70%)',
          animationDelay: '2.5s',
        }}
      />
      <div
        className="animate-drift absolute -bottom-48 left-1/3 h-[500px] w-[500px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)' }}
      />

      {/* Twinkling starfield */}
      <div className="absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="animate-twinkle absolute rounded-full"
            style={{
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.tint,
              boxShadow: s.size > 2 ? `0 0 8px ${s.tint}` : 'none',
              '--duration': s.duration,
              '--delay': s.delay,
            }}
          />
        ))}
      </div>

      {/* Floating cosmic particles */}
      <div className="absolute inset-0">
        {particles.map((p) => (
          <span
            key={p.id}
            className="animate-float-particle absolute rounded-full blur-[1px]"
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              '--duration': p.duration,
              '--delay': p.delay,
            }}
          />
        ))}
      </div>

      {/* Shooting stars */}
      {[
        { top: '14%', left: '82%', duration: '11s', delay: '1.5s' },
        { top: '38%', left: '95%', duration: '15s', delay: '6s' },
        { top: '8%', left: '54%', duration: '13s', delay: '9s' },
      ].map((st, idx) => (
        <span
          key={idx}
          className="animate-shooting-star absolute h-[2px] w-28 rounded-full opacity-0"
          style={{
            top: st.top,
            left: st.left,
            background: 'linear-gradient(90deg, rgba(248,250,252,0.95), rgba(56,189,248,0.5), transparent)',
            boxShadow: '0 0 10px rgba(0,212,255,0.65)',
            '--duration': st.duration,
            '--delay': st.delay,
          }}
        />
      ))}
    </div>
  );
}
