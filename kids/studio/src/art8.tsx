// Nani's Story Garden: eighth character set (The Mice That Ate Iron). Original artwork.
// Same style as art2-7: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Mouse } from "./art6";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);
type P = [number, number];

const Defs8: React.FC = () => (
  <defs>
    <radialGradient id="cw8" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3d3bf" /></radialGradient>
    <linearGradient id="ir8" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#adb5bd" /><stop offset="1" stopColor="#495057" /></linearGradient>
    <radialGradient id="sp8" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#d9a066" /><stop offset="1" stopColor="#95602f" /></radialGradient>
  </defs>
);

// ---------- Gauri the cow (side view, ~290 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk happy sad moo (head up, mouth opens by itself) eat (head down, chewing)
export const Cow: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const is = (a: string) => action === a;
  const step = is("walk") ? Math.sin(t / 4.5) * 15 : 0;
  const bob = is("happy") ? -Math.abs(Math.sin(t / 5)) * 14 : is("walk") ? -Math.abs(Math.sin(t / 4.5)) * 5 : Math.sin(t / 14) * 2;
  const m = is("moo") ? Math.max(talk, 0.3 + 0.3 * Math.abs(Math.sin(t / 6))) : is("eat") ? 0.25 + 0.2 * Math.sin(t / 3) : talk;
  const tail = Math.sin(t / 9) * 12;
  const hx = is("eat") ? 158 : 134, hy = is("eat") ? -92 : -212;
  const rot = is("eat") ? 34 : is("moo") ? -14 : is("sad") ? 14 : Math.sin(t / 18) * 4;
  return (
    <g>
      <Defs8 />
      <ellipse cx={6} cy={2} rx={130} ry={13} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(0 ${bob})`}>
        <path d={`M-116 -176 Q-158 -150 ${-146 + tail} -82`} stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d={`M-116 -176 Q-158 -150 ${-146 + tail} -82`} stroke="#efe3d3" strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M${-146 + tail} -92 q-20 30 -4 46 q22 -12 8 -46 Z`} fill="#7a4a21" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        {([[-84, step], [-50, -step], [52, -step], [86, step]] as P[]).map(([x, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} -100)`}>
            <rect x={x - 14} y={-104} width={28} height={98} rx={11} fill={i % 3 ? "#e3d3bf" : "#f6ecdf"} stroke={OUT} strokeWidth={4} />
            <path d={`M${x - 15} -18 h30 v16 h-30 Z`} fill="#5c3d1e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ))}
        <ellipse cx={-46} cy={-92} rx={24} ry={16} fill="#ffc9c9" stroke={OUT} strokeWidth={3.5} />
        <path d="M-122 -150 Q-122 -204 -60 -204 L34 -206 Q58 -236 84 -206 Q120 -190 118 -146 Q112 -92 30 -90 L-60 -92 Q-120 -96 -122 -150 Z" fill="url(#cw8)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M-88 -200 Q-34 -208 -24 -172 Q-36 -134 -74 -142 Q-106 -156 -88 -200 Z" fill="#b5713a" opacity={0.9} />
        <path d="M14 -120 Q46 -138 64 -112 Q56 -94 26 -93 Q8 -98 14 -120 Z" fill="#b5713a" opacity={0.9} />
        {/* neck */}
        <path d={is("eat") ? "M74 -196 Q140 -170 168 -112 L134 -84 Q108 -108 84 -116 Z" : "M74 -200 L118 -244 L152 -190 Q140 -120 100 -112 Z"} fill="#f3e8da" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        {/* garland + bell */}
        {!is("eat") && <g>
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={84 + i * 15} cy={-160 + Math.sin((i / 4) * Math.PI) * 18 + i * 1} r={10} fill={i % 2 ? "#ffd43b" : "#ff922b"} stroke={OUT} strokeWidth={2.5} />)}
          <path d="M104 -130 q10 -18 22 0 l4 16 h-30 Z" fill="#ffd43b" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" /><circle cx={115} cy={-110} r={4} fill={OUT} />
        </g>}
        <g transform={`translate(${hx} ${hy}) rotate(${rot})`}>
          <path d="M-12 -36 Q-34 -62 -12 -84 Q-10 -60 8 -42 Z" fill="#f1dfa5" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M16 -40 Q24 -70 52 -76 Q36 -56 36 -34 Z" fill="#f1dfa5" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          {m > 0.05 && <path d={`M22 30 L78 30 Q74 ${44 + m * 20} 50 ${46 + m * 18} Q28 ${42 + m * 14} 22 30 Z`} fill="#7a2626" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
          <path d="M-32 -16 Q-30 -48 10 -46 Q42 -42 58 -8 Q84 0 84 22 Q80 42 50 40 Q16 42 -6 28 Q-32 14 -32 -16 Z" fill="url(#cw8)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M56 -6 Q84 0 82 22 Q78 40 50 38 Q38 14 56 -6 Z" fill="#ffc9b5" />
          <ellipse cx={70} cy={10} rx={4} ry={6} fill={OUT} opacity={0.75} />
          {m <= 0.05 && <path d={is("sad") ? "M48 32 Q58 24 70 28" : "M44 27 Q58 35 74 26"} stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
          <path d={`M-22 -22 Q-62 ${-34 + Math.sin(t / 9) * 6} -78 ${-6 + Math.sin(t / 9) * 8} Q-48 12 -20 -4 Z`} fill="#b5713a" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <g transform={`translate(22 -14) scale(1 ${blink(t, 7)})`}>
            <ellipse rx={12} ry={14} fill="white" stroke={OUT} strokeWidth={3} />
            <circle cx={2} cy={is("sad") ? 4 : 1} r={8} fill="#1b1b1b" /><circle cx={5} cy={-3} r={3} fill="white" />
          </g>
          <path d="M8 -30 L2 -38 M18 -33 L16 -42" stroke={OUT} strokeWidth={3} strokeLinecap="round" />
          <circle cx={6} cy={-38} r={5} fill="#e03131" opacity={0.9} />
          <circle cx={14} cy={14} r={10} fill="#f08c8c" opacity={0.45} />
        </g>
      </g>
    </g>
  );
};

// ---------- a little sparrow (side view, ~90 tall at scale 1, origin = feet, faces right) ----------
// actions: idle happy fly sad (tear, worried brow)
export const Sparrow: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const fly = action === "fly", flap = fly ? Math.sin(t / 2) * 40 : action === "happy" ? Math.sin(t / 3) * 20 : 0;
  const bob = fly ? Math.sin(t / 4) * 4 : action === "happy" ? -Math.abs(Math.sin(t / 4)) * 12 : Math.sin(t / 12) * 1.5;
  return (
    <g>
      <Defs8 />
      {!fly && <ellipse cy={1} rx={34} ry={5} fill="rgba(0,0,0,0.15)" />}
      <g transform={`translate(0 ${bob})`}>
        <path d="M-6 -16 V-1 h9 M10 -16 V-1 h9" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
        <path d="M-30 -42 L-70 -56 L-66 -36 L-28 -28 Z" fill="#7a4a21" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <ellipse cx={0} cy={-38} rx={38} ry={28} fill="url(#sp8)" stroke={OUT} strokeWidth={4} />
        <ellipse cx={10} cy={-28} rx={24} ry={15} fill="#fff4e6" />
        <path d={`M26 -60 L54 ${-60 - talk * 5} L30 -48 Z`} fill="#ffa94d" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        {talk > 0.05 && <path d={`M28 -52 L46 ${-48 + talk * 8} L26 -44 Z`} fill="#e8590c" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />}
        <circle cx={18} cy={-64} r={22} fill="url(#sp8)" stroke={OUT} strokeWidth={4} />
        <circle cx={22} cy={-52} r={9} fill="#fff4e6" opacity={0.9} />
        <g transform={`translate(23 -67) scale(1 ${blink(t, 3)})`}><circle r={7} fill="white" stroke={OUT} strokeWidth={2} /><circle cx={1.5} r={4.5} fill="#1b1b1b" /><circle cx={3} cy={-2} r={1.6} fill="white" /></g>
        {action === "sad" && <g><path d="M14 -76 L28 -82" stroke={OUT} strokeWidth={3} strokeLinecap="round" /><path d={`M24 ${-56 + (t % 40) * 0.5} q-6 10 0 14 q6 -4 0 -14`} fill="#74c0fc" stroke={OUT} strokeWidth={2} /></g>}
        <g transform={`rotate(${flap} 4 -44)`}><path d={fly ? "M14 -46 Q-10 -96 -44 -92 Q-40 -56 -14 -34 Z" : "M14 -46 Q-12 -54 -36 -32 Q-14 -18 8 -26 Z"} fill="#7a4a21" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" /></g>
      </g>
    </g>
  );
};

// ---------- things that sit on a pan (origin = bottom centre) ----------
const Item: React.FC<{ k: string; t: number }> = ({ k, t }) => {
  if (k === "watermelon") return <g>
    <ellipse cy={-42} rx={58} ry={43} fill="#2f9e44" stroke={OUT} strokeWidth={4} />
    {[-34, -12, 12, 34].map((x) => <path key={x} d={`M${x * 0.5} -83 Q${x * 1.9} -42 ${x * 0.5} -1`} stroke="#8ce99a" strokeWidth={6} fill="none" />)}
    <ellipse cx={-20} cy={-60} rx={12} ry={7} fill="white" opacity={0.4} />
  </g>;
  if (k === "flower") return <g transform="translate(0 -30)">
    {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={0} cy={-19} rx={11} ry={16} fill="#f06595" stroke={OUT} strokeWidth={3} transform={`rotate(${i * 60})`} />)}
    <circle r={12} fill="#ffd43b" stroke={OUT} strokeWidth={3} />
  </g>;
  if (k === "pot") return <g>
    <path d="M-26 -84 Q-30 -72 -24 -66 Q-58 -54 -54 -28 Q-48 0 0 0 Q48 0 54 -28 Q58 -54 24 -66 Q30 -72 26 -84 Z" fill="#d9703a" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cy={-84} rx={28} ry={7} fill="#8a3f1b" stroke={OUT} strokeWidth={4} /><path d="M-50 -38 Q0 -22 50 -38" stroke="#fff3bf" strokeWidth={5} fill="none" strokeDasharray="8 8" />
  </g>;
  if (k === "feather") return <g transform="rotate(62) translate(-8 -34)">
    <path d="M0 40 Q-30 0 0 -56 Q30 0 0 40 Z" fill="#4dabf7" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" /><path d="M0 54 V-40 M0 10 l-12 -10 M0 -8 l12 -10" stroke="#1864ab" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>;
  if (k === "stone") return <g>
    <path d="M-58 -2 Q-70 -40 -34 -66 Q4 -88 40 -62 Q70 -36 58 -2 Z" fill="#868e96" stroke={OUT} strokeWidth={4} strokeLinejoin="round" /><path d="M-34 -50 Q-14 -66 8 -64" stroke="#ced4da" strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>;
  if (k === "leaf") return <g transform="translate(0 -16) rotate(-10)">
    <path d="M-40 4 Q-10 -32 42 -4 Q0 24 -40 4 Z" fill="#51cf66" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" /><path d="M-54 8 L30 -4" stroke="#2b8a3e" strokeWidth={4} strokeLinecap="round" />
  </g>;
  if (k === "mango") return <g>{([[-28, 0], [26, 0], [0, -30]] as P[]).map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
    <path d="M-24 -20 Q-20 -46 8 -42 Q32 -34 24 -12 Q12 4 -10 0 Q-24 -6 -24 -20 Z" fill={i === 2 ? "#ffd43b" : "#ffa94d"} stroke={OUT} strokeWidth={3.5} /><path d="M6 -42 q4 -12 16 -12" stroke="#2b8a3e" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}</g>;
  if (k === "weight") return <g><path d="M-26 0 L-20 -36 H20 L26 0 Z" fill="#495057" stroke={OUT} strokeWidth={4} strokeLinejoin="round" /><circle cy={-44} r={9} fill="none" stroke="#495057" strokeWidth={6} /></g>;
  if (k === "cow") return <g transform="scale(0.52)"><Cow t={t} action="idle" talk={0} /></g>;
  if (k === "sparrow") return <g transform="scale(-0.75 0.75)"><Sparrow t={t} action="idle" talk={0} /></g>;
  return null;
};

// ---------- the iron scale (standing balance, ~330 tall at scale 1, origin = foot) ----------
// kind "left|right" = things on the pans. drop 0..1 = how far it has tipped; heavy = which side goes down.
export const Scale: React.FC<{ t: number; kind?: string; heavy?: "left" | "right" | "none"; tip?: number }> = ({ t, kind = "|", heavy = "none", tip = 0 }) => {
  const [l, r] = kind.split("|");
  const target = heavy === "left" ? -15 : heavy === "right" ? 15 : 0;
  const a = target * tip + Math.sin(t / 10) * (heavy === "none" || tip < 0.05 ? 2.5 : 0.8);
  const rad = (a * Math.PI) / 180, A = 150, Y = -300;
  const ends: [P, string][] = [[[-A * Math.cos(rad), Y - A * Math.sin(rad)], l], [[A * Math.cos(rad), Y + A * Math.sin(rad)], r]];
  return (
    <g>
      <Defs8 />
      <ellipse cy={2} rx={96} ry={11} fill="rgba(0,0,0,0.15)" />
      <path d="M-74 0 Q-70 -26 -16 -32 H16 Q70 -26 74 0 Z" fill="url(#ir8)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-10} y={-304} width={20} height={276} rx={6} fill="url(#ir8)" stroke={OUT} strokeWidth={5} />
      <g transform={`translate(0 ${Y}) rotate(${a})`}>
        <path d={`M${-A - 8} -5 Q0 -26 ${A + 8} -5 V7 Q0 0 ${-A - 8} 7 Z`} fill="url(#ir8)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-7 -16 L0 -48 L7 -16 Z" fill="#e03131" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
      <circle cy={Y} r={12} fill="#ffd43b" stroke={OUT} strokeWidth={4} />
      {ends.map(([[x, y], k], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0 L-62 142 M0 0 L62 142" stroke={OUT} strokeWidth={5} fill="none" />
          <g transform="translate(0 146)">{k ? <Item k={k} t={t} /> : null}</g>
          <path d="M-74 140 H74 Q60 174 0 176 Q-60 174 -74 140 Z" fill="url(#ir8)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};

// ---------- a heap of green grass (origin = bottom centre) ----------
export const GrassHeap: React.FC = () => (
  <g>
    <ellipse cy={2} rx={80} ry={9} fill="rgba(0,0,0,0.15)" />
    <path d="M-78 0 Q-70 -40 -48 -36 Q-30 -70 0 -62 Q34 -70 48 -36 Q72 -38 78 0 Z" fill="#40c057" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    {[-50, -30, -10, 12, 32, 52].map((x, i) => <path key={x} d={`M${x} -8 Q${x - 4} -34 ${x + (i % 2 ? 12 : -12)} -52`} stroke={i % 2 ? "#8ce99a" : "#2b8a3e"} strokeWidth={5} fill="none" strokeLinecap="round" />)}
  </g>
);

// ---------- big thought bubble (origin = centre). kinds: mice (mice nibble the scale), bird (a sparrow lifts the cow), scale, cow ----------
export const BigBubble: React.FC<{ t: number; kind?: string }> = ({ t, kind = "mice" }) => (
  <g transform={`translate(0 ${Math.sin(t / 12) * 5})`}>
    <Defs8 />
    <g fill="white" stroke={OUT} strokeWidth={4}>
      <circle cx={-150} cy={178} r={13} /><circle cx={-122} cy={142} r={22} />
      <path d="M-176 40 Q-236 -30 -164 -84 Q-140 -158 -50 -136 Q40 -176 112 -128 Q208 -118 194 -34 Q230 50 140 86 Q70 138 -20 108 Q-130 130 -176 40 Z" strokeLinejoin="round" />
    </g>
    {kind === "mice" && <g>
      <g transform="translate(8 78) scale(0.56)"><Scale t={t} /></g>
      <g transform="translate(-90 78) scale(0.5)"><Mouse t={t} action="nibble" talk={0} /></g>
      <g transform="translate(108 78) scale(-0.5 0.5)"><Mouse t={t + 9} action="nibble" talk={0} /></g>
    </g>}
    {kind === "scale" && <g transform="translate(0 84) scale(0.62)"><Scale t={t} /></g>}
    {kind === "cow" && <g transform="translate(-14 84) scale(0.66)"><Cow t={t} action="idle" talk={0} /></g>}
    {kind === "bird" && <g transform={`translate(0 ${Math.sin(t / 7) * 5})`}>
      <path d="M4 -78 L-44 -2 M4 -78 L40 -2" stroke={OUT} strokeWidth={4} />
      <g transform="translate(0 -62) scale(0.72)"><Sparrow t={t} action="fly" talk={0} /></g>
      <g transform="translate(-12 92) scale(0.5)"><Cow t={t} action="idle" talk={0} /></g>
    </g>}
  </g>
);
