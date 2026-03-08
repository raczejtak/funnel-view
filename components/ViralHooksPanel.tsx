
import React, { useState } from 'react';

interface ViralHook {
  hookTemplate: string;
  originalHookText: string;
  creatorHandle: string;
  estimatedViews: number;
  potentialViews: number;
  format: 'vertical' | 'horizontal';
}

const demoHooks: ViralHook[] = [
  {
    hookTemplate: 'If you\'re still [doing X], you need to hear this',
    originalHookText: 'If you\'re still sending DMs manually, you need to hear this...',
    creatorHandle: '@darekjasion',
    estimatedViews: 1200000,
    potentialViews: 85000,
    format: 'vertical',
  },
  {
    hookTemplate: 'I [achieved result] in [time] — here\'s the exact process',
    originalHookText: 'I automated 80% of my DMs in 2 weeks - here\'s the exact process',
    creatorHandle: '@growthmarketer',
    estimatedViews: 890000,
    potentialViews: 62000,
    format: 'vertical',
  },
  {
    hookTemplate: 'Stop [common mistake] — do [better approach] instead',
    originalHookText: 'Stop ignoring your message requests - do this instead',
    creatorHandle: '@salescoach_pl',
    estimatedViews: 650000,
    potentialViews: 48000,
    format: 'vertical',
  },
];

const formatViews = (n: number): string => {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
};

const HookCard: React.FC<{ hook: ViralHook; index: number }> = ({ hook, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="glass-v2 edge-light rounded-xl p-4 relative overflow-hidden group cursor-pointer noise"
      style={{
        transition: 'all 0.5s var(--ease-spring)',
        transform: isHovered ? 'perspective(1000px) rotateX(0.3deg) translateY(-2px)' : 'none',
        boxShadow: isHovered
          ? 'inset 0 1px 0 rgba(255,255,255,0.08), 0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.3), 0 0 40px rgba(59,130,246,0.08)'
          : 'inset 0 1px 0 rgba(255,255,255,0.04), 0 1px 2px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.15)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hook template */}
      <p className="text-[#F1F5F9] text-[14px] font-bold leading-snug mb-1.5">{hook.hookTemplate}</p>

      {/* Original quote */}
      <p className="text-[#64748B] text-[12px] italic leading-relaxed mb-3">"{hook.originalHookText}"</p>

      {/* Compact thumbnail row — small 9:16 preview + stats side by side */}
      <div className="flex gap-3 items-stretch">
        {/* Small reel thumbnail */}
        <div
          className="relative rounded-lg overflow-hidden shrink-0"
          style={{
            width: 64,
            height: 114,
            background: 'linear-gradient(135deg, rgba(17,24,39,0.9) 0%, rgba(30,41,59,0.8) 100%)',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          {/* Format badge */}
          <div className="absolute top-1 right-1 px-1 py-px rounded text-[7px] font-bold text-[#94A3B8] uppercase tracking-wider"
               style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
            {hook.format === 'vertical' ? '9:16' : '16:9'}
          </div>

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: isHovered ? 'rgba(59,130,246,0.9)' : 'rgba(255,255,255,0.12)',
                boxShadow: isHovered ? '0 0 16px rgba(59,130,246,0.5)' : '0 0 8px rgba(0,0,0,0.3)',
                transform: isHovered ? 'scale(1.1)' : 'scale(1)',
                backdropFilter: 'blur(6px)',
              }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                <polygon points="6,3 20,12 6,21" />
              </svg>
            </div>
          </div>

          {/* Reel number */}
          <div className="absolute bottom-1 left-1 text-[8px] text-[#64748B] font-semibold">
            #{index + 1}
          </div>
        </div>

        {/* Stats column */}
        <div className="flex flex-col justify-between flex-1 py-0.5">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span className="text-[#F1F5F9] text-[13px] font-bold tabular-nums">{formatViews(hook.estimatedViews)}</span>
              <span className="text-[#475569] text-[10px]">views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
              <span className="text-[#10B981] text-[13px] font-bold tabular-nums">{formatViews(hook.potentialViews)}</span>
              <span className="text-[#475569] text-[10px]">potential</span>
            </div>
          </div>
          <span className="text-[#475569] text-[10px] font-medium">{hook.creatorHandle}</span>
        </div>
      </div>
    </div>
  );
};

const ViralHooksPanel: React.FC = () => {
  return (
    <div className="glass-elevated-v2 edge-light rounded-xl p-4 sm:p-6 relative noise"
         style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.25)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #F97316, #EA580C)', boxShadow: '2px 0 10px rgba(249,115,22,0.2)' }} />
          <div className="flex items-center gap-2">
            <h4 className="text-[#F1F5F9] text-[13px] font-bold uppercase tracking-widest">Viral Hooks in Your Niche</h4>
            <span className="text-[14px]">🔥</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[#475569]">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="23 4 23 10 17 10" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Scanned 2h ago</span>
        </div>
      </div>

      {/* 3-card grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {demoHooks.map((hook, i) => (
          <HookCard key={i} hook={hook} index={i} />
        ))}
      </div>
    </div>
  );
};

export default ViralHooksPanel;
