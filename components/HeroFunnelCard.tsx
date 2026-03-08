
import React, { useState } from 'react';
import FunnelPanel from './FunnelPanel';

interface HeroFunnelCardProps {
  onOpenChat: () => void;
}

const HeroFunnelCard: React.FC<HeroFunnelCardProps> = ({ onOpenChat }) => {
  const [timeRange, setTimeRange] = useState('30d');
  const [showRevenue, setShowRevenue] = useState(false);

  return (
    <div className="glass-elevated-v2 edge-light rounded-xl p-4 sm:p-6 relative noise"
         style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.25), 0 24px 64px rgba(0,0,0,0.15)' }}>
      {/* Top blue accent line — enhanced with glow */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{
        background: 'linear-gradient(90deg, transparent 5%, rgba(59,130,246,0.3) 25%, rgba(59,130,246,0.5) 50%, rgba(59,130,246,0.3) 75%, transparent 95%)',
        boxShadow: '0 0 12px rgba(59,130,246,0.15), 0 0 4px rgba(59,130,246,0.2)',
      }} />

      {/* Top Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5">
        {/* Account Strip — Darek Jasion with IG-style avatar */}
        <div className="flex items-center gap-3">
          {/* IG-style gradient ring avatar */}
          <div className="relative">
            <div className="w-12 h-12 rounded-full p-[2.5px]" style={{
              background: 'linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)',
            }}>
              <div className="w-full h-full rounded-full p-[2px]" style={{ background: 'var(--bg-deep)' }}>
                <div className="w-full h-full rounded-full flex items-center justify-center overflow-hidden"
                     style={{
                       background: 'linear-gradient(135deg, #1D4ED8 0%, #3B82F6 50%, #2563EB 100%)',
                       boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.15)',
                     }}>
                  <img
                    src="/images/darek-avatar.jpg"
                    alt="Darek Jasion"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      (e.target as HTMLImageElement).parentElement!.innerHTML = '<span class="text-white text-[14px] font-extrabold tracking-tight">DJ</span>';
                    }}
                  />
                </div>
              </div>
            </div>
            {/* Online indicator */}
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 bg-[#10B981]"
                 style={{ borderColor: 'var(--bg-deep)', boxShadow: '0 0 6px rgba(16,185,129,0.5)' }} />
          </div>
          <div>
            <h3 className="text-[#F1F5F9] text-[15px] font-bold tracking-tight">Darek Jasion</h3>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="text-[#64748B] text-[10px] font-semibold uppercase tracking-widest">IG Organic</span>
              <span className="text-[#10B981] text-[10px] font-bold uppercase tracking-widest">Active</span>
            </div>
            {/* Revenue toggle */}
            <div className="flex items-center gap-2 mt-1">
              {!showRevenue ? (
                <button
                  onClick={() => setShowRevenue(true)}
                  className="flex items-center gap-1 text-[10px] text-[#475569] hover:text-[#64748B] transition-colors"
                >
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span className="font-semibold uppercase tracking-widest">Show revenue</span>
                </button>
              ) : (
                <div className="flex items-center gap-2" style={{ animation: 'reveal-value 0.5s var(--ease-spring) both' }}>
                  <span className="text-[12px] font-bold text-gradient-gold">127,450 zl domkniete z Setorem</span>
                  <button
                    onClick={() => setShowRevenue(false)}
                    className="text-[9px] text-[#475569] hover:text-[#64748B] font-semibold uppercase tracking-widest transition-colors"
                  >
                    Hide
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Time Range Segment — enhanced */}
        <div className="flex p-1 rounded-full"
             style={{
               background: 'rgba(6,11,20,0.8)',
               border: '1px solid var(--border-subtle)',
               boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.4)',
             }}>
          {['3d', '7d', '30d', 'C'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider transition-all duration-300 ${
                timeRange === range
                  ? 'text-white'
                  : 'text-[#64748B] hover:text-[#CBD5E1] hover:bg-white/[0.03]'
              }`}
              style={timeRange === range ? {
                background: 'linear-gradient(135deg, #2563EB, #1D4ED8)',
                boxShadow: '0 0 16px rgba(37,99,235,0.3), 0 2px 4px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
              } : {}}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Main Funnel Visualization */}
      <FunnelPanel onOpenChat={onOpenChat} />
    </div>
  );
};

export default HeroFunnelCard;
