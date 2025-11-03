'use client';

import Image from 'next/image';
import type { Station, Track } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Play, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface StationCardProps {
  station: Station;
  onSelectTrack: (track: Track) => void;
  onToggleFavorite: (station: Station) => void;
  isFavorite: boolean;
}

export default function StationCard({
  station,
  onSelectTrack,
  onToggleFavorite,
  isFavorite,
}: StationCardProps) {
  return (
    <motion.div
      whileHover="hover"
      className="relative group aspect-square rounded-lg overflow-hidden border border-border/10 shadow-lg"
    >
      <Image
        src={station.coverArt.imageUrl}
        alt={station.name}
        fill
        className="object-cover transition-transform duration-500 group-hover:scale-110"
        data-ai-hint={station.coverArt.imageHint}
        sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

      <div className="absolute inset-0 flex flex-col justify-end p-4">
        <h3 className="font-bold text-lg text-white truncate font-headline">{station.name}</h3>
        <p className="text-xs text-muted-foreground uppercase">{station.genre}</p>
      </div>

      <motion.div
        variants={{
          hover: { opacity: 1 },
        }}
        initial={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center gap-4"
      >
        <Button
          size="icon"
          variant="ghost"
          className="bg-white/10 hover:bg-white/20 rounded-full w-14 h-14 text-white hover:text-primary transition-all duration-300 transform hover:scale-110 hover:shadow-[0_0_20px_hsl(var(--primary))]"
          onClick={() => onSelectTrack(station.track)}
        >
          <Play className="w-8 h-8 fill-current" />
        </Button>
      </motion.div>

      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 bg-black/30 hover:bg-black/50 text-white rounded-full w-8 h-8"
        onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(station);
        }}
      >
        <Heart
          className={`w-4 h-4 transition-all ${
            isFavorite ? 'text-primary fill-current' : 'text-white'
          }`}
        />
      </Button>
    </motion.div>
  );
}
