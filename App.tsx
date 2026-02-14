
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SERVERS, TMDB_ID, CONTENT_TYPE, UI_TIMEOUT } from './constants';
import { Server } from './types';
import Header from './components/Header';
import ServerSelector from './components/ServerSelector';
import SeasonEpisodeSelector from './components/SeasonEpisodeSelector';
import PlayerContainer from './components/PlayerContainer';
import Loader from './components/Loader';
import ErrorOverlay from './components/ErrorOverlay';

const App: React.FC = () => {
  const [activeServer, setActiveServer] = useState<Server>(SERVERS[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);
  const [isServerModalOpen, setIsServerModalOpen] = useState(false);
  
  const timerRef = useRef<number | null>(null);

  const resetControlsTimer = useCallback(() => {
    setShowControls(true);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    if (window.innerWidth >= 1024) {
      timerRef.current = window.setTimeout(() => {
        setShowControls(false);
      }, UI_TIMEOUT);
    }
  }, []);

  const handleMouseMove = () => {
    resetControlsTimer();
  };

  const handleServerChange = (server: Server) => {
    setIsLoading(true);
    setHasError(false);
    setActiveServer(server);
    setIsServerModalOpen(false);
  };

  const handleEpisodeChange = (newSeason: number, newEpisode: number) => {
    setIsLoading(true);
    setHasError(false);
    setSeason(newSeason);
    setEpisode(newEpisode);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        window.history.back();
      }
      resetControlsTimer();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousemove', handleMouseMove);
    resetControlsTimer();

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousemove', handleMouseMove);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [resetControlsTimer]);

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden flex flex-col items-center selection:bg-[#e50914] selection:text-white pb-10">
      {/* Cinematic Aura */}
      <div className="fixed inset-0 bg-[#050505] pointer-events-none" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[#e50914] blur-[220px] opacity-[0.04] pointer-events-none" />
      
      <Header 
        isVisible={showControls} 
        onFullscreenToggle={() => {}} 
      />

      <main className="relative w-full max-w-[1300px] z-10 px-4 pt-16 lg:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        
        {/* Main Content: Player & Compact Mobile Controls */}
        <section className="lg:col-span-8 xl:col-span-9 flex flex-col gap-4">
          <div className="relative w-full aspect-video rounded-2xl lg:rounded-[32px] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,1)] bg-black border border-white/5 transition-all duration-1000 group">
            {isLoading && <Loader />}
            {hasError && <ErrorOverlay onRetry={() => handleServerChange(activeServer)} />}
            <PlayerContainer 
              server={activeServer} 
              tmdbId={TMDB_ID} 
              contentType={CONTENT_TYPE}
              season={season}
              episode={episode}
              onLoad={() => setIsLoading(false)} 
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-20 pointer-events-none transition-opacity duration-700 ${showControls ? 'opacity-100' : 'opacity-0'}`} />
            <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-[#e50914] to-transparent opacity-60 z-30" />
          </div>

          {/* Combined Desktop & Mobile Controls Row */}
          <div className="flex flex-col gap-3 animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row gap-3">
              {CONTENT_TYPE === 'tv' && (
                <div className="flex-1">
                  <SeasonEpisodeSelector 
                    currentSeason={season}
                    currentEpisode={episode}
                    onSelect={handleEpisodeChange}
                  />
                </div>
              )}
              
              {/* Mobile Server Trigger Button (Hidden on Desktop Sidebar) */}
              <div className="lg:hidden">
                <button 
                  onClick={() => setIsServerModalOpen(true)}
                  className="w-full flex items-center justify-between px-5 py-4 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl transition-all active:scale-[0.98] group"
                >
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Mirror</span>
                    <span className="text-sm font-black text-white">Mirror {activeServer.id.replace('s', '')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-tighter">Servers</span>
                    <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Desktop Sidebar: Permanent Server List */}
        <aside className="hidden lg:flex lg:col-span-4 xl:col-span-3 flex-col gap-6 animate-in slide-in-from-right-4 duration-500">
           <div className="lg:sticky lg:top-20">
              <ServerSelector 
                servers={SERVERS} 
                activeId={activeServer.id} 
                onSelect={handleServerChange} 
              />
              <div className="mt-6 px-4">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-600 mb-2">Details</h4>
                 <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-2">
                    <p className="text-xs font-bold text-white flex items-center justify-between">
                       <span>Season {season}</span>
                       <span className="text-[#e50914]">EP {episode}</span>
                    </p>
                    <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">
                       Currently watching TMDB #{TMDB_ID} on {activeServer.name}.
                    </p>
                 </div>
              </div>
           </div>
        </aside>

        {/* Mobile Server Modal Overlay */}
        {isServerModalOpen && (
          <>
            <div 
              className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md animate-in fade-in duration-300"
              onClick={() => setIsServerModalOpen(false)}
            />
            <div className="fixed bottom-0 left-0 w-full z-[70] animate-in slide-in-from-bottom-10 duration-300">
              <div className="bg-zinc-950 border-t border-white/10 rounded-t-[2.5rem] p-6 pb-10 shadow-2xl">
                <div className="w-12 h-1.5 bg-zinc-800 rounded-full mx-auto mb-6" />
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-black uppercase tracking-widest text-white">Select Stream Mirror</h3>
                  <button onClick={() => setIsServerModalOpen(false)} className="p-2 bg-white/5 rounded-full">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <ServerSelector 
                  servers={SERVERS} 
                  activeId={activeServer.id} 
                  onSelect={handleServerChange} 
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default App;
