import React, { useState, useEffect, useRef } from 'react';

/* Animated count-up */
function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  const fromRef = useRef(0);
  useEffect(() => {
    const from = fromRef.current;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(from + (target - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
      else fromRef.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return value;
}

interface MetricsBarProps {
  onOpenChat?: () => void;
  hoveredFunnelStage?: number | null;
}

const MetricsBar: React.FC<MetricsBarProps> = ({ hoveredFunnelStage }) => {
  const revenue = useCountUp(984000);
  const cashCollected = useCountUp(598500);
  const projectedProfit = useCountUp(863500);
  const currentProfit = useCountUp(478000);
  const adSpend = useCountUp(120532);
  const fmt = (n: number) => Math.round(n).toLocaleString('pl-PL');

  // Connected highlighting
  const stageHighlights: Record<number, number[]> = {
    0: [0], 1: [0], 2: [0], 3: [1], 4: [1], 5: [1, 2], 6: [2], 7: [2, 3],
  };
  const activeCards = hoveredFunnelStage !== null && hoveredFunnelStage !== undefined
    ? stageHighlights[hoveredFunnelStage] || [] : null;
  const dim = (idx: number) => activeCards !== null && !activeCards.includes(idx) ? 0.4 : 1;

  return (
    <div className="grid gap-y-5" style={{ gridTemplateColumns: 'repeat(4, minmax(0,1fr))', columnGap: '28px', maxWidth: '960px', alignItems: 'start' }}>
      {/* ROAS - HERO #1 */}
      <div className="min-w-0 transition-opacity duration-300" style={{ opacity: dim(0) }}>
        <div className="text-[11px] uppercase tracking-[0.12em] font-medium" style={{ color: '#8D99AE' }}>
          ROAS
        </div>
        <div className="mt-1 text-[34px] md:text-[40px] font-bold tracking-[-0.04em] tabular-nums leading-none"
             style={{ color: '#22c55e' }}>
          8.2x
        </div>
        <div className="mt-1.5 text-[11px] tabular-nums" style={{ color: '#A7B3C9' }}>
          4.97x cash
        </div>
      </div>

      {/* Revenue - HERO #2 */}
      <div className="min-w-0 transition-opacity duration-300" style={{ opacity: dim(1) }}>
        <div className="text-[11px] uppercase tracking-[0.12em] font-medium" style={{ color: '#8D99AE' }}>
          Revenue
        </div>
        <div className="mt-1 text-[26px] md:text-[32px] font-bold tracking-[-0.03em] tabular-nums leading-none"
             style={{ color: 'rgba(255,255,255,0.95)' }}>
          {fmt(revenue)} zl
        </div>
        <div className="mt-1.5 text-[11px] tabular-nums" style={{ color: '#A7B3C9' }}>
          {fmt(cashCollected)} zl collected
        </div>
      </div>

      {/* Profit - PRIMARY */}
      <div className="min-w-0 transition-opacity duration-300" style={{ opacity: dim(2) }}>
        <div className="text-[11px] uppercase tracking-[0.12em] font-medium" style={{ color: '#8D99AE' }}>
          Profit
        </div>
        <div className="mt-1 text-[24px] md:text-[28px] font-semibold tracking-[-0.03em] tabular-nums leading-none"
             style={{ color: 'rgba(255,255,255,0.88)' }}>
          {fmt(projectedProfit)} zl
        </div>
        <div className="mt-1.5 text-[11px] tabular-nums" style={{ color: '#A7B3C9' }}>
          {fmt(currentProfit)} zl current
        </div>
      </div>

      {/* Ad Spend - SUBORDINATE */}
      <div className="min-w-0 transition-opacity duration-300" style={{ opacity: dim(3) }}>
        <div className="text-[11px] uppercase tracking-[0.12em] font-medium" style={{ color: '#8D99AE' }}>
          Ad spend
        </div>
        <div className="mt-1 text-[15px] md:text-[16px] font-normal tracking-[-0.01em] tabular-nums leading-none"
             style={{ color: 'rgba(255,255,255,0.48)' }}>
          {fmt(adSpend)} zl
        </div>
        <div className="mt-1.5 text-[11px] tabular-nums" style={{ color: '#A7B3C9' }}>
          60K paid + 60.5K organic
        </div>
      </div>
    </div>
  );
};

export default MetricsBar;
