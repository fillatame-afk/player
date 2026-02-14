
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 z-40">
      <div className="relative flex items-center justify-center">
        {/* Spinner */}
        <div className="w-16 h-16 border-4 border-zinc-800 border-t-[#e50914] rounded-full animate-spin" />
        {/* Center Glow */}
        <div className="absolute w-8 h-8 bg-[#e50914] blur-xl opacity-40 animate-pulse rounded-full" />
      </div>
      <span className="mt-6 text-zinc-400 font-light tracking-[0.2em] uppercase animate-pulse">Initializing Stream...</span>
    </div>
  );
};

export default Loader;
