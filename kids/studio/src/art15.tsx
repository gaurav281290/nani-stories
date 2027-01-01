// Nani's Story Garden: fifteenth set (The Sparrow and the Elephant). Original artwork.
// Same style as art2-14: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

const Eye: React.FC<{ x: number; y: number; r: number; t: number; seed?: number; look?: number; shut?: boolean }> = ({ x, y, r, t, seed = 0, look = 0.15, shut }) =>
  shut ? <path d={`M${x - r} ${y} Q${x} ${y + r} ${x + r} ${y}`} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" /> : (
    <g transform={`translate(${x} ${y}) scale(1 ${blink(t, seed)})`}>
      <circle r={r} fill="white" stroke={OUT} strokeWidth={3} /><circle cx={r * look} cy={r * 0.1} r={r * 0.62} fill="#1b1b1b" /><circle cx={r * look + r * 0.22} cy={-r * 0.2} r={r * 0.22} fill="white" />
    </g>
  );

// ---------- Thakthak the woodpecker (side view, ~165 tall at scale 1, origin = feet, faces right) ----------
// actions: idle happy fly peck (head hammers forward)
export const Woodpecker: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const fly = action === "fly", happy = action === "happy", peck = action === "peck";
  const bob = fly ? Math.sin(t / 4) * 5 : happy ? -Math.abs(Math.sin(t / 5)) * 14 : Math.sin(t / 13) * 2;
  const hit = peck ? Math.max(0, Math.sin(t / 1.9)) * (t % 40 < 27 ? 1 : 0) : 0;
  const wing = fly ? Math.sin(t / 2) * 34 : happy ? Math.sin(t / 3) * 16 : 0;
  return (
    <g>
      <defs>
        <linearGradient id="wp15" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffd43b" /><stop offset="1" stopColor="#e8890c" /></linearGradient>
        <linearGradient id="wc15" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff6b6b" /><stop offset="1" stopColor="#c92a2a" /></linearGradient>
      </defs>
      {!fly && !peck && <ellipse cy={1} rx={42} ry={6} fill="rgba(0,0,0,0.15)" />}
      <g transform={`translate(0 ${bob}) rotate(${fly ? 24 : 0} 0 -70)`}>
        <path d="M-8 -22 V-2 h13 M12 -22 V-2 h13" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-26 -50 L-62 -6 L-40 -2 L-8 -30 Z" fill="#343a40" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-22 -104 Q-48 -62 -22 -28 Q8 -8 30 -34 Q46 -66 26 -106 Z" fill="#fff4e6" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        {[[16, -74], [28, -58], [10, -52], [22, -38], [4, -32]].map(([x, y], i) => <path key={i} d={`M${x - 5} ${y} q5 7 10 0`} stroke="#495057" strokeWidth={3.5} fill="none" strokeLinecap="round" />)}
        <g transform={`rotate(${wing} -10 -92)`}>
          <path d={fly ? "M4 -96 Q-34 -156 -86 -146 Q-76 -96 -20 -66 Z" : "M2 -98 Q-50 -80 -42 -22 Q-10 -34 4 -66 Z"} fill="url(#wp15)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          {!fly && <path d="M-32 -42 L-12 -58 M-30 -58 L-10 -74" stroke="#a85d00" strokeWidth={3.5} strokeLinecap="round" />}
        </g>
        <g transform={`translate(${hit * 14} ${hit * 5}) rotate(${hit * 16} 0 -110)`}>
          <path d={`M30 -132 L92 ${-124 - talk * 7} L32 -114 Z`} fill="#868e96" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          {talk > 0.05 && <path d={`M30 -120 L78 ${-114 + talk * 12} L26 -108 Z`} fill="#495057" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />}
          <path d="M-18 -146 Q-60 -158 -66 -186 Q-38 -182 -26 -172 Q-34 -192 -22 -204 Q-4 -186 8 -164 Z" fill="url(#wc15)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={6} cy={-124} r={33} fill="#fff9f0" stroke={OUT} strokeWidth={4.5} />
          <path d="M-25 -134 Q-18 -160 8 -157 Q32 -156 37 -134 Q12 -144 -25 -134 Z" fill="url(#wc15)" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
          <path d="M-25 -116 Q-4 -104 22 -100 Q0 -88 -18 -101 Z" fill="#343a40" />
          <Eye x={15} y={-126} r={10} t={t} seed={4} look={0.25} />
        </g>
      </g>
    </g>
  );
};

// ---------- Bhinbhin the fly (3/4 view, ~90 tall at scale 1, origin = just below the body, always hovering, faces right) ----------
// actions: idle happy sing (head tilts, mouth open)
export const Fly: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const sing = action === "sing", m = Math.max(talk, sing ? 0.35 + 0.3 * Math.sin(t / 5) : 0);
  const w = Math.sin(t * 1.9) * 16, bob = Math.sin(t / 6) * 9;
  return (
    <g transform={`translate(${Math.sin(t / 11) * 7} ${bob}) rotate(${sing || action === "happy" ? Math.sin(t / 6) * 9 : 0} 0 -46)`}>
      <defs>
        <radialGradient id="fl15" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#b197fc" /><stop offset="1" stopColor="#5f3dc4" /></radialGradient>
      </defs>
      <g fill="#e7f5ff" stroke={OUT} strokeWidth={3.5} opacity={0.88}>
        <ellipse cx={-40} cy={-86} rx={38} ry={19} transform={`rotate(${36 + w} -14 -62)`} /><ellipse cx={-2} cy={-104} rx={19} ry={38} transform={`rotate(${4 - w} -2 -64)`} />
      </g>
      <path d="M-14 -20 l-6 14 M0 -17 l0 15 M14 -20 l7 13" stroke={OUT} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={-14} cy={-42} rx={42} ry={27} fill="url(#fl15)" stroke={OUT} strokeWidth={4} />
      <path d="M-34 -64 Q-42 -42 -32 -20 M-16 -68 Q-24 -42 -14 -16" stroke="#ffe066" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M22 -76 q-4 -22 10 -30 M38 -76 q8 -18 22 -16" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={33} cy={-107} r={5} fill="#ffe066" stroke={OUT} strokeWidth={2.5} /><circle cx={61} cy={-92} r={5} fill="#ffe066" stroke={OUT} strokeWidth={2.5} />
      <circle cx={28} cy={-50} r={30} fill="#9775fa" stroke={OUT} strokeWidth={4} />
      <Eye x={18} y={-57} r={13} t={t} seed={2} /><Eye x={42} y={-57} r={12} t={t} seed={2} />
      {m > 0.05 ? <ellipse cx={32} cy={-34} rx={8} ry={3 + m * 8} fill="#7a2626" stroke={OUT} strokeWidth={3} /> : <path d="M22 -37 Q32 -27 43 -37" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
      <circle cx={10} cy={-40} r={5} fill="#ffa8c5" opacity={0.8} /><circle cx={50} cy={-40} r={4.5} fill="#ffa8c5" opacity={0.8} />
    </g>
  );
};

// ---------- Tarru the frog (front view, ~150 tall at scale 1, origin = feet) ----------
// actions: idle happy (hops) think croak (throat puffs) wave
export const Frog: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const happy = action === "happy", croak = action === "croak", jump = action === "jump";
  const hop = happy ? Math.abs(Math.sin(t / 6)) : 0;
  const puff = croak ? 0.5 + 0.5 * Math.sin(t / 5) : talk * 0.4;
  const m = Math.max(talk, croak ? 0.2 + 0.3 * puff : 0);
  return (
    <g>
      <defs>
        <radialGradient id="fr15" cx="0.42" cy="0.25" r="0.9"><stop offset="0" stopColor="#a9e34b" /><stop offset="1" stopColor="#4c9a1e" /></radialGradient>
      </defs>
      <ellipse cy={2} rx={84 - hop * 14} ry={9} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(0 ${-hop * 26})`}>
        <g fill="#5fae25" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round">
          <path d="M-46 -56 Q-96 -62 -90 -18 Q-88 -4 -62 -4 L-30 -6 Z" /><path d="M46 -56 Q96 -62 90 -18 Q88 -4 62 -4 L30 -6 Z" />
          <path d={`M-92 0 q-8 -12 6 -13 q6 -10 16 0 q12 -9 18 1 q12 2 6 12 Z ${jump ? "" : ""}`} /><path d="M92 0 q8 -12 -6 -13 q-6 -10 -16 0 q-12 -9 -18 1 q-12 2 -6 12 Z" />
        </g>
        <path d="M-54 -62 Q-62 -6 0 -4 Q62 -6 54 -62 Z" fill="url(#fr15)" stroke={OUT} strokeWidth={4.5} />
        <path d="M-34 -54 Q-40 -10 0 -10 Q40 -10 34 -54 Z" fill="#f4fce3" />
        <g fill="url(#fr15)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round">
          <path d="M-38 -46 Q-46 -18 -30 -2 l-14 0 M-30 -2 l12 0" fill="none" strokeLinecap="round" />
          {action === "wave" ? <path d={`M42 -56 Q78 -76 ${84 + Math.sin(t / 4) * 8} -112`} fill="none" strokeWidth={13} strokeLinecap="round" /> : <path d="M38 -46 Q46 -18 30 -2 l14 0 M30 -2 l-12 0" fill="none" strokeLinecap="round" />}
          {action === "wave" && <path d={`M42 -56 Q78 -76 ${84 + Math.sin(t / 4) * 8} -112`} fill="none" stroke="#7cc33a" strokeWidth={6} strokeLinecap="round" />}
        </g>
        {puff > 0.05 && <ellipse cx={0} cy={-52} rx={34 + puff * 16} ry={14 + puff * 20} fill="#f4fce3" stroke={OUT} strokeWidth={4} />}
        <circle cx={-36} cy={-128} r={25} fill="url(#fr15)" stroke={OUT} strokeWidth={4.5} /><circle cx={36} cy={-128} r={25} fill="url(#fr15)" stroke={OUT} strokeWidth={4.5} />
        <path d="M-74 -88 Q-74 -130 0 -130 Q74 -130 74 -88 Q70 -52 0 -52 Q-70 -52 -74 -88 Z" fill="url(#fr15)" stroke={OUT} strokeWidth={4.5} />
        <ellipse cx={0} cy={-120} rx={32} ry={10} fill="#8fd142" />
        <Eye x={-36} y={-130} r={16} t={t} seed={6} /><Eye x={36} y={-130} r={16} t={t} seed={6} />
        {m > 0.05 ? <path d={`M-40 -88 Q0 -80 40 -88 Q32 ${-70 + m * 22} 0 ${-68 + m * 22} Q-32 ${-70 + m * 22} -40 -88 Z`} fill="#7a2626" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          : <path d="M-44 -90 Q0 -62 44 -90" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
        <circle cx={-54} cy={-86} r={9} fill="#ff8787" opacity={0.55} /><circle cx={54} cy={-86} r={9} fill="#ff8787" opacity={0.55} />
        <circle cx={-5} cy={-102} r={2.5} fill={OUT} /><circle cx={5} cy={-102} r={2.5} fill={OUT} />
      </g>
    </g>
  );
};

// ---------- a big mud puddle (origin = centre). kind "front" = only the near half, drawn over whoever stands in it ----------
export const MudPit: React.FC<{ t: number; kind?: string }> = ({ t, kind }) => {
  const w = Math.sin(t / 9) * 4;
  const defs = <defs><linearGradient id="md15" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a0703f" /><stop offset="1" stopColor="#6b4423" /></linearGradient></defs>;
  if (kind === "front") return (
    <g>
      {defs}
      <path d={`M-378 0 Q-300 ${26 + w} -220 8 T-60 ${12 - w} T110 10 T260 ${12 + w} T378 0 Q372 108 0 112 Q-372 108 -378 0 Z`} fill="#8a5c31" />
      <path d={`M-340 40 Q-200 ${62 + w} -60 44 M40 70 Q170 ${88 - w} 290 52`} stroke="#b98a56" strokeWidth={7} fill="none" strokeLinecap="round" />
      {[-250, -40, 190].map((x, i) => { const r = ((t + i * 17) % 50) / 50; return <circle key={x} cx={x} cy={62 - i * 8} r={5 + r * 13} fill="#b98a56" stroke="#5c3d1e" strokeWidth={3} opacity={1 - r * 0.8} />; })}
    </g>
  );
  return (
    <g>
      {defs}
      <ellipse rx={402} ry={124} fill="#5c3d1e" /><ellipse rx={380} ry={110} fill="url(#md15)" />
      <path d="M-260 -42 Q-160 -62 -60 -46 M60 -20 Q180 -40 280 -14 M-200 30 Q-80 14 10 34" stroke="#c29a68" strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ---------- mud splashing up (origin = surface), p 0..1 ----------
export const MudSplash: React.FC<{ p: number }> = ({ p }) => p <= 0 || p >= 1 ? null : (
  <g opacity={1 - p * p}>
    {[-300, -230, -150, 150, 230, 310, 60, -60].map((x, i) => <circle key={i} cx={x * (0.7 + p * 0.6)} cy={-Math.sin(p * Math.PI) * (170 + (i % 3) * 70)} r={22 - (i % 3) * 5} fill="#8a5c31" stroke={OUT} strokeWidth={4} />)}
  </g>
);

// ---------- leafy branches laid on the mud (origin = centre) ----------
export const Branches: React.FC = () => (
  <g>
    {[[-120, 22, -5], [20, 46, 4], [130, 8, -3]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
        <path d="M-190 0 Q0 -12 190 2" stroke={OUT} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-190 0 Q0 -12 190 2" stroke="#a9713f" strokeWidth={14} fill="none" strokeLinecap="round" />
        {[-150, -70, 40, 120, 180].map((q, k) => <path key={q} d={`M${q} -6 q${k % 2 ? 26 : -26} -34 ${k % 2 ? 48 : -48} -22 q${k % 2 ? -14 : 14} 26 ${k % 2 ? -48 : 48} 22 Z`} fill="#51cf66" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />)}
      </g>
    ))}
  </g>
);

// ---------- in / out badge for the Short (origin = centre) ----------
export const InOutBadge: React.FC<{ t: number; out?: boolean }> = ({ t, out }) => {
  const q = ((t % 36) / 36) * 22;
  return (
    <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
      <circle r={118} fill="white" stroke={out ? "#f76707" : "#2f9e44"} strokeWidth={14} />
      <path d="M-58 -6 V66 H58 V-6" stroke={OUT} strokeWidth={14} fill="#ffe8cc" strokeLinejoin="round" strokeLinecap="round" />
      <g transform={`translate(0 ${out ? -22 - q : -44 + q}) scale(1 ${out ? -1 : 1})`}>
        <path d="M-14 -38 H14 V8 H36 L0 48 L-36 8 H-14 Z" fill={out ? "#ff922b" : "#51cf66"} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};
