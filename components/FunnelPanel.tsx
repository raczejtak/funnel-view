
import React, { useState } from 'react';
import Pill from './Pill';
import Callout from './Callout';

interface StageData {
  label: string;
  value: string;
  width: number;
  color: string;
  description: string;
  pillsLeft?: React.ReactNode;
  pillsRight?: React.ReactNode;
}

interface FunnelPanelProps {
  onOpenChat: () => void;
}

const stageConfigs: Omit<StageData, 'pillsLeft' | 'pillsRight'>[] = [
  { label: 'Reach', value: '1,000,000', width: 100, color: '#007AFF', description: 'How many people saw your content' },
  { label: 'Profile Visits', value: '110,000', width: 82, color: '#0066DD', description: 'People who checked out your profile' },
  { label: 'Followers', value: '17,508', width: 65, color: '#0055BB', description: 'People who liked you enough to follow' },
  { label: 'Qualified Followers', value: '8,074', width: 52, color: '#1565C0', description: 'Followers who match your ideal customer' },
  { label: 'Conversations', value: '2,105', width: 40, color: '#0D7C5F', description: 'People who started chatting with you' },
  { label: 'Conversions', value: '258', width: 30, color: '#10B981', description: 'People who took the next step' },
  { label: 'Show-up Calls', value: '116', width: 22, color: '#059669', description: 'People who actually showed up for a call' },
  { label: 'Closes', value: '41', width: 14, color: '#F59E0B', description: 'People who said yes and paid' },
];

const FunnelPanel: React.FC<FunnelPanelProps> = ({ onOpenChat }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const stages: StageData[] = stageConfigs.map((cfg) => {
    const stage: StageData = { ...cfg };
    switch (cfg.label) {
      case 'Profile Visits':
        stage.pillsLeft = <Pill label="Profile Conv. Rate" value="11%" />;
        break;
      case 'Followers':
        stage.pillsRight = (
          <div className="flex flex-col gap-2 items-end">
            <Pill label="Content Conv. Rate" value="15.9%" />
            <Callout label="Cost per Follow" value="6.88 zł" type="metric" />
          </div>
        );
        break;
      case 'Qualified Followers':
        stage.pillsLeft = <Pill label="Qualification Rate" value="46.1%" />;
        break;
      case 'Conversations':
        stage.pillsRight = <Pill label="Engagement Rate" value="26.1%" />;
        break;
      case 'Conversions':
        stage.pillsLeft = <Pill label="Conversion Rate" value="12.3%" />;
        break;
      case 'Show-up Calls':
        stage.pillsRight = (
          <div className="flex flex-col gap-2 items-end">
            <Pill label="Show-up Rate" value="45%" />
            <Callout label="Cost per Call" value="1,039 zł" type="metric" />
          </div>
        );
        break;
      case 'Closes':
        stage.pillsLeft = <Pill label="Close Rate" value="35.3%" />;
        stage.pillsRight = <Pill label="Cash per Show" value="5,160 zł" />;
        break;
    }
    return stage;
  });

  return (
    <div className="relative w-full rounded-xl bg-gradient-to-b from-[#0A0F1A] to-[#030712] px-4 py-6 md:px-6 md:py-6 border border-[#1F2937]/50">
      {/* SVG Funnel Background Shape */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1000 800"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="funnelGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#007AFF" stopOpacity="0.15" />
            <stop offset="30%" stopColor="#0055BB" stopOpacity="0.10" />
            <stop offset="60%" stopColor="#10B981" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        <path d="M80,10 H920 L660,790 H340 Z" fill="url(#funnelGrad)" />
      </svg>

      {/* Funnel Stages */}
      <div className="relative z-10 flex flex-col gap-0">
        {stages.map((stage, i) => (
          <div
            key={stage.label}
            className="flex items-center w-full py-2.5"
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {/* Left Pills */}
            <div className="flex-1 hidden md:flex items-center justify-end pr-4 min-w-0">
              {stage.pillsLeft && (
                <>
                  {stage.pillsLeft}
                  <div className="w-6 h-px ml-2 shrink-0" style={{ background: `linear-gradient(to right, transparent, ${stage.color}60)` }} />
                </>
              )}
              {!stage.pillsLeft && <div />}
            </div>

            {/* Center: Funnel Stage */}
            <div
              className="shrink-0 flex flex-col items-center justify-center py-3.5 rounded-lg relative transition-all duration-300"
              style={{
                width: `${stage.width}%`,
                maxWidth: `${stage.width}%`,
                minWidth: '120px',
              }}
            >
              {/* Stage bar background */}
              <div
                className="absolute inset-0 rounded-lg transition-all duration-300"
                style={{
                  background: `linear-gradient(180deg, ${stage.color}30, ${stage.color}12)`,
                  border: `1px solid ${hoveredIndex === i ? stage.color + '70' : stage.color + '40'}`,
                  boxShadow: hoveredIndex === i
                    ? `0 0 28px ${stage.color}25, inset 0 1px 0 ${stage.color}18, 0 0 0 1px ${stage.color}10`
                    : `0 0 20px ${stage.color}10, inset 0 1px 0 ${stage.color}18`,
                  transform: hoveredIndex === i ? 'scale(1.01)' : 'scale(1)',
                }}
              />

              {/* Stage content */}
              <div className="relative z-10 text-center py-0.5">
                <p className="text-[#D1D5DB] text-[11px] font-semibold uppercase tracking-widest mb-1">{stage.label}</p>
                <p className={`text-[#F9FAFB] font-bold tabular-nums tracking-tight leading-none ${
                  i === 0 ? 'text-4xl' : i <= 2 ? 'text-2xl' : i <= 5 ? 'text-xl' : 'text-lg'
                }`}>
                  {stage.value}
                </p>
              </div>

              {/* Hover tooltip */}
              {hoveredIndex === i && (
                <div
                  className="absolute -top-2 left-1/2 -translate-x-1/2 -translate-y-full z-30 whitespace-nowrap pointer-events-auto"
                  style={{ animation: 'tooltip-pop 0.2s ease-out both' }}
                >
                  <div className="rounded-xl px-4 py-3 text-center"
                       style={{
                         background: 'rgba(17, 24, 39, 0.88)',
                         backdropFilter: 'blur(24px) saturate(1.3)',
                         WebkitBackdropFilter: 'blur(24px) saturate(1.3)',
                         border: '1px solid rgba(255,255,255,0.08)',
                         boxShadow: `0 8px 32px rgba(0,0,0,0.5), 0 0 20px ${stage.color}15`,
                       }}>
                    <p className="text-[#D1D5DB] text-[13px] mb-1.5">{stage.description}</p>
                    <button
                      onClick={onOpenChat}
                      className="text-[#007AFF] text-[12px] font-semibold hover:underline transition-colors"
                    >
                      Click to dive deeper →
                    </button>
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
                       style={{
                         borderLeft: '6px solid transparent',
                         borderRight: '6px solid transparent',
                         borderTop: '6px solid rgba(17, 24, 39, 0.88)',
                       }} />
                </div>
              )}

              {/* Flow arrow */}
              {i < stages.length - 1 && (
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20">
                  <svg width="20" height="10" viewBox="0 0 20 10" fill="none" style={{ filter: `drop-shadow(0 2px 6px ${stage.color}60)` }}>
                    <path d="M10 10L2 0H18L10 10Z" fill={stage.color} fillOpacity="0.7" />
                  </svg>
                </div>
              )}
            </div>

            {/* Right Pills */}
            <div className="flex-1 hidden md:flex items-center justify-start pl-4 min-w-0">
              {stage.pillsRight && (
                <>
                  <div className="w-6 h-px mr-2 shrink-0" style={{ background: `linear-gradient(to left, transparent, ${stage.color}60)` }} />
                  {stage.pillsRight}
                </>
              )}
              {!stage.pillsRight && <div />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FunnelPanel;
