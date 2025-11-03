'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import type { Track } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MessageSquare, Radio, Rss, Tv } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface UserMenuProps {
  currentTrack: Track | null;
}

export default function UserMenu({ currentTrack }: UserMenuProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const avatarRef = useRef<HTMLImageElement>(null);
  const { toast } = useToast();

  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        avatarRef.current &&
        !avatarRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSendMessage = () => {
    toast({
      title: '💌 Mensaje enviado',
      description: 'Tu mensaje ha sido enviado a la radio.',
    });
    setIsDropdownOpen(false);
  };

  return (
    <div className="relative">
      <Image
        ref={avatarRef}
        src={userAvatar?.imageUrl ?? 'https://cdn.discordapp.com/embed/avatars/0.png'}
        alt="Avatar"
        width={40}
        height={40}
        data-ai-hint={userAvatar?.imageHint}
        className="w-10 h-10 rounded-full border-2 border-primary cursor-pointer transition-all hover:scale-110 hover:shadow-[0_0_15px_hsl(var(--primary))]"
        onClick={() => setIsDropdownOpen((prev) => !prev)}
      />

      <AnimatePresence>
        {isDropdownOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute right-0 mt-3 w-72 bg-popover/80 backdrop-blur-2xl rounded-xl shadow-2xl border border-white/10 p-4 z-50 origin-top-right"
          >
            <div className="font-bold font-headline text-lg mb-4 flex items-center gap-2">
              <Radio className="text-primary" /> Neon Stream
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Tv className="w-4 h-4 text-primary" />
                Estación:{' '}
                <span className="text-foreground font-medium truncate">
                  {currentTrack?.title || 'Ninguna'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Rss className="w-4 h-4 text-accent" />
                Estado:{' '}
                <span className="text-accent-foreground font-medium flex items-center gap-1.5">
                  <span className="relative flex h-2 w-2">
                    {currentTrack && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>}
                    <span className={`relative inline-flex rounded-full h-2 w-2 ${currentTrack ? 'bg-accent' : 'bg-muted'}`}></span>
                  </span>
                  {currentTrack ? 'En vivo' : 'Detenido'}
                </span>
              </div>
            </div>
            <hr className="border-white/10 my-4" />
            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
              onClick={handleSendMessage}
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              Enviar mensaje a la radio
            </Button>
            <p className="text-xs text-muted-foreground text-center mt-3">
              v1.0.0 - beta
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
