
import React from 'react';

interface CalloutProps {
  label: string;
  value: string;
  type?: 'default' | 'alert' | 'metric';
}

const Callout: React.FC<CalloutProps> = React.memo(({ label, value, type = 'default' }) => {
  const glowColors = {
    alert: { border: 'rgba(239,68,68,0.25)', bg: 'rgba(239,68,68,0.08)', text: '#EF4444', glow: 'rgba(239,68,68,0.1)' },
    metric: { border: 'rgba(245,158,11,0.25)', bg: 'rgba(245,158,11,0.08)', text: '#F59E0B', glow: 'rgba(245,158,11,0.1)' },
    default: { border: 'rgba(255,255,255,0.06)', bg: 'rgba(17,24,39,0.6)', text: '#F9FAFB', glow: 'transparent' },
  };

  const c = glowColors[type];

  return (
    <div className="pill-glass flex items-center gap-2 whitespace-nowrap"
         style={{
           background: type !== 'default' ? c.bg : undefined,
           border: type !== 'default' ? `1px solid ${c.border}` : undefined,
           boxShadow: type !== 'default' ? `0 0 10px ${c.glow}` : undefined,
           color: c.text,
         }}>
      <span className="text-[14px] font-bold tabular-nums">{value}</span>
      <span className="text-[11px] font-bold uppercase tracking-[0.08em]" style={{ color: 'rgba(198,210,235,0.70)' }}>{label}</span>
    </div>
  );
});

export default Callout;
