
import React from 'react';

interface PillProps {
  label: string;
  value: string;
}

const Pill: React.FC<PillProps> = React.memo(({ label, value }) => {
  return (
    <div className="flex flex-col whitespace-nowrap">
      <span className="text-[11px] font-medium uppercase tracking-[0.06em] leading-tight" style={{ color: 'var(--text-3)' }}>{label}</span>
      <span className="text-[15px] font-semibold leading-tight tabular-nums" style={{ color: 'var(--text-2)' }}>{value}</span>
    </div>
  );
});

export default Pill;
