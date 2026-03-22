import '@google/model-viewer';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any;
    }
  }
}

export default function PreviewViewport({ modelUrl, isGenerating }: { modelUrl: string | null; isGenerating: boolean }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative bg-black/40">
      {isGenerating && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm transition-all">
          <div className="relative h-12 w-12 mb-4">
             <div className="absolute inset-0 rounded-full border-2 border-[var(--color-neon-accent)]/20"></div>
             <div className="absolute inset-0 rounded-full border-2 border-t-[var(--color-neon-accent)] animate-spin"></div>
          </div>
          <p className="neon-text text-sm font-medium tracking-widest animate-pulse">GENERATING GEOMETRY</p>
        </div>
      )}

      {modelUrl ? (
        /* @ts-ignore */
        <model-viewer
          src={modelUrl}
          camera-controls
          auto-rotate
          ar
          shadow-intensity="1"
          style={{ width: '100%', height: '100%', '--poster-color': 'transparent' }}
          className="animate-in zoom-in-95 duration-700"
        />
      ) : !isGenerating && (
        <div className="text-center px-6">
          <div className="h-20 w-20 mx-auto mb-6 opacity-20 relative">
             <div className="absolute inset-0 border-2 border-dashed border-white rounded-2xl animate-[reverse-spin_10s_linear_infinite]"></div>
             <div className="absolute inset-4 border-2 border-white rounded-full animate-pulse"></div>
          </div>
          <h3 className="text-white font-medium mb-1">Canvas Ready</h3>
          <p className="text-white/30 text-[11px] max-w-[200px]">Enter a prompt to start building your 3D model with Zoo.</p>
        </div>
      )}
      
      {/* Decorative corners */}
      <div className="absolute top-4 left-4 h-4 w-4 border-t-2 border-l-2 border-white/10"></div>
      <div className="absolute top-4 right-4 h-4 w-4 border-t-2 border-r-2 border-white/10"></div>
      <div className="absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-white/10"></div>
      <div className="absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-white/10"></div>
    </div>
  );
}

