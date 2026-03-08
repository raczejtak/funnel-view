
import React, { useState, useRef, useEffect, useMemo } from 'react';

/* ── Ghost text completions — Setor Ghostwriter ── */
const ghostCompletions: Record<string, string> = {
  'hook:': ' "Stop scrolling if you want to 3x your DM conversions this month..."',
  'pain point:': ' Your audience spends 3+ hours copying the same DM templates. They know there\'s a better way.',
  'story:': ' 6 months ago I was doing exactly what you\'re doing right now. Then everything changed.',
  'result:': ' 13K/month closed from Instagram alone. 30 minutes per day. No manual DMs.',
  'cta:': ' "Link in bio → Book your free strategy call (only 3 spots left this week)"',
  'objection:': ' "But won\'t automation feel impersonal?" — Show them: AI-written DMs get 2.4x more replies than copy-paste.',
  'question:': ' "What would you do with 3 extra hours every single day?"',
  'notes:': '',
  '#': ' Content Brief',
  '---': '',
  'problem:': ' They can\'t tell which followers are real buyers vs lurkers. Show them the qualification filter.',
  'goal:': ' Help them automate 80% of DM conversations while keeping the personal touch.',
  'urgency:': ' "Only 3 spots left this week" — scarcity triggers 23% higher conversion.',
};

/* ── Folder/Script data types ── */
interface Script {
  id: string;
  name: string;
  content: string;
  updatedAt: string;
}

interface Folder {
  id: string;
  name: string;
  scripts: Script[];
  collapsed: boolean;
}

const defaultScript: Script = {
  id: 'draft-1',
  name: 'reel-script.md',
  content: `# Reel Script Draft

Hook: "If you're still sending DMs manually..."

Pain point: You spend 3+ hours every day
copying and pasting the same messages.

Story: I was doing the same thing 6 months ago.
Then I found a way to automate 80% of it.

Result: Now I close 13K/month from Instagram
while spending 30 min/day on DMs.

Objection: "But automation kills authenticity"
— Actually, AI DMs get 2.4x more replies.

CTA: Link in bio → book a free strategy call

---
Notes:
- Film between 18-20h (peak engagement)
- Use trending audio from @darekjasion
- Add subtitles (87% watch without sound)`,
  updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
};

const initialFolders: Folder[] = [
  {
    id: 'f-drafts',
    name: 'Drafts',
    collapsed: false,
    scripts: [defaultScript],
  },
  {
    id: 'f-hooks',
    name: 'Proven Hooks',
    collapsed: true,
    scripts: [
      { id: 'h-1', name: 'if-youre-still.md', content: `# If You're Still [X]...

Hook: "If you're still sending DMs manually, you need to hear this..."

This hook template got 1.2M views in your niche.
14 people in your audience have this exact problem.

---
Adapt: Replace [X] with your audience's #1 pain point.
Film: Vertical 9:16, start mid-sentence, no intro.`, updatedAt: '14:20' },
      { id: 'h-2', name: 'i-achieved-result.md', content: `# I [Achieved Result] in [Time]

Hook: "I automated 80% of my DM conversations in 2 weeks — here's the exact process"

890K views on this hook template.
18 people want this exact goal.

---
Key: Be SPECIFIC with the number + timeframe.
The more precise, the more believable.`, updatedAt: '14:15' },
    ],
  },
  {
    id: 'f-published',
    name: 'Published',
    collapsed: true,
    scripts: [
      { id: 'p-1', name: '3-hours-reel.md', content: `# 3 Hours Reel (PUBLISHED)

"If you're still spending 3+ hours on DMs daily..."

Published: Mar 7, 2026
Views: 12.4K | Leads: 23 | Revenue: 4.2K zł`, updatedAt: 'Mar 7' },
    ],
  },
];

const ContentNotepad: React.FC = () => {
  const [folders, setFolders] = useState<Folder[]>(initialFolders);
  const [activeScriptId, setActiveScriptId] = useState<string>(defaultScript.id);
  const [ghostwriterOn, setGhostwriterOn] = useState(true);
  const [cursorLine, setCursorLine] = useState(0);
  const [isSticky, setIsSticky] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Find active script
  const activeScript = useMemo(() => {
    for (const f of folders) {
      const s = f.scripts.find(s => s.id === activeScriptId);
      if (s) return s;
    }
    return defaultScript;
  }, [folders, activeScriptId]);

  const content = activeScript.content;
  const lines = content.split('\n');
  const lineCount = lines.length;

  // Update script content
  const setContent = (newContent: string) => {
    setFolders(prev => prev.map(f => ({
      ...f,
      scripts: f.scripts.map(s =>
        s.id === activeScriptId
          ? { ...s, content: newContent, updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
          : s
      ),
    })));
  };

  // Track cursor line
  const handleSelect = () => {
    if (textareaRef.current) {
      const pos = textareaRef.current.selectionStart;
      const textBefore = content.substring(0, pos);
      const line = textBefore.split('\n').length - 1;
      setCursorLine(line);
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
    if (currentLine.length > 3 && currentLine.length < 40) {
      if (currentLine.includes('hook') && !currentLine.includes('"')) return ' — "The one thing nobody tells you about..."';
      if (currentLine.includes('problem') || currentLine.includes('pain')) return ' — Leads slip through DMs because no one replies fast enough.';
      if (currentLine.includes('goal')) return ' — Convert 50% of qualified followers into booked calls.';
      if (currentLine.includes('objection')) return ' — "It\'s too expensive" → Show them the ROI: $1 in = $8.2 out.';
    }
    return '';
  }, [ghostwriterOn, cursorLine, lines]);

  const ghostOpacity = ghostwriterOn ? 0.35 : 0.08;

  // Create new script in folder
  const createScript = (folderId: string) => {
    const id = `s-${Date.now()}`;
    const newScript: Script = {
      id,
      name: 'untitled.md',
      content: '# New Reel Script\n\nHook:\n\nPain point:\n\nStory:\n\nResult:\n\nCTA:',
      updatedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setFolders(prev => prev.map(f =>
      f.id === folderId ? { ...f, scripts: [...f.scripts, newScript], collapsed: false } : f
    ));
    setActiveScriptId(id);
  };

  // Create new folder
  const createFolder = () => {
    const id = `f-${Date.now()}`;
    setFolders(prev => [...prev, { id, name: 'New Folder', scripts: [], collapsed: false }]);
    setRenamingId(id);
    setRenameValue('New Folder');
  };

  // Toggle folder collapse
  const toggleFolder = (folderId: string) => {
    setFolders(prev => prev.map(f =>
      f.id === folderId ? { ...f, collapsed: !f.collapsed } : f
    ));
  };

  // Delete script
  const deleteScript = (scriptId: string) => {
    setFolders(prev => prev.map(f => ({
      ...f,
      scripts: f.scripts.filter(s => s.id !== scriptId),
    })));
    if (activeScriptId === scriptId) {
      // Find next available script
      for (const f of folders) {
        const remaining = f.scripts.filter(s => s.id !== scriptId);
        if (remaining.length > 0) {
          setActiveScriptId(remaining[0].id);
          return;
        }
      }
    }
  };

  // Rename handler
  const commitRename = (id: string, type: 'folder' | 'script') => {
    if (!renameValue.trim()) { setRenamingId(null); return; }
    if (type === 'folder') {
      setFolders(prev => prev.map(f => f.id === id ? { ...f, name: renameValue.trim() } : f));
    } else {
      setFolders(prev => prev.map(f => ({
        ...f,
        scripts: f.scripts.map(s => s.id === id ? { ...s, name: renameValue.trim() } : s),
      })));
    }
    setRenamingId(null);
  };

  // Double-click title bar → toggle sticky
  const handleTitleDoubleClick = () => {
    setIsSticky(!isSticky);
  };

  // Scroll to element when becoming sticky
  useEffect(() => {
    if (isSticky && containerRef.current) {
      containerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [isSticky]);

  const totalScripts = folders.reduce((s, f) => s + f.scripts.length, 0);

  return (
    <div
      ref={containerRef}
      className="glass-elevated-v2 edge-light rounded-xl relative noise overflow-hidden"
      style={{
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.25)',
        ...(isSticky ? {
          position: 'sticky' as const,
          top: '16px',
          zIndex: 40,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.05), 0 1px 2px rgba(0,0,0,0.3), 0 8px 24px rgba(0,0,0,0.25), 0 0 60px rgba(168,85,247,0.08)',
        } : {}),
        transition: 'box-shadow 0.5s ease',
      }}
    >

      {/* ═══ Title Bar — Sublime Text style + double-click sticky ═══ */}
      <div
        className="flex items-center justify-between px-4 py-2.5 cursor-pointer select-none"
        onDoubleClick={handleTitleDoubleClick}
        style={{
          background: 'linear-gradient(180deg, rgba(30,41,59,0.95), rgba(17,24,39,0.98))',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
        {/* Left: window dots + file name */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#FF5F57]" style={{ boxShadow: 'inset 0 -1px 2px rgba(0,0,0,0.2)' }} />
            <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" style={{ boxShadow: 'inset 0 -1px 2px rgba(0,0,0,0.2)' }} />
            <div className="w-3 h-3 rounded-full bg-[#28C840]" style={{ boxShadow: 'inset 0 -1px 2px rgba(0,0,0,0.2)' }} />
          </div>
          <div className="flex items-center gap-2">
            {/* Sidebar toggle */}
            <button onClick={(e) => { e.stopPropagation(); setSidebarOpen(!sidebarOpen); }}
                    className="text-[#475569] hover:text-[#94A3B8] transition-colors p-0.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
            </button>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
            </svg>
            <span className="text-[#94A3B8] text-[12px] font-medium">{activeScript.name}</span>
            {activeScript.content !== defaultScript.content && activeScript.id === defaultScript.id && (
              <span className="text-[#F59E0B] text-[10px]">●</span>
            )}
          </div>
        </div>

        {/* Right: controls */}
        <div className="flex items-center gap-2.5">
          {/* Sticky indicator */}
          {isSticky && (
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: 'rgba(168,85,247,0.1)', border: '1px solid rgba(168,85,247,0.2)' }}>
              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 2v20M2 12h20" />
              </svg>
              <span className="text-[8px] text-[#A855F7] font-bold uppercase tracking-widest">Pinned</span>
            </div>
          )}

          {/* Ghostwriter toggle */}
          <button
            onClick={(e) => { e.stopPropagation(); setGhostwriterOn(!ghostwriterOn); }}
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

          <span className="text-[9px] text-[#475569] font-medium tabular-nums">{totalScripts} scripts</span>
        </div>
      </div>

      {/* ═══ Editor Body ═══ */}
      <div className="flex" style={{ minHeight: '360px' }}>

        {/* ═══ Sidebar — Folders & Scripts ═══ */}
        {sidebarOpen && (
          <div className="shrink-0 w-[200px] flex flex-col"
               style={{
                 background: 'rgba(10,15,26,0.7)',
                 borderRight: '1px solid rgba(255,255,255,0.04)',
               }}>
            {/* Sidebar header */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/5">
              <span className="text-[9px] text-[#64748B] font-bold uppercase tracking-widest">Explorer</span>
              <button onClick={createFolder} className="text-[#475569] hover:text-[#94A3B8] transition-colors" title="New folder">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                  <line x1="12" y1="11" x2="12" y2="17" />
                  <line x1="9" y1="14" x2="15" y2="14" />
                </svg>
              </button>
            </div>

            {/* Folder tree */}
            <div className="flex-1 overflow-y-auto py-1" style={{ maxHeight: '320px' }}>
              {folders.map(folder => (
                <div key={folder.id}>
                  {/* Folder row */}
                  <div
                    className="flex items-center gap-1.5 px-3 py-1.5 cursor-pointer hover:bg-white/[0.03] transition-colors group"
                    onClick={() => toggleFolder(folder.id)}
                  >
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2.5"
                         style={{ transform: folder.collapsed ? 'rotate(-90deg)' : 'rotate(0)', transition: 'transform 0.15s' }}>
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={folder.collapsed ? '#64748B' : '#F59E0B'} strokeWidth="2" strokeLinecap="round">
                      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                    </svg>
                    {renamingId === folder.id ? (
                      <input
                        autoFocus
                        value={renameValue}
                        onChange={e => setRenameValue(e.target.value)}
                        onBlur={() => commitRename(folder.id, 'folder')}
                        onKeyDown={e => { if (e.key === 'Enter') commitRename(folder.id, 'folder'); if (e.key === 'Escape') setRenamingId(null); }}
                        onClick={e => e.stopPropagation()}
                        className="flex-1 bg-transparent text-[#E2E8F0] text-[11px] font-medium outline-none border-b border-[#3B82F6] px-0.5"
                      />
                    ) : (
                      <span className="text-[11px] text-[#94A3B8] font-medium flex-1 truncate">{folder.name}</span>
                    )}
                    <span className="text-[9px] text-[#334155] font-mono">{folder.scripts.length}</span>
                    {/* + button for new script */}
                    <button
                      onClick={(e) => { e.stopPropagation(); createScript(folder.id); }}
                      className="opacity-0 group-hover:opacity-100 text-[#475569] hover:text-[#94A3B8] transition-all"
                      title="New script"
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </button>
                  </div>

                  {/* Scripts in folder */}
                  {!folder.collapsed && folder.scripts.map(script => (
                    <div
                      key={script.id}
                      className={`flex items-center gap-1.5 pl-8 pr-3 py-1 cursor-pointer transition-colors group/script ${
                        script.id === activeScriptId ? 'bg-white/[0.05]' : 'hover:bg-white/[0.02]'
                      }`}
                      onClick={() => setActiveScriptId(script.id)}
                      onDoubleClick={(e) => { e.stopPropagation(); setRenamingId(script.id); setRenameValue(script.name); }}
                    >
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={script.id === activeScriptId ? '#A855F7' : '#475569'} strokeWidth="2" strokeLinecap="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      {renamingId === script.id ? (
                        <input
                          autoFocus
                          value={renameValue}
                          onChange={e => setRenameValue(e.target.value)}
                          onBlur={() => commitRename(script.id, 'script')}
                          onKeyDown={e => { if (e.key === 'Enter') commitRename(script.id, 'script'); if (e.key === 'Escape') setRenamingId(null); }}
                          onClick={e => e.stopPropagation()}
                          className="flex-1 bg-transparent text-[#E2E8F0] text-[10px] outline-none border-b border-[#A855F7] px-0.5"
                        />
                      ) : (
                        <span className={`text-[10px] truncate flex-1 ${script.id === activeScriptId ? 'text-[#E2E8F0] font-medium' : 'text-[#64748B]'}`}>
                          {script.name}
                        </span>
                      )}
                      <span className="text-[8px] text-[#334155] font-mono">{script.updatedAt}</span>
                      {/* Delete button */}
                      <button
                        onClick={(e) => { e.stopPropagation(); deleteScript(script.id); }}
                        className="opacity-0 group-hover/script:opacity-100 text-[#475569] hover:text-[#EF4444] transition-all"
                        title="Delete"
                      >
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Line numbers gutter */}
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
                      opacity: ghostOpacity,
                      color: ghostwriterOn ? '#C084FC' : '#475569',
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
            onChange={(e) => setContent(e.target.value)}
            onSelect={handleSelect}
            onClick={handleSelect}
            onKeyUp={handleSelect}
            className="relative z-10 w-full h-full min-h-[360px] bg-transparent text-[#E2E8F0] text-[12px] font-mono leading-[20px] p-3 resize-none outline-none"
            style={{ caretColor: '#A855F7', tabSize: 2 }}
            spellCheck={false}
          />

          {/* Minimap */}
          <div className="absolute top-3 right-2 w-[40px] h-[60px] rounded-sm opacity-20 pointer-events-none z-20"
               style={{
                 background: 'linear-gradient(180deg, rgba(168,85,247,0.12) 0%, rgba(59,130,246,0.08) 50%, rgba(16,185,129,0.06) 100%)',
                 border: '1px solid rgba(255,255,255,0.04)',
               }}>
            <div className="absolute top-1 left-0 right-0 h-3 rounded-sm" style={{ background: 'rgba(168,85,247,0.2)', border: '1px solid rgba(168,85,247,0.12)' }} />
          </div>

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
          <span className="text-[9px] text-[#475569]">•</span>
          <span className="text-[9px] text-[#475569] font-mono">UTF-8</span>
          {ghostwriterOn && (
            <>
              <span className="text-[9px] text-[#475569]">•</span>
              <span className="text-[9px] text-[#7C3AED] font-mono">Setor Ghostwriter</span>
            </>
          )}
          {isSticky && (
            <>
              <span className="text-[9px] text-[#475569]">•</span>
              <span className="text-[9px] text-[#A855F7] font-mono">Pinned</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[9px] text-[#475569] font-mono tabular-nums">Ln {cursorLine + 1}, Col 1</span>
          <span className="text-[9px] text-[#475569]">•</span>
          <span className="text-[9px] text-[#475569] font-mono">Spaces: 2</span>
          <span className="text-[9px] text-[#475569]">•</span>
          <span className="text-[9px] text-[#334155] font-mono">Double-click title to {isSticky ? 'unpin' : 'pin'}</span>
        </div>
      </div>
    </div>
  );
};

export default ContentNotepad;
