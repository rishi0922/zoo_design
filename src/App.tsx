import { useState } from 'react';
import SmartPrompt from './components/SmartPrompt';
import MentorPanel from './components/MentorPanel';
import PreviewViewport from './components/PreviewViewport';
import { Hexagon, AlertCircle } from 'lucide-react';
import { Client, ml } from '@kittycad/lib';

function App() {
  const [history, setHistory] = useState<string[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [currentModel, setCurrentModel] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (prompt: string, safeMode: boolean) => {
    const finalPrompt = safeMode 
      ? `${prompt}\nEnsure the model is manifold and ready for 3D printing.` 
      : prompt;
    
    setHistory(prev => [...prev, prompt]);
    setIsLoading(true);
    setCurrentModel(null);
    setError(null);

    try {
      // Use the Vite proxy during development to avoid CORS issues
      const isDev = import.meta.env.DEV;
      const client = new Client({
        token: import.meta.env.VITE_ZOO_API_KEY,
        baseUrl: isDev ? '/zoo-api' : 'https://api.zoo.dev'
      });
      
      // The SDK uses a functional approach where the client is passed in the params
      const result = await ml.create_text_to_cad({
        client: client,
        output_format: 'glb',
        body: { prompt: finalPrompt }
      });

      // KittyCAD returns an object that might contain outputs directly if cached/fast
      // or we might need to poll. For this wrapper, we handle the direct outputs.
      if (result && result.outputs && result.outputs['model.glb']) {
         setCurrentModel(result.outputs['model.glb']);
      } else if (result && result.id) {
         setError("Model is being generated. You can check the status on the Zoo dashboard with ID: " + result.id);
      } else {
         setError("Request sent, but no immediate output was returned. Check your Zoo dashboard.");
      }
    } catch (err: any) {
      console.error("Zoo API Error Object:", err);
      // Check for fetch failures (likely CORS)
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        setError("Network Error: 'Failed to fetch'. This is usually a CORS issue or a blocked request. Check your browser console for details.");
      } else {
        setError(err.message || "Failed to generate model. Check your API key and quota.");
      }
    } finally {
      setIsLoading(false);
    }
  };



  return (
    <div className="min-h-screen w-full flex flex-col p-4 md:p-8 gap-6 animate-fade-in bg-zinc-950 relative overflow-hidden">
      {/* Background Neon Blobs for Visual Interest */}
      <div className="neon-blob blob-cyan"></div>
      <div className="neon-blob blob-purple"></div>
      <div className="neon-blob blob-blue"></div>

      <header className="flex items-center gap-3 mb-2 z-10">
        <div className="p-2 glass-button rounded-xl">
          <Hexagon className="text-[var(--color-neon-accent)] h-8 w-8" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white drop-shadow-md">
            Zoo <span className="text-[var(--color-neon-accent)]">Design Companion</span>
          </h1>
          <p className="text-xs text-white/40 font-medium">CAD Automation Bridge for Beginners</p>
        </div>
      </header>
      
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 max-h-[calc(100vh-140px)] z-10">
        {/* Left Column: Prompting */}
        <section className="col-span-1 lg:col-span-4 flex flex-col gap-6 h-full min-h-[300px]">
          <SmartPrompt 
            onGenerate={handleGenerate} 
            onPromptChange={setCurrentPrompt}
          />
        </section>

        {/* Center Column: 3D Viewport */}
        <section className="col-span-1 lg:col-span-5 glass-panel rounded-2xl overflow-hidden relative h-full min-h-[400px]">
          <PreviewViewport modelUrl={currentModel} isGenerating={isLoading} />
          {error && (
            <div className="absolute top-4 left-4 right-4 z-30 p-4 glass-panel border-red-500/20 bg-red-500/10 rounded-xl flex items-center gap-3 animate-in slide-in-from-top-4">
              <AlertCircle className="text-red-400 h-5 w-5 shrink-0" />
              <p className="text-xs text-red-200">{error}</p>
            </div>
          )}
        </section>


        {/* Right Column: Mentor Panel */}
        <section className="col-span-1 lg:col-span-3 flex flex-col h-full min-h-[300px]">
          <MentorPanel history={history} currentPrompt={currentPrompt} />
        </section>
      </main>
    </div>
  );
}

export default App;

