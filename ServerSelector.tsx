
import React from 'react';
import { Server } from '../types';

interface ServerSelectorProps {
  servers: Server[];
  activeId: string;
  onSelect: (server: Server) => void;
}

const ServerSelector: React.FC<ServerSelectorProps> = ({ servers, activeId, onSelect }) => {
  return (
    <div className="flex flex-col gap-5 bg-white/5 lg:border lg:border-white/10 lg:backdrop-blur-3xl p-2 lg:p-5 rounded-3xl lg:shadow-2xl">
      <div className="hidden lg:flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <div className="w-1 h-3 bg-[#e50914] rounded-full shadow-[0_0_8px_#e50914]" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">Stream Mirrors</h3>
        </div>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5">
        {servers.map((server) => {
          const isActive = server.id === activeId;
          const serverNum = server.id.replace('s', '');
          
          return (
            <button
              key={server.id}
              onClick={() => onSelect(server)}
              className={`group relative py-3 lg:py-4 rounded-2xl font-bold transition-all duration-300 border flex flex-col items-center justify-center overflow-hidden ${
                isActive 
                  ? 'bg-[#e50914] border-[#e50914] text-white shadow-[0_8px_20px_rgba(229,9,20,0.3)]' 
                  : 'bg-white/5 border-white/5 text-zinc-500 hover:border-white/20 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="text-sm lg:text-base font-black leading-none">{serverNum}</span>
              <span className={`text-[8px] uppercase tracking-widest font-black mt-1 opacity-60 ${isActive ? 'text-white' : 'text-zinc-600'}`}>Mirror</span>
              
              {isActive && (
                <div className="absolute top-2 right-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                </div>
              )}
            </button>
          );
        })}
      </div>
      
      <div className="mt-2 pt-4 border-t border-white/5">
         <p className="text-[9px] leading-relaxed text-zinc-600 font-bold text-center uppercase tracking-tighter">
            Switch mirror if playback fails.
         </p>
      </div>
    </div>
  );
};

export default ServerSelector;
