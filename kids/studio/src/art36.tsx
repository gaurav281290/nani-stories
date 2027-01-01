// Nani's Story Garden: thirty-sixth set (The Goose with the Golden Eggs). Original artwork.
// Same style as art2-35: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";

const Defs36: React.FC = () => (
  <defs>
    <radialGradient id="ge36" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff9db" /><stop offset="0.45" stopColor="#ffd43b" /><stop offset="1" stopColor="#e67700" /></radialGradient>
    <radialGradient id="gg36" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff3bf" stopOpacity={0.8} /><stop offset="1" stopColor="#ffd43b" stopOpacity={0} /></radialGradient>
    <linearGradient id="ns36" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9b872" /><stop offset="1" stopColor="#a8692c" /></linearGradient>
  </defs>
);

const Twinkle: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20 Z" transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`} fill="#fffbe0" stroke="#f08c00" strokeWidth={2.5} />
);

// ---------- one golden egg (origin = bottom centre, ~110 tall), glowing and twinkling
export const GoldenEgg: React.FC<{ t: number; glow?: boolean; seed?: number }> = ({ t, glow = true, seed = 0 }) => (
  <g>
    <Defs36 />
    {glow && <circle cx={0} cy={-55} r={95 + Math.sin(t / 6 + seed) * 8} fill="url(#gg36)" />}
    <ellipse cx={0} cy={0} rx={44} ry={7} fill="rgba(0,0,0,0.15)" />
    <path d="M0 -112 C34 -112 50 -62 46 -36 C42 -8 22 2 0 2 C-22 2 -42 -8 -46 -36 C-50 -62 -34 -112 0 -112 Z" fill="url(#ge36)" stroke={OUT} strokeWidth={5} />
    <path d="M-20 -86 Q-28 -66 -24 -50" stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} />
    {glow && <Twinkle x={34} y={-104} s={0.5 + 0.5 * Math.sin(t / 4 + seed)} />}
    {glow && <Twinkle x={-40} y={-30} s={0.5 + 0.5 * Math.sin(t / 4 + seed + 2)} />}
  </g>
);

// ---------- a straw nest with n golden eggs in it (origin = bottom centre, ~300 wide).
// the newest egg pops in with `pop` (0..1). `empty` dims it (the goose has gone).
export const EggNest: React.FC<{ t: number; n: number; pop?: number; empty?: boolean }> = ({ t, n, pop = 1, empty }) => {
  const spots = [[-105, -36], [-35, -42], [35, -42], [105, -36], [-35, -90], [35, -90]];
  return (
    <g>
      <Defs36 />
      <ellipse cx={0} cy={4} rx={170} ry={14} fill="rgba(0,0,0,0.15)" />
      {/* back rim */}
      <path d="M-150 -40 Q0 -86 150 -40 L150 -30 Q0 -70 -150 -30 Z" fill="#8f5520" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {[...Array(Math.min(n, 6))].map((_, i) => {
        const k = i === n - 1 ? Math.max(0, pop) : 1;
        const [x, y] = spots[i];
        return <g key={i} transform={`translate(${x} ${y}) scale(${0.85 * k})`}><GoldenEgg t={t} seed={i} glow={!empty} /></g>;
      })}
      {/* front of the nest */}
      <path d="M-160 -42 Q-150 4 0 6 Q150 4 160 -42 Q0 -10 -160 -42 Z" fill="url(#ns36)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-140 + i * 34} ${-30 + Math.abs(i - 4) * 2} q18 10 34 -2`} stroke="#7a4518" strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
      {[-150, 150].map((x, i) => <path key={i} d={`M${x} -40 l${i ? 22 : -22} -14 M${x} -34 l${i ? 26 : -26} 2`} stroke="#a8692c" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};

// ---------- the greedy dream: a thought bubble with a big heap of golden eggs (origin = bubble centre)
export const EggBubble: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(0 ${Math.sin(t / 14) * 5})`}>
    <Defs36 />
    <circle cx={-170} cy={190} r={16} fill="white" stroke={OUT} strokeWidth={4} />
    <circle cx={-130} cy={150} r={24} fill="white" stroke={OUT} strokeWidth={4} />
    <path d="M-190 40 Q-230 -60 -130 -110 Q-60 -170 40 -130 Q150 -160 190 -60 Q240 30 170 90 Q90 140 -10 120 Q-130 140 -190 40 Z" fill="white" stroke={OUT} strokeWidth={5} />
    {[[-90, 70], [-30, 74], [30, 74], [90, 70], [-60, 22], [0, 24], [60, 22], [-30, -26], [30, -26], [0, -74]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(0.5)`}><GoldenEgg t={t} seed={i} glow={false} /></g>
    ))}
    <Twinkle x={120} y={-70} s={0.6 + 0.4 * Math.sin(t / 4)} />
    <Twinkle x={-120} y={-40} s={0.6 + 0.4 * Math.sin(t / 4 + 2)} />
  </g>
);
