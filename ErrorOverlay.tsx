
import React from 'react';

interface ErrorOverlayProps {
  onRetry: () => void;
}

const ErrorOverlay: React.FC<ErrorOverlayProps> = ({ onRetry }) => {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/95 z-40 px-6 text-center">
      <div className="w-20 h-20 bg-red-900/20 rounded-full flex items-center justify-center mb-6">
        <svg className="w-10 h-10 text-[#e50914]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
      <h2 className="text-2xl font-bold mb-2">Server Unavailable</h2>
      <p className="text-zinc-400 mb-8 max-w-md">We couldn't connect to this streaming server. It might be down or busy. Please try another server from the list below.</p>
      
      <button 
        onClick={onRetry}
        className="px-8 py-3 bg-[#e50914] hover:bg-[#ff1f2d] rounded-full font-bold transition-all hover:scale-105"
      >
        Try Again
      </button>
    </div>
  );
};

export default ErrorOverlay;
