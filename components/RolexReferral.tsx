
import React from 'react';
import rolexImg from '../public/images/rolex-datejust.png';

const WatchImage: React.FC = () => (
  <div className="relative shrink-0" style={{ width: 40, height: 72 }}>
    <img
      src={rolexImg}
      alt="Rolex Datejust"
      className="w-full h-full object-contain"
      style={{ filter: 'drop-shadow(0 2px 8px rgba(212,175,55,0.2))' }}
    />
    <div className="absolute inset-0 pointer-events-none" style={{
      background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)',
      filter: 'blur(6px)',
    }} />
  </div>
);

const RolexReferral: React.FC = () => {
  return (
    <div className="card-glow card-glow-gold card-grid edge-light-bottom">

      <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 px-4 py-2.5 sm:py-2 relative z-10">
        {/* Rolex Datejust Photo */}
        <WatchImage />

        {/* Content */}
        <div className="flex-1 text-center sm:text-left">
          <h3
            className="text-[15px] font-bold tracking-tight text-[#D4AF37]"
            style={{ textShadow: '0 0 12px rgba(212,175,55,0.3)' }}
          >
            Win a Rolex Datejust
          </h3>
          <p className="text-[#94A3B8] text-[11px] font-medium mt-0.5">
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
