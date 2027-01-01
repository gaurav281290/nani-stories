// Nani's Story Garden: character set for The Quails and the Net. Original artwork.
// Same style as art2-19: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Net } from "./art6";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

type Look = { body: string; dark: string; light: string; belly: string };
const LOOKS: Record<string, Look> = {
  king: { body: "#b9773f", dark: "#7a4a22", light: "#e3ad74", belly: "#fff0d6" },
  chinu: { body: "#7d8fb3", dark: "#4a5a7e", light: "#b4c2dd", belly: "#eef3ff" },
  minu: { body: "#d9826b", dark: "#9c4a38", light: "#f5b8a4", belly: "#fff0ea" },
  a: { body: "#a9825a", dark: "#6b4c2e", light: "#d6b48c", belly: "#fff4e0" },
  b: { body: "#c49a4e", dark: "#84612a", light: "#ecd08e", belly: "#fff8e1" },
  titar: { body: "#9a928a", dark: "#5f5852", light: "#d3cdc6", belly: "#f6efe4" }, // Titu the grey partridge (orange face, ep26)
};
const PLAIN = ["a", "b"];

// ---------- a quail (side view, round, ~190 tall at scale 1, origin = feet, faces right) ----------
// kind: king (Battu, red safa) | chinu (blue-grey) | minu (pink, bow) | a | b | titar (grey partridge, orange face)
// actions: idle walk peck happy sad scared think angry fly
export const Quail: React.FC<{ t: number; action: string; talk: number; kind?: string; seed?: number }> = ({ t, action, talk, kind, seed = 0 }) => {
  const k = kind && LOOKS[kind] ? kind : PLAIN[seed % 2];
  const L = LOOKS[k];
  const fly = action === "fly" || action === "jump";
  const peck = action === "peck", happy = action === "happy", sad = action === "sad", scared = action === "scared";
  const think = action === "think", angry = action === "angry", walk = action === "walk";
  const id = `ql${k}`;
  const bob = fly ? Math.sin(t / 4 + seed) * 6 : happy ? -Math.abs(Math.sin(t / 5 + seed)) * 18 : walk ? -Math.abs(Math.sin(t / 3.5)) * 6 : Math.sin(t / 12 + seed) * 2;
  const shake = scared ? Math.sin(t * 1.9 + seed) * 3 : angry ? Math.sin(t * 1.4 + seed) * 2.5 : 0;
  const flap = fly ? Math.sin(t / 2 + seed) * 48 : happy ? 20 + Math.sin(t / 2.5) * 24 : scared ? 14 + Math.sin(t / 1.8) * 18 : angry ? 30 : 0;
  const step = walk ? Math.sin(t / 3.5) * 18 : 0;
  const pk = peck ? Math.max(0, Math.sin(t / 3.5 + seed)) : 0;
  const hx = 34 + pk * 34, hy = -122 + pk * 66 + (sad ? 12 : 0);
  const rot = peck ? 34 * pk : sad ? 14 : scared ? -8 : think ? -10 : angry ? 6 : Math.sin(t / 18 + seed) * 4;
  const m = talk;
  return (
    <g transform={`translate(${shake} ${bob})`}>
      <defs>
        <radialGradient id={`${id}b`} cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor={L.light} /><stop offset="0.6" stopColor={L.body} /><stop offset="1" stopColor={L.dark} /></radialGradient>
      </defs>
      {!fly && <ellipse cx={4} cy={2} rx={58} ry={8} fill="rgba(0,0,0,0.15)" />}
      {/* legs */}
      {[[-12, step], [16, -step]].map(([x, s], i) => (
        <g key={i} transform={fly ? `translate(-10 -6) rotate(40 ${x} -26)` : `rotate(${s} ${x} -26)`}>
          <line x1={x} y1={-28} x2={x} y2={-5} stroke={OUT} strokeWidth={10} strokeLinecap="round" />
          <path d={`M${x - 9} -3 H${x + 17}`} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
          <line x1={x} y1={-28} x2={x} y2={-5} stroke="#ff922b" strokeWidth={5} strokeLinecap="round" />
          <path d={`M${x - 9} -3 H${x + 17}`} stroke="#ff922b" strokeWidth={4.5} strokeLinecap="round" />
        </g>
      ))}
      {/* far wing in flight */}
      {fly && <path d="M4 -86 Q-14 -160 -78 -166 Q-74 -110 -20 -78 Z" transform={`rotate(${flap * 0.8} -4 -80)`} fill={L.dark} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
      {/* short tail */}
      <path d="M-46 -78 L-86 -72 L-78 -58 L-84 -46 L-44 -46 Z" fill={L.dark} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {/* round body and cream belly */}
      <ellipse cx={0} cy={-68} rx={62} ry={50} fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4.5} />
      <path d="M58 -78 Q62 -26 6 -21 Q-24 -21 -34 -32 Q10 -34 26 -92 Q46 -98 58 -78 Z" fill={L.belly} />
      <path d="M34 -66 l7 7 l7 -7 M24 -48 l7 7 l7 -7 M42 -46 l6 6 l6 -6" stroke={L.body} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* head */}
      <g transform={`translate(${hx} ${hy}) rotate(${rot})`}>
        {/* bobbing plume */}
        {k !== "king" && (
          <g transform={`rotate(${Math.sin(t / 7 + seed) * 8} 2 -30)`}>
            <path d="M0 -30 Q-4 -58 20 -62" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M0 -30 Q-4 -58 20 -62" stroke={L.dark} strokeWidth={4} fill="none" strokeLinecap="round" />
            <ellipse cx={24} cy={-60} rx={13} ry={10} fill={L.dark} stroke={OUT} strokeWidth={3.5} />
          </g>
        )}
        <circle r={36} fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4.5} />
        {k === "titar" && <path d="M2 -30 Q34 -32 35 -2 Q34 22 10 30 Q-6 6 2 -30 Z" fill="#f08c3a" opacity={0.9} />}
        <path d="M-8 -28 Q-30 -10 -22 20" stroke={L.belly} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d="M6 32 Q24 32 32 14 Q18 8 4 16 Z" fill={L.belly} />
        {/* beak */}
        <path d={`M30 ${-6 - m * 5} L58 ${2 - m * 3} L31 6 Z`} fill="#ffa94d" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M31 6 L51 ${7 + m * 12} L27 ${13 + m * 8} Z`} fill="#e8590c" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        {/* eye */}
        <g transform={`translate(13 -7) scale(${scared ? 1.2 : 1} ${(scared ? 1.2 : 1) * blink(t, 3 + seed)})`}>
          <ellipse rx={11} ry={13} fill="white" stroke={OUT} strokeWidth={3} />
          <circle cx={3} cy={think ? -4 : sad ? 4 : 1} r={6.5} fill="#1b1b1b" />
          <circle cx={5} cy={-2} r={2.2} fill="white" />
        </g>
        <path d={angry ? "M0 -30 L28 -17" : sad || scared ? "M0 -20 L20 -29" : "M0 -23 Q12 -31 24 -23"} stroke={OUT} strokeWidth={angry ? 6 : 4} fill="none" strokeLinecap="round" />
        <circle cx={6} cy={15} r={7} fill="#f06595" opacity={angry ? 0.75 : 0.4} />
        {k === "king" && (
          <g>
            <path d="M-36 -14 Q-40 -56 2 -60 Q40 -56 34 -18 Q0 -34 -36 -14 Z" fill="#e03131" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-32 -26 Q0 -48 34 -28 M-24 -42 Q6 -56 28 -42" stroke="#a51111" strokeWidth={4} fill="none" />
            <path d="M18 -44 Q12 -78 30 -88 Q40 -66 26 -44 Z" fill="#ffd43b" stroke={OUT} strokeWidth={3} />
            <circle cx={22} cy={-40} r={7} fill="#ffd43b" stroke={OUT} strokeWidth={3} />
          </g>
        )}
        {k === "minu" && (
          <g transform="translate(-18 -30) rotate(-24)">
            <path d="M0 0 L-20 -13 V13 Z M0 0 L20 -13 V13 Z" fill="#ff4d8d" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
            <circle r={6} fill="#ffd43b" stroke={OUT} strokeWidth={2.5} />
          </g>
        )}
      </g>
      {/* near wing */}
      <g transform={`rotate(${flap} -2 -84)`}>
        {fly ? (
          <g><path d="M6 -84 Q-16 -170 -96 -174 Q-90 -108 -26 -72 Z" fill={L.light} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-28 -112 L-66 -150 M-14 -104 L-42 -146" stroke={L.dark} strokeWidth={4} strokeLinecap="round" /></g>
        ) : (
          <g><path d="M8 -88 Q-30 -100 -50 -70 Q-58 -50 -66 -44 Q-26 -30 -2 -52 Q14 -70 8 -88 Z" fill={L.body} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {[[-10, -76], [-28, -74], [-18, -60], [-38, -56]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={5} ry={3.5} fill={L.belly} />)}</g>
        )}
      </g>
      {scared && <path d="M84 -168 q-9 16 0 22 q9 -6 0 -22" fill="#74c0fc" stroke={OUT} strokeWidth={2} />}
      {angry && [0, 1].map((i) => {
        const r = (t * 0.9 + i * 15) % 30;
        return <circle key={i} cx={-6 - i * 22} cy={-176 - r} r={7 + r * 0.25} fill="white" stroke={OUT} strokeWidth={2.5} opacity={1 - r / 30} />;
      })}
    </g>
  );
};

// ---------- the quails flying together; action "carry" = with the net, "free" = without (origin = net top centre) ----------
export const QuailFlock: React.FC<{ t: number; action: string }> = ({ t, action }) => (
  <g transform={`translate(0 ${Math.sin(t / 9) * 8})`}>
    {action !== "free" && <Net kind="hang" t={t} />}
    {["chinu", "a", "king", "b", "minu"].map((k, i) => (
      <g key={k} transform={`translate(${-340 + i * 170} ${64 + (i % 2) * 14}) scale(0.92)`}><Quail t={t + i * 7} action="fly" talk={0} kind={k} seed={i} /></g>
    ))}
  </g>
);

// ---------- a thorn bush with the net caught on it (origin = bottom centre); bare = no net ----------
export const NetBush: React.FC<{ t: number; bare?: boolean }> = ({ t, bare }) => (
  <g transform={`rotate(${Math.sin(t / 30)})`}>
    <ellipse cx={0} cy={0} rx={190} ry={14} fill="rgba(0,0,0,0.15)" />
    <path d="M-170 0 Q-210 -90 -130 -120 Q-120 -200 -30 -190 Q40 -240 100 -180 Q180 -170 160 -95 Q210 -50 170 0 Z" fill="#2f9e44" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-120 -20 Q-140 -90 -80 -110 Q-60 -170 10 -160 Q90 -170 100 -110 Q150 -70 120 -20 Z" fill="#51cf66" opacity={0.7} />
    <path d="M-90 -10 Q-60 -80 -96 -130 M0 -6 Q-14 -90 14 -170 M86 -10 Q60 -80 110 -130" stroke="#6b4c2e" strokeWidth={8} fill="none" strokeLinecap="round" />
    {[[-160, -70, -60], [-126, -124, -40], [-60, -186, -15], [40, -204, 10], [120, -168, 35], [168, -90, 60], [-78, -70, 20], [6, -110, -30], [84, -70, 25]].map(([x, y, r], i) => (
      <path key={i} d="M-8 6 L0 -24 L8 6 Z" transform={`translate(${x} ${y}) rotate(${r})`} fill="#d8b98a" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    ))}
    {!bare && <g transform="translate(0 -28) scale(0.78 0.98)"><Net kind="over" /></g>}
  </g>
);

// ---------- squabble scribble above two quarrelling friends (origin = centre) ----------
export const Squabble: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t / 3) * 6}) scale(${1 + Math.sin(t / 4) * 0.06})`}>
    <path d="M-86 6 Q-104 -46 -52 -50 Q-30 -88 14 -64 Q66 -84 74 -34 Q112 -4 70 28 Q46 66 4 46 Q-46 66 -58 34 Q-84 32 -86 6 Z" fill="#fff" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-52 2 q14 -34 28 -4 q14 32 26 -2 q12 -34 26 -2 q12 28 26 -4" stroke="#e03131" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[[-116, -50, -40], [112, -52, 40], [0, -104, 0]].map(([x, y, r], i) => <path key={i} d="M0 14 L-10 -4 L4 -4 L-4 -22" transform={`translate(${x} ${y}) rotate(${r})`} stroke="#f08c00" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  </g>
);

// ---------- one / many badge for the Short (origin = centre) ----------
export const CountBadge: React.FC<{ t: number; many?: boolean }> = ({ t, many }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={many ? "#fff9db" : "#e6fcf5"} stroke={many ? "#f08c00" : "#0ca678"} strokeWidth={14} />
    {(many ? [[0, -62], [-56, -26], [56, -26], [0, 0], [-40, 46], [40, 46]] : [[0, 0]]).map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={many ? 23 : 46} fill={many ? ["#f03e3e", "#4c6ef5", "#40c057", "#fab005", "#e64980", "#7950f2"][i] : "#20c997"} stroke={OUT} strokeWidth={6} />
    ))}
  </g>
);

// ---------- a row of happy quails (origin = ground centre) ----------
export const QuailRow: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {["a", "minu", "chinu", "b"].map((k, i) => <g key={k} transform={`translate(${[-250, -95, 95, 250][i]} -95) scale(0.85)`}><Quail t={t + i * 9} action="idle" talk={0} kind={k} seed={i} /></g>)}
    {["chinu", "king", "minu"].map((k, i) => <g key={`f${k}`} transform={`translate(${[-190, 0, 190][i]} 20) scale(1.05)`}><Quail t={t + i * 13} action="happy" talk={0} kind={k} seed={i} /></g>)}
  </g>
);
