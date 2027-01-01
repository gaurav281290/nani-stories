// Nani's Story Garden: thirty-second character set (The Greedy Dog). Original artwork.
// Same style as art2-31: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Dog } from "./art7";
import { Bone } from "./art25";

const OUT = "#3b2414";
export const BHOLU_COLLAR = "#e03131";

const Defs32: React.FC = () => (
  <defs>
    <linearGradient id="lg32" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98a4b" /><stop offset="1" stopColor="#7a4a22" /></linearGradient>
    <linearGradient id="bw32" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff8787" /><stop offset="1" stopColor="#c92a2a" /></linearGradient>
  </defs>
);

// ---------- a log bridge over the river (origin = middle of the top surface; ~1500 wide at scale 1) ----------
// Put a dog on it with y = the bridge y (its feet stand on the top surface).
export const LogBridge: React.FC<{ t: number; len?: number }> = ({ t, len = 1500 }) => {
  const h = len / 2;
  return (
    <g>
      <Defs32 />
      {[-h * 0.55, h * 0.1, h * 0.75].map((x, i) => (
        <g key={i}>
          <rect x={x - 14} y={10} width={28} height={190} rx={8} fill="#8a5a2b" stroke={OUT} strokeWidth={4} />
          <path d={`M${x - 34} ${200 + Math.sin(t / 8 + i) * 3} q34 -12 68 0`} stroke="rgba(255,255,255,0.6)" strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <rect x={-h} y={0} width={len} height={46} rx={23} fill="url(#lg32)" stroke={OUT} strokeWidth={5} />
      {[...Array(Math.floor(len / 180))].map((_, i) => (
        <path key={i} d={`M${-h + 70 + i * 180} 14 q40 -6 80 0`} stroke="#5c3a17" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      ))}
      <ellipse cx={-h + 8} cy={23} rx={14} ry={21} fill="#e9c08a" stroke={OUT} strokeWidth={4} />
      <ellipse cx={-h + 8} cy={23} rx={6} ry={10} fill="none" stroke="#a8743f" strokeWidth={3} />
    </g>
  );
};

// ---------- the dog's reflection in the water (origin = water line under the dog; drawn upside down) ----------
// kind: "bone" (the reflection holds a bone), "none" (no bone). "wobble": the water shakes after the bark (from `at`).
export const DogReflect: React.FC<{ t: number; bone: boolean; wobble: number; talk?: number; action?: string }> = ({ t, bone, wobble, talk = 0, action = "idle" }) => {
  const w = Math.sin(t / 3) * (0.02 + wobble * 0.12);
  return (
    <g opacity={0.72 - wobble * 0.3}>
      <g transform={`scale(${1 + w} ${-0.72 + w * 0.5}) skewX(${Math.sin(t / 5) * (2 + wobble * 10)})`}>
        <Dog t={t} action={action} talk={talk} bone={bone} collar={BHOLU_COLLAR} held={<Bone t={t} />} />
      </g>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M${-120 + i * 30} ${40 + i * 50} q${60 + i * 20} -14 ${140 - i * 10} 0`} stroke="rgba(255,255,255,0.7)" strokeWidth={5} fill="none" strokeLinecap="round"
          transform={`translate(${Math.sin(t / 7 + i) * 12} 0)`} />
      ))}
      {wobble > 0.01 && [1, 2, 3].map((k) => (
        <ellipse key={k} cx={20} cy={30} rx={60 * k * (0.5 + wobble)} ry={14 * k * (0.5 + wobble)} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.max(0, 1 - wobble * 0.7 - k * 0.15)} />
      ))}
    </g>
  );
};

// ---------- thought cloud with two bones ("I want both!") ----------
export const BoneWish: React.FC<{ t: number; n?: number }> = ({ t, n = 2 }) => (
  <g transform={`translate(0 ${Math.sin(t / 10) * 6})`}>
    {[[-110, 120, 14], [-80, 90, 20]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke={OUT} strokeWidth={4} />)}
    <path d="M-110 40 C-150 10 -120 -60 -70 -50 C-60 -100 20 -110 40 -70 C90 -100 150 -50 120 0 C160 30 120 90 70 70 C40 100 -40 100 -60 70 C-110 90 -140 70 -110 40 Z" fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[...Array(n)].map((_, i) => (
      <g key={i} transform={`translate(${n === 1 ? 0 : -40 + i * 80} ${-14 + i * 20}) rotate(${i ? 20 : -20}) scale(0.5)`}><Bone t={t} /></g>
    ))}
  </g>
);

// ---------- Bholu's red bowl with n bones in it (origin = bottom middle; ~300 wide) ----------
export const BoneBowl: React.FC<{ t: number; n: number }> = ({ t, n }) => (
  <g>
    <Defs32 />
    <ellipse cx={0} cy={4} rx={160} ry={14} fill="rgba(0,0,0,0.15)" />
    {[...Array(Math.min(n, 6))].map((_, i) => {
      const x = [-90, -30, 30, 90, -60, 60][i], y = [-124, -134, -134, -124, -170, -170][i], r = [-70, -82, 82, 70, 0, 0][i];
      return <g key={i} transform={`translate(${x} ${y + Math.sin(t / 9 + i) * 2}) rotate(${r}) scale(0.62)`}><Bone t={0} /></g>;
    })}
    <path d="M-150 -80 L150 -80 L118 0 L-118 0 Z" fill="url(#bw32)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-160} y={-96} width={320} height={22} rx={11} fill="#ff6b6b" stroke={OUT} strokeWidth={5} />
    <g fill="#fff5f5" opacity={0.9}><ellipse cx={0} cy={-34} rx={18} ry={14} />{[-22, -8, 8, 22].map((x, i) => <circle key={i} cx={x} cy={i % 3 ? -62 : -54} r={7} />)}</g>
  </g>
);
