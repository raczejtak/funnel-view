
import React, { useState } from 'react';
import FunnelPanel from './FunnelPanel';

interface HeroFunnelCardProps {
  onOpenChat: () => void;
  onStageHover?: (stage: number | null) => void;
}

const HeroFunnelCard: React.FC<HeroFunnelCardProps> = ({ onOpenChat, onStageHover }) => {
  const [timeRange, setTimeRange] = useState('30d');

  return (
    <div>
      {/* Inline header: label + time range */}
      <div className="flex items-center justify-between mb-2 px-1">
        <div className="flex items-center gap-3">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.08em]" style={{ color: 'rgba(255,255,255,0.55)' }}>Pipeline</h2>
          <span className="text-[11px] font-medium" style={{ color: '#6B7A90' }}>IG Organic</span>
        </div>
        <div className="flex gap-1">
          {['3d', '7d', '30d'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className="px-3 py-1 rounded-[8px] text-[11px] font-medium transition-all duration-200"
              style={{
                color: timeRange === range ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.45)',
                background: timeRange === range ? 'rgba(255,255,255,0.08)' : 'transparent',
                border: timeRange === range ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
              }}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Funnel - no card wrapper, naked on page */}
      <FunnelPanel onOpenChat={onOpenChat} onStageHover={onStageHover} />
    </div>
  );
};

export default HeroFunnelCard;
