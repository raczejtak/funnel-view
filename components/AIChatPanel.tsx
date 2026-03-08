
import React, { useState } from 'react';
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AIChatPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChartData {
  type: 'bar' | 'area';
  data: { name: string; value: number }[];
  title: string;
  highlightIndex?: number;
  highlightColor?: string;
}

interface ChatMessage {
  role: 'user' | 'ai';
  text: string;
  chart?: ChartData;
  canVisualize?: boolean;
}

const demoMessages: ChatMessage[] = [
  {
    role: 'user',
    text: 'Why did conversions drop on Thursday?',
  },
  {
    role: 'ai',
    text: 'Thursday saw a 12% dip in conversion rate (11% vs 12.3% weekly avg). Two factors:\n\n1. CTA copy change on Wednesday shifted messaging\n2. Ad creative rotation brought in colder traffic\n\nConsider reverting to the previous CTA or running A/B test.',
    canVisualize: true,
    chart: {
      type: 'bar',
      title: 'Conversion Rate by Day',
      data: [
        { name: 'Mon', value: 12.1 },
        { name: 'Tue', value: 12.8 },
        { name: 'Wed', value: 12.3 },
        { name: 'Thu', value: 11.0 },
        { name: 'Fri', value: 14.0 },
        { name: 'Sat', value: 13.2 },
        { name: 'Sun', value: 12.5 },
      ],
      highlightIndex: 3,
      highlightColor: '#EF4444',
    },
  },
  {
    role: 'user',
    text: "What's our best performing day?",
  },
  {
    role: 'ai',
    text: 'Friday is your top performer at 14% conversion rate — 13.8% above weekly average. This correlates with the new ad creative launched that day.',
    canVisualize: true,
    chart: {
      type: 'area',
      title: 'Weekly Conversion Trend',
      data: [
        { name: 'Mon', value: 12.1 },
        { name: 'Tue', value: 12.8 },
        { name: 'Wed', value: 12.3 },
        { name: 'Thu', value: 11.0 },
        { name: 'Fri', value: 14.0 },
        { name: 'Sat', value: 13.2 },
        { name: 'Sun', value: 12.5 },
      ],
      highlightIndex: 4,
      highlightColor: '#10B981',
    },
  },
];

const InlineChart: React.FC<{ chart: ChartData }> = ({ chart }) => {
  const defaultColor = '#007AFF';

  return (
    <div
      className="glass-v2 edge-light rounded-lg p-3 mt-3 relative overflow-hidden noise"
      style={{
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 1px 2px rgba(0,0,0,0.2), 0 4px 12px rgba(0,0,0,0.15)',
      }}
    >
      <p className="text-[#94A3B8] text-[10px] font-bold uppercase tracking-widest mb-2">{chart.title}</p>
      <div style={{ height: 160 }}>
        <ResponsiveContainer width="100%" height="100%">
          {chart.type === 'bar' ? (
            <BarChart data={chart.data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(17,24,39,0.95)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                  fontSize: '11px',
                  color: '#F1F5F9',
                }}
                formatter={(value: number) => [`${value}%`, 'Conv. Rate']}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {chart.data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={index === chart.highlightIndex ? (chart.highlightColor || '#EF4444') : defaultColor}
                    fillOpacity={index === chart.highlightIndex ? 1 : 0.6}
                  />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <AreaChart data={chart.data} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="chatAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#007AFF" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#007AFF" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 10 }} axisLine={false} tickLine={false} domain={['dataMin - 1', 'dataMax + 1']} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(17,24,39,0.95)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '8px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
                  fontSize: '11px',
                  color: '#F1F5F9',
                }}
                formatter={(value: number) => [`${value}%`, 'Conv. Rate']}
              />
              <Area
                type="monotone"
                dataKey="value"
                stroke="#007AFF"
                strokeWidth={2}
                fill="url(#chatAreaGrad)"
                dot={(props: any) => {
                  const { cx, cy, index } = props;
                  const isHighlighted = index === chart.highlightIndex;
                  return (
                    <circle
                      key={index}
                      cx={cx}
                      cy={cy}
                      r={isHighlighted ? 5 : 3}
                      fill={isHighlighted ? (chart.highlightColor || '#10B981') : '#007AFF'}
                      stroke={isHighlighted ? 'white' : 'none'}
                      strokeWidth={isHighlighted ? 2 : 0}
                    />
                  );
                }}
              />
            </AreaChart>
          )}
        </ResponsiveContainer>
      </div>
      {/* Fast AI Engine branding */}
      <div className="flex items-center gap-1.5 mt-2 opacity-60">
        <div className="w-1.5 h-1.5 rounded-full bg-[#007AFF]" style={{ animation: 'glow-soft 3s ease-in-out infinite' }} />
        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2.5" strokeLinecap="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        <span className="text-[#6B7280] text-[9px] font-semibold uppercase tracking-widest">Powered by Fast AI Engine</span>
      </div>
    </div>
  );
};

const VisualizeButton: React.FC<{ onClick: () => void; loading: boolean }> = ({ onClick, loading }) => (
  <button
    onClick={onClick}
    disabled={loading}
    className="mt-2 flex items-center gap-2 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-300 hover:scale-[1.02]"
    style={{
      color: '#60A5FA',
      border: '1px solid rgba(59,130,246,0.25)',
      background: loading ? 'rgba(59,130,246,0.1)' : 'rgba(59,130,246,0.05)',
    }}
  >
    {loading ? (
      <>
        <div className="flex gap-1">
          <div className="w-1 h-1 rounded-full bg-[#60A5FA]" style={{ animation: 'glow-soft 1s ease-in-out infinite' }} />
          <div className="w-1 h-1 rounded-full bg-[#60A5FA]" style={{ animation: 'glow-soft 1s ease-in-out 0.2s infinite' }} />
          <div className="w-1 h-1 rounded-full bg-[#60A5FA]" style={{ animation: 'glow-soft 1s ease-in-out 0.4s infinite' }} />
        </div>
        <span>Analyzing data...</span>
      </>
    ) : (
      <>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <rect x="3" y="3" width="7" height="18" rx="1" />
          <rect x="14" y="9" width="7" height="12" rx="1" />
        </svg>
        <span>Visualize Data</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      </>
    )}
  </button>
);

const AIChatPanel: React.FC<AIChatPanelProps> = ({ isOpen, onClose }) => {
  const [visibleCharts, setVisibleCharts] = useState<Record<number, boolean>>({});
  const [loadingCharts, setLoadingCharts] = useState<Record<number, boolean>>({});

  if (!isOpen) return null;

  const handleVisualize = (index: number) => {
    setLoadingCharts(prev => ({ ...prev, [index]: true }));
    setTimeout(() => {
      setLoadingCharts(prev => ({ ...prev, [index]: false }));
      setVisibleCharts(prev => ({ ...prev, [index]: true }));
    }, 1200);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className="fixed top-0 right-0 h-full w-full sm:w-[440px] z-50 flex flex-col"
        style={{
          background: 'rgba(17, 24, 39, 0.94)',
          backdropFilter: 'blur(40px) saturate(1.4)',
          WebkitBackdropFilter: 'blur(40px) saturate(1.4)',
          borderLeft: '1px solid rgba(255,255,255,0.06)',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.5), inset 1px 0 0 rgba(255,255,255,0.04)',
          animation: 'slide-in-spring 0.5s var(--ease-spring) both',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center relative"
              style={{
                background: 'linear-gradient(135deg, #007AFF, #0051D5)',
                boxShadow: '0 0 16px rgba(0,122,255,0.3)',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-[#F9FAFB] text-sm font-semibold">Senior Data Analyst</h3>
              <p className="text-[#6B7280] text-[11px]">Setor AI Intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#007AFF]/10 border border-[#007AFF]/15">
              <div className="w-1.5 h-1.5 rounded-full bg-[#007AFF]" style={{ animation: 'glow-soft 2s ease-in-out infinite' }} />
              <span className="text-[#60A5FA] text-[10px] font-semibold">27 questions / week</span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#9CA3AF] hover:text-white hover:bg-white/5 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* See History */}
        <div className="px-5 py-2.5 border-b border-white/5">
          <button className="text-[#007AFF] text-[12px] font-semibold hover:underline transition-all">
            See History
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {demoMessages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[90%] ${msg.role === 'user' ? '' : ''}`}>
                <div
                  className={`rounded-2xl px-4 py-3 relative overflow-hidden ${
                    msg.role === 'user' ? 'text-white' : ''
                  }`}
                  style={
                    msg.role === 'user'
                      ? {
                          background: 'linear-gradient(135deg, #007AFF, #0051D5)',
                          boxShadow: '0 2px 8px rgba(0,122,255,0.25)',
                        }
                      : {
                          background: 'rgba(31, 41, 55, 0.7)',
                          border: '1px solid rgba(255,255,255,0.06)',
                          borderLeft: '2px solid rgba(59,130,246,0.4)',
                        }
                  }
                >
                  {/* Edge light on user messages */}
                  {msg.role === 'user' && (
                    <div
                      className="absolute top-0 left-0 right-0 h-px"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3) 50%, transparent)',
                      }}
                    />
                  )}
                  <p
                    className={`text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.role === 'ai' ? 'text-[#D1D5DB]' : ''
                    }`}
                  >
                    {msg.text}
                  </p>
                </div>

                {/* Visualize Data button */}
                {msg.role === 'ai' && msg.canVisualize && !visibleCharts[i] && (
                  <VisualizeButton
                    onClick={() => handleVisualize(i)}
                    loading={!!loadingCharts[i]}
                  />
                )}

                {/* Inline chart */}
                {msg.role === 'ai' && msg.chart && visibleCharts[i] && (
                  <div style={{ animation: 'fade-in-up 0.4s var(--ease-spring) both' }}>
                    <InlineChart chart={msg.chart} />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 border-t border-white/5">
          <div
            className="glass-v2 flex items-center gap-2 px-4 py-3 rounded-xl"
            style={{
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 1px 2px rgba(0,0,0,0.2)',
            }}
          >
            <input
              type="text"
              placeholder="Ask a question..."
              disabled
              className="flex-1 bg-transparent text-[#F9FAFB] text-sm placeholder-[#6B7280] focus:outline-none disabled:cursor-not-allowed"
            />
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(0,122,255,0.2), rgba(0,81,213,0.2))',
                border: '1px solid rgba(59,130,246,0.2)',
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#007AFF" strokeWidth="2" strokeLinecap="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIChatPanel;
