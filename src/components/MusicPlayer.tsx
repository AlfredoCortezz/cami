"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play, ExternalLink, Music2, Volume2 } from "lucide-react";
import type { MemoryDay } from "@/lib/config";

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameAPI) => void;
    __spotifyIframeApiPromise?: Promise<SpotifyIFrameAPI>;
  }
}

type SpotifyIFrameAPI = {
  createController: (
    element: HTMLElement,
    options: { uri?: string; width?: string | number; height?: string | number },
    callback: (controller: EmbedController) => void
  ) => void;
};

type EmbedController = {
  loadUri: (uri: string, preferVideo?: boolean, timestampInSeconds?: number) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  togglePlay: () => void;
  restart: () => void;
  seek: (seconds: number) => void;
  destroy: () => void;
  addListener: (event: string, cb: (e: { data: { isPaused?: boolean; position?: number; duration?: number } }) => void) => void;
};

function loadSpotifyApi(): Promise<SpotifyIFrameAPI> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.__spotifyIframeApiPromise) return window.__spotifyIframeApiPromise;
  window.__spotifyIframeApiPromise = new Promise<SpotifyIFrameAPI>((resolve) => {
    const prev = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (api) => {
      prev?.(api);
      resolve(api);
    };
    const existing = document.querySelector('script[data-spotify-iframe-api="true"]') as HTMLScriptElement | null;
    if (!existing) {
      const s = document.createElement("script");
      s.src = "https://open.spotify.com/embed/iframe-api/v1";
      s.async = true;
      s.dataset.spotifyIframeApi = "true";
      document.body.appendChild(s);
    }
  });
  return window.__spotifyIframeApiPromise;
}

const FALLBACK_ART = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='1' y2='1'%3E%3Cstop offset='0%25' stop-color='%23f3d7dd'/%3E%3Cstop offset='100%25' stop-color='%23e8c2ca'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='120' height='120' rx='24' fill='url(%23g)'/%3E%3Ccircle cx='60' cy='56' r='20' fill='none' stroke='%23c47a88' stroke-width='3'/%3E%3Ccircle cx='60' cy='56' r='4' fill='%23c47a88'/%3E%3Cpath d='M80 56V30l-28 6v28' fill='none' stroke='%23c47a88' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E";

function formatTime(totalSeconds: number) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

export default function MusicPlayer({ day }: { day: MemoryDay }) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<EmbedController | null>(null);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [needsTap, setNeedsTap] = useState(false);
  const [art, setArt] = useState<string>(FALLBACK_ART);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  const canEmbed = Boolean(day.spotifyTrackId);
  const startAt = Math.max(0, day.highlightStartSeconds || 0);
  const accent = day.accentColor || "#c47a88";
  const soft = day.accentSoft || "#fbf1f3";

  useEffect(() => {
    let cancelled = false;
    setArt(FALLBACK_ART);
    if (!day.spotifyTrackId) return;
    const url = `https://open.spotify.com/oembed?url=https://open.spotify.com/track/${encodeURIComponent(day.spotifyTrackId)}`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d?.thumbnail_url) setArt(d.thumbnail_url as string);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [day.spotifyTrackId, day.id]);

  useEffect(() => {
    let destroyed = false;
    setReady(false);
    setIsPaused(true);
    setNeedsTap(false);
    setPosition(0);
    setDuration(0);
    setLoading(false);

    const mount = mountRef.current;
    if (!mount || !canEmbed) return;

    mount.innerHTML = "";
    const host = document.createElement("div");
    mount.appendChild(host);

    loadSpotifyApi().then((api) => {
      if (destroyed) return;
      api.createController(host, { uri: `spotify:track:${day.spotifyTrackId}`, width: "100%", height: 152 }, (controller) => {
        if (destroyed) {
          controller.destroy();
          return;
        }
        controllerRef.current = controller;
        controller.addListener("ready", () => {
          if (!destroyed) setReady(true);
        });
        controller.addListener("playback_update", (e) => {
          if (destroyed) return;
          const d = e?.data || {};
          if (typeof d.isPaused === "boolean") setIsPaused(d.isPaused);
          if (typeof d.position === "number") setPosition(d.position / 1000);
          if (typeof d.duration === "number") setDuration(d.duration / 1000);
        });
      });
    }).catch(() => {
      if (!destroyed) setReady(false);
    });

    return () => {
      destroyed = true;
      try {
        controllerRef.current?.destroy();
      } catch {}
      controllerRef.current = null;
      mount.innerHTML = "";
    };
  }, [canEmbed, day.spotifyTrackId, day.id]);

  const playSpecialMoment = () => {
    const c = controllerRef.current;
    if (!c || !ready) return;
    setLoading(true);
    setNeedsTap(false);
    // Spotify requires this call to happen from a user gesture.
    c.loadUri(`spotify:track:${day.spotifyTrackId}`, false, startAt);
    c.play();
    // Some browsers block programmatic play; show a gentle hint.
    window.setTimeout(() => {
      setLoading(false);
      setNeedsTap(false);
    }, 1200);
    window.setTimeout(() => {
      // if it never started, keep hint subtle
      setNeedsTap((v) => v);
    }, 0);
  };

  const toggle = () => {
    const c = controllerRef.current;
    if (!c || !ready) return;
    c.togglePlay();
  };

  const progressPct = useMemo(() => {
    if (!duration) return 0;
    return Math.max(0, Math.min(100, (position / duration) * 100));
  }, [position, duration]);

  return (
    <div className="rounded-[22px] border p-4 sm:p-5 relative overflow-hidden" style={{ background: `linear-gradient(180deg, ${soft} 0%, #fffaf8 100%)`, borderColor: "#ecdfe0" }}>
      <div className="absolute -right-6 -top-6 w-28 h-28 rounded-full opacity-30 blur-2xl pointer-events-none" style={{ background: accent }} />
      <div className="flex items-start gap-4">
        <div className="relative shrink-0">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[18px] overflow-hidden border border-[#eadadb] shadow-[0_8px_20px_rgba(74,63,58,0.10)] bg-[#f3ecea]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art} alt={`Portada de ${day.songTitle}`} className="w-full h-full object-cover" loading="lazy" />
          </div>
          {!isPaused && (
            <span className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white border border-[#eadadb] flex items-center justify-center shadow-sm" style={{ color: accent }}>
              <Volume2 className="w-4 h-4" />
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] tracking-[0.18em] uppercase font-semibold mb-1" style={{ color: accent }}>Canción del recuerdo</p>
          <p className="font-display text-2xl text-[#4a3f3a] leading-tight truncate">{day.songTitle}</p>
          <p className="text-sm text-[#7a6a64] mt-0.5 truncate">{day.songArtist}</p>
          <p className="mt-2 text-sm text-[#6f625f] leading-6">
            <span className="font-semibold" style={{ color: accent }}>{day.highlightLabel || "Nuestra parte especial"}:</span>{" "}
            <span>{day.musicDedication}</span>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        {canEmbed ? (
          <button
            onClick={playSpecialMoment}
            disabled={!ready || loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-white text-sm font-semibold shadow-[0_8px_18px_rgba(196,122,136,0.22)] transition-all disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-95"
            style={{ background: accent }}
          >
            <Play className="w-4 h-4 fill-current" />
            {loading ? "Preparando el momento..." : "Escuchar nuestra parte especial"}
          </button>
        ) : null}
        {canEmbed ? (
          <button
            onClick={toggle}
            disabled={!ready}
            className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white border border-[#eadadb] text-[#7a6a64] hover:bg-[#faf5f4] transition-colors text-sm disabled:opacity-60"
            aria-label={isPaused ? "Reproducir" : "Pausar"}
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            {isPaused ? "Reproducir" : "Pausar"}
          </button>
        ) : null}
        <a
          href={day.spotifyUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-white/80 border border-[#eadadb] text-[#7a6a64] hover:bg-[#faf5f4] transition-colors text-sm"
        >
          <ExternalLink className="w-4 h-4" /> Abrir en Spotify
        </a>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex items-end gap-0.5 h-7" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <span
              key={i}
              className="w-1.5 rounded-full origin-bottom"
              style={{
                background: accent,
                height: "100%",
                opacity: isPaused ? 0.25 : 0.85,
                animation: isPaused ? "none" : `musicBar 0.9s ease-in-out ${i * 0.12}s infinite`,
              }}
            />
          ))}
        </div>
        <div className="flex-1">
          <div className="h-1.5 rounded-full bg-[#eadadb] overflow-hidden">
            <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${progressPct}%`, background: accent }} />
          </div>
          <div className="mt-1 flex items-center justify-between text-[11px] text-[#8a7a74]">
            <span>{formatTime(position)}</span>
            <span>{duration ? formatTime(duration) : startAt > 0 ? `Empieza en ${formatTime(startAt)}` : ""}</span>
          </div>
        </div>
      </div>

      {startAt > 0 && (
        <p className="mt-3 text-[11px] text-[#8a7a74] flex items-center gap-1.5">
          <Music2 className="w-3.5 h-3.5" style={{ color: accent }} />
          {day.highlightVerified
            ? `Esta tarjeta está configurada para iniciar cerca del ${formatTime(startAt)}.`
            : `Inicio sugerido: ${formatTime(startAt)} (pendiente de verificación en Spotify).`}
        </p>
      )}
      {!canEmbed && (
        <p className="mt-3 text-xs text-[#8a7a74]">
          Esta canción no tiene un embed verificado todavía. Puedes abrirla en Spotify y buscar el momento especial desde {startAt > 0 ? formatTime(startAt) : "el inicio"}.
        </p>
      )}
      {needsTap && (
        <p className="mt-2 text-[11px] text-[#8a7a74]">Si no inicia solo, toca el reproductor de Spotify de abajo para permitir la reproducción en este navegador.</p>
      )}

      <div className={canEmbed ? "mt-4" : "mt-4 hidden"}>
        <div className="rounded-2xl overflow-hidden border border-[#eadadb] bg-white/60 min-h-[152px]">
          <div ref={mountRef} />
        </div>
        <p className="mt-2 text-[11px] text-[#8a7a74]">Reproductor oficial de Spotify. La reproducción depende de Spotify y puede variar según navegador, país o cuenta.</p>
      </div>
    </div>
  );
}
