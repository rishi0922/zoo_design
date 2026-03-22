import { Lightbulb, Info, AlertTriangle } from 'lucide-react';

interface MentorTip {
  type: 'info' | 'success' | 'warning';
  text: string;
}

export default function MentorPanel({ history, currentPrompt }: { history: string[], currentPrompt: string }) {
  const analyzePrompt = (p: string): MentorTip[] => {
    const tips: MentorTip[] = [];
    if (!p.trim()) return [{ type: 'info', text: "Start typing to receive design tips!" }];

    const hasDimensions = /\d+(\s?)(mm|cm|in|m)/i.test(p);
    const hasOrigin = /(origin|centered|at 0,0,0)/i.test(p);
    const isVague = p.split(' ').length < 4;

    if (isVague) {
      tips.push({ type: 'warning', text: "Zoo works best with descriptive prompts. Try adding details like size or position." });
    }
    
    if (!hasDimensions) {
      tips.push({ type: 'info', text: "Tip: CAD models need scale. Try: 'Create a 10x10x10 cube...'" });
    }

    if (!hasOrigin) {
      tips.push({ type: 'info', text: "Tip: Explicitly mention the origin (e.g., 'centered at the origin') for predictable results." });
    }

    if (tips.length === 0) {
      tips.push({ type: 'success', text: "Great prompt! This level of detail helps Zookeeper create accurate geometry." });
    }

    return tips;
  };

  const tips = analyzePrompt(currentPrompt);
  const recentHistory = history.slice(-3).reverse();

  return (
    <div className="glass-panel rounded-2xl p-6 flex-1 flex flex-col overflow-hidden">
      <h2 className="text-xl font-semibold mb-6 text-purple-300 drop-shadow-md flex items-center gap-2">
        <Lightbulb className="h-5 w-5" /> Design Mentor
      </h2>
      
      <div className="flex-1 flex flex-col gap-6 overflow-hidden">
        {/* Real-time Analysis */}
        <div className="space-y-3">
          <h3 className="text-[10px] uppercase tracking-widest text-white/30 flex items-center gap-2 px-1">
            <Info className="h-3 w-3" /> Real-time Analysis
          </h3>
          <div className="space-y-2">
            {tips.map((tip, i) => (
              <div 
                key={i} 
                className={`p-3 rounded-xl border text-xs leading-relaxed transition-all animate-in slide-in-from-right-2 ${
                  tip.type === 'warning' ? 'bg-amber-500/10 border-amber-500/20 text-amber-200' :
                  tip.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-200' :
                  'bg-blue-500/10 border-blue-500/20 text-blue-200'
                }`}
              >
                <div className="flex gap-2">
                  {tip.type === 'warning' && <AlertTriangle className="h-3.5 w-3.5 shrink-0" />}
                  {tip.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Session */}
        <div className="flex-1 flex flex-col min-h-0">
          <h3 className="text-[10px] uppercase tracking-widest text-white/30 flex items-center gap-2 px-1 mb-3">
            Recent Session
          </h3>
          <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
            {recentHistory.length === 0 ? (
              <p className="text-xs text-white/20 italic px-1">No prompts in this session yet.</p>
            ) : (
              recentHistory.map((h, i) => (
                <div key={i} className="bg-white/5 border border-white/5 p-3 rounded-xl text-[11px] text-white/60 hover:bg-white/10 transition-colors">
                  {h}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

