
import React from 'react';

interface CalloutProps {
  label: string;
  value: string;
  type?: 'default' | 'alert' | 'metric';
}

const Callout: React.FC<CalloutProps> = ({ label, value, type = 'default' }) => {
  const glowColors = {
    alert: { border: 'rgba(239,68,68,0.25)', bg: 'rgba(239,68,68,0.08)', text: '#EF4444', glow: 'rgba(239,68,68,0.1)' },
    metric: { border: 'rgba(245,158,11,0.25)', bg: 'rgba(245,158,11,0.08)', text: '#F59E0B', glow: 'rgba(245,158,11,0.1)' },
    default: { border: 'rgba(255,255,255,0.06)', bg: 'rgba(17,24,39,0.6)', text: '#F9FAFB', glow: 'transparent' },
  };

  const c = glowColors[type];

  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-all duration-300"
         style={{
           background: c.bg,
           backdropFilter: 'blur(12px) saturate(1.2)',
           WebkitBackdropFilter: 'blur(12px) saturate(1.2)',
           border: `1px solid ${c.border}`,
           boxShadow: type !== 'default' ? `0 0 16px ${c.glow}, 0 2px 8px rgba(0,0,0,0.2)` : '0 2px 8px rgba(0,0,0,0.2)',
           color: c.text,
         }}>
      <span className="text-[13px] font-bold tabular-nums">{value}</span>
      <span className="text-[11px] font-medium opacity-80 uppercase tracking-wide">{label}</span>
    </div>
  );
};

export default Callout;
