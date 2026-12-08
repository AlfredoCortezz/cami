import React from "react";

type IconProps = { className?: string; style?: React.CSSProperties };

export function Peony({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id="peonyPetal" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fde8ea" />
          <stop offset="55%" stopColor="#f2bfc8" />
          <stop offset="100%" stopColor="#d88996" />
        </radialGradient>
        <radialGradient id="peonyPetal2" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff3f4" />
          <stop offset="60%" stopColor="#f6ccd3" />
          <stop offset="100%" stopColor="#e3a0ac" />
        </radialGradient>
        <radialGradient id="peonyCenter" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffe9b8" />
          <stop offset="100%" stopColor="#e7b86a" />
        </radialGradient>
      </defs>
      <g>
        {/* outer petals */}
        {[
          [100, 38, 0], [142, 52, 45], [162, 95, 90], [145, 140, 135],
          [100, 158, 180], [55, 140, 225], [38, 95, 270], [58, 52, 315],
        ].map(([cx, cy, r], i) => (
          <ellipse key={`o-${i}`} cx={cx} cy={cy} rx="28" ry="38" fill="url(#peonyPetal)" transform={`rotate(${r} ${cx} ${cy})`} opacity="0.95" />
        ))}
        {/* mid petals */}
        {[
          [100, 55, 10], [132, 68, 55], [145, 100, 100], [130, 132, 145],
          [100, 142, 190], [70, 132, 235], [55, 100, 280], [68, 68, 325],
        ].map(([cx, cy, r], i) => (
          <ellipse key={`m-${i}`} cx={cx} cy={cy} rx="22" ry="30" fill="url(#peonyPetal2)" transform={`rotate(${r} ${cx} ${cy})`} opacity="0.96" />
        ))}
        {/* inner petals */}
        {[
          [100, 72, 0], [122, 82, 60], [128, 105, 120], [118, 125, 170],
          [100, 128, 210], [82, 125, 250], [72, 105, 300], [78, 82, 340],
        ].map(([cx, cy, r], i) => (
          <ellipse key={`i-${i}`} cx={cx} cy={cy} rx="16" ry="22" fill="url(#peonyPetal)" transform={`rotate(${r} ${cx} ${cy})`} />
        ))}
        {/* ruffled center */}
        <circle cx="100" cy="100" r="22" fill="#f7d6dc" />
        <circle cx="100" cy="100" r="15" fill="#fbe3e6" />
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          const cx = Number((100 + Math.cos(a) * 8).toFixed(3));
          const cy = Number((100 + Math.sin(a) * 8).toFixed(3));
          return <circle key={i} cx={cx} cy={cy} r="3.2" fill="url(#peonyCenter)" />;
        })}
        <circle cx="100" cy="100" r="5" fill="#f3cf86" />
      </g>
    </svg>
  );
}

export function Lily({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 200 220" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="lilyPetal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff6f8" />
          <stop offset="45%" stopColor="#f6d2da" />
          <stop offset="100%" stopColor="#e8aebc" />
        </linearGradient>
        <linearGradient id="lilyPetalBack" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fdeef1" />
          <stop offset="100%" stopColor="#eab7c3" />
        </linearGradient>
      </defs>
      <g>
        {/* back petals */}
        {[ -35, 35, 180 ].map((r, i) => (
          <g key={`b-${i}`} transform={`rotate(${r} 100 105)`}>
            <path d="M100 105 C84 85 78 45 100 18 C122 45 116 85 100 105 Z" fill="url(#lilyPetalBack)" />
          </g>
        ))}
        {/* front petals */}
        {[ 0, 72, 144, 216, 288 ].map((r, i) => (
          <g key={`f-${i}`} transform={`rotate(${r} 100 110)`}>
            <path d="M100 110 C82 88 74 48 100 15 C126 48 118 88 100 110 Z" fill="url(#lilyPetal)" />
            <path d="M100 98 C96 78 95 55 100 35 C105 55 104 78 100 98 Z" fill="#f3c3cf" opacity="0.7" />
            {/* speckles */}
            {[52, 60, 68, 74].map((y, j) => (
              <circle key={j} cx={100 + (j % 2 === 0 ? -2 : 2)} cy={y} r="1.1" fill="#d78a9a" opacity="0.55" />
            ))}
          </g>
        ))}
        {/* stamens */}
        {[ -18, -8, 0, 8, 18 ].map((r, i) => (
          <g key={`s-${i}`} transform={`rotate(${r} 100 110)`}>
            <path d="M100 108 C100 88 99 70 100 52" stroke="#9a8a5a" strokeWidth="1.4" fill="none" />
            <ellipse cx="100" cy="50" rx="2.2" ry="4.5" fill="#c98a6a" />
          </g>
        ))}
        <circle cx="100" cy="110" r="5" fill="#e8d3a0" />
      </g>
    </svg>
  );
}

export function Leaf({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="leafG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9fb39a" />
          <stop offset="100%" stopColor="#6f8a6e" />
        </linearGradient>
      </defs>
      <path d="M5 52 C20 20 55 5 115 8 C95 35 60 55 15 55 Z" fill="url(#leafG)" />
      <path d="M18 48 C40 30 70 20 102 14" stroke="#dfead9" strokeWidth="1.5" fill="none" opacity="0.8" />
      <path d="M45 38 L35 28 M65 28 L58 18 M82 21 L78 13" stroke="#dfead9" strokeWidth="1" opacity="0.7" />
    </svg>
  );
}

export function Bud({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 60 90" className={className} style={style} aria-hidden="true">
      <path d="M30 85 C30 70 28 58 30 40" stroke="#7f947a" strokeWidth="2.2" fill="none" />
      <path d="M30 65 C20 58 14 58 8 60 C16 52 24 52 30 58" fill="#8fa98a" />
      <ellipse cx="30" cy="30" rx="14" ry="20" fill="url(#peonyPetal2)" />
      <path d="M20 35 C22 20 30 12 40 18 C38 30 36 40 30 45 Z" fill="#f2c4cd" />
      <path d="M24 18 C28 10 36 10 40 16" stroke="#e8b2be" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function Orchid({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id="orchidP" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff3f8" />
          <stop offset="55%" stopColor="#f1c9d8" />
          <stop offset="100%" stopColor="#d89ab3" />
        </radialGradient>
        <radialGradient id="orchidLip" cx="40%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fff0f5" />
          <stop offset="60%" stopColor="#eab7ca" />
          <stop offset="100%" stopColor="#cf7fa0" />
        </radialGradient>
      </defs>
      {/* petals */}
      <ellipse cx="60" cy="28" rx="16" ry="24" fill="url(#orchidP)" />
      <ellipse cx="28" cy="58" rx="22" ry="14" transform="rotate(-15 28 58)" fill="url(#orchidP)" />
      <ellipse cx="92" cy="58" rx="22" ry="14" transform="rotate(15 92 58)" fill="url(#orchidP)" />
      <ellipse cx="40" cy="38" rx="14" ry="18" transform="rotate(-35 40 38)" fill="#f6dbe6" />
      <ellipse cx="80" cy="38" rx="14" ry="18" transform="rotate(35 80 38)" fill="#f6dbe6" />
      {/* lip */}
      <path d="M60 52 C48 56 42 72 46 86 C50 96 70 96 74 86 C78 72 72 56 60 52 Z" fill="url(#orchidLip)" />
      <path d="M60 60 C54 64 52 74 55 82 C58 88 62 88 65 82 C68 74 66 64 60 60 Z" fill="#f9e7ee" opacity="0.9" />
      {/* center */}
      <circle cx="60" cy="54" r="5" fill="#f4d58a" />
      <circle cx="58" cy="53" r="1" fill="#c96a86" />
      <circle cx="62" cy="53" r="1" fill="#c96a86" />
    </svg>
  );
}

export function Turtle({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 90" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="shellG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#b7cdb2" />
          <stop offset="100%" stopColor="#7f9f86" />
        </linearGradient>
      </defs>
      {/* legs/head */}
      <ellipse cx="22" cy="58" rx="10" ry="7" fill="#a9c0a6" />
      <ellipse cx="98" cy="58" rx="10" ry="7" fill="#a9c0a6" />
      <ellipse cx="38" cy="72" rx="9" ry="6" fill="#9fb59a" />
      <ellipse cx="82" cy="72" rx="9" ry="6" fill="#9fb59a" />
      <circle cx="108" cy="44" r="9" fill="#a9c0a6" />
      <circle cx="111" cy="42" r="1.2" fill="#6f625f" />
      {/* shell */}
      <path d="M25 58 C28 30 45 18 62 18 C82 18 96 32 98 58 Z" fill="url(#shellG)" />
      <path d="M25 58 C40 66 84 66 98 58" fill="#8faa92" />
      <path d="M62 20 L62 60 M40 30 L32 56 M84 30 L92 56 M50 24 L44 58 M74 24 L80 58" stroke="#edf3ea" strokeWidth="1.4" fill="none" opacity="0.8" />
      <path d="M38 44 L62 38 L86 44 L78 58 L46 58 Z" stroke="#edf3ea" strokeWidth="1.3" fill="none" opacity="0.7" />
    </svg>
  );
}

export function Ballet({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="slipperG" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fbeff2" />
          <stop offset="100%" stopColor="#e7b9c6" />
        </linearGradient>
      </defs>
      {/* ribbons */}
      <path d="M40 18 C30 35 28 55 38 78" stroke="#dca9b8" strokeWidth="2" fill="none" />
      <path d="M52 18 C62 35 64 55 56 78" stroke="#dca9b8" strokeWidth="2" fill="none" />
      <path d="M70 18 C60 35 58 55 68 78" stroke="#dca9b8" strokeWidth="2" fill="none" />
      <path d="M82 18 C92 35 94 55 84 78" stroke="#dca9b8" strokeWidth="2" fill="none" />
      {/* slippers */}
      <g transform="translate(10,58)">
        <path d="M10 28 C8 14 18 4 32 6 C42 8 46 20 40 34 L10 34 Z" fill="url(#slipperG)" stroke="#d8aeb9" strokeWidth="1.2" />
        <path d="M16 20 C22 12 34 12 40 22" stroke="#eac8d1" strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="34" rx="16" ry="5" fill="#eac3ce" />
      </g>
      <g transform="translate(58,52) rotate(8 30 20)">
        <path d="M10 28 C8 14 18 4 32 6 C42 8 46 20 40 34 L10 34 Z" fill="url(#slipperG)" stroke="#d8aeb9" strokeWidth="1.2" />
        <path d="M16 20 C22 12 34 12 40 22" stroke="#eac8d1" strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="34" rx="16" ry="5" fill="#eac3ce" />
      </g>
      {/* bow */}
      <path d="M54 16 C48 10 40 10 38 16 C40 22 48 22 54 18 C60 22 68 22 70 16 C68 10 60 10 54 16 Z" fill="#e8bcc8" />
      <circle cx="54" cy="16" r="2.5" fill="#d89aab" />
    </svg>
  );
}

export function Architecture({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} style={style} aria-hidden="true">
      <g stroke="#b79fa1" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 92 L100 92" />
        <path d="M28 92 L28 44 L60 20 L92 44 L92 92" />
        <path d="M40 92 L40 68 L52 68 L52 92" />
        <path d="M68 68 L84 68 L84 82 L68 82 Z" />
        <path d="M76 68 L76 82 M68 75 L84 75" />
        <path d="M60 20 L60 10 M54 14 L66 14" />
        <path d="M28 44 L92 44" />
        <path d="M46 56 C46 48 74 48 74 56" />
      </g>
      <g stroke="#d8c7c8" strokeWidth="1" fill="none">
        <path d="M14 100 L106 100" />
        <path d="M100 30 L112 30 L112 42 M100 36 L112 36" />
        <path d="M104 52 L112 52 M108 48 L108 56" opacity="0.8" />
      </g>
    </svg>
  );
}

export function Snoopy({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 100" className={className} style={style} aria-hidden="true">
      {/* simple original line-art of a cute beagle resting on a doghouse */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 86 L18 58 L42 40 L66 58 L66 86 Z" fill="#f3d9dd" stroke="#d8b4bb" strokeWidth="1.6" />
        <path d="M14 60 L42 38 L70 60" fill="#eecdd3" stroke="#d8b4bb" strokeWidth="1.6" />
        <path d="M36 86 L36 70 C36 64 48 64 48 70 L48 86" fill="#fbf4f2" stroke="#d8b4bb" strokeWidth="1.4" />
        <path d="M48 52 C54 44 70 42 84 46 C96 50 102 58 98 66 C94 72 82 74 70 72 C60 70 50 66 48 58 Z" fill="#fffaf8" stroke="#8a7a74" strokeWidth="1.8" />
        <path d="M62 48 C58 54 58 64 64 70 C70 74 76 70 74 62 C72 56 68 50 62 48 Z" fill="#7a6a64" stroke="#6f625f" strokeWidth="1.2" />
        <ellipse cx="97" cy="58" rx="4.5" ry="3.5" fill="#6f625f" />
        <path d="M84 56 C86 54 89 54 90 56" stroke="#6f625f" strokeWidth="1.2" />
        <path d="M90 62 C92 64 95 63 96 61" stroke="#8a7a74" strokeWidth="1.1" />
        <path d="M58 66 C62 70 72 72 80 70" stroke="#d89aa8" strokeWidth="2.2" />
        <path d="M96 40 C96 37 99 35 101 38 C103 35 106 37 106 40 C106 44 101 47 101 47 C101 47 96 44 96 40 Z" fill="#efc2ca" stroke="#d89aa8" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

export function SnoopyHeart({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 110" className={className} style={style} aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M60 96 C60 96 18 72 18 44 C18 26 32 16 48 18 C56 19 62 24 66 30 C70 24 76 19 84 18 C100 16 114 26 114 44 C114 72 72 96 72 96" fill="#f7e3e6" stroke="#e3bcc5" strokeWidth="1.6" />
        <path d="M34 58 C40 50 54 48 66 52 C78 56 84 64 80 72 C76 78 64 80 52 78 C42 76 34 70 34 62 Z" fill="#fffaf8" stroke="#8a7a74" strokeWidth="1.8" />
        <path d="M46 54 C42 60 42 70 48 76 C54 80 60 76 58 68 C56 62 52 56 46 54 Z" fill="#7a6a64" stroke="#6f625f" strokeWidth="1.2" />
        <ellipse cx="79" cy="64" rx="4.2" ry="3.2" fill="#6f625f" />
        <path d="M66 62 C68 60 71 60 72 62" stroke="#6f625f" strokeWidth="1.2" />
        <path d="M72 68 C74 70 77 69 78 67" stroke="#8a7a74" strokeWidth="1.1" />
        <path d="M44 72 C48 76 58 78 66 76" stroke="#d89aa8" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export function Sushi({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 120 90" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="salmonG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f4b7a6" />
          <stop offset="100%" stopColor="#e78f86" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="58" rx="34" ry="14" fill="#f7f2ee" stroke="#eadedd" strokeWidth="1.2" />
      <path d="M26 58 C26 44 40 36 60 36 C80 36 94 44 94 58" fill="#fffaf7" stroke="#eadedd" strokeWidth="1.2" />
      <path d="M28 48 C34 30 48 24 62 24 C78 24 92 34 94 50 C82 56 64 58 46 56 C38 55 32 53 28 48 Z" fill="url(#salmonG)" />
      <path d="M40 40 C50 36 62 36 74 40 M44 48 C56 44 68 44 82 48" stroke="#fbe2db" strokeWidth="1.4" fill="none" />
      <rect x="52" y="38" width="16" height="34" rx="2" fill="#5f5a58" opacity="0.9" />
      <path d="M88 10 L108 78 M96 10 L116 78" stroke="#d8b7a0" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M88 10 L108 78 M96 10 L116 78" stroke="#caa58e" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  );
}

export function Maki({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 100 90" className={className} style={style} aria-hidden="true">
      <ellipse cx="35" cy="58" rx="24" ry="14" fill="#f7f2ee" stroke="#eadedd" strokeWidth="1.2" />
      <circle cx="35" cy="46" r="20" fill="#5f5a58" />
      <circle cx="35" cy="46" r="15" fill="#fffaf7" />
      <circle cx="35" cy="46" r="6" fill="#f0a89a" />
      <circle cx="28" cy="40" r="4" fill="#9fc3a3" />
      <circle cx="42" cy="42" r="3.5" fill="#f3cf86" />
      <ellipse cx="72" cy="62" rx="20" ry="12" fill="#f7f2ee" stroke="#eadedd" strokeWidth="1.2" />
      <circle cx="72" cy="52" r="16" fill="#5f5a58" />
      <circle cx="72" cy="52" r="11" fill="#fffaf7" />
      <circle cx="72" cy="52" r="5" fill="#9fc3a3" />
      <circle cx="67" cy="47" r="3" fill="#f0a89a" />
    </svg>
  );
}

export function MusicNote({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      <g fill="#d7b0b8" stroke="#c998a5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 50 L24 14 L46 10 L46 44" fill="none" strokeWidth="2.4" />
        <ellipse cx="18" cy="50" rx="7" ry="5" />
        <ellipse cx="40" cy="44" rx="7" ry="5" />
        <path d="M24 22 L46 18" fill="none" strokeWidth="2.2" />
      </g>
    </svg>
  );
}

export function TinyStar({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d="M12 2l2.2 5.3 5.8.5-4.4 3.8 1.3 5.7L12 14.3 7.1 17.3l1.3-5.7L4 7.8l5.8-.5L12 2z" fill="#ecd7a8" />
    </svg>
  );
}

export function Bow({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 90 60" className={className} style={style} aria-hidden="true">
      <path d="M45 30 C35 16 16 14 12 24 C8 34 22 42 45 34 C68 42 82 34 78 24 C74 14 55 16 45 30 Z" fill="#efc9d3" stroke="#d9aeb9" strokeWidth="1.3" />
      <circle cx="45" cy="32" r="4" fill="#dba7b5" />
      <path d="M42 36 L34 54 M48 36 L56 54" stroke="#dfb2bf" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export const THEME_META: Record<string, { label: string; soft: string; accent: string; icon: "flowers" | "ballet" | "turtle" | "sushi" | "architecture" | "snoopy" | "wine" | "cheese" | "crown" }> = {
  flowers: { label: "Flores", soft: "#fbf1f3", accent: "#d9aeb8", icon: "flowers" },
  ballet: { label: "Ballet", soft: "#fbf2f5", accent: "#ddb3c1", icon: "ballet" },
  turtle: { label: "Tortuguitas", soft: "#f3f7f2", accent: "#9eb39d", icon: "turtle" },
  sushi: { label: "Sushi", soft: "#fbf4f1", accent: "#e2b2a5", icon: "sushi" },
  architecture: { label: "Arquitectura", soft: "#f7f4f2", accent: "#cdbab8", icon: "architecture" },
  snoopy: { label: "Snoopy", soft: "#f8f4f4", accent: "#cdbfc0", icon: "snoopy" },
  wine: { label: "Vino tinto", soft: "#f8f0f3", accent: "#9d536d", icon: "wine" },
  cheese: { label: "Bandeja de quesos", soft: "#faf5e9", accent: "#c69a4d", icon: "cheese" },
  crown: { label: "Mi reina", soft: "#faf5e8", accent: "#c6a14e", icon: "crown" },
};

export function FallingPetals({ count = 14 }: { count?: number }) {
  const petals = Array.from({ length: count }).map((_, i) => {
    const left = (i * 7.3) % 100;
    const delay = (i * 1.7) % 14;
    const duration = 14 + (i % 5) * 3;
    const size = 10 + (i % 4) * 5;
    const drift = ((i % 3) - 1) * 40;
    const rotate = (i * 37) % 360;
    const isLily = i % 3 === 0;
    return { left, delay, duration, size, drift, rotate, isLily, key: i };
  });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.key}
          className="absolute top-[-8%] animate-petal-fall"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          <svg
            width={p.size}
            height={p.size * 1.4}
            viewBox="0 0 20 28"
            style={{ transform: `rotate(${p.rotate}deg) translateX(${p.drift * 0.15}px)` }}
          >
            {p.isLily ? (
              <path d="M10 1 C14 6 16 14 10 27 C4 14 6 6 10 1 Z" fill={p.key % 2 === 0 ? "#f3cfd7" : "#f7dfe4"} opacity="0.85" />
            ) : (
              <path d="M10 2 C16 4 19 12 15 20 C12 26 8 27 6 22 C2 14 4 5 10 2 Z" fill={p.key % 2 === 0 ? "#f2c4cd" : "#f8dce1"} opacity="0.8" />
            )}
          </svg>
        </span>
      ))}
    </div>
  );
}

export function FloralCluster({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "corner" | "small";
}) {
  if (variant === "small") {
    return (
      <div className={`relative ${className ?? ""}`} aria-hidden="true">
        <Peony className="absolute w-[70%] right-0 top-0 drop-shadow-sm" />
        <Lily className="absolute w-[52%] left-0 bottom-[5%] drop-shadow-sm" />
        <Leaf className="absolute w-[45%] left-[10%] top-[10%] -rotate-[25deg] opacity-90" />
      </div>
    );
  }
  return (
    <div className={`relative ${className ?? ""}`} aria-hidden="true">
      <Peony className="absolute w-[62%] right-[2%] top-[8%] drop-shadow-[0_8px_18px_rgba(196,122,140,0.18)]" />
      <Peony className="absolute w-[38%] left-[2%] top-[28%] rotate-[-12deg] opacity-95 drop-shadow-sm" />
      <Lily className="absolute w-[40%] left-[18%] bottom-[2%] -rotate-[8deg] drop-shadow-[0_8px_18px_rgba(196,122,140,0.12)]" />
      <Lily className="absolute w-[28%] right-[18%] bottom-[18%] rotate-[18deg] opacity-90" />
      <Leaf className="absolute w-[34%] left-0 top-[48%] -rotate-[30deg] opacity-90" />
      <Leaf className="absolute w-[28%] right-[6%] top-[48%] rotate-[160deg] scale-y-[-1] opacity-80" />
      <Leaf className="absolute w-[24%] left-[30%] top-[10%] rotate-[20deg] opacity-70" />
      <Bud className="absolute w-[14%] right-[34%] top-0 rotate-[10deg] opacity-90" />
    </div>
  );
}

export function CornerFlourish({
  className,
  flipX = false,
  flipY = false,
}: {
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
}) {
  const t = `scale(${flipX ? -1 : 1}, ${flipY ? -1 : 1})`;
  return (
    <div className={`pointer-events-none absolute ${className ?? ""}`} style={{ transform: t }} aria-hidden="true">
      <svg viewBox="0 0 220 220" className="w-full h-full">
        <defs>
          <linearGradient id="vineG" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8fa98a" />
            <stop offset="100%" stopColor="#6f8a6e" />
          </linearGradient>
        </defs>
        <path d="M10 10 C50 30 70 70 95 105 C120 140 160 165 210 190" stroke="url(#vineG)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M25 18 C45 55 45 90 70 120" stroke="#8fa98a" strokeWidth="1.5" fill="none" opacity="0.8" />
        <g transform="translate(22,28) rotate(-20)"><path d="M0 28 C8 10 28 2 52 4 C44 20 26 32 6 32 Z" fill="#8ea78a" /><path d="M8 26 C20 16 34 10 46 8" stroke="#e6efe3" strokeWidth="1" fill="none"/></g>
        <g transform="translate(70,95) rotate(15) scale(0.85)"><path d="M0 28 C8 10 28 2 52 4 C44 20 26 32 6 32 Z" fill="#93aa8e" /><path d="M8 26 C20 16 34 10 46 8" stroke="#e6efe3" strokeWidth="1" fill="none"/></g>
        <g transform="translate(120,145) rotate(-10) scale(0.7)"><path d="M0 28 C8 10 28 2 52 4 C44 20 26 32 6 32 Z" fill="#8ea78a" /></g>
        <g transform="translate(38,55) scale(0.42)"><Peony /></g>
        <g transform="translate(105,128) scale(0.34)"><Peony /></g>
        <g transform="translate(5,85) scale(0.32) rotate(-15 100 110)"><Lily /></g>
      </svg>
    </div>
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className ?? ""}`} aria-hidden="true">
      <span className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#d8bfc2]" />
      <Leaf className="w-8 h-4 rotate-[-20deg] opacity-80" />
      <Peony className="w-8 h-8" />
      <Leaf className="w-8 h-4 rotate-[200deg] scale-y-[-1] opacity-80" />
      <span className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#d8bfc2]" />
    </div>
  );
}
