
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
      <circle cx={cx} cy={cy} r={3.5} fill="#007AFF" stroke="#0A0F1A" strokeWidth={2}
              style={{ filter: 'drop-shadow(0 0 8px rgba(0,122,255,0.5))' }} />
    );
  }
  return (
    <g>
      <circle cx={cx} cy={cy} r={3.5} fill="#C99B30" stroke="#0A0F1A" strokeWidth={2}
              style={{ filter: 'drop-shadow(0 0 6px rgba(201,155,48,0.4))' }} />
      <circle cx={cx} cy={cy} r={8} fill="none" stroke="#C99B30" strokeWidth={0.5} opacity={0.15} />
    </g>
  );
};

const BottomRow: React.FC = () => {
  const [data] = useState<DataPoint[]>(initialData);
  const [addingNote, setAddingNote] = useState(false);
  const [noteText, setNoteText] = useState('');

  const noteDays = data.filter(d => d.note);

  return (
    <div className="group">

      <div className="flex justify-between items-center mb-3 sm:mb-4">
        <div className="flex items-center gap-3">
          <div className="w-1 h-5 rounded-full bg-[#3B82F6] opacity-60" />
          <h4 className="text-[12px] font-semibold uppercase tracking-[0.10em]" style={{ color: 'rgba(255,255,255,0.62)' }}>Conversion Trend</h4>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setAddingNote(!addingNote)}
            className="w-7 h-7 rounded-[10px] flex items-center justify-center text-[#d4a12f] hover:text-[#e8b84a] hover:bg-[#d4a12f]/12 border border-[#d4a12f]/20 hover:border-[#d4a12f]/35 transition-all duration-200 text-sm font-bold"
          >
            +
          </button>
          <div className="flex gap-2 items-center px-3 py-1.5 rounded-[10px]" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
            <div className="w-2 h-2 rounded-full bg-[#2f7cff]" />
            <span className="text-[11px] font-semibold uppercase tracking-wider hidden sm:inline" style={{ color: 'rgba(255,255,255,0.56)' }}>Conversion Rate</span>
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
        <div className="mb-3 px-3 py-2 rounded-lg flex flex-wrap items-center gap-2 sm:gap-3"
             style={{ background: 'rgba(245,158,11,0.02)', border: '1px solid rgba(245,158,11,0.05)' }}>
          <span className="text-[9px] text-[#8B7A50] font-bold uppercase tracking-widest mr-1">Changes:</span>
          {noteDays.map(d => (
            <div key={d.name} className="flex items-center gap-1 px-2 py-1 rounded-full" style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.08)' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-[#C99B30]" />
              <span className="text-[#B8943A] text-[10px] font-medium">{d.name}: {d.note}</span>
            </div>
          ))}
        </div>
      )}

      <div className="h-[180px] sm:h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.15} />
                <stop offset="30%" stopColor="#007AFF" stopOpacity={0.08} />
                <stop offset="70%" stopColor="#007AFF" stopOpacity={0.03} />
                <stop offset="100%" stopColor="#007AFF" stopOpacity={0} />
              </linearGradient>
              {/* glow filter removed - restraint */}
            </defs>
            <CartesianGrid strokeDasharray="3 8" vertical={false} stroke="rgba(180,198,235,0.07)" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(198,210,235,0.68)', fontSize: 11, fontWeight: 600 }}
              dy={8}
            />
            <YAxis
              domain={[4, 16]}
              ticks={[4, 8, 12, 16]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'rgba(198,210,235,0.68)', fontSize: 11, fontWeight: 600 }}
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
              strokeWidth={2}
              fill="url(#blueGradient)"
                            dot={<CustomDot />}
              activeDot={{ r: 6, fill: '#007AFF', stroke: '#0A0F1A', strokeWidth: 2, style: { filter: 'drop-shadow(0 0 12px rgba(0,122,255,0.6))' } as any }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BottomRow;
