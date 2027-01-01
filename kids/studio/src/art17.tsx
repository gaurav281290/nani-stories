// Nani's Story Garden: story 17, The Brahmin's Dream. Original artwork.
// Same style as art2: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Man } from "./art7";

const OUT = "#3b2414";

// ---------- inside a village house: mud wall, window, shelf, floor (fills the frame) ----------
export const RoomScene: React.FC<{ W: number; H: number; mood: string }> = ({ W, H, mood }) => {
  const gy = H * 0.74, night = mood === "night" || mood === "evening";
  return (
    <g>
      <defs>
        <linearGradient id="rm17w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7cf9b" /><stop offset="1" stopColor="#eab676" /></linearGradient>
        <linearGradient id="rm17f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9773f" /><stop offset="1" stopColor="#9a5d2c" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#rm17w)" />
      <rect width={W} height={H * 0.055} fill="#8a5a2b" stroke={OUT} strokeWidth={5} />
      {/* painted border */}
      <rect y={gy - 74} width={W} height={74} fill="#d9804a" />
      {[...Array(Math.ceil(W / 90))].map((_, i) => <g key={i} transform={`translate(${i * 90 + 45} ${gy - 37})`}><path d="M0 -24 L24 0 L0 24 L-24 0 Z" fill="#fff4e6" /><circle r={8} fill="#e03131" /></g>)}
      <rect y={gy} width={W} height={H - gy} fill="url(#rm17f)" /><path d={`M0 ${gy} H${W}`} stroke={OUT} strokeWidth={5} />
      {/* window (no room for it beside the captions in a Short) */}
      {W > H && <g transform={`translate(${W * 0.14} ${H * 0.36})`}>
        <rect x={-125} y={-135} width={250} height={270} rx={14} fill="#8a5a2b" stroke={OUT} strokeWidth={5} />
        <rect x={-100} y={-110} width={200} height={220} rx={6} fill={night ? "#3b4fa8" : "#a5d8ff"} stroke={OUT} strokeWidth={4} />
        {night ? <circle cx={40} cy={-50} r={30} fill="#fff3bf" /> : <path d="M-98 70 Q-40 10 10 60 T98 50 V108 H-98 Z" fill="#69db7c" />}
        {[-50, 0, 50].map((x) => <path key={x} d={`M${x} -110 V110`} stroke="#8a5a2b" strokeWidth={11} />)}
      </g>}
    </g>
  );
};

// ---------- clay pot of flour (origin = foot). full: heap on top; level 0..1 in the cut-away window ----------
const Clay: React.FC<{ level: number; cracked?: boolean }> = ({ level, cracked }) => (
  <g>
    <defs>
      <radialGradient id="cl17" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#f0905a" /><stop offset="1" stopColor="#b5522a" /></radialGradient>
      <clipPath id="cw17"><ellipse cx={0} cy={-104} rx={58} ry={72} /></clipPath>
    </defs>
    {level > 0.9 && <path d="M-62 -214 Q-50 -262 -8 -276 Q40 -270 62 -214 Z" fill="#fffdf5" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />}
    <path d="M-62 -206 Q-146 -176 -140 -98 Q-130 -6 0 -2 Q130 -6 140 -98 Q146 -176 62 -206 Z" fill="url(#cl17)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-76 -224 Q0 -208 76 -224 L70 -200 Q0 -184 -70 -200 Z" fill="#c9653a" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
    <ellipse cx={0} cy={-104} rx={60} ry={74} fill="#6b2f17" stroke="#ffe8cc" strokeWidth={7} />
    <g clipPath="url(#cw17)">{level > 0 && <path d={`M-70 ${-32 - level * 150} Q-30 ${-46 - level * 150} 0 ${-34 - level * 150} T70 ${-36 - level * 150} V0 H-70 Z`} fill="#fffdf5" />}</g>
    {cracked && <path d="M-110 -160 l18 20 l-12 18 l20 22" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />}
    {[-116, 116].map((x) => <path key={x} d={`M${x - 10} -150 l10 -12 l10 12`} stroke="#ffe8cc" strokeWidth={5} fill="none" />)}
  </g>
);
const FlourHeap: React.FC = () => (
  <g>
    <ellipse cx={0} cy={2} rx={230} ry={20} fill="#fffdf5" stroke={OUT} strokeWidth={4} />
    <path d="M-170 4 Q-120 -34 -70 -50 Q-20 -104 34 -62 Q90 -50 170 4 Z" fill="#fffdf5" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-60 -18 q20 -14 44 -4 M30 -24 q20 -12 44 4" stroke="#e8dcc4" strokeWidth={6} fill="none" strokeLinecap="round" />
    {[[-150, -2, -20, 1], [120, -6, 16, 1.1], [10, 14, 170, 0.9], [196, 10, -40, 0.7]].map(([x, y, r, k], i) => (
      <path key={i} d="M-44 0 Q-40 -46 4 -52 L18 -34 L36 -40 L44 -4 Q0 14 -44 0 Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`} fill={i % 2 ? "#d9713f" : "#c9653a"} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    ))}
  </g>
);
export const HANG = 345; // how high the hanging pot's foot is above the floor
// kind: full | empty | hang | fall (hangs, then drops while q goes 0 -> 1, then lies broken) | broken | rope (cut rope only)
export const FlourPot: React.FC<{ t: number; kind?: string; q?: number }> = ({ t, kind = "full", q = 0 }) => {
  if (kind === "broken" || (kind === "fall" && q >= 1)) return (
    <g transform={kind === "fall" ? "translate(150 0)" : undefined}>
      <FlourHeap />
      {q < 1.9 && kind === "fall" && [...Array(9)].map((_, i) => <circle key={i} cx={(i - 4) * 52} cy={-60 - Math.sin((q - 1) * 3.4) * (90 + (i % 3) * 50)} r={34 + (i % 3) * 12} fill="#fffdf5" opacity={0.85 * (1.9 - q)} />)}
    </g>
  );
  if (kind === "hang" || kind === "fall") {
    const f = Math.min(1, q), sway = q > 0 ? 0 : Math.sin(t / 16) * 2.5;
    const net = <path d="M-84 -120 L0 -262 L84 -120 M-92 -120 Q0 -70 92 -120" stroke="#8a5a2b" strokeWidth={7} fill="none" strokeLinejoin="round" />;
    return (
      <g>
        {f > 0 && <path d={`M0 -900 V${-HANG - 190}`} stroke="#8a5a2b" strokeWidth={8} />}
        <g transform={f > 0 ? `translate(${f * 130} ${-HANG * (1 - f * f)}) rotate(${f * 70} 0 -70)` : `rotate(${sway} 0 -900) translate(0 ${-HANG})`}>
          {f === 0 && <path d="M0 -900 V-185" stroke="#8a5a2b" strokeWidth={8} />}
          <g transform="scale(0.72)"><Clay level={1} />{net}</g>
        </g>
      </g>
    );
  }
  return <g><ellipse cx={0} cy={2} rx={140} ry={14} fill="rgba(0,0,0,0.18)" /><Clay level={kind === "empty" ? 0 : 1} /></g>;
};

// ---------- Bhola Pandit on his string cot (origin = floor under the middle, head on the left). action: lie | sleep | kick ----------
export const CotPandit: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => (
  <g>
    <ellipse cx={0} cy={4} rx={290} ry={16} fill="rgba(0,0,0,0.2)" />
    {[-240, 240].map((x) => <rect key={x} x={x - 15} y={-112} width={30} height={114} rx={10} fill="#a8672f" stroke={OUT} strokeWidth={5} />)}
    <path d="M-252 -92 H252 V-66 H-252 Z" fill="#c98f4e" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[...Array(15)].map((_, i) => <path key={i} d={`M${-238 + i * 33} -90 l16 22 l16 -22`} stroke="#fff3d6" strokeWidth={5} fill="none" />)}
    <rect x={-250} y={-112} width={500} height={24} rx={12} fill="#f783ac" stroke={OUT} strokeWidth={5} />
    <path d="M-250 -112 Q-262 -156 -206 -158 Q-142 -158 -140 -112 Z" fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <g transform="translate(196 -186) rotate(-90)"><Man t={t} action={action} talk={talk} look="pandit" /></g>
    {action === "sleep" && [0, 1, 2].map((i) => {
      const q = ((t + i * 24) % 72) / 72;
      return <path key={i} d="M-14 -14 H14 L-14 14 H14" transform={`translate(${-130 + q * 70} ${-290 - q * 130}) scale(${0.7 + q})`} opacity={Math.sin(q * Math.PI)} stroke="#4263eb" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    })}
  </g>
);

// ---------- covered in flour: whitens whatever is inside ----------
export const Floury: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <g>
    <defs><filter id="fl17" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB"><feComponentTransfer><feFuncR type="linear" slope="0.74" intercept="0.28" /><feFuncG type="linear" slope="0.74" intercept="0.28" /><feFuncB type="linear" slope="0.74" intercept="0.28" /></feComponentTransfer></filter></defs>
    <g filter="url(#fl17)">{children}</g>
    <g fill="#fffdf5" stroke="#c9b896" strokeWidth={3}>
      <path d="M-44 -388 Q-34 -420 2 -416 Q38 -422 50 -386 Q28 -396 4 -390 Q-20 -398 -44 -388 Z" />
      <ellipse cx={-58} cy={-282} rx={26} ry={12} /><ellipse cx={58} cy={-282} rx={26} ry={12} />
    </g>
  </g>
);

// ---------- big fluffy cloud border that says "this is a dream" (origin = centre of a 1920x1080 frame) ----------
export const DreamFrame: React.FC<{ t: number }> = ({ t }) => {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= 12; i++) { pts.push([-960 + i * 160, -560, 96 + (i % 3) * 18]); pts.push([-960 + i * 160, 560, 92 + (i % 2) * 22]); }
  for (let i = 1; i < 7; i++) { pts.push([-975, -540 + i * 154, 104 + (i % 2) * 24]); pts.push([975, -540 + i * 154, 104 + ((i + 1) % 2) * 24]); }
  const r = (q: number, i: number) => q + Math.sin(t / 14 + i) * 6;
  return (
    <g>
      <g fill="#b197fc" opacity={0.8}>{pts.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={r(q, i) + 16} />)}</g>
      <g fill="#fff">{pts.map(([x, y, q], i) => <circle key={i} cx={x} cy={y} r={r(q, i)} />)}</g>
    </g>
  );
};

// ---------- thought cloud with shining coins (origin = centre, tail down-left) ----------
export const CoinBubble: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(0 ${Math.sin(t / 12) * 5})`}>
    <g fill="white" stroke={OUT} strokeWidth={4}>
      <circle cx={-150} cy={178} r={13} /><circle cx={-122} cy={142} r={22} />
      <path d="M-176 40 Q-236 -30 -164 -84 Q-140 -158 -50 -136 Q40 -176 112 -128 Q208 -118 194 -34 Q230 50 140 86 Q70 138 -20 108 Q-130 130 -176 40 Z" strokeLinejoin="round" />
    </g>
    {[[-100, 44], [-40, 50], [20, 50], [80, 44], [-70, 4], [-10, 8], [50, 4], [-40, -38], [20, -38], [-10, -80]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}><circle r={30} fill="#fcc419" stroke={OUT} strokeWidth={4} /><circle r={20} fill="#ffe066" stroke="#f08c00" strokeWidth={3} /><path d="M-8 -8 H8 M-8 0 H8 M-4 -8 Q10 -4 -4 4 L6 12" stroke="#b35c00" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        {(Math.floor(t / 9) + i) % 5 === 0 && <path d="M14 -34 l5 11 11 5 -11 5 -5 11 -5 -11 -11 -5 11 -5 Z" fill="#fff" stroke="#f08c00" strokeWidth={2} />}</g>
    ))}
  </g>
);

// ---------- full / empty badge for the Short (origin = centre) ----------
export const FullBadge: React.FC<{ t: number; full?: boolean }> = ({ t, full }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={full ? "#d3f9d8" : "#ffe3e3"} stroke={full ? "#2f9e44" : "#e03131"} strokeWidth={14} />
    <path d="M-52 -58 L-40 66 H40 L52 -58 Z" fill="white" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {full && <path d="M-47 -40 L-37 62 H37 L47 -40 Q22 -52 0 -40 T-47 -40 Z" fill="#339af0" />}
  </g>
);
