
import React, { useState } from 'react';

/* ── Cute inline SVG icons ── */
const IconROAS = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);
const IconCashROAS = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v12M8 9.5c0-1.38 1.79-2.5 4-2.5s4 1.12 4 2.5-1.79 2.5-4 2.5-4 1.12-4 2.5 1.79 2.5 4 2.5" />
  </svg>
);
const IconRevenue = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" />
    <path d="M16 3v4M8 3v4M12 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
  </svg>
);
const IconCashCollected = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7" />
    <path d="M16 19l2 2 4-4" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);
const IconProfit = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
  </svg>
);
const IconCurrentProfit = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </svg>
);
const IconCost = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 8v8M8 12h8" />
  </svg>
);
const IconPaid = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);
const IconOrganic = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22c1-5 6-10 10-12C16 8 12 2 12 2s-4 6-10 8c4 2 9 7 10 12z" />
  </svg>
);


/* ── Ranking badge ── */
const RankBadge: React.FC<{ rank: string; color: string }> = ({ rank, color }) => {
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  return (
    <div className="relative">
      <div
        className="flex items-center gap-1.5 px-2 py-0.5 rounded-full cursor-default select-none"
        style={{
          background: `${color}10`,
          border: `1px solid ${color}25`,
        }}
        onMouseEnter={() => setShowLeaderboard(true)}
        onMouseLeave={() => setShowLeaderboard(false)}
      >
        <div className="w-1 h-1 rounded-full" style={{ background: color, boxShadow: `0 0 4px ${color}80` }} />
        <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color }}>{rank}</span>
      </div>
      {showLeaderboard && (
        <div
          className="absolute top-full right-0 mt-2 z-50 w-52 glass-elevated-v2 edge-light rounded-xl p-3"
          style={{ animation: 'tooltip-pop 0.25s var(--ease-spring) both' }}
        >
          <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-widest mb-2">Leaderboard</p>
          <div className="flex flex-col gap-1.5 mb-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#F1F5F9]">🥇 DJ</span>
              <span className="text-[10px] text-[#34D399] font-semibold">1.5x above avg</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#F1F5F9]">🥈 AG</span>
              <span className="text-[10px] text-[#60A5FA] font-semibold">1.2x above avg</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[#F1F5F9]">🥉 MR</span>
              <span className="text-[10px] text-[#94A3B8] font-semibold">1.1x above avg</span>
            </div>
          </div>
          <div className="border-t border-white/5 pt-1.5">
            <p className="text-[9px] text-[#475569]">1 PLN ≈ $0.25 USD (rate: 4.0)</p>
          </div>
        </div>
      )}
    </div>
  );
};

/* ── Ghost button ── */
const GhostButton: React.FC<{ label: string; color: string; onClick?: () => void }> = ({ label, color, onClick }) => (
  <button
    onClick={onClick}
    className="mt-2.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 hover:scale-[1.03]"
    style={{
      background: 'transparent',
      border: `1px solid ${color}30`,
      color: color,
    }}
    onMouseEnter={e => {
      (e.target as HTMLElement).style.background = `${color}10`;
      (e.target as HTMLElement).style.borderColor = `${color}50`;
    }}
    onMouseLeave={e => {
      (e.target as HTMLElement).style.background = 'transparent';
      (e.target as HTMLElement).style.borderColor = `${color}30`;
    }}
  >
    {label}
  </button>
);

interface MetricsBarProps {
  onOpenChat?: () => void;
}

const MetricsBar: React.FC<MetricsBarProps> = ({ onOpenChat }) => {
  const cardBase = "col-span-1 sm:col-span-1 lg:col-span-3 rounded-xl p-5 relative overflow-hidden group cursor-pointer hover-3d edge-light";

  const handleCardClick = () => {
    if (onOpenChat) onOpenChat();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 lg:gap-4">
      {/* ═══ ROAS Hero ═══ */}
      <div
        className={cardBase}
        onClick={handleCardClick}
        style={{
          background: 'linear-gradient(145deg, rgba(37,99,235,0.14), rgba(29,78,216,0.06), rgba(11,17,32,0.7))',
          backdropFilter: 'blur(32px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(32px) saturate(1.4)',
          border: '1px solid rgba(59,130,246,0.18)',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.05),
            0 1px 2px rgba(0,0,0,0.3),
            0 4px 16px rgba(0,0,0,0.25),
            0 16px 48px rgba(0,0,0,0.15),
            0 0 40px rgba(59,130,246,0.06)
          `,
          animation: 'border-breathe 7s ease-in-out infinite',
        }}>
        {/* Atmospheric radial glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 30% -20%, rgba(59,130,246,0.12) 0%, transparent 55%)' }} />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <div className="accent-bar" style={{ background: 'linear-gradient(180deg, #3B82F6, #1D4ED8)', boxShadow: '2px 0 12px rgba(59,130,246,0.2)' }} />
              <div className="pl-3 flex items-center gap-1.5 text-[#64748B]">
                <IconROAS />
                <p className="text-[10px] font-bold uppercase tracking-[0.15em]">ROAS</p>
              </div>
            </div>
            <RankBadge rank="Top 3%" color="#34D399" />
          </div>
          <p className="text-5xl font-extrabold tracking-tight tabular-nums leading-none pl-3 text-gradient-blue"
             style={{ textShadow: '0 0 40px rgba(59,130,246,0.25)' }}>
            8.2x
          </p>
          <div className="mt-4 pt-3 border-t border-[#3B82F6]/15 pl-3">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[#475569]"><IconCashROAS /></span>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B]">Cash ROAS</p>
            </div>
            <p className="text-[#CBD5E1] text-xl font-bold tabular-nums leading-tight">4.97x</p>
          </div>
          <div className="mt-3 pl-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full" style={{
            background: 'rgba(59,130,246,0.08)',
            border: '1px solid rgba(59,130,246,0.15)',
          }}>
            <div className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" style={{ animation: 'glow-soft 3s ease-in-out infinite', boxShadow: '0 0 6px rgba(96,165,250,0.5)' }} />
            <span className="text-[#60A5FA] text-[11px] font-semibold">Industry avg: 2.1x</span>
          </div>
        </div>
        {/* Hover glow */}
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
             style={{ boxShadow: '0 0 50px rgba(59,130,246,0.12), inset 0 0 30px rgba(59,130,246,0.03)' }} />
        {/* Atmospheric bleed under card */}
        <div className="absolute -bottom-4 left-[10%] right-[10%] h-8 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.06) 0%, transparent 70%)', filter: 'blur(8px)' }} />
      </div>

      {/* ═══ Revenue ═══ */}
      <div
        className={cardBase}
        onClick={handleCardClick}
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(28px) saturate(1.3)',
          WebkitBackdropFilter: 'blur(28px) saturate(1.3)',
          border: '1px solid var(--border-subtle)',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.04),
            0 1px 2px rgba(0,0,0,0.25),
            0 4px 16px rgba(0,0,0,0.2),
            0 16px 48px rgba(0,0,0,0.12)
          `,
          animation: 'border-breathe 8s ease-in-out infinite',
        }}>
        <div className="accent-bar" style={{ background: 'linear-gradient(180deg, #10B981, #059669)', boxShadow: '2px 0 10px rgba(16,185,129,0.15)' }} />
        <div className="relative z-10 pl-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-[#64748B]">
              <IconRevenue />
              <p className="text-[10px] font-bold uppercase tracking-[0.15em]">Revenue</p>
            </div>
            <RankBadge rank="Top 5%" color="#34D399" />
          </div>
          <p className="text-3xl font-extrabold tracking-tight tabular-nums leading-none text-gradient-green">984,000 zł</p>
          <div className="mt-4 pt-3 border-t border-white/5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[#475569]"><IconCashCollected /></span>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B]">Cash Collected</p>
            </div>
            <p className="text-[#CBD5E1] text-lg font-bold tabular-nums leading-tight">598,500 zł</p>
          </div>
          <div className="flex items-center gap-2 mt-2.5">
            <GhostButton label="+ Add Sales" color="#10B981" />
          </div>
        </div>
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
             style={{ boxShadow: '0 0 40px rgba(16,185,129,0.08), inset 0 0 20px rgba(16,185,129,0.02)' }} />
        <div className="absolute -bottom-4 left-[10%] right-[10%] h-8 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse, rgba(16,185,129,0.05) 0%, transparent 70%)', filter: 'blur(8px)' }} />
      </div>

      {/* ═══ Profit ═══ */}
      <div
        className={cardBase}
        onClick={handleCardClick}
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(28px) saturate(1.3)',
          WebkitBackdropFilter: 'blur(28px) saturate(1.3)',
          border: '1px solid var(--border-subtle)',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.04),
            0 1px 2px rgba(0,0,0,0.25),
            0 4px 16px rgba(0,0,0,0.2),
            0 16px 48px rgba(0,0,0,0.12)
          `,
          animation: 'border-breathe 9s ease-in-out infinite',
        }}>
        <div className="accent-bar" style={{ background: 'linear-gradient(180deg, #34D399, #10B981)', boxShadow: '2px 0 10px rgba(52,211,153,0.15)' }} />
        <div className="relative z-10 pl-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-[#64748B]">
              <IconProfit />
              <p className="text-[10px] font-bold uppercase tracking-[0.15em]">Projected Profit</p>
            </div>
            <RankBadge rank="Top 5%" color="#34D399" />
          </div>
          <p className="text-3xl font-extrabold tracking-tight tabular-nums leading-none text-gradient-green">863,500 zł</p>
          <div className="mt-4 pt-3 border-t border-white/5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-[#475569]"><IconCurrentProfit /></span>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B]">Current Profit</p>
            </div>
            <p className="text-[#CBD5E1] text-lg font-bold tabular-nums leading-tight">478,000 zł</p>
          </div>
        </div>
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
             style={{ boxShadow: '0 0 40px rgba(52,211,153,0.08), inset 0 0 20px rgba(52,211,153,0.02)' }} />
        <div className="absolute -bottom-4 left-[10%] right-[10%] h-8 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse, rgba(52,211,153,0.04) 0%, transparent 70%)', filter: 'blur(8px)' }} />
      </div>

      {/* ═══ Cost ═══ */}
      <div
        className={cardBase}
        onClick={handleCardClick}
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(28px) saturate(1.3)',
          WebkitBackdropFilter: 'blur(28px) saturate(1.3)',
          border: '1px solid var(--border-subtle)',
          boxShadow: `
            inset 0 1px 0 rgba(255,255,255,0.04),
            0 1px 2px rgba(0,0,0,0.25),
            0 4px 16px rgba(0,0,0,0.2),
            0 16px 48px rgba(0,0,0,0.12)
          `,
          animation: 'border-breathe 10s ease-in-out infinite',
        }}>
        <div className="accent-bar" style={{ background: 'linear-gradient(180deg, #FBBF24, #D97706)', boxShadow: '2px 0 10px rgba(245,158,11,0.15)' }} />
        <div className="relative z-10 pl-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-[#64748B]">
              <IconCost />
              <p className="text-[10px] font-bold uppercase tracking-[0.15em]">Total Ad Spend</p>
            </div>
            <RankBadge rank="Top 15%" color="#60A5FA" />
          </div>
          <p className="text-3xl font-extrabold tracking-tight tabular-nums leading-none text-gradient-amber">120,532 zł</p>
          <div className="mt-4 pt-3 border-t border-white/5">
            <div className="flex gap-5">
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="text-[#D97706]"><IconPaid /></span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B]">Paid</p>
                </div>
                <p className="text-[#CBD5E1] text-sm font-bold tabular-nums">60,000 zł</p>
              </div>
              <div>
                <div className="flex items-center gap-1 mb-0.5">
                  <span className="text-[#059669]"><IconOrganic /></span>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#64748B]">Organic</p>
                </div>
                <p className="text-[#CBD5E1] text-sm font-bold tabular-nums">60,532 zł</p>
              </div>
            </div>
          </div>
          <GhostButton label="+ Add Costs" color="#F59E0B" />
        </div>
        <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
             style={{ boxShadow: '0 0 40px rgba(245,158,11,0.08), inset 0 0 20px rgba(245,158,11,0.02)' }} />
        <div className="absolute -bottom-4 left-[10%] right-[10%] h-8 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse, rgba(245,158,11,0.04) 0%, transparent 70%)', filter: 'blur(8px)' }} />
      </div>
    </div>
  );
};

export default MetricsBar;
