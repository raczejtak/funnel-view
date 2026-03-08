
import React from 'react';

interface PillProps {
  label: string;
  value: string;
}

const Pill: React.FC<PillProps> = ({ label, value }) => {
  return (
    <div className="flex flex-col items-center justify-center py-2 px-4 rounded-lg whitespace-nowrap transition-all duration-300"
         style={{
           background: 'rgba(17, 24, 39, 0.6)',
           backdropFilter: 'blur(12px) saturate(1.2)',
           WebkitBackdropFilter: 'blur(12px) saturate(1.2)',
           border: '1px solid rgba(255,255,255,0.06)',
           boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 2px 8px rgba(0,0,0,0.3)',
         }}>
      <span className="text-[#9CA3AF] text-[11px] font-semibold uppercase tracking-wider leading-tight">{label}</span>
      <span className="text-[#F9FAFB] text-[14px] font-bold leading-tight tabular-nums">{value}</span>
    </div>
  );
};

export default Pill;
