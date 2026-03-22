import { useState, useEffect, useRef } from 'react';
import { Sparkles, ShieldCheck, Command } from 'lucide-react';

const SUGGESTIONS = [
  "create a 5mm hole",
  "extrude face by 10mm",
  "fillet edges by 2mm",
  "chamfer edges",
  "create a 10x10x10 cube",
  "revolve sketch around axis",
  "shell with 1mm thickness",
  "offset plane by 5mm",
  "sketch on top plane",
  "draw a circle with radius 5"
];

export default function SmartPrompt({ 
  onGenerate, 
  onPromptChange 
}: { 
  onGenerate: (prompt: string, safeMode: boolean) => void,
  onPromptChange: (prompt: string) => void
}) {
  const [prompt, setPrompt] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSafeMode, setIsSafeMode] = useState(true);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onPromptChange(prompt);
    const lastWord = prompt.split(' ').pop() || '';
    if (lastWord.length > 2) {
      const filtered = SUGGESTIONS.filter(s => 
        s.toLowerCase().includes(lastWord.toLowerCase()) && !prompt.toLowerCase().includes(s.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [prompt, onPromptChange]);


  const handleSuggestionClick = (suggestion: string) => {
    const words = prompt.split(' ');
    words.pop();
    const newPrompt = [...words, suggestion].join(' ').trim();
    setPrompt(newPrompt + ' ');
    setShowSuggestions(false);
  };

  return (
    <div className="glass-panel rounded-2xl p-6 flex-1 flex flex-col relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold neon-text flex items-center gap-2">
          <Sparkles className="h-5 w-5" /> AI Architect
        </h2>
        <button 
          onClick={() => setIsSafeMode(!isSafeMode)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            isSafeMode 
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
              : 'bg-white/5 text-white/40 border border-white/10'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          {isSafeMode ? 'Safe Mode ON' : 'Safe Mode OFF'}
        </button>
      </div>

      <div className="flex-1 flex flex-col relative">
        <textarea 
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="glass-input flex-1 rounded-xl p-4 resize-none transition-all text-sm leading-relaxed"
          placeholder="Describe your design (e.g., 'a bolt with M5 threads')..."
        />
        
        {showSuggestions && (
          <div 
            ref={suggestionRef}
            className="absolute bottom-full left-0 w-full mb-2 glass-panel rounded-xl p-2 border border-[var(--color-neon-accent)]/30 z-10 animate-in fade-in slide-in-from-bottom-2"
          >
            <div className="text-[10px] uppercase tracking-wider text-white/40 mb-2 px-2 flex items-center gap-1">
              <Command className="h-3 w-3" /> Suggestions
            </div>
            <div className="max-h-40 overflow-y-auto space-y-1">
              {suggestions.map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestionClick(s)}
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--color-neon-accent)]/10 text-sm text-white/80 hover:text-[var(--color-neon-accent)] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {isSafeMode && (
          <p className="text-[10px] text-emerald-400/60 flex items-center gap-1 px-1">
            <ShieldCheck className="h-3 w-3" /> Auto-appending manifold & print-ready constraints
          </p>
        )}
        <button 
          onClick={() => onGenerate(prompt, isSafeMode)}
          disabled={!prompt.trim()}
          className="glass-button w-full py-3 rounded-xl text-white font-medium hover:text-[var(--color-neon-accent)] disabled:opacity-50 disabled:cursor-not-allowed group flex items-center justify-center gap-2"
        >
          Generate CAD <Sparkles className="h-4 w-4 transition-transform group-hover:scale-110" />
        </button>
      </div>
    </div>
  );
}

