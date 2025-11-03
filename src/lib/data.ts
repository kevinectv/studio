import { PlaceHolderImages } from './placeholder-images';
import type { Station } from './types';

const getImage = (id: string) => {
  const img = PlaceHolderImages.find((img) => img.id === id);
  if (!img) {
    throw new Error(`Image with id ${id} not found`);
  }
  return img;
};

export const stations: Station[] = [
  {
    id: 'station-1',
    name: 'Lo-Fi Beats',
    genre: 'lofi',
    coverArt: getImage('station-1'),
    track: {
      id: 'track-1',
      title: 'Midnight Stroll',
      artist: 'Chillhop Cat',
      coverArt: getImage('station-1'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2022/10/19/audio_b28732c25d.mp3',
    },
  },
  {
    id: 'station-2',
    name: 'Synthwave Dreams',
    genre: 'synthwave',
    coverArt: getImage('station-2'),
    track: {
      id: 'track-2',
      title: 'Neon Sunset',
      artist: '80s Kid',
      coverArt: getImage('station-2'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2024/05/18/audio_845c43d395.mp3',
    },
  },
  {
    id: 'station-3',
    name: 'Urban Flow',
    genre: 'urbana',
    coverArt: getImage('station-3'),
    track: {
      id: 'track-3',
      title: 'Callejera',
      artist: 'MC Flow',
      coverArt: getImage('station-3'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2023/05/09/audio_63a45a3150.mp3',
    },
  },
  {
    id: 'station-4',
    name: 'Cyberpunk Ambience',
    genre: 'top',
    coverArt: getImage('station-4'),
    track: {
      id: 'track-4',
      title: 'Blade Runner Blues',
      artist: 'Replicant',
      coverArt: getImage('station-4'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2024/02/10/audio_581a3434d3.mp3',
    },
  },
  {
    id: 'station-5',
    name: 'Galaxy Pop',
    genre: 'top',
    coverArt: getImage('station-5'),
    track: {
      id: 'track-5',
      title: 'Starlight',
      artist: 'Cosmo',
      coverArt: getImage('station-5'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2024/04/17/audio_33502859c2.mp3',
    },
  },
  {
    id: 'station-6',
    name: 'Reggaeton Fire',
    genre: 'urbana',
    coverArt: getImage('station-6'),
    track: {
      id: 'track-6',
      title: 'Baila Conmigo',
      artist: 'Fuego',
      coverArt: getImage('station-6'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2022/08/26/audio_39922b9ab7.mp3',
    },
  },
  {
    id: 'station-7',
    name: 'Future Funk',
    genre: 'top',
    coverArt: getImage('station-7'),
    track: {
      id: 'track-7',
      title: 'Plastic Love',
      artist: 'City Girl',
      coverArt: getImage('station-7'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2022/01/21/audio_ea3b2a8b03.mp3',
    },
  },
  {
    id: 'station-8',
    name: 'Dark Techno',
    genre: 'top',
    coverArt: getImage('station-8'),
    track: {
      id: 'track-8',
      title: 'Warehouse',
      artist: 'Berliner',
      coverArt: getImage('station-8'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2023/04/18/audio_a16983057e.mp3',
    },
  },
   {
    id: 'station-9',
    name: 'Chill Hop Cafe',
    genre: 'lofi',
    coverArt: getImage('station-9'),
    track: {
      id: 'track-9',
      title: 'Morning Brew',
      artist: 'Jazzy Jeff',
      coverArt: getImage('station-9'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2022/12/22/audio_fb8374dce5.mp3',
    },
  },
  {
    id: 'station-10',
    name: 'Phonk Drive',
    genre: 'urbana',
    coverArt: getImage('station-10'),
    track: {
      id: 'track-10',
      title: 'Cowbell',
      artist: 'Drifter',
      coverArt: getImage('station-10'),
      audioSrc: 'https://cdn.pixabay.com/download/audio/2024/04/12/audio_24e393952f.mp3',
    },
  },
];

export const defaultTrack = stations[0].track;

export const topStations = stations.filter((s) => s.genre === 'top');
export const urbanaStations = stations.filter((s) => s.genre === 'urbana');
export const lofiStations = stations.filter((s) => s.genre === 'lofi');
