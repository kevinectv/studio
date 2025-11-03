import type { ImagePlaceholder } from './placeholder-images';

export interface Track {
  id: string;
  title: string;
  artist: string;
  coverArt: ImagePlaceholder;
  audioSrc: string;
  type?: 'zeno' | 'mp3';
  metadataUrl?: string;
}

export interface Station {
  id: string;
  name: string;
  genre: string;
  coverArt: ImagePlaceholder;
  track: Track;
}
