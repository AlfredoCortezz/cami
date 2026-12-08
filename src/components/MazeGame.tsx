"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RotateCcw, Pause, Play, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Heart } from "lucide-react";
import type { MemoryDay, GameKind } from "@/lib/config";

type Pos = { x: number; y: number };
const SIZE = 11; // odd
const CELL = 0; // path
const WALL = 1;

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateMaze(day: number): number[][] {
  const size = SIZE;
  const grid = Array.from({ length: size }, () => Array(size).fill(WALL));
  const rand = mulberry32(day * 9973 + 42);
  const carve = (x: number, y: number) => {
    grid[y][x] = CELL;
    const dirs: Pos[] = [
      { x: 2, y: 0 }, { x: -2, y: 0 }, { x: 0, y: 2 }, { x: 0, y: -2 },
    ].sort(() => rand() - 0.5);
    for (const d of dirs) {
      const nx = x + d.x, ny = y + d.y;
      if (ny > 0 && ny < size - 1 && nx > 0 && nx < size - 1 && grid[ny][nx] === WALL) {
        grid[y + d.y / 2][x + d.x / 2] = CELL;
        carve(nx, ny);
      }
    }
  };
  carve(1, 1);
  // ensure exit area open
  grid[size - 2][size - 2] = CELL;
  grid[size - 2][size - 3] = CELL;
  grid[size - 3][size - 2] = CELL;
  return grid;
}

function placeCollectibles(grid: number[][], day: number, count: number): Pos[] {
  const rand = mulberry32(day * 7919 + 7);
  const cells: Pos[] = [];
  for (let y = 0; y < grid.length; y++) for (let x = 0; x < grid[0].length; x++) {
    if (grid[y][x] === CELL && !(x === 1 && y === 1) && !(x === grid.length - 2 && y === grid.length - 2)) cells.push({ x, y });
  }
  // shuffle deterministically
  for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
  return cells.slice(0, count);
}

function CharacterIcon({ kind, className }: { kind: GameKind; className?: string }) {
  const c = className ?? "w-full h-full";
  const common = { width: "100%", height: "100%", viewBox: "0 0 64 64" } as const;
  switch (kind) {
    case "turtle":
      return (<svg {...common} className={c} aria-hidden><ellipse cx="32" cy="36" rx="18" ry="13" fill="#8fb59a" stroke="#6a8f74" strokeWidth="2"/><ellipse cx="32" cy="36" rx="12" ry="9" fill="#a8c9b0" /><path d="M32 27v18M20 36h24" stroke="#7a9e84" strokeWidth="1.5"/><circle cx="52" cy="34" r="5" fill="#9fc2a9" stroke="#6a8f74" strokeWidth="1.5"/><circle cx="54" cy="32.5" r="1" fill="#4a3f3a"/><circle cx="14" cy="44" r="3.5" fill="#9fc2a9" stroke="#6a8f74" strokeWidth="1.2"/><circle cx="50" cy="44" r="3.5" fill="#9fc2a9" stroke="#6a8f74" strokeWidth="1.2"/><circle cx="18" cy="28" r="3" fill="#9fc2a9" stroke="#6a8f74" strokeWidth="1.2"/><circle cx="46" cy="28" r="3" fill="#9fc2a9" stroke="#6a8f74" strokeWidth="1.2"/></svg>);
    case "architecture":
      return (<svg {...common} className={c} aria-hidden><rect x="12" y="20" width="40" height="30" rx="2" fill="#f4eee9" stroke="#9a8f89" strokeWidth="2"/><path d="M10 22 L32 8 L54 22" fill="#e8ddd8" stroke="#9a8f89" strokeWidth="2"/><rect x="27" y="36" width="10" height="14" rx="1" fill="#d8c9c2"/><rect x="16" y="28" width="7" height="7" rx="1" fill="#dce8f2"/><rect x="41" y="28" width="7" height="7" rx="1" fill="#dce8f2"/><line x1="32" y1="8" x2="32" y2="50" stroke="#d8b28a" strokeWidth="1" strokeDasharray="2 2"/></svg>);
    case "plans":
      return (
        <svg viewBox="0 0 64 64" className="w-full h-full"><rect x="10" y="14" width="44" height="36" rx="4" fill="#F4ECE8" stroke="#D8C8C2"/><path d="M18 24h28M18 32h20M18 40h12" stroke="#C9A3AA" strokeWidth="2" strokeLinecap="round"/><path d="M42 10l6 6-14 14-8 2 2-8z" fill="#E7C9CF" stroke="#C48B96"/></svg>
      );
    case "helmet":
      return (<svg {...common} className={c} aria-hidden><path d="M16 38c0-10 7-18 16-18s16 8 16 18" fill="#f2d37a" stroke="#d4a84a" strokeWidth="2"/><rect x="12" y="38" width="40" height="6" rx="3" fill="#eabf5a" stroke="#d4a84a" strokeWidth="2"/><rect x="28" y="26" width="8" height="10" rx="2" fill="#f7e7a8"/><path d="M22 30h20" stroke="#d4a84a" strokeWidth="1.5"/></svg>);
    case "flowers":
      return (<svg {...common} className={c} aria-hidden><circle cx="32" cy="30" r="8" fill="#f3cf86"/>{[0,60,120,180,240,300].map(a=>{const r=(a*Math.PI)/180; return <ellipse key={a} cx={32+Math.cos(r)*12} cy={30+Math.sin(r)*12} rx="7" ry="9" fill="#f2bfc8" stroke="#e2a4b1" strokeWidth="1" transform={`rotate(${a} ${32+Math.cos(r)*12} ${30+Math.sin(r)*12})`}/>;})}<path d="M32 40v16" stroke="#7fa07a" strokeWidth="3" strokeLinecap="round"/><path d="M32 48c-6-2-10 0-12 4c6 0 10-1 12-4Z" fill="#8fb089"/></svg>);
    case "sushi":
      return (<svg {...common} className={c} aria-hidden><ellipse cx="32" cy="40" rx="20" ry="8" fill="#f3eee9" stroke="#d9d0c8" strokeWidth="2"/><path d="M14 36c0-10 8-18 18-18s18 8 18 18" fill="#f29a8a" stroke="#e07f72" strokeWidth="2"/><path d="M18 30c4-6 10-8 14-8" stroke="#ffd2c9" strokeWidth="2" strokeLinecap="round"/><rect x="18" y="34" width="28" height="4" rx="2" fill="#3f3a36"/></svg>);
    case "ballet":
      return (<svg {...common} className={c} aria-hidden><ellipse cx="20" cy="44" rx="10" ry="5" fill="#f2c8d2" stroke="#deaab8" strokeWidth="2"/><ellipse cx="44" cy="44" rx="10" ry="5" fill="#f2c8d2" stroke="#deaab8" strokeWidth="2"/><path d="M24 42c0-10 3-18 8-18s8 8 8 18" fill="#f7dde3" stroke="#deaab8" strokeWidth="2"/><path d="M28 30h8" stroke="#e7bfd0" strokeWidth="2"/><path d="M20 18c4-4 8-4 12 0c4-4 8-4 12 0" fill="none" stroke="#e3b7c6" strokeWidth="2" strokeLinecap="round"/></svg>);
    case "snoopy":
      return (<svg {...common} className={c} aria-hidden><ellipse cx="26" cy="36" rx="14" ry="10" fill="#fff" stroke="#5a5552" strokeWidth="2"/><ellipse cx="44" cy="32" rx="10" ry="8" fill="#fff" stroke="#5a5552" strokeWidth="2"/><ellipse cx="18" cy="34" rx="5" ry="10" fill="#3f3a36"/><circle cx="52" cy="30" r="2.5" fill="#3f3a36"/><path d="M48 36c2 2 4 2 6 1" fill="none" stroke="#5a5552" strokeWidth="1.5" strokeLinecap="round"/><circle cx="47" cy="40" r="2" fill="#f2b8c2"/><path d="M12 44c4 4 10 6 18 6" fill="none" stroke="#5a5552" strokeWidth="2" strokeLinecap="round"/></svg>);
  }
}

function CollectibleIcon({ kind }: { kind: string }) {
  const map: Record<string, string> = { heart: "❤", flower: "✿", star: "★", shell: "🐚", music: "♪" };
  return <span className="leading-none">{map[kind] ?? "❤"}</span>;
}

const CHAR_OPTIONS: { kind: GameKind; label: string }[] = [
  { kind: "turtle", label: "Tortuguita" },
  { kind: "architecture", label: "Arquitectura" },
  { kind: "plans", label: "Planes" },
  { kind: "helmet", label: "Casco de ingeniera" },
  { kind: "flowers", label: "Flores" },
  { kind: "sushi", label: "Sushi" },
  { kind: "ballet", label: "Ballet" },
  { kind: "snoopy", label: "Perrito tierno" },
];

export default function MazeGame({ day, onClose }: { day: MemoryDay; onClose: () => void }) {
  const grid = useMemo(() => generateMaze(day.day), [day.day]);
  const total = 5;
  const [player, setPlayer] = useState<Pos>({ x: 1, y: 1 });
  const [collectibles, setCollectibles] = useState<Pos[]>(() => placeCollectibles(grid, day.day, total));
  const [paused, setPaused] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [character, setCharacter] = useState<GameKind>(day.game.character);
  const exit = useMemo(() => ({ x: grid.length - 2, y: grid.length - 2 }), [grid]);
  const won = collectibles.length === 0 && player.x === exit.x && player.y === exit.y;
  const touchStart = useRef<Pos | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const reset = useCallback(() => {
    setPlayer({ x: 1, y: 1 });
    setCollectibles(placeCollectibles(grid, day.day, total));
    setPaused(false);
  }, [grid, day.day]);

  const move = useCallback((dx: number, dy: number) => {
    if (won || paused || showIntro) return;
    setPlayer((p) => {
      const nx = p.x + dx, ny = p.y + dy;
      if (ny < 0 || ny >= grid.length || nx < 0 || nx >= grid[0].length) return p;
      if (grid[ny][nx] === WALL) return p;
      const next = { x: nx, y: ny };
      setCollectibles((prev) => prev.filter((c) => !(c.x === next.x && c.y === next.y)));
      return next;
    });
  }, [grid, won, paused, showIntro]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d", "W", "A", "S", "D"].includes(e.key)) e.preventDefault();
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") move(0, -1);
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") move(0, 1);
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") move(-1, 0);
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") move(1, 0);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    if (Math.max(absX, absY) < 20) return;
    if (absX > absY) move(dx > 0 ? 1 : -1, 0);
    else move(0, dy > 0 ? 1 : -1);
  };

  const collected = total - collectibles.length;

  return (
    <motion.div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button className="absolute inset-0 bg-[#4a3f3a]/40 backdrop-blur-[4px]" onClick={onClose} aria-label="Cerrar juego" />
      <motion.div initial={{ y: 24, scale: 0.98, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 16, opacity: 0 }} className="relative w-full max-w-3xl max-h-[92svh] overflow-auto rounded-[30px] border border-[#eadadb] bg-[#fffaf8] shadow-[0_24px_70px_rgba(40,30,28,0.28)]">
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#eadfe0] bg-[#fffaf8]/95 sticky top-0 z-10">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#b08a90] font-semibold">Mini juego · Día {day.day}</p>
            <h3 className="font-display text-2xl sm:text-3xl text-[#4a3f3a]">{`Laberinto del recuerdo`}</h3>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-[#f7f0ee] border border-[#eadadb] text-[#7a6a64] flex items-center justify-center hover:bg-[#f6e7e9]"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-4 sm:p-6 grid md:grid-cols-[1fr_.9fr] gap-5 items-start">
          <div>
            <div ref={boardRef} className="mx-auto w-full max-w-[420px] touch-none select-none" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
              <div className="rounded-[24px] border border-[#eadadb] bg-gradient-to-b from-[#fffdfc] to-[#fbf2f3] p-3 shadow-inner">
                <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${grid.length}, minmax(0, 1fr))` }}>
                  {grid.map((row, y) => row.map((cell, x) => {
                    const isPlayer = player.x === x && player.y === y;
                    const hasCollectible = collectibles.some((c) => c.x === x && c.y === y);
                    const isExit = exit.x === x && exit.y === y;
                    return (
                      <div key={`${x}-${y}`} className={`aspect-square rounded-[6px] sm:rounded-[8px] flex items-center justify-center relative ${cell === WALL ? "bg-[#ead7da]" : "bg-[#fffaf8] border border-[#f1e6e5]"}`}>
                        {isExit && !isPlayer && <span className={`text-[10px] sm:text-xs ${collectibles.length === 0 ? "animate-pulse" : ""}`}>??</span>}
                        {hasCollectible && !isPlayer && <span className="w-4 h-4 sm:w-5 sm:h-5"><CollectibleIcon kind={day.game.collectible} /></span>}
                        {isPlayer && <motion.span layoutId="player" className="w-5 h-5 sm:w-6 sm:h-6 text-[#7a5a60]"><CharacterIcon kind={character} /></motion.span>}
                      </div>
                    );
                  }))}
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-3">
              <div className="grid grid-cols-3 gap-2 sm:hidden">
                <div />
                <button onClick={() => move(0, -1)} className="w-12 h-12 rounded-2xl bg-[#f7eff0] border border-[#eadadb] flex items-center justify-center text-[#b86f7f]" aria-label="Arriba"><ArrowUp className="w-5 h-5" /></button>
                <div />
                <button onClick={() => move(-1, 0)} className="w-12 h-12 rounded-2xl bg-[#f7eff0] border border-[#eadadb] flex items-center justify-center text-[#b86f7f]" aria-label="Izquierda"><ArrowLeft className="w-5 h-5" /></button>
                <button onClick={() => move(0, 1)} className="w-12 h-12 rounded-2xl bg-[#f7eff0] border border-[#eadadb] flex items-center justify-center text-[#b86f7f]" aria-label="Abajo"><ArrowDown className="w-5 h-5" /></button>
                <button onClick={() => move(1, 0)} className="w-12 h-12 rounded-2xl bg-[#f7eff0] border border-[#eadadb] flex items-center justify-center text-[#b86f7f]" aria-label="Derecha"><ArrowRight className="w-5 h-5" /></button>
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-[#8a7a74] hidden sm:block">Usa las flechas o WASD. En el móvil también puedes deslizar.</p>
          </div>

          <div>
            <div className="rounded-[22px] border border-[#ecdfe0] bg-[#fbf4f3] p-4 mb-4">
              <p className="text-sm text-[#6f625f] leading-7">{day.game.intro}</p>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1.5 rounded-full bg-[#fffaf8] border border-[#eadadb] text-xs text-[#7a6a64]">Recogidos: {collected}/{total}</span>
              <span className="px-3 py-1.5 rounded-full bg-[#fffaf8] border border-[#eadadb] text-xs text-[#7a6a64]">Meta: casita</span>
            </div>
            <div className="flex gap-2 mb-5">
              <button onClick={reset} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#eadadb] text-[#7a6a64] hover:bg-[#faf5f4]"><RotateCcw className="w-4 h-4" /> Reiniciar</button>
              <button onClick={() => setPaused((p) => !p)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#eadadb] text-[#7a6a64] hover:bg-[#faf5f4]">{paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />} {paused ? "Seguir" : "Pausa"}</button>
            </div>

            <div className="rounded-[22px] border border-[#eadadb] bg-white/60 p-4">
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#b08a90] font-semibold mb-2">Pista de este día</p>
              <p className="font-script text-2xl text-[#c47a88] leading-tight">{day.teaser}</p>
              <p className="mt-3 text-xs text-[#8a7a74]">Completa el juego para ver el mensajito de recompensa, pero la carta se abre solo en su fecha real.</p>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showIntro && (
            <motion.div className="absolute inset-0 bg-[#fffaf8]/88 backdrop-blur-[2px] flex items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="max-w-md text-center bg-white/80 border border-[#eadadb] rounded-[28px] p-6 shadow-lg">
                <p className="font-script text-3xl text-[#c47a88] mb-2">Día {day.day}</p>
                <p className="text-[#6f625f] leading-7 mb-4">{day.game.intro}</p>
                <p className="text-xs text-[#8a7a74] mb-2">Elige tu personaje:</p>
                <div className="flex flex-wrap justify-center gap-2 mb-5">
                  {CHAR_OPTIONS.map((o) => (
                    <button key={o.kind} onClick={() => setCharacter(o.kind)} className={`px-3 py-2 rounded-full border text-xs inline-flex items-center gap-1.5 ${character === o.kind ? "bg-[#f6e7e9] border-[#e3c8cd] text-[#b86f7f]" : "bg-white/70 border-[#eadadb] text-[#7a6a64]"}`}>
                      <span className="w-5 h-5 inline-block"><CharacterIcon kind={o.kind} /></span>{o.label}
                    </button>
                  ))}
                </div>
                <button onClick={() => setShowIntro(false)} className="px-6 py-3 rounded-full bg-[#c47a88] text-white font-semibold hover:bg-[#b86d7c] transition-colors">Jugar</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {won && (
            <motion.div className="absolute inset-0 bg-[#fffaf8]/90 backdrop-blur-[2px] flex items-center justify-center p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="max-w-md text-center bg-white/85 border border-[#eadadb] rounded-[28px] p-6 shadow-lg">
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-[#f7eaec] border border-[#ecdfe1] flex items-center justify-center text-[#d29aa7]"><Heart className="w-6 h-6 fill-current" /></div>
                <p className="font-script text-3xl text-[#c47a88] mb-2">¡Lo lograste!</p>
                <p className="text-[#6f625f] leading-7 mb-2">{day.game.winMessage}</p>
                <p className="text-sm text-[#8a7a74] bg-[#fbf1f2] border border-[#f0dddf] rounded-xl px-4 py-3 mb-5">{day.game.rewardHint}</p>
                <p className="text-xs text-[#a29290] mb-4">El recuerdo completo se abrirá el {day.day} de diciembre. (Este juego no desbloquea la tarjeta).</p>
                <div className="flex gap-2 justify-center">
                  <button onClick={reset} className="px-4 py-2.5 rounded-full border border-[#eadadb] bg-white/70 text-[#7a6a64]">Jugar otra vez</button>
                  <button onClick={onClose} className="px-5 py-2.5 rounded-full bg-[#c47a88] text-white font-semibold">Volver al calendario</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
