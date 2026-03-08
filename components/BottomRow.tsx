
import React, { useState } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
  ReferenceLine,
} from 'recharts';

interface DataPoint {
  name: string;
  val: number;
  note?: string;
}

const initialData: DataPoint[] = [
  { name: 'Mon', val: 7 },
  { name: 'Tue', val: 9 },
  { name: 'Wed', val: 12, note: 'Changed CTA copy' },
  { name: 'Thu', val: 11 },
  { name: 'Fri', val: 14, note: 'New ad creative' },
  { name: 'Sat', val: 13 },
  { name: 'Sun', val: 12.1, note: 'Landing page A/B test' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const point = payload[0]?.payload as DataPoint;
  return (
    <div style={{
      background: 'rgba(17, 24, 39, 0.88)',
      backdropFilter: 'blur(20px) saturate(1.3)',
      WebkitBackdropFilter: 'blur(20px) saturate(1.3)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '12px',
      padding: '12px 16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 1px rgba(255,255,255,0.05)',
    }}>
      <p style={{ color: '#9CA3AF', fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{label}</p>
      <p style={{ color: '#007AFF', fontSize: '18px', fontWeight: 700, fontVariantNumeric: 'tabular-nums', textShadow: '0 0 12px rgba(0,122,255,0.3)' }}>{payload[0].value}%</p>
      {point.note && (
        <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#F59E0B' }} />
            <p style={{ color: '#F59E0B', fontSize: '11px', fontWeight: 500 }}>{point.note}</p>
          </div>
        </div>
      )}
    </div>
  );
};

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  if (!cx || !cy) return null;
  if (!payload.note) {
    return (
      <circle cx={cx} cy={cy} r={4} fill="#007AFF" stroke="#111827" strokeWidth={2.5}
              style={{ filter: 'drop-shadow(0 0 4px rgba(0,122,255,0.4))' }} />
    );
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={5} fill="#F59E0B" stroke="#111827" strokeWidth={2.5}
              style={{ filter: 'drop-shadow(0 0 6px rgba(245,158,11,0.5))' }} />
      <circle cx={cx} cy={cy} r={9} fill="none" stroke="#F59E0B" strokeWidth={1} opacity={0.3}
              style={{ animation: 'note-pulse 2s ease-in-out infinite' }} />
    </g>
  );
};

const BottomRow: React.FC = () => {
  const [data] = useState<DataPoint[]>(initialData);
  const [addingNote, setAddingNote] = useState(false);
  const [noteText, setNoteText] = useState('');

  const noteDays = data.filter(d => d.note);

  return (
    <div className="glass-elevated rounded-xl p-4 sm:p-6 relative noise"
         style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04), 0 4px 16px rgba(0,0,0,0.3)' }}>
      {/* Top blue accent line */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #007AFF30 30%, #007AFF50 50%, #007AFF30 70%, transparent)' }} />

      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full bg-[#007AFF]" />
          <h4 className="text-[#F9FAFB] text-[13px] font-semibold uppercase tracking-widest">Conversion Trend</h4>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAddingNote(!addingNote)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#9CA3AF] hover:text-[#F59E0B] hover:bg-[#F59E0B]/10 border border-white/5 hover:border-[#F59E0B]/20 transition-all duration-200 text-sm font-bold"
          >
            +
          </button>
          <div className="flex gap-2 items-center px-3 py-1.5 rounded-full bg-[#007AFF]/8 border border-[#007AFF]/15">
            <div className="w-2 h-2 rounded-full bg-[#007AFF]" style={{ boxShadow: '0 0 6px rgba(0,122,255,0.5)' }} />
            <span className="text-[#9CA3AF] text-[11px] font-semibold uppercase tracking-wider hidden sm:inline">Conversion Rate</span>
          </div>
        </div>
      </div>

      {/* Add note input */}
      {addingNote && (
        <div className="flex items-center gap-2 mb-4" style={{ animation: 'tooltip-pop 0.2s ease-out both' }}>
          <input
            type="text"
            placeholder="Type a test note..."
            value={noteText}
            onChange={e => setNoteText(e.target.value)}
            className="flex-1 text-sm text-[#F9FAFB] placeholder-[#6B7280] focus:outline-none px-3 py-2 rounded-lg"
            style={{
              background: 'rgba(17,24,39,0.6)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(12px)',
            }}
          />
          <button
            onClick={() => { setAddingNote(false); setNoteText(''); }}
            className="text-[#9CA3AF] text-xs hover:text-white transition-colors px-2 py-1"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Note legend */}
      {noteDays.length > 0 && (
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-4">
          {noteDays.map(d => (
            <div key={d.name} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F59E0B]/8 border border-[#F59E0B]/15">
              <div className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
              <span className="text-[#F59E0B] text-[10px] font-semibold">{d.name}: {d.note}</span>
            </div>
          ))}
        </div>
      )}

      <div className="h-[180px] sm:h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#007AFF" stopOpacity={0.20} />
                <stop offset="60%" stopColor="#007AFF" stopOpacity={0.06} />
                <stop offset="100%" stopColor="#007AFF" stopOpacity={0} />
              </linearGradient>
              <filter id="glowLine">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.04)" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
              dy={8}
            />
            <YAxis
              domain={[4, 16]}
              ticks={[4, 8, 12, 16]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9CA3AF', fontSize: 12, fontWeight: 500 }}
              tickFormatter={(val) => `${val}%`}
            />
            <Tooltip content={<CustomTooltip />} />
            {data.map((d, i) => d.note ? (
              <ReferenceLine key={i} x={d.name} stroke="#F59E0B" strokeDasharray="4 4" strokeOpacity={0.25} />
            ) : null)}
            <Area
              type="monotone"
              dataKey="val"
              stroke="#007AFF"
              strokeWidth={2.5}
              fill="url(#blueGradient)"
              filter="url(#glowLine)"
              dot={<CustomDot />}
              activeDot={{ r: 7, fill: '#007AFF', stroke: '#F9FAFB', strokeWidth: 2.5, style: { filter: 'drop-shadow(0 0 6px rgba(0,122,255,0.5))' } as any }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BottomRow;
