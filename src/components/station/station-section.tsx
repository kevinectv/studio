import type { Station, Track } from '@/lib/types';
import StationCard from './station-card';

interface StationSectionProps {
  title: string;
  stations: Station[];
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (station: Station) => void;
  isFavorite: (stationId: string) => boolean;
}

export default function StationSection({
  title,
  stations,
  onSelectTrack,
  onToggleFavorite,
  isFavorite,
}: StationSectionProps) {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6 font-headline text-shadow-lg shadow-primary/50">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {stations.map((station) => (
          <StationCard
            key={station.id}
            station={station}
            onSelectTrack={onSelectTrack}
            onToggleFavorite={onToggleFavorite}
            isFavorite={isFavorite(station.id)}
          />
        ))}
      </div>
    </section>
  );
}
