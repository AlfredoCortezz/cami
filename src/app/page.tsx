"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarDays, Heart, Lock, KeyRound, Sparkles, X, ChevronLeft, ChevronRight, Play, Pause, RotateCcw, Wine, Cheese, Crown } from "lucide-react";
import { DEFAULT_CONFIG, type MemoryDay, type SiteConfig, type DayTheme } from "@/lib/config";
import { loadState, resetState } from "@/lib/storage";
import { getUnlockedDayCount, formatCountdown, msUntilNextUnlock, TEMPORARY_REVIEW_ALL_CARDS } from "@/lib/unlock";
import { Peony, Lily, Leaf, Orchid, Turtle, Ballet, Architecture, Snoopy, SnoopyHeart, Sushi, Maki, MusicNote, TinyStar, Bow, FallingPetals, CornerFlourish, SectionDivider, THEME_META } from "@/components/Floral";
import MazeGame from "@/components/MazeGame";

function isVideoFile(photo: string) {
  return /\.(mp4|webm|ogg)$/i.test(photo);
}

function PhotoFrame({ photo, alt, className, eager = false }: { photo: string; alt: string; className?: string; eager?: boolean }) {
  if (isVideoFile(photo)) {
    return <video src={photo} aria-label={alt} controls playsInline preload="metadata" className={className?.replace("object-cover", "object-contain")} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => event.stopPropagation()} />;
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={photo} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className={className} draggable={false} />;
}

function DayCover({ theme }: { day: number; theme: DayTheme }) {
  const common = "absolute pointer-events-none";
  const personalIcons: Partial<Record<DayTheme, React.ReactNode>> = {
    wine: <Wine className="w-full h-full text-[#9d536d]" strokeWidth={1.4} />,
    cheese: <Cheese className="w-full h-full text-[#c69a4d]" strokeWidth={1.4} />,
    crown: <Crown className="w-full h-full text-[#c6a14e]" strokeWidth={1.4} />,
  };
  if (personalIcons[theme]) {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        <div className="absolute inset-4 rounded-full border border-[#eadadb] bg-white/45" />
        <div className="relative w-20 h-20 sm:w-24 sm:h-24">{personalIcons[theme]}</div>
      </div>
    );
  }

  const layouts: Record<number, React.ReactNode> = {
    1: (<div className="relative w-full h-full"><div className={`${common} top-1 left-1 w-14 h-14 opacity-70`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-0 right-0 w-12 h-20 opacity-70 rotate-[8deg]`}><Lily className="w-full h-full" /></div><div className={`${common} top-3 right-3 w-5 h-5 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-24 h-24 sm:w-28 sm:h-28"><Peony className="w-full h-full" /></div></div></div>),
    2: (<div className="relative w-full h-full"><div className={`${common} top-2 right-3 w-9 h-9 opacity-35`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 left-2 w-10 h-6 opacity-60`}><Bow className="w-full h-full" /></div><div className={`${common} top-4 left-3 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Ballet className="w-full h-full" /></div></div></div>),
    3: (<div className="relative w-full h-full"><div className={`${common} top-2 left-3 w-10 h-5 opacity-55 rotate-[-20deg]`}><Leaf className="w-full h-full" /></div><div className={`${common} top-1 right-2 w-8 h-8 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-3 right-4 w-4 h-4 opacity-60`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center pt-2"><div className="w-28 h-24 sm:w-32 sm:h-28"><Turtle className="w-full h-full" /></div></div></div>),
    4: (<div className="relative w-full h-full"><div className={`${common} top-2 right-3 w-7 h-7 opacity-35`}><Heart className="w-full h-full text-[#e7c2bf] fill-[#f7e6e4]" /></div><div className={`${common} bottom-2 left-2 w-8 h-8 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} top-3 left-3 w-10 h-8 opacity-35`}><Maki className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center pt-3"><div className="w-28 h-22 sm:w-32 sm:h-26"><Sushi className="w-full h-full" /></div></div></div>),
    5: (<div className="relative w-full h-full"><div className={`${common} top-2 right-2 w-8 h-8 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-1 left-2 w-10 h-5 opacity-45 rotate-[-15deg]`}><Leaf className="w-full h-full" /></div><div className={`${common} top-4 left-4 w-4 h-4 opacity-60`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Architecture className="w-full h-full" /></div></div></div>),
    6: (<div className="relative w-full h-full"><div className={`${common} top-2 right-3 w-7 h-7 opacity-45`}><Heart className="w-full h-full text-[#e7c2c9] fill-[#f7e6e8]" /></div><div className={`${common} bottom-2 left-2 w-8 h-8 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} top-3 left-3 w-5 h-5 opacity-60`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-24 sm:w-32 sm:h-28"><Snoopy className="w-full h-full" /></div></div></div>),
    7: (<div className="relative w-full h-full"><div className={`${common} top-1 right-2 w-16 h-16 opacity-35`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 left-3 w-10 h-10 opacity-55`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-3 right-4 w-9 h-5 opacity-50 rotate-[15deg]`}><Leaf className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-20 h-30 sm:w-22 sm:h-32"><Lily className="w-full h-full" /></div></div></div>),
    8: (<div className="relative w-full h-full"><div className={`${common} top-2 left-2 w-10 h-10 opacity-30`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-3 right-3 w-8 h-8 opacity-55`}><MusicNote className="w-full h-full" /></div><div className={`${common} top-3 right-4 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Ballet className="w-full h-full" /></div></div></div>),
    9: (<div className="relative w-full h-full"><div className={`${common} bottom-2 left-2 w-10 h-8 opacity-45`}><Turtle className="w-full h-full" /></div><div className={`${common} top-2 right-2 w-10 h-10 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} top-4 left-4 w-6 h-6 opacity-45`}><Heart className="w-full h-full text-[#d7c6c8] fill-[#f3ecec]" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-24 h-20 sm:w-28 sm:h-24"><Turtle className="w-full h-full" /></div></div></div>),
    10: (<div className="relative w-full h-full"><div className={`${common} top-2 left-2 w-9 h-9 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 right-3 w-7 h-7 opacity-35`}><Heart className="w-full h-full text-[#e7c2bf] fill-[#f7e6e4]" /></div><div className={`${common} top-3 right-4 w-4 h-4 opacity-60`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-24 sm:w-32 sm:h-28"><Maki className="w-full h-full" /></div></div></div>),
    11: (<div className="relative w-full h-full"><div className={`${common} top-1 left-2 w-12 h-12 opacity-25`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-2 right-2 w-10 h-5 opacity-45 rotate-[10deg]`}><Leaf className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-30 h-30 sm:w-34 sm:h-34"><Architecture className="w-full h-full" /></div></div></div>),
    12: (<div className="relative w-full h-full"><div className={`${common} bottom-1 right-1 w-16 h-16 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} top-2 left-2 w-10 h-16 opacity-45 rotate-[-10deg]`}><Lily className="w-full h-full" /></div><div className={`${common} top-3 right-4 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-24 h-24 sm:w-28 sm:h-28"><Orchid className="w-full h-full" /></div></div></div>),
    13: (<div className="relative w-full h-full"><div className={`${common} top-2 left-3 w-8 h-8 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-3 right-3 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-26 sm:w-32 sm:h-30"><SnoopyHeart className="w-full h-full" /></div></div></div>),
    14: (<div className="relative w-full h-full"><div className={`${common} bottom-2 left-2 w-12 h-7 opacity-55`}><Bow className="w-full h-full" /></div><div className={`${common} top-2 right-2 w-10 h-10 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} top-3 left-4 w-6 h-6 opacity-45`}><MusicNote className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Ballet className="w-full h-full" /></div></div></div>),
    15: (<div className="relative w-full h-full"><div className={`${common} top-2 right-3 w-12 h-6 opacity-50 rotate-[15deg]`}><Leaf className="w-full h-full" /></div><div className={`${common} bottom-2 left-2 w-9 h-9 opacity-25`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-4 right-5 w-5 h-5 opacity-45`}><Heart className="w-full h-full text-[#d7cfcf] fill-[#f3eeee]" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-24 sm:w-32 sm:h-28"><Turtle className="w-full h-full" /></div></div></div>),
    16: (<div className="relative w-full h-full"><div className={`${common} top-1 left-2 w-10 h-16 opacity-55 rotate-[-8deg]`}><Lily className="w-full h-full" /></div><div className={`${common} bottom-2 right-2 w-10 h-10 opacity-40`}><Orchid className="w-full h-full" /></div><div className={`${common} top-2 right-4 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center pl-3"><div className="w-24 h-24 sm:w-28 sm:h-28"><Peony className="w-full h-full" /></div></div></div>),
    17: (<div className="relative w-full h-full"><div className={`${common} top-2 right-2 w-12 h-10 opacity-35`}><Maki className="w-full h-full" /></div><div className={`${common} bottom-2 left-2 w-8 h-8 opacity-20`}><Peony className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center pt-2"><div className="w-28 h-22 sm:w-32 sm:h-26"><Sushi className="w-full h-full" /></div></div></div>),
    18: (<div className="relative w-full h-full"><div className={`${common} top-2 left-2 w-8 h-8 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 right-3 w-10 h-5 opacity-45 rotate-[12deg]`}><Leaf className="w-full h-full" /></div><div className={`${common} top-3 right-5 w-4 h-4 opacity-60`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Architecture className="w-full h-full" /></div></div></div>),
    19: (<div className="relative w-full h-full"><div className={`${common} top-1 right-1 w-14 h-14 opacity-20`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-3 left-3 w-7 h-7 opacity-55`}><MusicNote className="w-full h-full" /></div><div className={`${common} bottom-2 right-4 w-10 h-6 opacity-50`}><Bow className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-26 h-26 sm:w-30 sm:h-30"><Ballet className="w-full h-full" /></div></div></div>),
    20: (<div className="relative w-full h-full"><div className={`${common} top-2 right-2 w-8 h-8 opacity-30`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-2 left-3 w-6 h-6 opacity-45`}><Heart className="w-full h-full text-[#e7c2c9] fill-[#f7e6e8]" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-24 sm:w-32 sm:h-28"><Snoopy className="w-full h-full" /></div></div></div>),
    21: (<div className="relative w-full h-full"><div className={`${common} top-1 left-1 w-10 h-10 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 right-2 w-12 h-6 opacity-45 rotate-[10deg]`}><Leaf className="w-full h-full" /></div><div className={`${common} top-3 right-4 w-4 h-4 opacity-65`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center pt-2"><div className="w-30 h-24 sm:w-34 sm:h-28"><Turtle className="w-full h-full" /></div></div></div>),
    22: (<div className="relative w-full h-full"><div className={`${common} top-2 left-3 w-12 h-12 opacity-60`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-1 right-2 w-12 h-18 opacity-55 rotate-[10deg]`}><Lily className="w-full h-full" /></div><div className={`${common} top-2 right-2 w-8 h-8 opacity-50`}><Peony className="w-full h-full" /></div><div className="absolute inset-x-0 bottom-3 flex justify-center"><div className="w-8 h-4 opacity-50 rotate-[-10deg]"><Leaf className="w-full h-full" /></div></div></div>),
    23: (<div className="relative w-full h-full"><div className={`${common} bottom-1 left-2 w-10 h-10 opacity-25`}><Orchid className="w-full h-full" /></div><div className={`${common} top-2 right-3 w-8 h-8 opacity-30`}><Peony className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Architecture className="w-full h-full" /></div></div></div>),
    24: (<div className="relative w-full h-full"><div className={`${common} top-2 left-2 w-9 h-9 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 right-2 w-8 h-8 opacity-55`}><MusicNote className="w-full h-full" /></div><div className={`${common} top-3 right-4 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className={`${common} bottom-3 left-3 w-10 h-6 opacity-45`}><Bow className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-26 h-26 sm:w-30 sm:h-30"><Ballet className="w-full h-full" /></div></div></div>),
    25: (<div className="relative w-full h-full"><div className={`${common} top-2 left-2 w-10 h-8 opacity-40`}><Maki className="w-full h-full" /></div><div className={`${common} bottom-2 right-2 w-8 h-8 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} top-3 right-4 w-5 h-5 opacity-45`}><Heart className="w-full h-full text-[#e7c2bf] fill-[#f7e6e4]" /></div><div className="absolute inset-0 flex items-center justify-center pt-3"><div className="w-28 h-22 sm:w-32 sm:h-26"><Sushi className="w-full h-full" /></div></div></div>),
    26: (<div className="relative w-full h-full"><div className={`${common} top-2 left-2 w-8 h-8 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 right-3 w-8 h-8 opacity-45`}><MusicNote className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-26 sm:w-32 sm:h-30"><SnoopyHeart className="w-full h-full" /></div></div></div>),
    27: (<div className="relative w-full h-full"><div className={`${common} top-2 right-2 w-9 h-9 opacity-30`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-2 left-2 w-10 h-5 opacity-50 rotate-[-15deg]`}><Leaf className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-24 sm:w-32 sm:h-28"><Turtle className="w-full h-full" /></div></div></div>),
    28: (<div className="relative w-full h-full"><div className={`${common} top-1 right-1 w-14 h-14 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 left-2 w-10 h-10 opacity-45`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-3 right-4 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-20 h-30 sm:w-22 sm:h-32"><Lily className="w-full h-full" /></div></div></div>),
    29: (<div className="relative w-full h-full"><div className={`${common} top-2 right-2 w-10 h-10 opacity-30`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-2 left-3 w-10 h-6 opacity-55`}><Bow className="w-full h-full" /></div><div className={`${common} top-4 left-3 w-4 h-4 opacity-70`}><TinyStar className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Ballet className="w-full h-full" /></div></div></div>),
    30: (<div className="relative w-full h-full"><div className={`${common} top-2 left-3 w-8 h-8 opacity-25`}><Peony className="w-full h-full" /></div><div className={`${common} bottom-2 right-2 w-9 h-9 opacity-25`}><Orchid className="w-full h-full" /></div><div className={`${common} bottom-3 left-3 w-10 h-5 opacity-45 rotate-[-12deg]`}><Leaf className="w-full h-full" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-28 sm:w-32 sm:h-32"><Architecture className="w-full h-full" /></div></div></div>),
    31: (<div className="relative w-full h-full"><div className={`${common} top-1 left-2 w-10 h-10 opacity-30`}><Peony className="w-full h-full" /></div><div className={`${common} top-2 right-2 w-8 h-12 opacity-35 rotate-[10deg]`}><Lily className="w-full h-full" /></div><div className={`${common} bottom-2 right-4 w-6 h-6 opacity-50`}><Heart className="w-full h-full text-[#e7c2c9] fill-[#f7e6e8]" /></div><div className="absolute inset-0 flex items-center justify-center"><div className="w-28 h-24 sm:w-32 sm:h-28"><SnoopyHeart className="w-full h-full" /></div></div></div>),
  };
  const layoutByTheme: Record<DayTheme, number> = {
    flowers: 1,
    ballet: 2,
    turtle: 3,
    sushi: 4,
    architecture: 5,
    snoopy: 6,
    wine: 1,
    cheese: 1,
    crown: 1,
  };
  return layouts[layoutByTheme[theme]] ?? <div className="relative w-full h-full flex items-center justify-center"><div className="w-24 h-24"><Peony className="w-full h-full" /></div></div>;
}

function SpotifyEmbed({ trackId, title }: { trackId: string; title: string }) {
  return (
    <iframe
      title={`Spotify: ${title}`}
      src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`}
      width="100%"
      height="152"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      className="rounded-2xl border-0"
    />
  );
}

export default function Home() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [gameDayId, setGameDayId] = useState<string | null>(null);
  const [lockedPreviewId, setLockedPreviewId] = useState<string | null>(null);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<string>("");
  const [unlockedCount, setUnlockedCount] = useState<number>(0);
  const [countdown, setCountdown] = useState<string>("");
  const calendarRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const previewCache = useRef<Record<string, string>>({});

  useEffect(() => {
    let mounted = true;
    (async () => { const saved = await loadState(); if (!mounted) return; if (saved) setConfig(saved); })();
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    const preview = TEMPORARY_REVIEW_ALL_CARDS;
    const tick = () => { setUnlockedCount(preview ? 32 : getUnlockedDayCount()); setCountdown(formatCountdown(msUntilNextUnlock())); };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => () => { if (audioRef.current) audioRef.current.pause(); }, []);

  const previewAll = unlockedCount === 32;
  const isUnlocked = (day: number) => unlockedCount >= day;
  const unlockedDays = useMemo(() => config.days.filter((d) => unlockedCount >= d.day), [config.days, unlockedCount]);
  const selectedDay = useMemo(() => config.days.find((d) => d.id === selectedId) ?? null, [config.days, selectedId]);
  const selectedIndex = useMemo(() => unlockedDays.findIndex((d) => d.id === selectedId), [unlockedDays, selectedId]);
  const gameDay = useMemo(() => config.days.find((d) => d.id === gameDayId) ?? null, [config.days, gameDayId]);
  const lockedPreviewDay = useMemo(() => config.days.find((d) => d.id === lockedPreviewId) ?? null, [config.days, lockedPreviewId]);

  const stopAudio = () => { if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; } setPlayingId(null); };
  const playPreview = async (day: MemoryDay) => {
    if (!day.songTitle) return;
    if (playingId === day.id) { stopAudio(); return; }
    try {
      if (!audioRef.current) audioRef.current = new Audio();
      const a = audioRef.current;
      a.pause();
      a.currentTime = 0;
      a.volume = 0.9;
      setPlayingId(day.id);
      a.onended = () => setPlayingId((cur) => (cur === day.id ? null : cur));

      let url = previewCache.current[day.id] || day.previewUrl || "";
      if (!url) {
        const q = new URLSearchParams({ title: day.songTitle, artist: day.songArtist, day: String(day.day) });
        const res = await fetch(`/api/preview?${q.toString()}`, { cache: "no-store" });
        const data = await res.json();
        url = data?.previewUrl || "";
        if (url) previewCache.current[day.id] = url;
      }
      if (!url) {
        setPlayingId(null);
        setStatus("No encontré una vista previa para esta canción. Puedes abrirla en Spotify.");
        window.setTimeout(() => setStatus(""), 2600);
        return;
      }
      a.src = url;
      await a.play();
    } catch {
      setPlayingId(null);
      setStatus("No se pudo reproducir esta canción aquí. Puedes abrirla en Spotify.");
      window.setTimeout(() => setStatus(""), 2600);
    }
  };

  const openDay = (day: MemoryDay) => {
    if (!isUnlocked(day.day)) { setLockedPreviewId(day.id); return; }
    setSelectedId(day.id);
    setFlippedCards((p) => ({ ...p, [day.id]: true }));
    void playPreview(day);
  };
  const closeDay = () => { stopAudio(); setSelectedId(null); };
  const goPrev = () => { if (selectedIndex < 0 || unlockedDays.length === 0) return; stopAudio(); setSelectedId(unlockedDays[(selectedIndex - 1 + unlockedDays.length) % unlockedDays.length].id); };
  const goNext = () => { if (selectedIndex < 0 || unlockedDays.length === 0) return; stopAudio(); setSelectedId(unlockedDays[(selectedIndex + 1) % unlockedDays.length].id); };
  const scrollToCalendar = () => calendarRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const handleResetAll = async () => {
    const ok = window.confirm("Esto restaurará la carta y los textos al estado original en este dispositivo. ¿Quieres continuar?");
    if (!ok) return;
    const fresh = await resetState();
    setConfig(fresh); stopAudio(); setSelectedId(null); setStatus("Proyecto restaurado."); window.setTimeout(() => setStatus(""), 2200);
  };

  const completedCount = config.days.filter((d) => !!d.photo).length;
  const coverPhotos = config.days.filter((d) => d.photo).map((d) => d.photo as string);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#fbf7f4] text-[#4a3f3a]">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 -left-20 w-80 h-80 rounded-full bg-[#f6dde2]/70 blur-3xl" />
        <div className="absolute top-[18%] -right-16 w-96 h-96 rounded-full bg-[#f7e8e4]/80 blur-3xl" />
        <div className="absolute top-[55%] -left-10 w-72 h-72 rounded-full bg-[#eef2ea]/90 blur-3xl" />
        <div className="absolute bottom-[8%] right-[8%] w-80 h-80 rounded-full bg-[#f6e3e6]/60 blur-3xl" />
      </div>
      <div className="fixed inset-0 z-[1] pointer-events-none"><FallingPetals count={14} /></div>
      <div className="fixed top-0 left-0 w-36 h-36 sm:w-52 sm:h-52 z-[2] pointer-events-none opacity-70"><CornerFlourish className="w-full h-full -top-2 -left-2" /></div>
      <div className="fixed top-0 right-0 w-36 h-36 sm:w-52 sm:h-52 z-[2] pointer-events-none opacity-70"><CornerFlourish className="w-full h-full -top-2 -right-2" flipX /></div>

      <header className="relative z-10 px-5 sm:px-8 pt-6 sm:pt-8 flex items-center justify-between max-w-6xl mx-auto">
        <div className="flex items-center gap-2.5 text-[#c47a88]">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#f7eaec] border border-[#ecdfe1]"><Peony className="w-6 h-6" /></span>
          <span className="font-script text-2xl sm:text-3xl text-[#b86f7f]">{config.coupleNames}</span>
        </div>
        <div className="text-xs sm:text-sm text-[#8a7a74] bg-[#fffaf8]/75 border border-[#eadadb] rounded-full px-3 py-2">
          {previewAll ? <>Vista de revisión: <span className="text-[#c47a88] font-medium">31 tarjetas abiertas</span></> : <>Hora El Salvador: <span className="text-[#c47a88] font-medium">{unlockedCount > 0 ? `día ${Math.min(unlockedCount, 31)} desbloqueado` : "aún no inicia diciembre"}</span></>}
        </div>
      </header>

      <main className="relative z-10">
        <section className="px-5 sm:px-8 pt-8 sm:pt-14 pb-10 sm:pb-16 max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-[1.02fr_.98fr] gap-8 lg:gap-6 items-center min-h-[calc(100svh-120px)] lg:min-h-[78vh]">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: "easeOut" }} className="max-w-xl relative">
              <div className="absolute -top-6 -left-4 w-16 h-16 opacity-50 animate-floaty-slow hidden sm:block"><Lily className="w-full h-full" /></div>
              <p className="inline-flex items-center gap-2 text-[#b07f88] tracking-[0.26em] uppercase text-[11px] sm:text-xs font-semibold mb-5">
                <span className="w-8 h-px bg-[#d8bfc2]" /> Calendario de adviento · Diciembre 2026 <span className="w-8 h-px bg-[#d8bfc2]" />
              </p>
              <h1 className="font-display text-[2.6rem] leading-[0.95] sm:text-6xl lg:text-7xl text-[#4a3f3a] mb-5 text-balance">
                Un jardín de <span className="text-[#c47a88] italic">recuerdos</span> para nosotros
              </h1>
              <p className="font-script text-[2rem] sm:text-[2.5rem] text-[#c57f8d] leading-none mb-6">31 momentos que florecen contigo</p>
              <p className="text-base sm:text-lg leading-8 text-[#6f625f] max-w-lg mb-8">{config.heroPhrase}</p>
              <div className="flex flex-wrap items-center gap-4">
                <button onClick={scrollToCalendar} className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#c47a88] text-white text-[15px] font-semibold shadow-[0_10px_24px_rgba(196,122,136,0.28)] hover:bg-[#b86d7c] hover:shadow-[0_12px_28px_rgba(196,122,136,0.34)] transition-all duration-300">
                  <CalendarDays className="w-4 h-4" /> {config.cta}
                </button>
                <p className="text-sm text-[#8a7a74] flex items-center gap-2"><span className="inline-block w-1.5 h-1.5 rounded-full bg-[#d7a9b2]" />{config.startDate.slice(8, 10)}-{config.endDate.slice(8, 10)} de diciembre</p>
              </div>
            </motion.div>

            <motion.div className="relative mx-auto w-full max-w-[540px] lg:max-w-none" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: "easeOut", delay: 0.15 }}>
              <div className="relative aspect-[4/5] sm:aspect-[5/5.5] max-h-[78svh] mx-auto">
                <div className="absolute -top-4 -left-2 sm:-left-6 w-36 sm:w-52 h-52 sm:h-72 opacity-80 z-20 pointer-events-none animate-sway" style={{ transformOrigin: "bottom center" }}><Lily className="w-full h-full" /></div>
                <div className="absolute -bottom-2 -right-2 sm:-right-6 w-40 sm:w-56 h-40 sm:h-56 opacity-90 z-20 pointer-events-none animate-floaty-slow"><Peony className="w-full h-full" /></div>
                <div className="absolute top-8 -right-1 sm:right-0 w-20 sm:w-28 h-20 sm:h-28 opacity-75 z-20 pointer-events-none animate-floaty"><Orchid className="w-full h-full" /></div>
                <div className="absolute top-[38%] -left-6 sm:-left-10 w-24 h-12 opacity-70 z-20 pointer-events-none rotate-[-20deg]"><Leaf className="w-full h-full" /></div>
                <div className="absolute bottom-[18%] -left-3 sm:-left-8 w-20 h-10 opacity-60 z-20 pointer-events-none rotate-[25deg] scale-x-[-1]"><Leaf className="w-full h-full" /></div>
                <div className="absolute top-[12%] left-[12%] w-7 h-7 z-20 opacity-70 animate-shimmer"><TinyStar className="w-full h-full" /></div>
                <div className="absolute top-[22%] right-[18%] w-5 h-5 z-20 opacity-60 animate-shimmer" style={{ animationDelay: "1.2s" }}><TinyStar className="w-full h-full" /></div>
                <div className="absolute inset-[8%] sm:inset-[10%]">
                  <div className="absolute inset-0 bg-[#fff8f7] rounded-[30px] shadow-[0_18px_50px_rgba(74,58,60,0.13)] rotate-[-2.5deg] border border-[#efe3e4]" />
                  <div className="absolute inset-0 bg-[#fffaf8] rounded-[30px] shadow-[0_18px_50px_rgba(74,58,60,0.13)] rotate-[1.8deg] border border-[#efe3e4]" />
                  <div className="absolute inset-0 bg-[#fffaf8] rounded-[28px] shadow-[0_20px_55px_rgba(74,58,60,0.14)] border border-[#eadadb] overflow-hidden botanical-frame">
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 tape w-20 h-7 rounded-[2px] rotate-[-2deg]" />
                    <div className="absolute inset-0 p-4 sm:p-5 pb-14 sm:pb-16">
                      <div className="relative w-full h-full rounded-[18px] overflow-hidden bg-[#f3ecea]">
                        <PhotoFrame photo="/fotos/recuerdos/30.jpeg" alt="Nuestro recuerdo del día 30" className="w-full h-full object-cover" eager />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#4a3f3a]/20 via-transparent to-[#fffaf8]/10 pointer-events-none" />
                      </div>
                    </div>
                    <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 text-center px-4">
                      <p className="font-script text-2xl sm:text-3xl text-[#b86f7f]">Nuestro rincón favorito</p>
                    </div>
                  </div>
                  <div className="absolute -bottom-5 left-8 sm:left-12 w-28 sm:w-36 h-28 sm:h-36 bg-[#fffaf8] rounded-[14px] shadow-[0_14px_30px_rgba(74,58,60,0.16)] border border-[#eadadb] p-2 rotate-[-10deg] z-30">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 tape w-12 h-5 rounded-[2px] rotate-[6deg] z-10" />
                    <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#f3ecea]">
                      {coverPhotos[1] ? <PhotoFrame photo={coverPhotos[1]} alt="Recuerdo juntos" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center bg-[#f8efef]"><Lily className="w-14 h-14 opacity-70" /></div>}
                    </div>
                  </div>
                  <div className="absolute -top-3 right-6 sm:right-10 w-24 sm:w-32 h-24 sm:h-32 bg-[#fffaf8] rounded-[14px] shadow-[0_14px_30px_rgba(74,58,60,0.16)] border border-[#eadadb] p-2 rotate-[9deg] z-30">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 tape w-10 h-5 rounded-[2px] rotate-[-5deg] z-10" />
                    <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#f3ecea]">
                      {coverPhotos[2] ? <PhotoFrame photo={coverPhotos[2]} alt="Un momento especial" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center bg-[#f8efef]"><Orchid className="w-12 h-12 opacity-70" /></div>}
                    </div>
                  </div>
                  <div className="absolute top-[48%] -right-3 sm:-right-8 w-24 sm:w-28 h-24 sm:h-28 bg-[#fffaf8] rounded-[14px] shadow-[0_14px_30px_rgba(74,58,60,0.16)] border border-[#eadadb] p-2 rotate-[5deg] z-30">
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 tape w-10 h-5 rounded-[2px] rotate-[-5deg] z-10" />
                    <div className="w-full h-full rounded-[10px] overflow-hidden bg-[#f3ecea]">
                      <PhotoFrame photo="/fotos/recuerdos/31.mp4" alt="Video especial del día 31" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <SectionDivider className="mb-2" />

        <section ref={calendarRef} className="px-5 sm:px-8 py-10 sm:py-14 max-w-6xl mx-auto scroll-mt-6">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-[#b07f88] tracking-[0.24em] uppercase text-[11px] font-semibold mb-3">Diciembre 2026 · Costa Rica / El Salvador</p>
            <h2 className="font-display text-4xl sm:text-5xl text-[#4a3f3a] mb-4">El calendario de nuestro jardín</h2>
            <p className="text-[#6f625f] max-w-2xl mx-auto leading-7">Cada día se abre a medianoche en El Salvador. Si una tarjeta está bloqueada, puedes jugar un mini reto y ver una pista suave. La carta completa solo aparece cuando llegue su día.</p>
            <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 border border-[#eadadb] text-sm text-[#7a6a64]">
              <Sparkles className="w-4 h-4 text-[#d29aa7]" />
              {previewAll ? "Modo de revisión temporal: puedes abrir las 31 tarjetas." : unlockedCount >= 31 ? "Todas las cartas están desbloqueadas." : countdown ? `Faltan ${countdown} para la próxima carta` : "Calculando la próxima carta..."}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
            {config.days.map((day, index) => {
              const unlocked = isUnlocked(day.day);
              const flipped = !!flippedCards[day.id];
              return (
                <motion.div
                  key={day.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.018, 0.35) }}
                  className="relative aspect-[4/5.35]"
                  style={{ perspective: "1200px" }}
                >
                  <button
                    onClick={() => {
                      if (!unlocked) { setLockedPreviewId(day.id); return; }
                      const willFlipOpen = !flippedCards[day.id];
                      setFlippedCards((p) => ({ ...p, [day.id]: !p[day.id] }));
                      if (willFlipOpen) { void playPreview(day); } else { stopAudio(); }
                    }}
                    className={`group absolute inset-0 rounded-[24px] p-2 sm:p-2.5 text-left transition-shadow duration-300 ${unlocked ? "shadow-[0_8px_22px_rgba(74,63,58,0.07)] hover:shadow-[0_16px_34px_rgba(196,122,136,0.16)]" : "shadow-[0_4px_14px_rgba(74,63,58,0.04)]"}`}
                    style={{ transformStyle: "preserve-3d", transform: flipped && unlocked ? "rotateY(180deg)" : "rotateY(0deg)", transition: "transform 700ms cubic-bezier(0.4,0.2,0.2,1)" }}
                    aria-label={unlocked ? `Abrir tarjeta del día ${day.day}` : `Tarjeta bloqueada del día ${day.day}`}
                  >
                    <div className="absolute inset-0 rounded-[24px] bg-[#fffaf8] border border-[#e9d9db]" style={{ backfaceVisibility: "hidden" }}>
                      <div className={`absolute top-2.5 left-2.5 z-10 min-w-8 h-8 px-2 rounded-full flex items-center justify-center text-xs font-semibold border ${unlocked ? "bg-[#fffaf8]/90 border-[#ead7da] text-[#c47a88]" : "bg-[#f4ecea] border-[#e6dada] text-[#9a8a84]"}`}>{day.day}</div>
                      <div className="absolute top-2.5 right-2.5 z-10">
                        {unlocked ? <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f9eff1] border border-[#ecdfe1] text-[#d29aa7]"><Heart className="w-3.5 h-3.5 fill-current" /></span> : <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#f4ecea] border border-[#e6dada] text-[#9a8a84]"><Lock className="w-3.5 h-3.5" /></span>}
                      </div>
                      <div className={`absolute inset-2 sm:inset-2.5 rounded-[18px] border overflow-hidden flex flex-col ${unlocked ? "bg-gradient-to-b from-[#fffdfc] to-[#fbf2f3] border-[#efdfdf]" : "bg-gradient-to-b from-[#f8f3f1] to-[#f4ecea] border-[#e9ddda]"}`}>
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 tape w-12 h-4 rounded-[2px] opacity-70" />
                        <div className="pt-10 px-3 text-center">
                          <p className={`text-[10px] tracking-[0.18em] uppercase font-semibold ${unlocked ? "text-[#c08a95]" : "text-[#a59690]"}`}>Día {day.day}</p>
                          <p className={`mt-1 font-script text-[1.7rem] leading-none ${unlocked ? "text-[#c47a88]" : "text-[#9b8b86]"}`}>{unlocked ? "Para ti" : "Se abre pronto"}</p>
                        </div>
                        <div className={`relative mx-3 mt-3 mb-2 flex-1 rounded-[14px] border overflow-hidden ${unlocked ? "bg-[#f8f0ef] border-[#ecdfe0]" : "bg-[#f2eae8] border-[#e5d9d7]"}`}>
                          <div className={`absolute inset-0 ${unlocked ? "opacity-100" : "opacity-45 grayscale"}`}><DayCover day={day.day} theme={day.theme} /></div>
                          {!unlocked && (
                            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#fbf6f4]/35 backdrop-blur-[1px]">
                              <div className="w-11 h-11 rounded-full bg-[#fffaf8]/90 border border-[#eadadb] flex items-center justify-center text-[#b79ea3] shadow-sm mb-2"><KeyRound className="w-4 h-4" /></div>
                              <p className="text-[10px] tracking-[0.14em] uppercase text-[#8f817c] font-semibold">Toca para una pista</p>
                            </div>
                          )}
                          {unlocked && <div className="absolute bottom-2 left-2 right-2 text-[10px] text-[#7a6b67] bg-[#fffaf8]/88 border border-[#eadadb] rounded-full px-2 py-1 text-center">Toca para voltear y escuchar</div>}
                        </div>
                        <div className="px-3 pb-3 flex items-center justify-between gap-2">
                          <p className={`text-[10px] truncate ${unlocked ? "text-[#8a7a74]" : "text-[#a79a95]"}`}>{THEME_META[day.theme].label}</p>
                          <span className={`text-[10px] px-2 py-1 rounded-full border ${unlocked ? "bg-[#f7eaec] border-[#ecd8dc] text-[#b86f7f]" : "bg-[#f3ecea] border-[#e7dcda] text-[#9a8a84]"}`}>{unlocked ? "Voltear" : "Bloqueada"}</span>
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 rounded-[24px] bg-[#fffaf8] border border-[#e9d9db]" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                      <div className="absolute inset-2 sm:inset-2.5 rounded-[18px] border border-[#efdfe1] bg-gradient-to-b from-[#fffaf9] to-[#f9f0f2] overflow-hidden p-2.5 flex flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] px-2 py-1 rounded-full bg-[#f7eaec] border border-[#ecd8dc] text-[#b86f7f]">Día {day.day}</span>
                          <span className="text-[10px] text-[#a08986]">{playingId === day.id ? "Sonando..." : "Tu recuerdo"}</span>
                        </div>
                        <p className="mt-1 font-script text-xl text-[#c47a88] leading-none truncate">{day.songTitle || "Un recuerdo para ti"}</p>
                        <p className="text-[10px] text-[#8a7a74] mt-0.5 truncate">{day.songArtist}</p>
                        {day.photo && (
                          <div className="relative mt-2 h-[34%] min-h-[58px] shrink-0 rounded-[12px] overflow-hidden border border-[#ecdfe1] bg-[#f3ecea]">
                            <PhotoFrame photo={day.photo} alt={`Foto del recuerdo del día ${day.day}`} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <div className="mt-2 rounded-[12px] bg-white/75 border border-[#ecdfe1] p-2 flex-1 min-h-0 overflow-y-auto">
                          <p className="text-[10px] leading-[1.35rem] text-[#5f5350]">{day.message}</p>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#f7eaec] border border-[#ecd8dc] text-[#b86f7f] text-[10px]">
                            <Play className="w-3 h-3 fill-current" /> {playingId === day.id ? "Sonando" : "Volver a la portada"}
                          </span>
                          <span
                            onClick={(e) => { e.stopPropagation(); stopAudio(); setSelectedId(day.id); }}
                            className="text-[10px] px-2 py-1 rounded-full bg-white border border-[#eadadb] text-[#7a6b67] hover:text-[#b86f7f]"
                          >
                            Ampliar
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </div>
          <p className="mt-6 text-center text-xs text-[#8a7a74]">Desbloqueo real: cada tarjeta se abre a las 12:00 a. m. (hora de El Salvador) en su día de diciembre de 2026.</p>
        </section>

        <SectionDivider className="my-2" />

        <section className="px-5 sm:px-8 py-12 sm:py-16 max-w-4xl mx-auto">
          <div className="relative bg-[#fffaf8] border border-[#eadadb] rounded-[32px] p-6 sm:p-10 shadow-[0_14px_40px_rgba(74,63,58,0.07)] overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 opacity-40 pointer-events-none"><Peony className="w-full h-full" /></div>
            <div className="absolute -bottom-2 -left-3 w-16 h-28 opacity-35 pointer-events-none rotate-[-12deg]"><Lily className="w-full h-full" /></div>
            <p className="text-[#b07f88] tracking-[0.24em] uppercase text-[11px] font-semibold mb-3">Un paso a la vez</p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#4a3f3a] mb-4">Nuestra aventura</h2>
            <p className="text-[#6f625f] leading-8 text-[17px] max-w-2xl">{config.finalAdventure}</p>
            <p className="mt-5 font-script text-3xl text-[#c47a88]">— {config.coupleNames}</p>
          </div>
        </section>

        <section className="px-5 sm:px-8 py-14 sm:py-20 max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute -top-6 left-4 sm:left-10 w-20 sm:w-28 h-28 sm:h-40 opacity-60 pointer-events-none z-10 rotate-[-8deg]"><Lily className="w-full h-full" /></div>
            <div className="absolute -bottom-5 right-4 sm:right-10 w-24 sm:w-32 h-24 sm:h-32 opacity-60 pointer-events-none z-10"><Peony className="w-full h-full" /></div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8 }} className="relative bg-[#fffaf8] border border-[#eadadb] rounded-[32px] p-7 sm:p-12 md:p-14 shadow-[0_16px_45px_rgba(74,63,58,0.08)]">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 tape w-24 h-7 rounded-[2px] rotate-[-1deg]" />
              <div className="text-center mb-8 pt-4">
                <p className="text-[#b07f88] tracking-[0.24em] uppercase text-[11px] font-semibold mb-3">Para cuando lo necesites</p>
                <h2 className="font-display text-4xl sm:text-5xl text-[#4a3f3a] mb-3">{config.letterTitle || "Una cartita para ti"}</h2>
                <div className="flex items-center justify-center gap-3 mt-4"><span className="w-12 h-px bg-[#dcc7c9]" /><Heart className="w-4 h-4 text-[#d8aeb6] fill-[#f3e2e5]" /><span className="w-12 h-px bg-[#dcc7c9]" /></div>
              </div>
              <div className="max-w-2xl mx-auto">
                <div className="space-y-5 text-[#5f5350] leading-8 text-[17px] sm:text-[18px] whitespace-pre-line">
                  {config.letterText}
                </div>
                <div className="mt-10 pt-6 border-t border-[#eadfe0] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                  <div>
                    <p className="font-script text-3xl sm:text-4xl text-[#c47a88]">Con todo mi cariño,</p>
                    <p className="font-display text-2xl text-[#4a3f3a] mt-2">{config.coupleNames.split("&")[0]?.trim() || "Yo"}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[#caa5ad]"><Snoopy className="w-14 h-12" /><Heart className="w-4 h-4 fill-[#f0d8dc]" /></div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 px-5 sm:px-8 pb-10 pt-4 max-w-6xl mx-auto">
        <div className="border-t border-[#e9dcdd] pt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-[#d3aeb5]"><Peony className="w-8 h-8" /><Lily className="w-5 h-8" /><Orchid className="w-7 h-7" /></div>
            <p className="font-script text-2xl text-[#b86f7f]">Hecho con amor</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-[#8a7a74]">
            <button onClick={() => { void handleResetAll(); }} className="inline-flex items-center gap-2 px-3 py-2 rounded-full hover:bg-[#f7eaec] hover:text-[#b86f7f] transition-colors"><RotateCcw className="w-4 h-4" /> restaurar</button>
            <span className="hidden sm:inline text-[#d8caca]">•</span>
            <p>{config.days.length} días · {completedCount} con foto</p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {lockedPreviewDay && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[#4a3f3a]/35 backdrop-blur-[3px] p-4 sm:p-6 overflow-y-auto" onClick={() => setLockedPreviewId(null)}>
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.28 }} className="mx-auto max-w-2xl bg-[#fffaf8] border border-[#eadadb] rounded-[30px] shadow-[0_24px_70px_rgba(40,30,28,0.22)] overflow-hidden my-4" onClick={(e) => e.stopPropagation()}>
              <div className="p-6 sm:p-8 relative">
                <button onClick={() => setLockedPreviewId(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f7f0ee] border border-[#eadadb] text-[#7a6a64] flex items-center justify-center hover:bg-[#f6e7e9] hover:text-[#b86f7f] transition-colors"><X className="w-4 h-4" /></button>
                <p className="text-[#b07f88] tracking-[0.2em] uppercase text-[11px] font-semibold mb-3">Día {lockedPreviewDay.day} · Bloqueado</p>
                <h3 className="font-display text-4xl text-[#4a3f3a] mb-3">Esta sorpresa todavía se está guardando</h3>
                <p className="text-[#6f625f] leading-7 mb-5">Podrás abrirla el <span className="font-semibold text-[#b86f7f]">{lockedPreviewDay.day} de diciembre de 2026</span> a medianoche (hora de El Salvador). {countdown ? <span>Faltan {countdown}.</span> : null}</p>
                <div className="bg-[#fbf4f3] border border-[#ecdfe0] rounded-[22px] p-5 mb-5">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#b08a90] font-semibold mb-2">Pista suave</p>
                  <p className="font-script text-3xl text-[#c47a88] leading-tight">{lockedPreviewDay.teaser}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => { setGameDayId(lockedPreviewDay.id); }} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#c47a88] text-white font-semibold hover:bg-[#b86d7c] transition-colors"><KeyRound className="w-4 h-4" /> Jugar para ganar una pista</button>
                  <button onClick={() => setLockedPreviewId(null)} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-[#eadadb] text-[#7a6a64] font-semibold hover:bg-[#faf5f4] transition-colors">Cerrar</button>
                </div>
                <p className="mt-4 text-xs text-[#8a7a74]">El juego es solo una sorpresa: no desbloquea la carta antes de tiempo.</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {gameDay && (
          <MazeGame day={gameDay} onClose={() => setGameDayId(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedDay && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-[#4a3f3a]/35 backdrop-blur-[3px] p-3 sm:p-6 overflow-y-auto" onClick={closeDay}>
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.28 }} className="mx-auto max-w-5xl bg-[#fffaf8] border border-[#eadadb] rounded-[30px] shadow-[0_24px_70px_rgba(40,30,28,0.22)] overflow-hidden my-2 sm:my-6" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-[#eadfe0] bg-[#fffaf8]/95">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#f7eaec] border border-[#ecdfe1] flex items-center justify-center text-[#c47a88] font-semibold shrink-0">{selectedDay.day}</div>
                  <div className="min-w-0">
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#b08a90] font-semibold">Diciembre {selectedDay.day}</p>
                    <p className="font-script text-2xl text-[#c47a88] leading-none truncate">{selectedDay.songTitle ? "Un recuerdo con canción" : "Un recuerdo para ti"}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={goPrev} className="w-10 h-10 rounded-full bg-[#f7f0ee] border border-[#eadadb] text-[#7a6a64] flex items-center justify-center hover:bg-[#f6e7e9] hover:text-[#b86f7f] transition-colors" aria-label="Día anterior"><ChevronLeft className="w-4 h-4" /></button>
                  <button onClick={goNext} className="w-10 h-10 rounded-full bg-[#f7f0ee] border border-[#eadadb] text-[#7a6a64] flex items-center justify-center hover:bg-[#f6e7e9] hover:text-[#b86f7f] transition-colors" aria-label="Día siguiente"><ChevronRight className="w-4 h-4" /></button>
                  <button onClick={closeDay} className="w-10 h-10 rounded-full bg-[#f7f0ee] border border-[#eadadb] text-[#7a6a64] flex items-center justify-center hover:bg-[#f6e7e9] hover:text-[#b86f7f] transition-colors" aria-label="Cerrar"><X className="w-4 h-4" /></button>
                </div>
              </div>

              <div className="grid md:grid-cols-[1.1fr_.9fr]">
                <div className="p-5 sm:p-7 md:border-r border-[#eadfe0] bg-gradient-to-br from-[#fffaf8] to-[#fbf2f3]">
                  <div className="relative bg-[#fffaf8] border border-[#eadadb] rounded-[24px] p-3 sm:p-4 shadow-[0_10px_28px_rgba(74,63,58,0.08)]">
                    <div className="absolute top-3 left-1/2 -translate-x-1/2 tape w-20 h-6 rounded-[2px] rotate-[-2deg] z-10" />
                    <div className="relative aspect-[4/5] sm:aspect-[4/4.8] rounded-[18px] overflow-hidden bg-[#f3ecea]">
                      {selectedDay.photo ? <PhotoFrame photo={selectedDay.photo} alt={`Recuerdo día ${selectedDay.day}`} className="w-full h-full object-cover" eager /> : <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#f6e7e8] to-[#f3eeea] p-8"><div className="text-center"><div className="w-28 h-28 mx-auto mb-4 opacity-80"><DayCover day={selectedDay.day} theme={selectedDay.theme} /></div><p className="font-script text-3xl text-[#c47a88] mb-2">Un día especial</p><p className="text-sm text-[#8a7a74]">Aquí vive un recuerdo muy bonito.</p></div></div>}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#4a3f3a]/10 via-transparent to-transparent" />
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-[#8a7a74] flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[#d7a9b2]" />{THEME_META[selectedDay.theme].label}</p>
                </div>

                <div className="p-5 sm:p-7 flex flex-col">
                  <div className="mb-5">
                    <p className="font-script text-4xl text-[#c47a88] leading-none mb-3">Para mi amor</p>
                    <div className="relative">
                      <div className="absolute -left-1 top-1 bottom-1 w-px bg-[#ead7da]" />
                      <div className="pl-5 space-y-4">
                        <p className="text-[#5f5350] leading-8 text-[17px] whitespace-pre-wrap">{selectedDay.message}</p>
                        <div className="rounded-[18px] bg-[#fbf4f5] border border-[#f0e2e4] p-4">
                          <p className="text-[11px] tracking-[0.18em] uppercase text-[#b48a93] font-semibold mb-2">Para leer despacito</p>
                          <p className="text-[15px] leading-7 text-[#6a5d5a]">{selectedDay.slowMessage}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto space-y-4">
                    <div className="bg-[#fbf4f3] border border-[#ecdfe0] rounded-[20px] p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] tracking-[0.18em] uppercase text-[#b08a90] font-semibold mb-1">Canción del recuerdo</p>
                          <p className="font-display text-2xl text-[#4a3f3a] leading-tight">{selectedDay.songTitle}</p>
                          <p className="text-sm text-[#7a6a64] mt-1">{selectedDay.songArtist}</p>
                        </div>
                        <button onClick={() => { void playPreview(selectedDay); }} className="shrink-0 inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-[#eadadb] text-[#b86f7f] hover:bg-[#f9eff1] transition-colors text-sm">
                          {playingId === selectedDay.id ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />} {playingId === selectedDay.id ? "Pausar" : "Preview"}
                        </button>
                      </div>
                      <div className="mt-4">
                        {selectedDay.spotifyTrackId ? (
                          <SpotifyEmbed trackId={selectedDay.spotifyTrackId} title={selectedDay.songTitle} />
                        ) : (
                          <div className="rounded-2xl border border-[#eadadb] bg-white/70 p-4 text-sm text-[#7a6a64]">
                            <p className="mb-2">Aquí puedes abrir la canción completa en Spotify.</p>
                            <a href={selectedDay.spotifyUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#b86f7f] font-semibold underline decoration-[#e6cfd3] underline-offset-4">Abrir en Spotify</a>
                          </div>
                        )}
                      </div>
                      <p className="mt-3 text-[11px] text-[#8a7a74]">Si no hay vista previa disponible, puedes usar el reproductor oficial de Spotify o abrir la canción en la app.</p>
                    </div>
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <button onClick={() => { setGameDayId(selectedDay.id); }} className="inline-flex items-center gap-2 text-[#b86f7f] hover:text-[#a85f72] transition-colors"><Sparkles className="w-4 h-4" /> Jugar este minirreto</button>
                      <p className="text-[#8a7a74]">{selectedIndex + 1} / {unlockedDays.length || 1}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {status ? <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[60] px-4 py-2 rounded-full bg-[#4a3f3a] text-white text-sm shadow-lg">{status}</div> : null}
    </div>
  );
}
