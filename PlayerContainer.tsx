
import React from 'react';
import { Server, ContentType } from '../types';

interface PlayerContainerProps {
  server: Server;
  tmdbId: string;
  contentType: ContentType;
  season: number;
  episode: number;
  onLoad: () => void;
  onError: () => void;
}

const PlayerContainer: React.FC<PlayerContainerProps> = ({ 
  server, 
  tmdbId, 
  contentType, 
  season, 
  episode, 
  onLoad, 
  onError 
}) => {
  // Construct URL: server_base + type + tmdb_id + (if tv: /season/episode)
  const typeSlug = contentType === 'tv' ? 'tv/' : 'movie/';
  const tvSlug = contentType === 'tv' ? `/${season}/${episode}` : '';
  
  const embedUrl = `${server.url}${typeSlug}${tmdbId}${tvSlug}`;

  return (
    <div className="w-full h-full relative">
      <iframe
        key={embedUrl}
        src={embedUrl}
        className="w-full h-full border-0 absolute inset-0 bg-black"
        allowFullScreen
        onLoad={onLoad}
        onError={onError}
        sandbox="allow-forms allow-pointer-lock allow-same-origin allow-scripts allow-top-navigation"
        loading="lazy"
        title="Streaming Video"
      />
    </div>
  );
};

export default PlayerContainer;
