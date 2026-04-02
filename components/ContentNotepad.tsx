
import React, { useState, useRef, useMemo } from 'react';

/* ── Ghost text completions — Setor Ghostwriter ── */
const ghostCompletions: Record<string, string> = {
  'hook:': ' "Stop scrolling if you want to 3x your DM conversions this month..."',
  'pain point:': ' Your audience spends 3+ hours copying the same DM templates. They know there\'s a better way.',
  'story:': ' 6 months ago I was doing exactly what you\'re doing right now. Then everything changed.',
  'result:': ' 13K/month closed from Instagram alone. 30 minutes per day. No manual DMs.',
  'cta:': ' "Link in bio → Book your free strategy call (only 3 spots left this week)"',
  'objection:': ' "But won\'t automation feel impersonal?" — Show them: AI-written DMs get 2.4x more replies than copy-paste.',
  'question:': ' "What would you do with 3 extra hours every single day?"',
  '#': ' Content Brief',
};

const defaultContent = `# Reel Script Draft

Hook: "If you're still sending DMs manually..."

Pain point: You spend 3+ hours every day
copying and pasting the same messages.

Story: I was doing the same thing 6 months ago.
Then I found a way to automate 80% of it.

Result: Now I close 13K/month from Instagram
while spending 30 min/day on DMs.

CTA: Link in bio → book a free strategy call

---
Notes:
- Film between 18-20h (peak engagement)
- Use trending audio from @darekjasion
- Add subtitles (87% watch without sound)`;

const ContentNotepad: React.FC = () => {
  const [content, setContent] = useState(defaultContent);
  const [ghostwriterOn, setGhostwriterOn] = useState(true);
  const [cursorLine, setCursorLine] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const lines = content.split('\n');

  // Track cursor line
  const handleSelect = () => {
    if (textareaRef.current) {
      const pos = textareaRef.current.selectionStart;
      const textBefore = content.substring(0, pos);
      setCursorLine(textBefore.split('\n').length - 1);
    }
  };

  // Ghost text for current line
  const ghostText = useMemo(() => {
    if (!ghostwriterOn || cursorLine < 0 || cursorLine >= lines.length) return '';
    const currentLine = lines[cursorLine].toLowerCase().trim();
    for (const [trigger, completion] of Object.entries(ghostCompletions)) {
      if (currentLine.endsWith(trigger) || currentLine === trigger) {
        return completion;
      }
    }
    return '';
  }, [ghostwriterOn, cursorLine, lines]);

  return (
    <div className="card-glow card-glow-purple card-grid edge-light-bottom">

      {/* ═══ Title Bar ═══ */}
      <div
        role="button"
        tabIndex={0}
        aria-expanded={!isCollapsed}
        aria-label="Toggle content notepad"
        className={`flex items-center justify-between px-4 cursor-pointer select-none ${isCollapsed ? 'py-3.5' : 'py-2.5'}`}
        onClick={() => setIsCollapsed(!isCollapsed)}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsCollapsed(!isCollapsed); } }}
        style={{
          background: 'linear-gradient(180deg, rgba(30,41,59,0.95), rgba(17,24,39,0.98))',
          borderBottom: isCollapsed ? 'none' : '1px solid rgba(255,255,255,0.06)',
        }}>
        {/* Left: window dots + file name */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" style={{ boxShadow: 'inset 0 -1px 2px rgba(0,0,0,0.2)' }} />
            <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" style={{ boxShadow: 'inset 0 -1px 2px rgba(0,0,0,0.2)' }} />
            <div className="w-3 h-3 rounded-full bg-[#28C840]" style={{ boxShadow: 'inset 0 -1px 2px rgba(0,0,0,0.2)' }} />
          </div>
          <div className="flex items-center gap-2">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span className="text-[#94A3B8] text-[12px] font-medium">reel-script.md</span>
            {isCollapsed && (
              <span className="text-[#8B5CF6] text-[10px] ml-1 truncate max-w-[180px] sm:max-w-[300px] inline-block align-bottom opacity-60">
                — {lines.find(l => l.trim().startsWith('Hook'))?.replace(/^#?\s*/, '') || 'Click to expand'}
              </span>
            )}
          </div>
        </div>

        {/* Right: controls */}
        <div className="flex items-center gap-2.5">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round"
               style={{ transform: isCollapsed ? 'rotate(-90deg)' : 'rotate(0)', transition: 'transform 0.2s ease' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>

          {/* Ghostwriter toggle */}
          <button
            onClick={(e) => { e.stopPropagation(); setGhostwriterOn(!ghostwriterOn); }}
            aria-label={ghostwriterOn ? 'Disable ghostwriter' : 'Enable ghostwriter'}
            aria-pressed={ghostwriterOn}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full transition-all duration-300"
            style={{
              background: ghostwriterOn ? 'rgba(168,85,247,0.12)' : 'rgba(255,255,255,0.03)',
              border: `1px solid ${ghostwriterOn ? 'rgba(168,85,247,0.25)' : 'rgba(255,255,255,0.06)'}`,
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full transition-all duration-300"
                 style={{
                   background: ghostwriterOn ? '#A855F7' : '#475569',
                   boxShadow: ghostwriterOn ? '0 0 6px rgba(168,85,247,0.5)' : 'none',
                 }} />
            <span className={`text-[9px] font-bold uppercase tracking-widest transition-colors ${ghostwriterOn ? 'text-[#C084FC]' : 'text-[#475569]'}`}>
              Ghostwriter
            </span>
          </button>
        </div>
      </div>

      {/* ═══ Editor Body (collapsible) ═══ */}
      {!isCollapsed && (
        <>
          <div className="flex" style={{ minHeight: '320px' }}>
            {/* Line numbers */}
            <div className="shrink-0 px-3 py-3 text-right select-none"
                 style={{
                   background: 'rgba(10,15,26,0.6)',
                   borderRight: '1px solid rgba(255,255,255,0.04)',
                   minWidth: '44px',
                 }}>
              {lines.map((_, i) => (
                <div key={i} className={`text-[11px] font-mono leading-[20px] tabular-nums transition-colors ${i === cursorLine ? 'text-[#94A3B8]' : 'text-[#334155]'}`}>
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Text area with ghost overlay */}
            <div className="flex-1 relative">
              {/* Ghost text overlay */}
              <div
                className="absolute inset-0 p-3 pointer-events-none font-mono text-[12px] leading-[20px] whitespace-pre-wrap break-words overflow-hidden"
                aria-hidden="true"
              >
                {lines.map((line, i) => (
                  <div key={i} className="min-h-[20px]">
                    <span style={{ visibility: 'hidden' }}>{line}</span>
                    {i === cursorLine && ghostText && (
                      <span
                        className="font-mono italic transition-opacity duration-500"
                        style={{
                          opacity: 0.35,
                          color: '#C084FC',
                          maskImage: 'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0) 100%)',
                          WebkitMaskImage: 'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 60%, rgba(0,0,0,0) 100%)',
                        }}
                      >
                        {ghostText}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Actual textarea */}
              <textarea
                ref={textareaRef}
                value={content}
                aria-label="Content script editor"
                onChange={(e) => setContent(e.target.value)}
                onSelect={handleSelect}
                onClick={handleSelect}
                onKeyUp={handleSelect}
                className="relative z-10 w-full h-full min-h-[320px] bg-transparent text-[#E2E8F0] text-[12px] font-mono leading-[20px] p-3 resize-none outline-none"
                style={{ caretColor: '#A855F7', tabSize: 2 }}
                spellCheck={false}
              />

              {/* Tab hint */}
              {ghostwriterOn && ghostText && (
                <div className="absolute bottom-2 right-3 z-20 flex items-center gap-1.5 px-2 py-1 rounded-md pointer-events-none"
                     style={{ background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.12)' }}>
                  <span className="text-[8px] text-[#A855F7] font-bold uppercase tracking-widest">Tab to accept</span>
                </div>
              )}
            </div>
          </div>

          {/* ═══ Status Bar ═══ */}
          <div className="flex items-center justify-between px-4 py-1.5"
               style={{
                 background: 'linear-gradient(180deg, rgba(17,24,39,0.95), rgba(10,15,26,0.98))',
                 borderTop: '1px solid rgba(255,255,255,0.04)',
               }}>
            <div className="flex items-center gap-3">
              <span className="text-[9px] text-[#475569] font-mono">Markdown</span>
              {ghostwriterOn && (
                <>
                  <span className="text-[9px] text-[#475569]">•</span>
                  <span className="text-[9px] text-[#7C3AED] font-mono">Ghostwriter active</span>
                </>
              )}
            </div>
            <span className="text-[9px] text-[#475569] font-mono tabular-nums">Ln {cursorLine + 1}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default ContentNotepad;
