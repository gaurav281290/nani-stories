// Nani's Story Garden: twenty-fourth character set (The Bull Who Won the Bet). Original artwork.
// Same style as art2-23: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);
type P = [number, number];

const Defs24: React.FC = () => (
  <defs>
    <radialGradient id="nb24" cx="0.42" cy="0.2" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="0.6" stopColor="#f1ebe4" /><stop offset="1" stopColor="#c9bcae" /></radialGradient>
    <linearGradient id="hn24" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#f1dfa5" /><stop offset="0.7" stopColor="#d9b56a" /><stop offset="1" stopColor="#e8590c" /></linearGradient>
    <linearGradient id="wd24" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a05b" /><stop offset="1" stopColor="#9c6430" /></linearGradient>
    <radialGradient id="sk24" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#f4dcae" /><stop offset="1" stopColor="#c9a05e" /></radialGradient>
  </defs>
);

// ---------- Nandi the bull (side view, ~350 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk happy sad (head low, tear) proud (head high) refuse (eyes shut, head turned up, legs planted) pull (leaning, slow steps) eat
// calf: small horns, no hump (use with a smaller scale). garland: marigold garland. yoke: wooden yoke with the rope to the carts
export const Nandi: React.FC<{ t: number; action: string; talk: number; calf?: boolean; garland?: boolean; yoke?: boolean }> = ({ t, action, talk, calf, garland, yoke }) => {
  const is = (...a: string[]) => a.includes(action);
  const step = is("walk") ? Math.sin(t / 4.5) * 15 : is("pull") ? Math.sin(t / 7) * 17 : 0;
  const bob = is("happy") ? -Math.abs(Math.sin(t / 5)) * 14 : is("walk") ? -Math.abs(Math.sin(t / 4.5)) * 5 : is("pull") ? Math.sin(t / 3.5) * 2 : Math.sin(t / 14) * 2;
  const tail = Math.sin(t / 9) * 14, eat = is("eat"), low = is("sad"), shut = is("refuse", "pull");
  const [hx, hy] = eat ? [172, -96] : low ? [156, -196] : is("pull") ? [166, -214] : [146, -246];
  const rot = eat ? 34 : low ? 20 : is("pull") ? 12 + Math.sin(t / 7) * 3 : is("refuse", "proud") ? -10 : Math.sin(t / 18) * 4;
  const m = eat ? 0.25 + 0.2 * Math.sin(t / 3) : talk;
  const leg = calf ? "#e6dcd0" : "#d8ccbe";
  return (
    <g>
      <Defs24 />
      <ellipse cx={6} cy={2} rx={142} ry={14} fill="rgba(0,0,0,0.16)" />
      <g transform={`translate(0 ${bob})`}>
        {[[15, OUT], [8, "#efe6dc"]].map(([w, c]) => <path key={c} d={`M-126 -196 Q-170 -160 ${-156 + tail} -84`} stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" />)}
        <path d={`M${-156 + tail} -94 q-22 32 -4 50 q24 -14 9 -50 Z`} fill="#5c4a3d" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <g transform={is("pull") ? "rotate(3 0 0)" : undefined}>
          {([[-92, step], [-54, -step], [54, -step], [92, step]] as P[]).map(([x, r], i) => (
            <g key={i} transform={`rotate(${r + (is("pull") ? 9 : is("refuse") ? (i < 2 ? 5 : -9) : 0)} ${x} -108)`}>
              <path d={`M${x - 20} -120 H${x + 20} L${x + 14} -10 H${x - 14} Z`} fill={i % 3 ? leg : "#f6f0e8"} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              <path d={`M${x - 17} -20 h34 v18 h-34 Z`} fill="#4a3a30" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              <path d={`M${x - 15} -36 h30`} stroke="#ffd43b" strokeWidth={7} strokeLinecap="round" />
            </g>
          ))}
          {/* body with the big hump over the shoulders */}
          <path d={calf ? "M-128 -164 Q-128 -214 -62 -214 L40 -214 Q104 -212 126 -158 Q118 -98 34 -96 L-62 -98 Q-126 -102 -128 -164 Z"
            : "M-134 -170 Q-134 -226 -66 -226 L2 -226 Q24 -296 72 -278 Q108 -262 100 -226 Q138 -206 134 -152 Q124 -92 34 -92 L-62 -96 Q-130 -100 -134 -170 Z"} fill="url(#nb24)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
          {/* red and gold cloth on the back */}
          <path d="M-86 -227 Q-40 -236 -6 -227 L4 -150 Q-42 -138 -92 -150 Z" fill="#e03131" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-90 -164 Q-42 -152 2 -164" stroke="#ffd43b" strokeWidth={8} fill="none" /><circle cx={-42} cy={-194} r={13} fill="#ffd43b" stroke={OUT} strokeWidth={3} /><circle cx={-42} cy={-194} r={5} fill="#e03131" />
          {[-86, -64, -42, -20, 0].map((x) => <circle key={x} cx={x} cy={-145 + (x === -42 ? 3 : 0)} r={5.5} fill="#ffd43b" stroke={OUT} strokeWidth={2} />)}
          {/* neck and dewlap */}
          <path d={eat ? "M76 -212 Q150 -180 182 -120 L148 -88 Q118 -108 84 -112 Z" : low || is("pull") ? "M72 -222 Q120 -240 160 -216 L176 -168 Q150 -104 96 -104 Z" : "M70 -220 L122 -280 L172 -226 Q164 -130 100 -106 Z"} fill="#f3ece4" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
          {yoke && <g><path d="M58 -258 L128 -132" stroke={OUT} strokeWidth={26} strokeLinecap="round" /><path d="M58 -258 L128 -132" stroke="#b9773f" strokeWidth={17} strokeLinecap="round" /></g>}
          {!eat && (garland || !calf) && <g>
            {[...Array(garland ? 9 : 6)].map((_, i, a) => { const q = i / (a.length - 1); return <circle key={i} cx={88 + q * 80} cy={(low || is("pull") ? -172 : -192) + Math.sin(q * Math.PI) * (garland ? 58 : 34) + q * 12} r={garland ? 14 : 8} fill={garland ? (i % 2 ? "#ffd43b" : "#ff922b") : "#4dabf7"} stroke={OUT} strokeWidth={2.5} />; })}
          </g>}
          {!eat && !garland && <g transform={`translate(${low || is("pull") ? 128 : 124} ${low || is("pull") ? -126 : -146}) rotate(${Math.sin(t / 8) * 8})`}><path d="M-13 0 q13 -20 26 0 l5 20 h-36 Z" fill="#ffd43b" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" /><circle cy={25} r={5} fill={OUT} /></g>}
          <g transform={`translate(${hx} ${hy}) rotate(${rot})`}>
            {calf ? <g fill="url(#hn24)" stroke={OUT} strokeWidth={4} strokeLinejoin="round"><path d="M-14 -38 Q-20 -54 -10 -64 Q-2 -52 4 -44 Z" /><path d="M18 -42 Q24 -58 36 -62 Q36 -48 34 -36 Z" /></g>
              : <g fill="url(#hn24)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round"><path d="M-18 -36 Q-62 -70 -34 -124 Q-28 -80 8 -46 Z" /><path d="M18 -44 Q70 -66 60 -122 Q92 -78 38 -32 Z" /></g>}
            {m > 0.05 && <path d={`M24 32 L84 32 Q80 ${46 + m * 20} 54 ${48 + m * 18} Q30 ${44 + m * 14} 24 32 Z`} fill="#7a2626" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
            <path d="M-36 -16 Q-34 -52 10 -50 Q46 -46 62 -10 Q92 0 92 24 Q88 46 54 44 Q16 46 -8 30 Q-36 16 -36 -16 Z" fill="url(#nb24)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M60 -8 Q92 0 90 24 Q86 44 54 42 Q40 16 60 -8 Z" fill="#b9a99c" />
            <ellipse cx={76} cy={11} rx={4.5} ry={6.5} fill={OUT} />
            {m <= 0.05 && <path d={is("sad", "refuse") ? "M50 36 Q62 26 76 32" : is("pull") ? "M50 32 H78" : "M46 29 Q62 40 80 28"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />}
            <path d={`M-24 -22 Q-68 ${-34 + Math.sin(t / 9) * 6} -84 ${-2 + Math.sin(t / 9) * 8} Q-52 16 -22 -2 Z`} fill="#e3d6c8" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {shut ? <path d="M12 -14 Q24 -2 36 -14" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /> : <g transform={`translate(24 -14) scale(1 ${blink(t, 7)})`}>
              <ellipse rx={13} ry={15} fill="white" stroke={OUT} strokeWidth={3} /><circle cx={2} cy={low ? 5 : 1} r={8.5} fill="#1b1b1b" /><circle cx={5} cy={low ? 1 : -3} r={3.2} fill="white" />
            </g>}
            <path d={low ? "M8 -30 L34 -40" : is("refuse") ? "M10 -34 L38 -26" : "M10 -36 Q24 -43 38 -34"} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            {low && <path d="M30 6 q-10 17 0 24 q10 -7 0 -24" fill="#74c0fc" stroke={OUT} strokeWidth={3} />}
            <path d="M2 -46 L10 -22" stroke="#e03131" strokeWidth={7} strokeLinecap="round" />
            <circle cx={14} cy={16} r={10} fill="#f08c8c" opacity={0.45} />
          </g>
        </g>
        {is("pull") && [0, 1, 2].map((i) => { const q = ((t + i * 10) % 30) / 30; return <path key={i} d="M0 -10 q-8 13 0 18 q8 -5 0 -18" transform={`translate(${128 - q * 60 - i * 12} ${-300 - Math.sin(q * Math.PI) * 34})`} fill="#74c0fc" stroke={OUT} strokeWidth={2.5} opacity={1 - q} />; })}
      </g>
    </g>
  );
};

// ---------- one wooden cart with sacks (origin = front hook on the ground line, body lies to the left, ~250 wide) ----------
const LOADS = ["#e8b777", "#d9c08c", "#e0a96d", "#cfae7a"];
const OneCart: React.FC<{ spin: number; i: number }> = ({ spin, i }) => (
  <g>
    <ellipse cx={-128} cy={2} rx={110} ry={10} fill="rgba(0,0,0,0.15)" />
    <path d="M8 -84 L-60 -92" stroke={OUT} strokeWidth={18} strokeLinecap="round" /><path d="M8 -84 L-60 -92" stroke="#b9773f" strokeWidth={10} strokeLinecap="round" />
    {[[-190, -142], [-134, -146], [-80, -142], [-162, -196], [-106, -196]].map(([x, y], k) => <g key={k}>
      <path d={`M${x - 32} ${y + 32} Q${x - 42} ${y - 18} ${x - 11} ${y - 26} L${x - 17} ${y - 42} H${x + 17} L${x + 11} ${y - 26} Q${x + 42} ${y - 18} ${x + 32} ${y + 32} Z`} fill={k % 2 ? "url(#sk24)" : LOADS[(i + k) % 4]} stroke={OUT} strokeWidth={4} strokeLinejoin="round" /><path d={`M${x - 12} ${y - 26} H${x + 12}`} stroke="#e03131" strokeWidth={6} strokeLinecap="round" /></g>)}
    <path d="M-234 -124 H-34 L-46 -70 H-222 Z" fill="url(#wd24)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-228 -98 H-40" stroke="#7a4a21" strokeWidth={4} />{[-200, -160, -110, -68].map((x) => <circle key={x} cx={x} cy={-111} r={5} fill="#ffd43b" stroke={OUT} strokeWidth={2} />)}
    <g transform={`translate(-128 -56) rotate(${spin})`}>
      <circle r={52} fill="none" stroke={OUT} strokeWidth={20} /><circle r={52} fill="none" stroke="#b9773f" strokeWidth={11} />
      {[0, 45, 90, 135].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M-46 0 H46" stroke={OUT} strokeWidth={13} /><path d="M-46 0 H46" stroke="#d9a05b" strokeWidth={6} /></g>)}
      <circle r={15} fill="#e8590c" stroke={OUT} strokeWidth={4} />
    </g>
  </g>
);

// ---------- the long line of carts, winding back towards the horizon (origin = front hook, ground; the rope runs right to the bull) ----------
// n carts; roll: the wheels turn; rope: length of the rope to the bull (0 = none)
export const CartTrain: React.FC<{ t: number; n?: number; roll?: boolean; rope?: number }> = ({ t, n = 13, roll, rope = 150 }) => {
  const k = 0.82, spin = roll ? t * 2.6 : 0;
  return (
    <g>
      <Defs24 />
      {[...Array(n)].map((_, r) => { const i = n - 1 - r, q = k ** i;
        return <g key={i} transform={`translate(${-262 * (1 - q) / (1 - k)} ${-215 * (1 - q) + (roll ? Math.sin(t / 3 + i * 1.7) * 2.5 * q : 0)}) scale(${q})`}><OneCart spin={spin} i={i} /></g>; })}
      {rope > 0 && <g fill="none" strokeLinecap="round"><path d={`M4 -84 Q${rope / 2} ${roll ? -96 : -62} ${rope} -140`} stroke={OUT} strokeWidth={15} /><path d={`M4 -84 Q${rope / 2} ${roll ? -96 : -62} ${rope} -140`} stroke="#e0b26b" strokeWidth={8} strokeDasharray="14 5" /></g>}
    </g>
  );
};

// ---------- wooden sign "100" with a little cart wheel (origin = foot of the post) ----------
export const HundredSign: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t / 14) * 1.5})`}>
    <rect x={-13} y={-190} width={26} height={190} rx={8} fill="#9c6430" stroke={OUT} strokeWidth={5} />
    <rect x={-130} y={-320} width={260} height={150} rx={24} fill="#fff4e6" stroke="#e8590c" strokeWidth={13} /><rect x={-138} y={-328} width={276} height={166} rx={30} fill="none" stroke={OUT} strokeWidth={4} />
    <text x={0} y={-207} textAnchor="middle" fontSize={122} fontWeight={800} fontFamily="Baloo2, 'Baloo 2', sans-serif" fill="#a61e4d">100</text>
  </g>
);

// ---------- a bag of gold coins (origin = bottom centre, ~210 wide) ----------
export const CoinBag: React.FC<{ t: number }> = ({ t }) => {
  const coin = (x: number, y: number, i: number) => <g key={i} transform={`translate(${x} ${y})`}><circle r={25} fill="#fcc419" stroke={OUT} strokeWidth={4} /><circle r={16} fill="#ffe066" stroke="#f08c00" strokeWidth={3} /></g>;
  return (
    <g>
      <ellipse cy={2} rx={120} ry={11} fill="rgba(0,0,0,0.16)" />
      {[[-34, -158], [0, -172], [34, -158], [-14, -146], [18, -146]].map(([x, y], i) => coin(x, y, i))}
      <path d="M-58 -140 Q0 -120 58 -140 Q52 -118 60 -104 Q122 -44 84 -4 Q0 10 -84 -4 Q-122 -44 -60 -104 Q-52 -118 -58 -140 Z" fill="#c2255c" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-60 -108 Q0 -90 60 -108" stroke="#ffd43b" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cy={-46} r={28} fill="#ffd43b" stroke={OUT} strokeWidth={4} /><path d="M0 -64 l5 12 13 1 -10 9 3 13 -11 -7 -11 7 3 -13 -10 -9 13 -1 Z" fill="#f08c00" />
      {[[-112, -22], [116, -20], [98, -18]].map(([x, y], i) => coin(x, y, i + 9))}
      {[[-70, -190], [78, -176], [6, -222]].map(([x, y], i) => { const q = Math.max(0, Math.sin(t / 7 + i * 2)); return <path key={i} d="M0 -20 L5 -5 L20 0 L5 5 L0 20 L-5 5 L-20 0 L-5 -5 Z" transform={`translate(${x} ${y}) scale(${q})`} fill="#fff" stroke="#f08c00" strokeWidth={3} />; })}
    </g>
  );
};

// ---------- sweet words / bitter words speech badge for the Short (origin = centre) ----------
export const WordsBadge: React.FC<{ t: number; sweet?: boolean }> = ({ t, sweet }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04}) rotate(${sweet ? 0 : Math.sin(t / 3) * 3})`}>
    <path d="M-128 -20 Q-128 -108 0 -108 Q128 -108 128 -20 Q128 66 10 68 L-52 118 L-46 62 Q-128 48 -128 -20 Z" fill={sweet ? "#ffdeeb" : "#e9ecef"} stroke={sweet ? "#e64980" : "#495057"} strokeWidth={14} strokeLinejoin="round" />
    {sweet ? <path d="M0 46 Q-76 -10 -54 -54 Q-24 -84 0 -40 Q24 -84 54 -54 Q76 -10 0 46 Z" fill="#ff6b6b" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      : <path d="M-78 -14 L-48 -58 L-26 12 L2 -62 L26 16 L50 -52 L78 -8" stroke="#e03131" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
  </g>
);
