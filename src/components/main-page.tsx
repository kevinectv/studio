'use client';

import { useState, useEffect } from 'react';
import type { Station, Track } from '@/lib/types';
import {
  stations,
  defaultTrack,
  topStations,
  urbanaStations,
} from '@/lib/data';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import PlayerBar from '@/components/player/player-bar';
import StationSection from '@/components/station/station-section';
import { StationFilter } from './station/station-filter';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function MainPage() {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(defaultTrack);
  const [favoriteStations, setFavoriteStations] = useState<Station[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  const mainBg = PlaceHolderImages.find((img) => img.id === 'main-bg');

  useEffect(() => {
    setIsMounted(true);
    const savedFavorites = localStorage.getItem('favoriteStations');
    if (savedFavorites) {
      const favoriteIds = JSON.parse(savedFavorites);
      const favoriteStationsData = stations.filter((station) =>
        favoriteIds.includes(station.id)
      );
      setFavoriteStations(favoriteStationsData);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      const favoriteIds = favoriteStations.map((station) => station.id);
      localStorage.setItem('favoriteStations', JSON.stringify(favoriteIds));
    }
  }, [favoriteStations, isMounted]);

  const handleSelectTrack = (track: Track) => {
    setCurrentTrack(track);
  };

  const isFavorite = (stationId: string) => {
    return favoriteStations.some((station) => station.id === stationId);
  };

  const toggleFavorite = (station: Station) => {
    setFavoriteStations((prevFavorites) => {
      if (isFavorite(station.id)) {
        return prevFavorites.filter(
          (favStation) => favStation.id !== station.id
        );
      } else {
        return [...prevFavorites, station];
      }
    });
  };

  if (!isMounted) {
    return null;
  }

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-fixed text-foreground relative"
      style={{
        backgroundImage: mainBg ? `url(${mainBg.imageUrl})` : 'none',
      }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Header currentTrack={currentTrack} />

        <main className="flex-grow mt-8 px-4 w-full max-w-7xl mx-auto pb-40 space-y-16">
          <StationFilter />
          
          {favoriteStations.length > 0 && (
            <StationSection
              title="⭐ Estaciones Favoritas"
              stations={favoriteStations}
              onSelectTrack={handleSelectTrack}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />
          )}

          <StationSection
            title="💀 Top Estaciones"
            stations={topStations}
            onSelectTrack={handleSelectTrack}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />

          <StationSection
            title="🎧 Urbana Stations"
            stations={urbanaStations}
            onSelectTrack={handleSelectTrack}
            onToggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
          />
        </main>

        <div className="flex-shrink-0">
          <PlayerBar track={currentTrack} />
          <Footer />
        </div>
      </div>
    </div>
  );
}
