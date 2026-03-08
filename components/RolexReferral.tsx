
import React from 'react';

const WatchIllustration: React.FC = () => (
  <div className="relative w-14 h-14 shrink-0">
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      {/* Watch band top */}
      <rect x="20" y="2" width="16" height="12" rx="2" fill="url(#bandGold)" stroke="url(#bandStroke)" strokeWidth="0.5" />
      {/* Watch band bottom */}
      <rect x="20" y="42" width="16" height="12" rx="2" fill="url(#bandGold)" stroke="url(#bandStroke)" strokeWidth="0.5" />
      {/* Case outer — bezel */}
      <circle cx="28" cy="28" r="17" fill="url(#bezelGold)" stroke="url(#bezelStroke)" strokeWidth="0.8" />
      {/* Case inner ring */}
      <circle cx="28" cy="28" r="15" fill="none" stroke="url(#innerRing)" strokeWidth="0.5" />
      {/* Dial — blue sunburst */}
      <circle cx="28" cy="28" r="13.5" fill="url(#blueDial)" />
      {/* Sunburst lines */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30) * Math.PI / 180;
        const x1 = 28 + Math.sin(angle) * 11;
        const y1 = 28 - Math.cos(angle) * 11;
        const x2 = 28 + Math.sin(angle) * 13;
        const y2 = 28 - Math.cos(angle) * 13;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(212,175,55,0.6)" strokeWidth="0.6" />;
      })}
      {/* Hour hand */}
      <line x1="28" y1="28" x2="28" y2="20" stroke="#D4AF37" strokeWidth="1.2" strokeLinecap="round" />
      {/* Minute hand */}
      <line x1="28" y1="28" x2="34" y2="24" stroke="#D4AF37" strokeWidth="0.8" strokeLinecap="round" />
      {/* Center dot */}
      <circle cx="28" cy="28" r="1.2" fill="#D4AF37" />
      {/* Crown */}
      <rect x="44.5" y="25.5" width="3" height="5" rx="1" fill="url(#bezelGold)" stroke="url(#bezelStroke)" strokeWidth="0.4" />
      {/* Gradients */}
      <defs>
        <linearGradient id="bandGold" x1="20" y1="0" x2="36" y2="0">
          <stop offset="0%" stopColor="#B8860B" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B8860B" />
        </linearGradient>
        <linearGradient id="bandStroke" x1="20" y1="0" x2="36" y2="0">
          <stop offset="0%" stopColor="rgba(212,175,55,0.3)" />
          <stop offset="100%" stopColor="rgba(212,175,55,0.5)" />
        </linearGradient>
        <linearGradient id="bezelGold" x1="11" y1="11" x2="45" y2="45">
          <stop offset="0%" stopColor="#C5982E" />
          <stop offset="30%" stopColor="#F5E6A3" />
          <stop offset="50%" stopColor="#D4AF37" />
          <stop offset="70%" stopColor="#F5E6A3" />
          <stop offset="100%" stopColor="#C5982E" />
        </linearGradient>
        <linearGradient id="bezelStroke" x1="11" y1="11" x2="45" y2="45">
          <stop offset="0%" stopColor="rgba(245,230,163,0.5)" />
          <stop offset="100%" stopColor="rgba(197,152,46,0.5)" />
        </linearGradient>
        <linearGradient id="innerRing" x1="13" y1="13" x2="43" y2="43">
          <stop offset="0%" stopColor="rgba(245,230,163,0.4)" />
          <stop offset="100%" stopColor="rgba(197,152,46,0.2)" />
        </linearGradient>
        <radialGradient id="blueDial" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0%" stopColor="#1E3A5F" />
          <stop offset="40%" stopColor="#1A3152" />
          <stop offset="100%" stopColor="#0F1F3D" />
        </radialGradient>
      </defs>
    </svg>
    {/* Ambient gold glow */}
    <div className="absolute inset-0 rounded-full" style={{
      background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)',
      filter: 'blur(4px)',
    }} />
  </div>
);

const RolexReferral: React.FC = () => {
  return (
    <div
      className="glass-elevated-v2 edge-light rounded-xl relative overflow-hidden noise"
      style={{
        boxShadow: 'inset 0 1px 0 rgba(212,175,55,0.06), 0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.2)',
      }}
    >
      {/* Gold edge light override */}
      <div className="absolute top-0 left-0 right-0 h-px z-10" style={{
        background: 'linear-gradient(90deg, transparent 5%, rgba(212,175,55,0.2) 25%, rgba(245,230,163,0.35) 50%, rgba(212,175,55,0.2) 75%, transparent 95%)',
      }} />

      {/* Subtle gold radial glow */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 60% 80% at 15% 50%, rgba(212,175,55,0.03), transparent)',
      }} />

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 px-5 py-3.5 sm:py-3 relative z-10">
        {/* Rolex Datejust Watch Illustration */}
        <WatchIllustration />

        {/* Content */}
        <div className="flex-1 text-center sm:text-left">
          <h3
            className="text-[15px] font-bold tracking-tight"
            style={{
              background: 'linear-gradient(135deg, #D4AF37, #F5E6A3, #C5982E)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Win a Rolex Datejust
          </h3>
          <p className="text-[#64748B] text-[11px] font-medium mt-0.5">
            Refer a friend &rarr; Enter the draw
          </p>
        </div>

        {/* CTA */}
        <a
          href="#referral"
          className="shrink-0 rounded-full px-5 py-2 text-[11px] font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.03]"
          style={{
            color: '#D4AF37',
            border: '1px solid rgba(212,175,55,0.25)',
            background: 'rgba(212,175,55,0.05)',
          }}
          onMouseEnter={e => {
            (e.target as HTMLElement).style.background = 'rgba(212,175,55,0.12)';
            (e.target as HTMLElement).style.borderColor = 'rgba(212,175,55,0.4)';
            (e.target as HTMLElement).style.boxShadow = '0 0 20px rgba(212,175,55,0.1)';
          }}
          onMouseLeave={e => {
            (e.target as HTMLElement).style.background = 'rgba(212,175,55,0.05)';
            (e.target as HTMLElement).style.borderColor = 'rgba(212,175,55,0.25)';
            (e.target as HTMLElement).style.boxShadow = 'none';
          }}
        >
          Learn More &rarr;
        </a>
      </div>
    </div>
  );
};

export default RolexReferral;
