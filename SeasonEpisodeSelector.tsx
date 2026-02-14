
import React, { useState } from 'react';
import { MOCK_SEASONS } from '../constants';

interface SeasonEpisodeSelectorProps {
  currentSeason: number;
  currentEpisode: number;
  onSelect: (season: number, episode: number) => void;
}

const SeasonEpisodeSelector: React.FC<SeasonEpisodeSelectorProps> = ({ 
  currentSeason, 
  currentEpisode, 
  onSelect 
}) => {
  const [activeMenu, setActiveMenu] = useState<'none' | 'season' | 'episode'>('none');

  const seasonData = MOCK_SEASONS.find(s => s.season === currentSeason) || MOCK_SEASONS[0];
  const episodeCount = seasonData.episodes;

  const toggleMenu = (menu: 'season' | 'episode') => {
    setActiveMenu(activeMenu === menu ? 'none' : menu);
  };

  return (
    <div className="flex gap-3 w-full">
      {/* Trigger Buttons */}
      <button 
        onClick={() => toggleMenu('season')}
        className="flex-1 flex items-center justify-between px-5 py-4 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl transition-all active:scale-[0.98] group"
      >
        <div className="flex flex-col items-start">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Season</span>
          <span className="text-sm font-black text-white whitespace-nowrap">S{currentSeason}</span>
        </div>
        <svg className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${activeMenu === 'season' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <button 
        onClick={() => toggleMenu('episode')}
        className="flex-1 flex items-center justify-between px-5 py-4 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl transition-all active:scale-[0.98] group"
      >
        <div className="flex flex-col items-start">
          <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Episode</span>
          <span className="text-sm font-black text-white whitespace-nowrap">EP {currentEpisode}</span>
        </div>
        <svg className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${activeMenu === 'episode' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Shared Modals Logic */}
      {activeMenu !== 'none' && (
        <>
          <div 
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setActiveMenu('none')}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-lg z-[90] animate-in zoom-in-95 duration-200">
            <div className="bg-zinc-900 border border-white/10 backdrop-blur-2xl rounded-[2.5rem] p-6 shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-black uppercase tracking-widest text-white">
                  {activeMenu === 'season' ? 'Choose Season' : `S${currentSeason} Episodes`}
                </h3>
                <button 
                  onClick={() => setActiveMenu('none')}
                  className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="max-h-[50vh] overflow-y-auto custom-scroll pr-2">
                {activeMenu === 'season' ? (
                  <div className="grid grid-cols-1 gap-2.5">
                    {MOCK_SEASONS.map((s) => (
                      <button
                        key={s.season}
                        onClick={() => {
                          onSelect(s.season, 1);
                          setActiveMenu('none');
                        }}
                        className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all border ${
                          s.season === currentSeason
                            ? 'bg-[#e50914] border-[#e50914] text-white'
                            : 'bg-white/5 border-white/5 text-zinc-400 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        <span className="font-bold text-sm">Season {s.season}</span>
                        <span className="text-[10px] opacity-60 font-black uppercase tracking-widest">{s.episodes} EP</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                    {Array.from({ length: episodeCount }, (_, i) => i + 1).map((ep) => {
                      const isActive = ep === currentEpisode;
                      return (
                        <button
                          key={ep}
                          onClick={() => {
                            onSelect(currentSeason, ep);
                            setActiveMenu('none');
                          }}
                          className={`aspect-square flex flex-col items-center justify-center rounded-2xl transition-all border ${
                            isActive 
                              ? 'bg-[#e50914] border-[#e50914] text-white shadow-[0_8px_16px_rgba(229,9,20,0.4)]' 
                              : 'bg-white/5 border-white/5 text-zinc-500 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="text-base font-black">{ep}</span>
                          <span className="text-[8px] font-bold opacity-60 uppercase">Ep</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SeasonEpisodeSelector;
