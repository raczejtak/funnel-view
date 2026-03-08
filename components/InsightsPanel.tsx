
import React, { useState } from 'react';

/* ── Hour-by-hour activity bars — inspired by exponential growth chart ── */
const hourlyData = [
  { hour: '6', val: 2 }, { hour: '7', val: 5 }, { hour: '8', val: 12 },
  { hour: '9', val: 18 }, { hour: '10', val: 25 }, { hour: '11', val: 30 },
  { hour: '12', val: 22 }, { hour: '13', val: 20 }, { hour: '14', val: 28 },
  { hour: '15', val: 32 }, { hour: '16', val: 38 }, { hour: '17', val: 45 },
  { hour: '18', val: 72 }, { hour: '19', val: 95 }, { hour: '20', val: 100 },
  { hour: '21', val: 82 }, { hour: '22', val: 55 }, { hour: '23', val: 28 },
];

const peakHour = hourlyData.reduce((a, b) => (a.val > b.val ? a : b));

const HourlyActivityChart: React.FC = () => (
  <div className="glass-v2 edge-light rounded-xl p-4 relative noise overflow-hidden">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-widest">Hourly Activity</span>
      </div>
      <span className="text-[#3B82F6] text-[10px] font-bold uppercase tracking-wider">Peak: {peakHour.hour}:00</span>
    </div>

    {/* Bars */}
    <div className="flex items-end gap-[3px] h-[100px]">
      {hourlyData.map((d) => {
        const isPeak = d.val === peakHour.val;
        const height = `${d.val}%`;
        return (
          <div key={d.hour} className="flex-1 flex flex-col items-center gap-1">
            <div
              className="w-full rounded-t-sm transition-all duration-500"
              style={{
                height,
                minHeight: '2px',
                background: isPeak
                  ? 'linear-gradient(180deg, #3B82F6, #1D4ED8)'
                  : 'linear-gradient(180deg, rgba(148,163,184,0.4), rgba(148,163,184,0.15))',
                boxShadow: isPeak ? '0 0 12px rgba(59,130,246,0.4), 0 -2px 8px rgba(59,130,246,0.2)' : 'none',
              }}
            />
          </div>
        );
      })}
    </div>

    {/* Hour labels — only show every 3rd */}
    <div className="flex gap-[3px] mt-1.5">
      {hourlyData.map((d, i) => (
        <div key={d.hour} className="flex-1 text-center">
          {i % 3 === 0 && (
            <span className="text-[8px] text-[#475569] font-medium tabular-nums">{d.hour}</span>
          )}
        </div>
      ))}
    </div>

    {/* Insight text */}
    <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" style={{ boxShadow: '0 0 6px rgba(59,130,246,0.5)', animation: 'glow-soft 3s ease-in-out infinite' }} />
      <p className="text-[11px] text-[#94A3B8] font-medium">
        Post between <span className="text-[#F1F5F9] font-bold">18:00–20:00</span> for max conversion
      </p>
    </div>
  </div>
);

/* ── 7-day activity calendar — 80/20 style (highlight top performers) ── */
const weekData = [
  { day: 'Mon', short: 'M', val: 45, posts: 3, leads: 8, revenue: '2.1K' },
  { day: 'Tue', short: 'T', val: 52, posts: 4, leads: 11, revenue: '3.4K' },
  { day: 'Wed', short: 'W', val: 100, posts: 6, leads: 28, revenue: '8.9K' },
  { day: 'Thu', short: 'T', val: 68, posts: 4, leads: 15, revenue: '4.7K' },
  { day: 'Fri', short: 'F', val: 78, posts: 5, leads: 19, revenue: '6.2K' },
  { day: 'Sat', short: 'S', val: 35, posts: 2, leads: 5, revenue: '1.4K' },
  { day: 'Sun', short: 'S', val: 22, posts: 1, leads: 3, revenue: '0.8K' },
];

const totalLeads = weekData.reduce((s, d) => s + d.leads, 0);
const bestDay = weekData.reduce((a, b) => (a.val > b.val ? a : b));
// 80/20: top 2 days (Wed+Fri) = ~53% of leads
const top20Days = ['Wed', 'Fri'];

const WeeklyCalendar: React.FC = () => {
  const [hoveredDay, setHoveredDay] = useState<string | null>(null);

  return (
    <div className="glass-v2 edge-light rounded-xl p-4 relative noise overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-widest">Weekly Pattern</span>
        </div>
        <div className="px-2 py-0.5 rounded-full" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}>
          <span className="text-[#10B981] text-[9px] font-bold">80/20</span>
        </div>
      </div>

      {/* Day grid — 7 squares */}
      <div className="grid grid-cols-7 gap-2">
        {weekData.map((d) => {
          const isBest = d.day === bestDay.day;
          const isTop20 = top20Days.includes(d.day);
          const opacity = d.val / 100;
          const isHov = hoveredDay === d.day;
          return (
            <div
              key={d.day}
              className="relative flex flex-col items-center gap-1.5"
              onMouseEnter={() => setHoveredDay(d.day)}
              onMouseLeave={() => setHoveredDay(null)}
            >
              <div
                className="w-full aspect-square rounded-lg flex flex-col items-center justify-center relative transition-all duration-300 cursor-pointer"
                style={{
                  background: isBest
                    ? 'linear-gradient(135deg, #2563EB, #1D4ED8)'
                    : isTop20
                      ? `linear-gradient(135deg, rgba(59,130,246,${opacity * 0.3}), rgba(37,99,235,${opacity * 0.18}))`
                      : `rgba(59,130,246,${opacity * 0.12})`,
                  border: isBest
                    ? '1px solid rgba(59,130,246,0.5)'
                    : isTop20
                      ? '1px solid rgba(59,130,246,0.2)'
                      : '1px solid rgba(255,255,255,0.04)',
                  boxShadow: isBest
                    ? '0 0 16px rgba(37,99,235,0.3), inset 0 1px 0 rgba(255,255,255,0.1)'
                    : isTop20
                      ? '0 0 8px rgba(59,130,246,0.1)'
                      : 'none',
                  transform: isHov ? 'scale(1.08)' : 'scale(1)',
                }}
              >
                <span className={`text-[13px] font-bold tabular-nums ${isBest || isTop20 ? 'text-white' : 'text-[#94A3B8]'}`}>
                  {d.val}%
                </span>
                {isBest && (
                  <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#3B82F6]"
                       style={{ boxShadow: '0 0 8px rgba(59,130,246,0.6)', animation: 'glow-soft 2s ease-in-out infinite' }} />
                )}
                {isTop20 && !isBest && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#10B981]"
                       style={{ boxShadow: '0 0 6px rgba(16,185,129,0.5)' }} />
                )}
              </div>
              <span className={`text-[9px] font-bold uppercase tracking-wider ${isBest ? 'text-[#3B82F6]' : isTop20 ? 'text-[#60A5FA]' : 'text-[#475569]'}`}>
                {d.day}
              </span>

              {/* Hover detail popup */}
              {isHov && (
                <div
                  className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-50 glass-elevated-v2 rounded-lg px-3 py-2 whitespace-nowrap pointer-events-none"
                  style={{ animation: 'tooltip-pop 0.15s ease-out both', minWidth: '100px' }}
                >
                  <p className="text-[10px] font-bold text-[#F1F5F9] mb-1">{d.day} — {d.val}% activity</p>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[9px] text-[#94A3B8]"><span className="text-[#60A5FA] font-bold">{d.posts}</span> posts</p>
                    <p className="text-[9px] text-[#94A3B8]"><span className="text-[#10B981] font-bold">{d.leads}</span> leads ({Math.round(d.leads / totalLeads * 100)}%)</p>
                    <p className="text-[9px] text-[#94A3B8]"><span className="text-[#F59E0B] font-bold">{d.revenue} zł</span> revenue</p>
                  </div>
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
                       style={{ borderLeft: '4px solid transparent', borderRight: '4px solid transparent', borderTop: '4px solid rgba(17,24,39,0.88)' }} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 80/20 insight */}
      <div className="mt-3 pt-3 border-t border-white/5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1.5 h-1.5 rounded-full bg-[#10B981]" style={{ boxShadow: '0 0 6px rgba(16,185,129,0.5)', animation: 'glow-soft 3s ease-in-out infinite' }} />
          <p className="text-[11px] text-[#94A3B8] font-medium">
            <span className="text-[#F1F5F9] font-bold">Wed + Fri</span> = 53% of all leads (80/20 rule)
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <div className="h-full rounded-full" style={{ width: '53%', background: 'linear-gradient(90deg, #3B82F6, #10B981)', boxShadow: '0 0 8px rgba(59,130,246,0.3)' }} />
          </div>
          <span className="text-[9px] text-[#64748B] font-bold tabular-nums shrink-0">47 / {totalLeads} leads</span>
        </div>
      </div>
    </div>
  );
};

/* ── Top 3 Keywords with Reel library on hover ── */
const keywordReels: Record<string, { title: string; views: string; leads: number }[]> = {
  'SZKOLENIE': [
    { title: 'Jak wybrać szkolenie online w 2026', views: '45K', leads: 12 },
    { title: 'Szkolenie które zmieni Twój biznes', views: '32K', leads: 8 },
    { title: '3 błędy przy wyborze szkolenia', views: '28K', leads: 6 },
  ],
  'START': [
    { title: 'Od zera do pierwszego klienta', views: '67K', leads: 9 },
    { title: 'START — kiedy jest najlepszy moment?', views: '41K', leads: 7 },
    { title: 'Jak wystartować bez budżetu', views: '22K', leads: 5 },
  ],
  '13K': [
    { title: '13K w 30 dni — dokładny breakdown', views: '89K', leads: 15 },
    { title: 'Jak zrobić 13K na Instagramie', views: '55K', leads: 11 },
    { title: '13K MRR case study', views: '38K', leads: 7 },
  ],
};

const topKeywords = [
  { keyword: 'SZKOLENIE', volume: 2400, trend: '+18%' },
  { keyword: 'START', volume: 1850, trend: '+12%' },
  { keyword: '13K', volume: 1200, trend: '+34%' },
];

const KeywordItem: React.FC<{ kw: typeof topKeywords[0]; i: number }> = ({ kw, i }) => {
  const [hovered, setHovered] = useState(false);
  const reels = keywordReels[kw.keyword] || [];

  return (
    <div
      className="relative flex items-center gap-3 transition-all duration-300 hover:translate-x-[2px] cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <span className="text-[#475569] text-[11px] font-bold w-4 shrink-0">{i + 1}.</span>
      <div className="flex-1 flex items-center gap-3">
        <div className="px-3 py-1.5 rounded-lg transition-all duration-200" style={{
          background: hovered ? 'rgba(59,130,246,0.15)' : i === 0 ? 'rgba(59,130,246,0.12)' : 'rgba(255,255,255,0.04)',
          border: `1px solid ${hovered ? 'rgba(59,130,246,0.35)' : i === 0 ? 'rgba(59,130,246,0.25)' : 'rgba(255,255,255,0.06)'}`,
        }}>
          <span className={`text-[16px] font-extrabold tracking-tight ${i === 0 || hovered ? 'text-[#60A5FA]' : 'text-[#F1F5F9]'}`}>
            {kw.keyword}
          </span>
        </div>
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-[#64748B] text-[10px] font-semibold tabular-nums">{kw.volume.toLocaleString()}</span>
          <span className="text-[#10B981] text-[10px] font-bold">{kw.trend}</span>
        </div>
      </div>

      {/* Hover popup — Reels library (appears ABOVE to avoid overlap) */}
      {hovered && reels.length > 0 && (
        <div
          className="absolute left-0 bottom-full mb-2 z-50 w-72 glass-elevated-v2 edge-light rounded-xl p-3"
          style={{ animation: 'tooltip-pop 0.2s var(--ease-spring) both', boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.06)' }}
        >
          <p className="text-[9px] font-bold text-[#64748B] uppercase tracking-widest mb-2">
            Reels with "{kw.keyword}"
          </p>
          <div className="flex flex-col gap-2">
            {reels.map((r, ri) => (
              <div key={ri} className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/[0.03] transition-colors cursor-pointer">
                <div className="w-8 h-8 rounded-md shrink-0 flex items-center justify-center" style={{
                  background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(17,24,39,0.8))',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="white" opacity="0.5">
                    <polygon points="6,3 20,12 6,21" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-[#E2E8F0] font-medium truncate">{r.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[9px] text-[#64748B]">{r.views} views</span>
                    <span className="text-[9px] text-[#10B981] font-bold">{r.leads} leads</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const TopKeywords: React.FC = () => (
  <div className="glass-v2 edge-light rounded-xl p-4 relative noise overflow-hidden">
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <span className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-widest">Top Keywords</span>
      </div>
    </div>

    <div className="flex flex-col gap-3">
      {topKeywords.map((kw, i) => (
        <KeywordItem key={kw.keyword} kw={kw} i={i} />
      ))}
    </div>

    <div className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" style={{ boxShadow: '0 0 6px rgba(59,130,246,0.5)', animation: 'glow-soft 3s ease-in-out infinite' }} />
      <p className="text-[11px] text-[#94A3B8] font-medium">
        <span className="text-[#F1F5F9] font-bold">SZKOLENIE</span> drives most conversions from Reels
      </p>
    </div>
  </div>
);

/* ── Pain Points / Goals / Recommendations ── */
const painPoints = [
  { text: 'I spend 3+ hours replying to DMs manually every day', count: 14, pct: 34 },
  { text: 'Hot leads slip through my message requests unnoticed', count: 11, pct: 27 },
  { text: "I can't tell which followers are actually potential buyers", count: 8, pct: 20 },
];

const goals = [
  { text: 'Automate at least 80% of my DM conversations', count: 18, pct: 44 },
  { text: 'Turn followers into booked calls within 48 hours', count: 12, pct: 29 },
  { text: 'See exactly which content drives real revenue', count: 7, pct: 17 },
];

const recommendations = [
  'Add urgency trigger — "spots filling fast" converts 23% better',
  'Switch CTA from "learn more" to "book a call" — direct intent',
  'Post between 18-20h — your audience engagement peaks there',
];

const contentCTAs = [
  {
    type: 'PROBLEM',
    hook: 'If you\'re still [doing X], you need to hear this',
    script: '"If you\'re still spending 3+ hours on DMs daily, you need to hear this..."',
    source: '14 people had this problem — hook got 1.2M views',
    color: '#F59E0B',
  },
  {
    type: 'GOAL',
    hook: 'I [achieved result] in [time] — here\'s the exact process',
    script: '"I automated 80% of my DM conversations in 2 weeks — here\'s the exact process"',
    source: '18 people want this — hook got 890K views',
    color: '#10B981',
  },
  {
    type: 'OBJECTION',
    hook: 'Stop [common mistake] — do [better approach] instead',
    script: '"Stop thinking automation kills authenticity — do this instead"',
    source: 'Top objection in DMs — hook got 650K views',
    color: '#EF4444',
  },
];

const InsightsPanel: React.FC = () => {
  return (
    <div className="flex flex-col gap-4 sm:gap-5">
      {/* ═══ Activity Intelligence Row ═══ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <HourlyActivityChart />
        <WeeklyCalendar />
        <TopKeywords />
      </div>

      {/* ═══ Setor Marketing Consultant ═══ */}
      <div className="glass-elevated-v2 edge-light rounded-xl p-4 sm:p-6 relative noise"
           style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.25)' }}>

        {/* Blue accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px]" style={{
          background: 'linear-gradient(90deg, transparent 5%, rgba(59,130,246,0.3) 25%, rgba(59,130,246,0.5) 50%, rgba(59,130,246,0.3) 75%, transparent 95%)',
          boxShadow: '0 0 8px rgba(59,130,246,0.1)',
        }} />

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #3B82F6, #1D4ED8)', boxShadow: '2px 0 10px rgba(59,130,246,0.2)' }} />
          <div className="flex items-center gap-2">
            <h4 className="text-[#F1F5F9] text-[13px] font-bold uppercase tracking-widest">Setor Marketing Consultant</h4>
            <div className="px-1.5 py-0.5 rounded-full bg-[#3B82F6]/15 border border-[#3B82F6]/20">
              <span className="text-[#60A5FA] text-[9px] font-bold uppercase tracking-wider">AI</span>
            </div>
          </div>
        </div>

        {/* 3-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
          {/* Column 1: Pain Points */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#F59E0B]" style={{ boxShadow: '0 0 6px rgba(245,158,11,0.4)' }} />
              <h5 className="text-[#F59E0B] text-[11px] font-bold uppercase tracking-widest">Top Pain Points</h5>
            </div>
            <div className="flex flex-col gap-3">
              {painPoints.map((p, i) => (
                <div key={i} className="group/item flex gap-3 items-start transition-all duration-300 hover:translate-x-[2px]">
                  <span className="text-[#475569] text-[11px] font-bold shrink-0 mt-0.5">{i + 1}.</span>
                  <div className="flex-1">
                    <p className="text-[#CBD5E1] text-[12px] leading-relaxed">"{p.text}"</p>
                    <div className="mt-1 inline-flex items-center px-2 py-0.5 rounded-full bg-[#F59E0B]/8 border border-[#F59E0B]/15">
                      <span className="text-[#F59E0B] text-[10px] font-bold">{p.count} people ({p.pct}%)</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Goals */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#10B981]" style={{ boxShadow: '0 0 6px rgba(16,185,129,0.4)' }} />
              <h5 className="text-[#10B981] text-[11px] font-bold uppercase tracking-widest">Top Goals</h5>
            </div>
            <div className="flex flex-col gap-3">
              {goals.map((g, i) => (
                <div key={i} className="group/item flex gap-3 items-start transition-all duration-300 hover:translate-x-[2px]">
                  <span className="text-[#475569] text-[11px] font-bold shrink-0 mt-0.5">{i + 1}.</span>
                  <div className="flex-1">
                    <p className="text-[#CBD5E1] text-[12px] leading-relaxed">"{g.text}"</p>
                    <div className="mt-1 inline-flex items-center px-2 py-0.5 rounded-full bg-[#10B981]/8 border border-[#10B981]/15">
                      <span className="text-[#10B981] text-[10px] font-bold">{g.count} people ({g.pct}%)</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Recommendations */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#3B82F6]" style={{ boxShadow: '0 0 6px rgba(59,130,246,0.4)' }} />
              <h5 className="text-[#3B82F6] text-[11px] font-bold uppercase tracking-widest">Recommendations</h5>
              <div className="px-1 py-0.5 rounded bg-[#3B82F6]/10 border border-[#3B82F6]/15">
                <span className="text-[#60A5FA] text-[8px] font-bold">AI</span>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              {recommendations.map((r, i) => (
                <div key={i} className="group/item flex gap-3 items-start transition-all duration-300 hover:translate-x-[2px]">
                  <div className="w-0.5 h-full min-h-[24px] rounded-full shrink-0 mt-0.5" style={{ background: 'linear-gradient(180deg, #3B82F6, #1D4ED8)' }} />
                  <p className="text-[#E2E8F0] text-[12px] font-medium leading-relaxed">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ Content CTAs — "Make more content about X" ═══ */}
        <div className="mt-5 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2 mb-3">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F1F5F9" strokeWidth="2" strokeLinecap="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <h5 className="text-[#F1F5F9] text-[11px] font-bold uppercase tracking-widest">Your Next 3 Reels</h5>
            <div className="px-1.5 py-0.5 rounded bg-[#10B981]/10 border border-[#10B981]/15">
              <span className="text-[#10B981] text-[8px] font-bold">HIGH IMPACT</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {contentCTAs.map((cta, i) => (
              <div key={i} className="flex flex-col p-3 rounded-lg cursor-pointer transition-all duration-300 hover:translate-y-[-2px]"
                   style={{
                     background: `${cta.color}08`,
                     border: `1px solid ${cta.color}18`,
                   }}>
                <div className="flex items-center gap-2 mb-2">
                  <div className="shrink-0 px-1.5 py-0.5 rounded" style={{ background: `${cta.color}15`, border: `1px solid ${cta.color}20` }}>
                    <span style={{ color: cta.color }} className="text-[8px] font-bold uppercase tracking-widest">{cta.type}</span>
                  </div>
                  <span className="text-[9px] text-[#475569] font-medium">Proven hook:</span>
                </div>
                <p className="text-[10px] text-[#64748B] italic leading-snug mb-1.5">{cta.hook}</p>
                <p className="text-[12px] text-[#E2E8F0] font-semibold leading-snug mb-2">{cta.script}</p>
                <div className="mt-auto flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full" style={{ background: cta.color, boxShadow: `0 0 4px ${cta.color}60` }} />
                  <span className="text-[9px] text-[#64748B] font-medium">{cta.source}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end mt-5 pt-4 border-t border-white/5">
          <div className="shrink-0 px-3 py-1.5 rounded-full" style={{
            background: 'rgba(59,130,246,0.06)',
            border: '1px solid rgba(59,130,246,0.12)',
          }}>
            <span className="text-[#64748B] text-[10px] font-bold uppercase tracking-wider">Based on 41 conversions</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsightsPanel;
