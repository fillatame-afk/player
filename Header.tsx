
import React from 'react';

interface HeaderProps {
  isVisible: boolean;
  onFullscreenToggle: () => void; // Kept in interface for prop compatibility if needed later, but not rendered
}

const Header: React.FC<HeaderProps> = ({ isVisible }) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
  const opacityClass = isVisible || isMobile ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10';

  return (
    <header 
      className={`fixed top-0 left-0 w-full h-16 md:h-20 px-4 md:px-10 flex items-center justify-between z-50 transition-all duration-500 ease-out transform ${opacityClass} bg-gradient-to-b from-black/80 to-transparent pointer-events-none`}
    >
      <div className="flex items-center gap-3 pointer-events-auto">
        <button 
          className="p-2 md:p-3 bg-white/5 hover:bg-white/10 rounded-xl md:rounded-2xl transition-all border border-white/5 hover:border-white/20 active:scale-95 group"
          onClick={() => window.history.back()}
          title="Go Back"
        >
          <svg className="w-5 h-5 md:w-6 md:h-6 text-white group-hover:text-[#e50914] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="flex items-center gap-2 pointer-events-auto">
        <div className="w-2 h-2 rounded-full bg-[#e50914] animate-pulse" />
        <span className="text-[10px] font-black tracking-[0.2em] text-zinc-400 uppercase">Streaming Now</span>
      </div>
    </header>
  );
};

export default Header;
