// Nani's Story Garden: fortieth set (The Sparrow and the Crow). Original artwork.
// Same style as art2-39: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";

const Defs40: React.FC = () => (
  <defs>
    <linearGradient id="cl40" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8a06a" /><stop offset="1" stopColor="#b5652f" /></linearGradient>
    <linearGradient id="hd40" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8d5524" /><stop offset="0.5" stopColor="#c47a3a" /><stop offset="1" stopColor="#7a4519" /></linearGradient>
    <linearGradient id="an40" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f1e3c8" /><stop offset="1" stopColor="#c9ab7c" /></linearGradient>
    <radialGradient id="kh40" cx="0.5" cy="0.4" r="0.7"><stop offset="0" stopColor="#ffe066" /><stop offset="1" stopColor="#f59f00" /></radialGradient>
    <linearGradient id="wh40" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a8784e" /><stop offset="1" stopColor="#6e4523" /></linearGradient>
  </defs>
);

// ---------- an old shed deer antler (~170 wide at scale 1, origin = middle)
export const Antler: React.FC<{ t?: number }> = () => (
  <g>
    <Defs40 />
    <g stroke={OUT} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" fill="url(#an40)">
      <path d="M-84 18 Q-30 6 20 -14 Q60 -30 86 -60 L94 -52 Q70 -18 26 2 Q-26 24 -80 32 Z" />
      <path d="M-20 12 Q-30 -20 -22 -54 L-12 -52 Q-18 -22 -8 8 Z" />
      <path d="M30 -10 Q26 -46 40 -76 L50 -70 Q38 -44 42 -14 Z" />
      <circle cx={-86} cy={25} r={11} />
    </g>
  </g>
);

// ---------- a lump of wet clay (~110 wide, origin = bottom)
export const ClayLump: React.FC<{ t?: number }> = () => (
  <g>
    <Defs40 />
    <ellipse cx={0} cy={0} rx={62} ry={8} fill="rgba(0,0,0,0.15)" />
    <path d="M-56 0 Q-62 -40 -24 -54 Q0 -70 26 -54 Q62 -40 56 0 Z" fill="url(#cl40)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-30 -36 Q-10 -46 14 -40" stroke="rgba(255,255,255,0.45)" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- a little clay matka (~120 wide, ~130 tall at scale 1, origin = bottom). water: shows water at the mouth
export const Matka: React.FC<{ t?: number; water?: boolean }> = ({ t = 0, water }) => (
  <g>
    <Defs40 />
    <ellipse cx={0} cy={0} rx={60} ry={9} fill="rgba(0,0,0,0.16)" />
    <path d="M-30 -118 Q-72 -100 -66 -54 Q-60 -4 0 -2 Q60 -4 66 -54 Q72 -100 30 -118 Z" fill="url(#cl40)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-62 -62 Q0 -46 62 -62" stroke="#8a3f12" strokeWidth={6} fill="none" />
    {[...Array(5)].map((_, i) => <path key={i} d={`M${-44 + i * 20} -82 l8 -10 l8 10`} stroke="#fff1d6" strokeWidth={3.5} fill="none" strokeLinecap="round" />)}
    <ellipse cx={0} cy={-120} rx={36} ry={10} fill="#9c4a1a" stroke={OUT} strokeWidth={4} />
    <ellipse cx={0} cy={-121} rx={26} ry={6} fill={water ? "#4dabf7" : "#5c2a0c"} />
    {water && <ellipse cx={-6 + Math.sin(t / 6) * 4} cy={-122} rx={8} ry={2} fill="#d0ebff" />}
    <path d="M-44 -96 Q-52 -70 -44 -46" stroke="rgba(255,255,255,0.4)" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- a row of matkas for counting (n 0-6, two rows of 3; origin = middle). pop: scale of the newest one
export const PotRow: React.FC<{ t: number; n: number; pop?: number }> = ({ t, n, pop = 1 }) => {
  const k = Math.max(0, Math.min(6, Math.round(n)));
  return (
    <g>
      {[...Array(k)].map((_, i) => (
        <g key={i} transform={`translate(${(i % 2) * 190 - 95} ${Math.floor(i / 2) * 170 + 60}) scale(${i === k - 1 ? pop : 1})`}><Matka t={t + i * 9} /></g>
      ))}
    </g>
  );
};

// ---------- the potter's wheel (chak) on the ground, spinning; kind: clay (a lump spins) | pot (a matka sits on it) | empty. ~260 wide, origin = bottom
export const PotterWheel: React.FC<{ t: number; kind?: string }> = ({ t, kind = "empty" }) => {
  const a = (t * 14) % 360;
  return (
    <g>
      <Defs40 />
      <ellipse cx={0} cy={0} rx={150} ry={20} fill="rgba(0,0,0,0.15)" />
      <ellipse cx={0} cy={-26} rx={130} ry={30} fill="url(#wh40)" stroke={OUT} strokeWidth={4} />
      <ellipse cx={0} cy={-36} rx={130} ry={30} fill="#b98a5e" stroke={OUT} strokeWidth={4} />
      {[0, 60, 120].map((d) => {
        const r = ((a + d) * Math.PI) / 180;
        return <path key={d} d={`M${Math.cos(r) * -110} ${-36 + Math.sin(r) * -24} L${Math.cos(r) * 110} ${-36 + Math.sin(r) * 24}`} stroke="#8a5a2b" strokeWidth={5} />;
      })}
      <ellipse cx={0} cy={-38} rx={34} ry={9} fill="#8a5a2b" stroke={OUT} strokeWidth={3} />
      {kind === "clay" && <g transform={`translate(0 -38) scale(${0.85 + Math.sin(t / 3) * 0.03} 1)`}><ClayLump /></g>}
      {kind === "pot" && <g transform="translate(0 -38)"><Matka t={t} /></g>}
      {kind !== "empty" && [0, 1, 2].map((i) => <path key={i} d={`M${-90 - i * 14} ${-70 - i * 16} q-12 -8 -4 -18`} stroke="#8a5a2b" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t / 3 + i)} />)}
    </g>
  );
};

// ---------- Chinki's khichdi handi on a little clay stove with fire and steam. kind: full | empty. ~200 wide, origin = bottom
export const KhichdiPot: React.FC<{ t: number; kind?: string }> = ({ t, kind = "full" }) => (
  <g>
    <Defs40 />
    <ellipse cx={0} cy={0} rx={110} ry={14} fill="rgba(0,0,0,0.16)" />
    {/* stove */}
    <path d="M-92 0 L-84 -60 L84 -60 L92 0 Z" fill="#c2703d" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-30 0 Q-30 -34 0 -34 Q30 -34 30 0 Z" fill="#4a2410" stroke={OUT} strokeWidth={3} />
    {kind === "full" && (
      <g>
        <path d={`M-18 -2 Q-22 -22 -8 -${30 + Math.sin(t / 2) * 4} Q-2 -16 4 -${26 + Math.cos(t / 2.4) * 4} Q14 -18 18 -2 Z`} fill="#ff922b" />
        <path d={`M-8 -2 Q-8 -14 0 -${18 + Math.sin(t / 2.2) * 3} Q8 -12 8 -2 Z`} fill="#ffd43b" />
      </g>
    )}
    {/* handi */}
    <path d="M-62 -60 Q-82 -110 -50 -138 L50 -138 Q82 -110 62 -60 Z" fill="url(#hd40)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={0} cy={-138} rx={56} ry={13} fill="#6b3a14" stroke={OUT} strokeWidth={4} />
    {kind === "full" && <ellipse cx={0} cy={-139} rx={46} ry={8} fill="url(#kh40)" />}
    {kind === "full" && [0, 1, 2].map((i) => {
      const q = ((t / 40 + i / 3) % 1);
      return <path key={i} d={`M${-24 + i * 24} ${-152 - q * 60} q-10 -12 0 -24 q10 -12 0 -24`} stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7 * (1 - q)} />;
    })}
  </g>
);

// ---------- two little leaf plates with khichdi (eating together). ~260 wide, origin = bottom
export const LeafPlates: React.FC<{ t: number; kind?: string }> = ({ kind = "full" }) => (
  <g>
    <Defs40 />
    {[-75, 75].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <ellipse cx={0} cy={-8} rx={64} ry={16} fill="#69db7c" stroke={OUT} strokeWidth={4} />
        <path d="M-50 -8 L50 -8" stroke="#2b8a3e" strokeWidth={3} />
        {kind === "full" && <ellipse cx={0} cy={-16} rx={34} ry={11} fill="url(#kh40)" stroke={OUT} strokeWidth={3} />}
      </g>
    ))}
  </g>
);

// ---------- a muddy smudge on the crow's beak (drawn at the beak tip by Crow's `bite` slot)
export const MudBeak: React.FC = () => (
  <g transform="translate(-30 -26)">
    <path d="M-14 -6 Q-4 -18 12 -10 Q26 -6 20 8 Q8 18 -8 10 Q-20 4 -14 -6 Z" fill="#7a4a21" opacity={0.9} />
    <circle cx={22} cy={14} r={5} fill="#7a4a21" />
    <circle cx={-2} cy={20} r={4} fill="#7a4a21" />
  </g>
);

// ---------- a big "clean beak" sparkle badge
export const CleanBadge: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t / 8) * 4})`}>
    {[0, 1, 2, 3].map((i) => {
      const r = (i * Math.PI) / 2 + t / 20;
      return <path key={i} transform={`translate(${Math.cos(r) * 70} ${Math.sin(r) * 50}) scale(${0.7 + 0.3 * Math.sin(t / 4 + i)})`} d="M0 -22 L6 -6 L22 0 L6 6 L0 22 L-6 6 L-22 0 L-6 -6 Z" fill="#ffd43b" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />;
    })}
  </g>
);
