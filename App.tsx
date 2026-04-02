
import React, { useState } from 'react';
import MetricsBar from './components/MetricsBar';
import HeroFunnelCard from './components/HeroFunnelCard';
import BottomRow from './components/BottomRow';
import AIChatPanel from './components/AIChatPanel';
import InsightsPanel from './components/InsightsPanel';

const cardStyle: React.CSSProperties = {
  background: '#151D2E',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '16px',
  boxShadow: '0 10px 30px rgba(0,0,0,0.22)',
};

const App: React.FC = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  return (
    <main className="min-h-screen" style={{ background: '#0B1120' }}>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-12 gap-5">

          {/* Row 1: KPI Overview - full width */}
          <section className="col-span-12 p-6" style={cardStyle}>
            <MetricsBar onOpenChat={() => setChatOpen(true)} hoveredFunnelStage={hoveredStage} />
          </section>

          {/* Row 2: Primary analysis lane (8 cols) + Insights rail (4 cols) */}
          <section className="col-span-12 xl:col-span-8 flex flex-col gap-5">
            {/* Pipeline funnel */}
            <div className="p-6" style={cardStyle}>
              <HeroFunnelCard onOpenChat={() => setChatOpen(true)} onStageHover={setHoveredStage} />
            </div>

            {/* Conversion trend */}
            <div className="p-6" style={cardStyle}>
              <BottomRow />
            </div>
          </section>

          {/* Insights rail - sticky */}
          <aside className="col-span-12 xl:col-span-4">
            <div className="xl:sticky xl:top-6 flex flex-col gap-5">
              <InsightsPanel />
            </div>
          </aside>
        </div>
      </div>

      <AIChatPanel isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </main>
  );
};

export default App;
