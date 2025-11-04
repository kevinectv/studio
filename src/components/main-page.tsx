"use client";

import { useDiscordContext } from "@/contexts/DiscordContext";
import Logo from "@/components/logo";
import Image from "next/image";
import Link from "next/link";
import Loader from "@/components/Loader";
import PlayerBar from "@/components/player/player-bar";
import StationSection from "@/components/station/station-section";
import type { Station, Track } from "@/lib/types";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { defaultTrack, stations, topStations, urbanaStations } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import { MessageSquare, Radio, Rss, Tv } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { StationFilter } from "@/components/station/station-filter";
import Footer from "@/components/layout/footer";

export default function RadioApp() {
  const { currentUser, isLoading } = useDiscordContext();
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const avatarRef = useRef<HTMLImageElement | null>(null);
  const { toast } = useToast();

  const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');
  const mainBg = PlaceHolderImages.find((img) => img.id === 'main-bg-alt');

  // -------------------
  // Inicialización Discord SDK
  // -------------------
  useEffect(() => {
    async function initDiscordSDK() {
      try {
        const discordSdk = (window as any).discordSdk;
        if (!discordSdk) {
          console.warn("❌ Discord SDK no encontrado en window.");
          return;
        }

        await discordSdk.ready();
        console.log("✅ Discord SDK inicializado correctamente.");
      } catch (err) {
        console.error("Error inicializando Discord SDK:", err);
      }
    }

    initDiscordSDK();
  }, []);

  // -------------------
  // Favoritos
  // -------------------
  const [favoriteStations, setFavoriteStations] = useState<Station[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const stored = localStorage.getItem("radio-favorites");
    if (stored) {
      const ids = JSON.parse(stored);
      const favorites = stations.filter((station) => {
        return ids.includes(station.id);
      });
      setFavoriteStations(favorites);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      const favoriteIds = favoriteStations.map((station) => station.id);
      localStorage.setItem("radio-favorites", JSON.stringify(favoriteIds));
    }
  }, [favoriteStations, isMounted]);

  const toggleFavorite = (station: Station) => {
    const id = station.id;
    setFavoriteStations((prevFavorites) => {
      if (prevFavorites.some(s => s.id === id)) {
        return prevFavorites.filter((fav) => fav.id !== id);
      } else {
        const stationToAdd = stations.find(s => s.id === id);
        if (stationToAdd) {
            return [...prevFavorites, stationToAdd];
        }
        return prevFavorites;
      }
    });
  };

  const isFavorite = (stationId: string) => {
    return favoriteStations.some((fav) => fav.id === stationId);
  };

  // -------------------
  // Selección de estación + Rich Presence
  // -------------------
  const handleSelectTrack = async (track: Track) => {
    setCurrentTrack(track);

    try {
      const discordSdk = (window as any).discordSdk;
      if (discordSdk && discordSdk.commands) {
        await discordSdk.commands.setActivity({
          activity: {
            type: 2, // 2 = listening
            details: `🎶 Escuchando ${track.title}`,
            state: track.artist || "Neon Stream",
            assets: {
              large_image: track.coverArt.imageUrl,
              large_text: "Neon Stream",
            },
            buttons: [
              {
                label: "🎧 Escuchar en web",
                url: window.location.origin,
              },
            ],
            timestamps: { start: Date.now() },
          },
        });
        console.log("✅ Rich Presence actualizado:", track.title);
      } else {
        console.warn("❌ SDK de Discord no disponible todavía.");
      }
    } catch (error) {
      console.error("Error al actualizar Rich Presence:", error);
    }
  };

  // -------------------
  // Dropdown del avatar
  // -------------------
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        avatarRef.current &&
        !avatarRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isLoading || !currentUser) return <Loader />;

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center text-white relative overflow-y-auto"
      style={{ backgroundImage: `url(${mainBg?.imageUrl})` }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      {/* Header */}
      <header className="sticky top-0 z-40 flex w-full justify-center border-b border-white/10 bg-background/50 px-6 backdrop-blur-xl py-4">
        <div className="flex w-full max-w-7xl items-center justify-between">
          <Logo />
          <div className="relative">
            <Image
              ref={avatarRef}
              src={
                currentUser.avatar
                  ? `https://cdn.discordapp.com/avatars/${currentUser.id}/${currentUser.avatar}.png`
                  : userAvatar?.imageUrl ?? "https://cdn.discordapp.com/embed/avatars/0.png"
              }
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
                    <div className="text-white/80 mb-2">
                        🎤 Locutor: <span className="text-yellow-400">DJ ElEver</span>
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
                    <button
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-center py-2 rounded-md transition-all flex items-center justify-center"
                        onClick={() => {
                            toast({
                                title: '💌 Mensaje enviado',
                                description: 'Tu mensaje ha sido enviado a la radio.',
                            });
                            setIsDropdownOpen(false);
                        }}
                    >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Enviar mensaje a la radio
                    </button>
                    <p className="text-xs text-muted-foreground text-center mt-3">
                    v1.0.3 - beta
                    </p>
                </motion.div>
                )}
            </AnimatePresence>
          </div>
        </div>
      </header>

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

      {/* PlayerBar + Footer */}
      <div className="flex-shrink-0 relative z-20">
        <PlayerBar track={currentTrack || defaultTrack} />
        <Footer />
      </div>
    </div>
  );
}

    