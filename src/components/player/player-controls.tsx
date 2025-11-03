'use client';

import { Button } from '@/components/ui/button';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';

interface PlayerControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  // onNext and onPrev can be added later
}

const iconStyle = "w-5 h-5 transition-colors duration-300";
const buttonStyle = "text-muted-foreground hover:text-foreground";

export default function PlayerControls({ isPlaying, onPlayPause }: PlayerControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <Button size="icon" variant="ghost" className={buttonStyle} aria-label="Previous Track">
        <SkipBack className={iconStyle} />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        className="bg-primary/20 text-primary hover:bg-primary/30 rounded-full w-12 h-12 transition-all duration-300 transform hover:scale-110 hover:shadow-[0_0_20px_hsl(var(--primary))]"
        onClick={onPlayPause}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current" />}
      </Button>
      <Button size="icon" variant="ghost" className={buttonStyle} aria-label="Next Track">
        <SkipForward className={iconStyle} />
      </Button>
    </div>
  );
}
