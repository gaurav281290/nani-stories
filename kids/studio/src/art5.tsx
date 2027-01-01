// Nani's Story Garden: fifth character set (The Blue Jackal). Original artwork.
// Same style as art2-4: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

const hex = (c: string) => {
  const n = parseInt(c.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (c: string, d: string, f: number) => {
  const a = hex(c), b = hex(d);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * f).toString(16).padStart(2, "0")).join("");
};

export const JACKAL_TAN = "#c98f4e";
export const JACKAL_BLUE = "#3b5bdb";

const Crown: React.FC = () => (
  <g>
    <path d="M-30 0 L-34 -36 L-16 -16 L0 -44 L16 -16 L34 -36 L30 0 Z" fill="#ffd43b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-31} y={-6} width={62} height={10} rx={4} fill="#fab005" stroke={OUT} strokeWidth={3} />
    <circle cx={0} cy={-22} r={5} fill="#f03e3e" stroke={OUT} strokeWidth={2} />
    <circle cx={-34} cy={-38} r={4} fill="#ffe066" stroke={OUT} strokeWidth={2} />
    <circle cx={34} cy={-38} r={4} fill="#ffe066" stroke={OUT} strokeWidth={2} />
  </g>
);

// ---------- Chandu the jackal (side view on four paws, ~250 tall at scale 1, origin = feet, faces right) ----------
// tint: fur colour (tan normally, indigo once he falls in the dyer's tub). crown: wears a king's crown.
export const Jackal: React.FC<{ t: number; action: string; talk: number; tint?: string; crown?: boolean; seed?: number; beat?: number }> = ({ t, action, talk, tint = JACKAL_TAN, crown, seed = 0, beat = 999 }) => {
  const walk = action === "walk";
  const run = action === "run";
  const sad = action === "sad";
  const scared = action === "scared";
  const drum = action === "drum"; // plays a drum with the near front paw; beat = frames since the nearest hit
  const paw = drum ? -126 + 26 * (beat < 0 ? Math.exp(beat / 2.5) : Math.exp(-beat / 5)) : 0;
  const happy = action === "happy" || action === "laugh" || drum;
  const proud = action === "proud" || action === "king";
  const howl = action === "howl";
  const think = action === "think";
  const jump = action === "jump";
  const angry = action === "angry";
  const id = `jk${tint.replace("#", "")}${seed}`;
  const dark = mix(tint, "#2b1a0e", 0.35), light = mix(tint, "#ffffff", 0.55);
  const step = run ? Math.sin(t / 2.2) * 26 : walk ? Math.sin(t / 4) * 14 : jump ? 30 : 0;
  const bob = jump ? -16 : run ? -Math.abs(Math.sin(t / 2.2)) * 16 : walk ? -Math.abs(Math.sin(t / 4)) * 5 : drum ? 0 : happy ? -Math.abs(Math.sin(t / 6)) * 10 : Math.sin(t / 14) * 2;
  const shake = scared ? Math.sin(t * 1.7) * 3 : 0;
  const tail = Math.sin(t / (happy ? 4 : 13)) * (happy ? 16 : 7) + (sad || scared ? 35 : 0) + (proud ? -10 : 0);
  const bodyTilt = howl ? -16 : run ? 4 : 0;
  const headRot = howl ? -58 : sad ? 22 : proud ? -14 : scared ? 6 : think ? -6 : Math.sin(t / 25) * 3;
  const m = Math.max(talk, howl ? 0.75 + 0.2 * Math.sin(t / 3) : action === "laugh" ? 0.5 + 0.4 * Math.sin(t / 3) : 0);
  const earBack = run || scared || sad ? 30 : 0;
  return (
    <g transform={`translate(${shake} ${bob})`}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={mix(tint, "#ffffff", 0.15)} /><stop offset="1" stopColor={dark} /></linearGradient>
        <radialGradient id={`${id}h`} cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor={mix(tint, "#ffffff", 0.25)} /><stop offset="1" stopColor={tint} /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={110} ry={11} fill="rgba(0,0,0,0.15)" />
      <g transform={`rotate(${bodyTilt} -70 -20)`}>
        {/* bushy tail */}
        <g transform={`rotate(${tail} -85 -120)`}>
          <path d="M-85 -120 C-140 -130 -175 -100 -170 -60 C-150 -80 -120 -90 -85 -100 Z" fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-170 -60 C-172 -76 -165 -88 -152 -92 C-158 -80 -160 -70 -170 -60 Z" fill={light} stroke={OUT} strokeWidth={3} />
        </g>
        {/* far legs */}
        {[[-60, -step], [55, step]].map(([x, s], i) => (
          <g key={i} transform={`rotate(${s} ${x} -90)`}>
            <path d={`M${x - 11} -100 L${x - 9} -6 L${x + 11} -6 L${x + 13} -100 Z`} fill={dark} stroke={OUT} strokeWidth={4} />
            <ellipse cx={x + 4} cy={-6} rx={16} ry={8} fill={dark} stroke={OUT} strokeWidth={4} />
          </g>
        ))}
        {/* body */}
        <ellipse cx={0} cy={-118} rx={98} ry={46} fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} />
        <ellipse cx={14} cy={-94} rx={64} ry={16} fill={light} opacity={0.75} />
        {/* near legs */}
        {[[-38, step], [76, -step]].map(([x, s], i) => (
          <g key={i} transform={`rotate(${drum && i === 1 ? paw : s} ${x} -95)`}>
            <path d={`M${x - 13} -104 L${x - 10} -5 L${x + 12} -5 L${x + 15} -104 Z`} fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} />
            <ellipse cx={x + 6} cy={-5} rx={18} ry={9} fill={light} stroke={OUT} strokeWidth={4} />
          </g>
        ))}
        {/* neck */}
        <path d="M60 -150 Q90 -190 110 -175 L120 -120 Q90 -100 70 -110 Z" fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M92 -150 Q112 -140 112 -122 Q96 -112 86 -122 Z" fill={light} />
        {/* head */}
        <g transform={`translate(110 -182) rotate(${headRot})`}>
          {/* ears */}
          <g transform={`rotate(${-earBack} -16 -26)`}>
            <path d="M-30 -18 L-30 -80 L-2 -32 Z" fill={dark} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>
          <g transform={`rotate(${-earBack} 4 -30)`}>
            <path d="M-8 -26 L4 -88 L26 -26 Z" fill={`url(#${id}h)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M0 -32 L6 -72 L18 -32 Z" fill="#f3b6a4" />
          </g>
          {/* skull + snout */}
          <ellipse cx={0} cy={0} rx={40} ry={36} fill={`url(#${id}h)`} stroke={OUT} strokeWidth={4} />
          <path d="M18 -16 Q66 -12 82 4 Q86 14 74 18 L30 22 Q14 16 18 -16 Z" fill={`url(#${id}h)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-30 18 Q0 34 34 20 Q22 34 -6 34 Q-24 30 -30 18 Z" fill={light} />
          <ellipse cx={82} cy={6} rx={10} ry={8} fill="#1b1b1b" />
          <circle cx={84} cy={3} r={2.5} fill="white" />
          {/* mouth */}
          {m > 0.05 ? (
            <g>
              <path d={`M30 20 L76 18 Q70 ${20 + m * 26} 34 ${22 + m * 20} Z`} fill="#7a2626" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
              {m > 0.35 && <ellipse cx={50} cy={24 + m * 14} rx={10} ry={4} fill="#e8838a" />}
              <path d="M66 19 l3 7 l3 -7" fill="white" />
            </g>
          ) : (
            <path d={sad || scared ? "M34 24 Q52 18 70 22" : "M34 20 Q54 30 72 20"} stroke="#5c2e0e" strokeWidth={4} fill="none" strokeLinecap="round" />
          )}
          {/* eye */}
          <g transform={`translate(18 -10) scale(${scared ? 1.25 : 1} ${(scared ? 1.25 : 1) * (proud ? 0.55 : howl ? 0.2 : blink(t, 5 + seed))})`}>
            <ellipse rx={9} ry={11} fill="white" stroke={OUT} strokeWidth={2.5} />
            <circle cx={scared ? 0 : 3} cy={think ? -4 : sad ? 3 : 1} r={5.5} fill="#1b1b1b" />
            <circle cx={5} cy={-3} r={2} fill="white" />
          </g>
          <path d={angry ? "M4 -30 L30 -20" : sad || scared ? "M6 -22 L30 -30" : think ? "M4 -28 L30 -30" : "M4 -26 Q18 -34 30 -26"}
            stroke={mix(tint, "#1b1b1b", 0.6)} strokeWidth={4.5} fill="none" strokeLinecap="round" />
          <circle cx={4} cy={14} r={7} fill="#f08c8c" opacity={0.35} />
          {crown && <g transform="translate(-6 -38) rotate(-8) scale(0.85)"><Crown /></g>}
        </g>
      </g>
      {howl && (
        <g stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.85} fill="none">
          {[0, 1, 2].map((i) => {
            const r = 20 + ((t * 3 + i * 25) % 75);
            return <path key={i} d={`M${170 + r * 0.6} ${-300 - r} q${24} ${-6} ${34} ${18}`} opacity={1 - r / 95} />;
          })}
        </g>
      )}
    </g>
  );
};

// ---------- the dyer's tub (clay nand with dye), ~150 tall at scale 1, origin = bottom centre ----------
export const Vat: React.FC<{ t: number; color?: string }> = ({ t, color = JACKAL_BLUE }) => {
  const id = `vat${color.replace("#", "")}`;
  const ripple = Math.sin(t / 8) * 4;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a0522d" /><stop offset="0.45" stopColor="#d9885a" /><stop offset="1" stopColor="#8b4513" /></linearGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={120} ry={12} fill="rgba(0,0,0,0.15)" />
      <path d="M-120 -130 Q-110 -10 -70 0 L70 0 Q110 -10 120 -130 Z" fill={`url(#${id}c)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-104 -70 Q0 -56 104 -70" stroke="#7a3b18" strokeWidth={4} fill="none" opacity={0.6} />
      <ellipse cx={0} cy={-130} rx={124} ry={26} fill="#b5653a" stroke={OUT} strokeWidth={5} />
      <ellipse cx={0} cy={-128} rx={106} ry={17} fill={color} stroke={OUT} strokeWidth={2.5} />
      <ellipse cx={-30 + ripple} cy={-131} rx={34} ry={5} fill="white" opacity={0.35} />
      {/* drips of dye */}
      {[-80, 50].map((x, i) => (
        <path key={i} d={`M${x} -120 q-6 22 0 30 q6 -8 0 -30`} fill={color} stroke={OUT} strokeWidth={2} />
      ))}
    </g>
  );
};
