'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import type { Track } from '@/lib/types';
import { Slider } from '@/components/ui/slider';
import PlayerControls from './player-controls';
import { Volume2, VolumeX } from 'lucide-react';

interface PlayerBarProps {
  track: Track | null;
}

export default function PlayerBar({ track }: PlayerBarProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    if (track && audioRef.current) {
      audioRef.current.src = track.audioSrc;
      audioRef.current.play().then(() => setIsPlaying(true)).catch(e => console.error("Playback failed", e));
    }
  }, [track]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress(audio.currentTime);
    };
    const setAudioDuration = () => {
      setDuration(audio.duration);
    };
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('loadedmetadata', setAudioDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('loadedmetadata', setAudioDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);
  
  useEffect(() => {
    if (audioRef.current) {
        audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlayPause = () => {
    if (isPlaying) {
      audioRef.current?.pause();
    } else {
      audioRef.current?.play().catch(e => console.error("Playback failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (value: number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value[0];
      setProgress(value[0]);
    }
  };
  
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!track) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="w-full bg-background/50 backdrop-blur-xl border-t border-white/10 p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.3)]">
        <audio ref={audioRef} />
        <div className="max-w-7xl mx-auto grid grid-cols-3 items-center">
          <div className="flex items-center gap-4">
            <Image
              src={track.coverArt.imageUrl}
              alt={track.title}
              width={64}
              height={64}
              className="rounded-md w-16 h-16"
              data-ai-hint={track.coverArt.imageHint}
            />
            <div>
              <h3 className="font-bold text-base truncate font-headline">{track.title}</h3>
              <p className="text-sm text-muted-foreground truncate">{track.artist}</p>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center gap-2">
            <PlayerControls isPlaying={isPlaying} onPlayPause={togglePlayPause} />
            <div className="flex items-center gap-2 w-full max-w-sm">
                <span className="text-xs font-mono text-muted-foreground">{formatTime(progress)}</span>
                <Slider
                    value={[progress]}
                    max={duration}
                    step={1}
                    onValueChange={handleSeek}
                    className="w-full"
                />
                <span className="text-xs font-mono text-muted-foreground">{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            {volume > 0 ? <Volume2 className="w-5 h-5"/> : <VolumeX className="w-5 h-5"/>}
            <Slider
              value={[volume]}
              max={1}
              step={0.01}
              onValueChange={(value) => setVolume(value[0])}
              className="w-24"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
