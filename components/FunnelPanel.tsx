import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface FunnelPanelProps {
  onOpenChat: () => void;
  onStageHover?: (stage: number | null) => void;
}

// ORYGINALNE DANE - NIGDY NIE ZMIENIAC
const stages = [
  { label: 'Reach', value: '1,000,000', width: 100, color: '#4A8AE8', rate: null, rateMeta: null },
  { label: 'Profile Visits', value: '110,000', width: 78, color: '#3D7CD6', rate: '11%', rateMeta: 'Profile Conv.' },
  { label: 'Followers', value: '17,508', width: 58, color: '#2E6BC4', rate: '15.9%', rateMeta: 'Content Conv.' },
  { label: 'Qualified Followers', value: '8,074', width: 44, color: '#1E8E9C', rate: '46.1%', rateMeta: 'Qual. Rate' },
  { label: 'Conversations', value: '2,105', width: 34, color: '#12A07A', rate: '26.1%', rateMeta: 'Engage Rate' },
  { label: 'Conversions', value: '258', width: 25, color: '#14C48E', rate: '12.3%', rateMeta: 'Conv. Rate' },
  { label: 'Show-up Calls', value: '116', width: 18, color: '#0EA372', rate: '45%', rateMeta: 'Show-up Rate' },
  { label: 'Closes', value: '41', width: 12, color: '#E8A830', rate: '35.3%', rateMeta: 'Close Rate' },
];

// Progressive: vanity(top) -> money(bottom)
const valueSizes = [13, 13, 14, 14, 15, 17, 19, 24];
const shelfH = 34; // horizontal shelf height - compact
const taperH = 8; // taper/transition height
const segH = shelfH + taperH;

const FunnelPanel: React.FC<FunnelPanelProps> = ({ onStageHover }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const totalH = stages.length * segH;

  return (
    <div className="w-full relative px-4 py-2" style={{ minHeight: `${totalH}px` }}>
      {/* SVG stepped funnel shape */}
      <svg
        className="absolute inset-0 w-full pointer-events-none"
        style={{ height: `${totalH}px` }}
        viewBox={`0 0 100 ${totalH}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="funnelGlow" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#4A8AE8" stopOpacity="0" />
            <stop offset="80%" stopColor="#E8A830" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#E8A830" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Ambient glow */}
        <rect x="0" y="0" width="100" height={totalH} fill="url(#funnelGlow)" />

        {/* Per-segment stepped shapes */}
        {stages.map((stage, i) => {
          const nextW = i < stages.length - 1 ? stages[i + 1].width : stage.width * 0.65;
          const y = i * segH;
          const w = stage.width;

          // Shelf (horizontal portion)
          const shelfL = (100 - w) / 2;
          const shelfR = (100 + w) / 2;

          // Taper to next level
          const taperL = (100 - nextW) / 2;
          const taperR = (100 + nextW) / 2;

          const isActive = activeIndex === i;
          const isDimmed = activeIndex !== null && activeIndex !== i;
          const fillO = isDimmed ? 0.03 : isActive ? 0.32 : 0.1 + i * 0.025;
          const edgeO = isDimmed ? 0.06 : isActive ? 0.55 : 0.18 + i * 0.04;

          // Shelf rect + taper trapezoid
          const shelfPath = `M${shelfL},${y} L${shelfR},${y} L${shelfR},${y + shelfH} L${shelfL},${y + shelfH} Z`;
          const taperPath = `M${shelfL},${y + shelfH} L${shelfR},${y + shelfH} L${taperR},${y + segH} L${taperL},${y + segH} Z`;

          return (
            <g key={i}>
              {/* Shelf fill */}
              <path d={shelfPath} fill={stage.color} fillOpacity={fillO} />
              {/* Taper fill */}
              <path d={taperPath} fill={stage.color} fillOpacity={fillO * 0.7} />

              {/* Top highlight edge */}
              <line x1={shelfL} y1={y + 0.2} x2={shelfR} y2={y + 0.2}
                stroke={stage.color} strokeOpacity={edgeO}
                vectorEffect="non-scaling-stroke" style={{ strokeWidth: i === 0 ? '2px' : '1px' }} />

              {/* Left shelf wall */}
              <line x1={shelfL} y1={y} x2={shelfL} y2={y + shelfH}
                stroke={stage.color} strokeOpacity={edgeO * 0.7}
                vectorEffect="non-scaling-stroke" style={{ strokeWidth: '1.5px' }} />

              {/* Right shelf wall */}
              <line x1={shelfR} y1={y} x2={shelfR} y2={y + shelfH}
                stroke={stage.color} strokeOpacity={edgeO * 0.7}
                vectorEffect="non-scaling-stroke" style={{ strokeWidth: '1.5px' }} />

              {/* Left taper diagonal */}
              <line x1={shelfL} y1={y + shelfH} x2={taperL} y2={y + segH}
                stroke={stage.color} strokeOpacity={edgeO * 0.5}
                vectorEffect="non-scaling-stroke" style={{ strokeWidth: '1.5px' }} />

              {/* Right taper diagonal */}
              <line x1={shelfR} y1={y + shelfH} x2={taperR} y2={y + segH}
                stroke={stage.color} strokeOpacity={edgeO * 0.5}
                vectorEffect="non-scaling-stroke" style={{ strokeWidth: '1.5px' }} />
            </g>
          );
        })}

        {/* Bottom closing edge */}
        {(() => {
          const lastW = stages[stages.length - 1].width * 0.65;
          const bL = (100 - lastW) / 2;
          const bR = (100 + lastW) / 2;
          return (
            <line x1={bL} y1={totalH - 0.2} x2={bR} y2={totalH - 0.2}
              stroke="#E8A830" strokeOpacity="0.6"
              vectorEffect="non-scaling-stroke" style={{ strokeWidth: '2px' }} />
          );
        })()}
      </svg>

      {/* Text rows */}
      <div className="relative z-10 flex flex-col">
        {stages.map((stage, i) => {
          const isActive = activeIndex === i;
          const isDimmed = activeIndex !== null && activeIndex !== i;
          const isLast = i === stages.length - 1;
          const vSize = valueSizes[i];

          return (
            <motion.div
              key={stage.label}
              className="relative cursor-pointer"
              style={{
                height: `${segH}px`,
                background: isActive
                  ? `linear-gradient(90deg, transparent, ${stage.color}10 20%, ${stage.color}18 50%, ${stage.color}10 80%, transparent)`
                  : 'transparent',
              }}
              onMouseEnter={() => { setActiveIndex(i); onStageHover?.(i); }}
              onMouseLeave={() => { setActiveIndex(null); onStageHover?.(null); }}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: isDimmed ? 0.2 : 1, y: 0 }}
              transition={{ delay: activeIndex !== null ? 0 : i * 0.04, duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Text positioned in shelf area (top portion) */}
              <div className="h-[34px] grid items-center px-4 sm:px-6"
                   style={{ gridTemplateColumns: '1.2fr auto 1fr' }}>
                {/* Left: dot + label */}
                <div className="flex items-center gap-2.5">
                  <div className="shrink-0 rounded-full"
                       style={{
                         width: `${7 + i * 0.4}px`,
                         height: `${7 + i * 0.4}px`,
                         background: stage.color,
                         boxShadow: isActive
                           ? `0 0 8px ${stage.color}50`
                           : 'none',
                       }} />
                  <span className="font-medium whitespace-nowrap"
                        style={{
                          fontSize: `${13 + i * 0.2}px`,
                          color: isActive
                            ? '#F1F5F9'
                            : '#94A3B8',
                          letterSpacing: '-0.01em',
                        }}>
                    {stage.label}
                  </span>
                </div>

                {/* Center: value - hero sizing */}
                <span className="font-bold tabular-nums tracking-[-0.02em] px-4"
                      style={{
                        fontSize: `${vSize}px`,
                        color: isLast ? '#E8A830' : `rgba(255,255,255,${isActive ? 1 : 0.65 + i * 0.045})`,
                        textShadow: isLast ? '0 0 16px rgba(212,161,47,0.35)' : 'none',
                      }}>
                  {stage.value}
                </span>

                {/* Right: rate + meta */}
                <div className="text-right">
                  {stage.rate ? (
                    <div className="inline-flex flex-col items-end">
                      <span className="font-semibold tabular-nums"
                            style={{
                              fontSize: `${13 + i * 0.2}px`,
                              color: isActive ? '#CBD5E1' : '#8B9AB4',
                            }}>
                        {stage.rate}
                      </span>
                      <span className="leading-tight"
                            style={{
                              fontSize: '11px',
                              color: '#6B7A90',
                            }}>
                        {stage.rateMeta}
                      </span>
                    </div>
                  ) : (
                    <span style={{ color: 'rgba(255,255,255,0.12)' }}>-</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default FunnelPanel;
