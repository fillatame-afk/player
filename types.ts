
export type ContentType = 'movie' | 'tv';

export interface Server {
  id: string;
  name: string;
  url: string;
}

export interface PlayerState {
  activeServer: Server;
  isLoading: boolean;
  hasError: boolean;
  showControls: boolean;
  contentType: ContentType;
  season: number;
  episode: number;
}
