
import React, { useState } from 'react';
import MetricsBar from './components/MetricsBar';
import HeroFunnelCard from './components/HeroFunnelCard';
import BottomRow from './components/BottomRow';
import AIChatPanel from './components/AIChatPanel';
import RolexReferral from './components/RolexReferral';
import InsightsPanel from './components/InsightsPanel';
import ViralHooksPanel from './components/ViralHooksPanel';
import ContentNotepad from './components/ContentNotepad';

const App: React.FC = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="min-h-screen flex justify-center px-4 py-4 sm:px-6 sm:pt-8 sm:pb-6 relative" style={{ background: 'var(--bg-void)' }}>

      {/* ═══ SUBTLE SETOR LOGO WATERMARK ═══ */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center" style={{ zIndex: 0 }}>
        <svg width="600" height="600" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.012 }}>
          <text x="100" y="100" textAnchor="middle" dominantBaseline="central"
                fontFamily="Inter, system-ui" fontWeight="800" fontSize="48" fill="white"
                letterSpacing="0.1em">
            SETOR
          </text>
          <text x="100" y="140" textAnchor="middle" dominantBaseline="central"
                fontFamily="Inter, system-ui" fontWeight="300" fontSize="16" fill="white"
                letterSpacing="0.3em">
            AI
          </text>
        </svg>
      </div>

      {/* ═══ LIQUID METAL AURORA — organic, slow, chromatic split ═══ */}
      {/* Primary blue — deep, cool */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 45% at 18% 25%, rgba(37,99,235,0.04), transparent)',
        animation: 'aurora-1 35s ease-in-out infinite',
      }} />
      {/* Secondary warm — chromatic amber bleed */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 55% 70% at 75% 55%, rgba(217,119,6,0.018), transparent)',
        animation: 'aurora-2 42s ease-in-out infinite',
      }} />
      {/* Tertiary blue-violet — deep space */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 35% at 50% 8%, rgba(29,78,216,0.025), transparent)',
        animation: 'aurora-3 30s ease-in-out infinite',
      }} />
      {/* Chromatic aberration edge — iridescent strip */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 100% 3% at 40% 50%, rgba(96,165,250,0.015), transparent 50%), radial-gradient(ellipse 100% 3% at 42% 51%, rgba(251,191,36,0.01), transparent 50%)',
        animation: 'aurora-1 50s ease-in-out infinite reverse',
      }} />
      {/* Ambient light bar — slow vertical sweep */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'linear-gradient(0deg, transparent 46%, rgba(148,163,184,0.008) 49%, rgba(148,163,184,0.012) 50%, rgba(148,163,184,0.008) 51%, transparent 54%)',
        animation: 'light-bar 35s ease-in-out infinite',
      }} />
      {/* Top gradient wash */}
      <div className="fixed inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 50% 0%, rgba(37,99,235,0.03) 0%, transparent 55%)',
      }} />
      {/* Noise overlay — more texture */}
      <div className="fixed inset-0 pointer-events-none noise" />

      {/* ═══ MAIN LAYOUT ═══ */}
      <div className="w-full max-w-[1280px] flex flex-col gap-4 sm:gap-5 relative z-10">
        <MetricsBar onOpenChat={() => setChatOpen(true)} />
        <RolexReferral />
        <HeroFunnelCard onOpenChat={() => setChatOpen(true)} />
        <BottomRow />
        <InsightsPanel />
        <ViralHooksPanel />
        <ContentNotepad />
      </div>

      <AIChatPanel isOpen={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  );
};

export default App;
