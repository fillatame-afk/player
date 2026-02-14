
import { Server } from './types';

// Demonstration TV Show: The Simpsons (TMDB ID: 456)
export const TMDB_ID = "456"; 
export const CONTENT_TYPE: 'movie' | 'tv' = 'tv';

export const SERVERS: Server[] = [
  { id: 's1', name: 'Server 1 (Primary)', url: 'https://vidsrc-embed.ru/embed/' },
  { id: 's2', name: 'Server 2 (Backup)', url: 'https://vidsrc.to/embed/' },
  { id: 's3', name: 'Server 3 (Mirror)', url: 'https://vidsrc.me/embed/' },
  { id: 's4', name: 'Server 4 (HD)', url: 'https://vidsrc.xyz/embed/' },
  { id: 's5', name: 'Server 5 (Fast)', url: 'https://vidsrc-embed.ru/embed/' },
  { id: 's6', name: 'Server 6 (Extra)', url: 'https://vidsrc.to/embed/' },
  { id: 's7', name: 'Server 7 (Stable)', url: 'https://vidsrc.me/embed/' },
  { id: 's8', name: 'Server 8 (Multi)', url: 'https://vidsrc.xyz/embed/' }
];

export const UI_TIMEOUT = 3000;

// Mock data for UI demonstration
export const MOCK_SEASONS = [
  { season: 1, episodes: 13 },
  { season: 2, episodes: 22 },
  { season: 3, episodes: 24 },
  { season: 4, episodes: 22 },
  { season: 5, episodes: 22 }
];
