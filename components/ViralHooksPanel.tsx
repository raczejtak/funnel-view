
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
  { hookTemplate: 'If you\'re still [doing X], you need to hear this', originalHookText: 'If you\'re still sending DMs manually, you need to hear this...', creatorHandle: '@darekjasion', estimatedViews: 1200000, potentialViews: 85000, format: 'vertical' },
  { hookTemplate: 'I [achieved result] in [time] - here\'s the exact process', originalHookText: 'I automated 80% of my DMs in 2 weeks - here\'s the exact process', creatorHandle: '@growthmarketer', estimatedViews: 890000, potentialViews: 62000, format: 'vertical' },
  { hookTemplate: 'Stop [common mistake] - do [better approach] instead', originalHookText: 'Stop ignoring your message requests - do this instead', creatorHandle: '@salescoach_pl', estimatedViews: 650000, potentialViews: 48000, format: 'vertical' },
  { hookTemplate: 'The [number] biggest mistakes [audience] make with [topic]', originalHookText: 'The 3 biggest mistakes coaches make with Instagram DMs', creatorHandle: '@bizmentor', estimatedViews: 540000, potentialViews: 41000, format: 'vertical' },
  { hookTemplate: 'POV: you finally [desirable outcome]', originalHookText: 'POV: you finally automated your sales pipeline and sleep 8 hours', creatorHandle: '@autopilotgrowth', estimatedViews: 480000, potentialViews: 38000, format: 'vertical' },
  { hookTemplate: '[Controversial take] about [industry topic]', originalHookText: 'Hot take: 90% of coaches waste money on ads when DMs convert 5x better', creatorHandle: '@dmstrategist', estimatedViews: 920000, potentialViews: 71000, format: 'horizontal' },
  { hookTemplate: 'How [person/brand] went from [A] to [B] in [time]', originalHookText: 'How one fitness coach went from 0 to 47 clients in 6 weeks using DMs', creatorHandle: '@scalingcoach', estimatedViews: 380000, potentialViews: 29000, format: 'vertical' },
  { hookTemplate: 'Nobody talks about [hidden truth] in [niche]', originalHookText: 'Nobody talks about the real cost of not following up with leads', creatorHandle: '@realtalkbiz', estimatedViews: 720000, potentialViews: 55000, format: 'vertical' },
  { hookTemplate: 'I tested [method A] vs [method B] for [duration]', originalHookText: 'I tested manual DMs vs AI DMs for 30 days - the results shocked me', creatorHandle: '@experimentguy', estimatedViews: 1100000, potentialViews: 82000, format: 'horizontal' },
  { hookTemplate: 'Your [audience] is telling you [signal] and you\'re ignoring it', originalHookText: 'Your followers are telling you they want to buy and you\'re ignoring it', creatorHandle: '@signalreader', estimatedViews: 450000, potentialViews: 35000, format: 'vertical' },
  { hookTemplate: 'What [successful person] does differently than [everyone else]', originalHookText: 'What top 1% coaches do differently in their Instagram DMs', creatorHandle: '@elitecoachlab', estimatedViews: 670000, potentialViews: 52000, format: 'vertical' },
  { hookTemplate: 'This one change [multiplied result] overnight', originalHookText: 'This one change in my DM script 3x my booking rate overnight', creatorHandle: '@conversionking', estimatedViews: 830000, potentialViews: 64000, format: 'vertical' },
  { hookTemplate: 'I asked [number] [experts] for their best [advice]', originalHookText: 'I asked 50 top coaches for their best DM opener - here are the winners', creatorHandle: '@crowdwisdom', estimatedViews: 560000, potentialViews: 43000, format: 'horizontal' },
  { hookTemplate: 'The [framework/system] that changed everything for [audience]', originalHookText: 'The 3-message framework that changed everything for service businesses', creatorHandle: '@frameworkguru', estimatedViews: 490000, potentialViews: 37000, format: 'vertical' },
  { hookTemplate: 'Why [counterintuitive thing] actually works better', originalHookText: 'Why sending fewer DMs actually gets you more clients', creatorHandle: '@lessmorecoach', estimatedViews: 410000, potentialViews: 31000, format: 'vertical' },
  { hookTemplate: 'The exact [template/script] I use to [get result]', originalHookText: 'The exact 4-message script I use to book 15 calls per week from DMs', creatorHandle: '@scriptmaster', estimatedViews: 1350000, potentialViews: 98000, format: 'vertical' },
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
      className="card-glow card-grid p-4 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hook template */}
      <p className="text-[#F1F5F9] text-[15px] font-bold leading-snug mb-2">{hook.hookTemplate}</p>

      {/* Original quote */}
      <p className="text-[#A3B1C7] text-[12px] italic leading-relaxed mb-3">"{hook.originalHookText}"</p>

      {/* Compact thumbnail row — small 9:16 preview + stats side by side */}
      <div className="flex gap-3 items-stretch">
        {/* Small reel thumbnail */}
        <div
          className="relative rounded-lg overflow-hidden shrink-0"
          style={{
            width: 80,
            height: 142,
            background: `linear-gradient(135deg, rgba(17,24,39,0.95) 0%, rgba(30,41,59,0.85) 40%, rgba(${index === 0 ? '59,130,246' : index === 1 ? '16,185,129' : '249,115,22'},0.08) 100%)`,
            border: '1px solid rgba(255,255,255,0.08)',
            boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), inset 0 0 20px rgba(0,0,0,0.3)',
          }}
        >
          {/* Scan lines overlay — video feel */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(255,255,255,0.015) 3px, rgba(255,255,255,0.015) 4px)',
          }} />
          {/* Waveform/voice indicator at bottom */}
          <div className="absolute bottom-5 left-2 right-2 flex items-end gap-px h-3 opacity-50">
            {[3,6,4,8,5,10,7,4,6,3,5,8,6,4].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}px`, background: 'rgba(255,255,255,0.55)' }} />
            ))}
          </div>
          {/* Format badge */}
          <div className="absolute top-1 right-1 px-1 py-px rounded text-[7px] font-bold text-[#A3B1C7] uppercase tracking-wider"
               style={{ background: 'rgba(0,0,0,0.6)', border: '1px solid rgba(255,255,255,0.1)' }}>
            {hook.format === 'vertical' ? '9:16' : '16:9'}
          </div>

          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: isHovered ? 'rgba(59,130,246,0.9)' : 'rgba(255,255,255,0.25)',
                boxShadow: isHovered ? '0 0 20px rgba(59,130,246,0.5), 0 0 40px rgba(59,130,246,0.2)' : '0 0 12px rgba(255,255,255,0.08)',
                transform: isHovered ? 'scale(1.15)' : 'scale(1)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
                <polygon points="6,3 20,12 6,21" />
              </svg>
            </div>
          </div>

          {/* Reel number */}
          <div className="absolute bottom-1 left-1 text-[9px] text-[#A3B1C7] font-bold" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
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
              <span className="text-[#8B9AB4] text-[10px]">views</span>
            </div>
            <div className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
              <span className="text-[#10B981] text-[16px] font-extrabold tabular-nums" style={{ textShadow: '0 0 10px rgba(16,185,129,0.4)' }}>{formatViews(hook.potentialViews)}</span>
              <span className="text-[#10B981]/70 text-[10px] font-semibold">potential for you</span>
            </div>
          </div>
          <span className="text-[#6B7B94] text-[10px] font-medium">{hook.creatorHandle}</span>
        </div>
      </div>
    </div>
  );
};

const ViralHooksPanel: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(3);

  return (
    <div className="card-glow card-glow-orange card-grid edge-light-bottom p-4 sm:p-6 group">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full bg-[#F97316] opacity-60" />
          <div className="flex items-center gap-2">
            <h4 className="text-[#F1F5F9] text-[13px] font-bold uppercase tracking-widest">Top Content In Your Niche</h4>
            <span className="text-[14px]">🔥</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[#8B9AB4]">
          <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" style={{ boxShadow: '0 0 6px rgba(16,185,129,0.5)', animation: 'glow-soft 2s ease-in-out infinite' }} />
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="23 4 23 10 17 10" />
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
          </svg>
          <span className="text-[10px] font-semibold uppercase tracking-wider">Scanned 2h ago</span>
        </div>
      </div>

      {/* Hook grid - load more */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {demoHooks.slice(0, visibleCount).map((hook, i) => (
          <HookCard key={i} hook={hook} index={i} />
        ))}
      </div>

      {/* Load More */}
      {visibleCount < demoHooks.length && (
        <div className="flex justify-center mt-5">
          <button
            onClick={() => setVisibleCount(Math.min(visibleCount + 3, demoHooks.length))}
            className="group flex items-center gap-2 px-6 py-2.5 rounded-full text-[12px] font-bold uppercase tracking-[0.1em] transition-all duration-300"
            style={{
              background: 'rgba(249,115,22,0.08)',
              border: '1px solid rgba(249,115,22,0.2)',
              color: '#F97316',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(249,115,22,0.14)';
              e.currentTarget.style.borderColor = 'rgba(249,115,22,0.35)';
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(249,115,22,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(249,115,22,0.08)';
              e.currentTarget.style.borderColor = 'rgba(249,115,22,0.2)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span>Load More</span>
            <span style={{ opacity: 0.6 }}>({visibleCount}/{demoHooks.length} this week)</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>
      )}

      {visibleCount >= demoHooks.length && (
        <p className="text-center text-[11px] mt-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
          All {demoHooks.length} hooks loaded for this week
        </p>
      )}
    </div>
  );
};

export default ViralHooksPanel;
