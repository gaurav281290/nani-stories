// Nani's Story Garden: thirty-first set (The Fox and the Grapes). Original artwork.
// Same style as art2-30: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
export const FOX_ORANGE = "#e8701e";

const Defs31: React.FC = () => (
  <defs>
    <radialGradient id="grape31" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#b197fc" /><stop offset="1" stopColor="#5f3dc4" /></radialGradient>
    <linearGradient id="post31" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9743f" /><stop offset="0.5" stopColor="#c99258" /><stop offset="1" stopColor="#7d5228" /></linearGradient>
    <radialGradient id="leaf31" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#8ce99a" /><stop offset="1" stopColor="#2f9e44" /></radialGradient>
  </defs>
);

// ---------- one bunch of purple grapes (origin = top of the stem; ~150 tall, hangs down) ----------
export const GrapeBunch: React.FC<{ t: number; seed?: number }> = ({ t, seed = 0 }) => {
  const rows = [4, 4, 3, 2, 1];
  const out: React.ReactNode[] = [];
  rows.forEach((per, r) => {
    for (let c = 0; c < per; c++) {
      const x = (c - (per - 1) / 2) * 26;
      const y = 30 + r * 23;
      out.push(<g key={`${r}-${c}`}><circle cx={x} cy={y} r={15} fill="url(#grape31)" stroke={OUT} strokeWidth={3} /><circle cx={x - 5} cy={y - 5} r={4} fill="#fff" opacity={0.55} /></g>);
    }
  });
  return (
    <g transform={`rotate(${Math.sin(t / 16 + seed * 1.3) * 4})`}>
      <Defs31 />
      <path d="M0 0 L0 22" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      <path d="M0 0 L0 22" stroke="#6b8e23" strokeWidth={3} strokeLinecap="round" />
      <path d="M2 8 Q30 -4 40 14 Q22 26 2 8 Z" fill="url(#leaf31)" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
      {out}
    </g>
  );
};

const Leaf: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0 C-30 -10 -44 -40 -26 -58 C-14 -44 -4 -60 0 -70 C4 -60 14 -44 26 -58 C44 -40 30 -10 0 0 Z" fill="url(#leaf31)" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
    <path d="M0 -4 L0 -54 M0 -26 L-16 -40 M0 -26 L16 -40" stroke="#2b8a3e" strokeWidth={2.5} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- a tall grape vine on a wooden frame (origin = ground, middle; ~560 wide, ~720 tall) ----------
// n = how many grape bunches hang from the top beam (0-5), high up out of reach
export const GrapeVine: React.FC<{ t: number; n?: number }> = ({ t, n = 4 }) => {
  const slots = [-170, 170, -60, 60, 0];
  const k = Math.max(0, Math.min(5, Math.round(n)));
  return (
    <g>
      <Defs31 />
      <ellipse cy={6} rx={300} ry={14} fill="rgba(0,0,0,0.13)" />
      {[-240, 240].map((x) => <rect key={x} x={x - 16} y={-700} width={32} height={704} rx={8} fill="url(#post31)" stroke={OUT} strokeWidth={5} />)}
      <rect x={-290} y={-724} width={580} height={34} rx={12} fill="url(#post31)" stroke={OUT} strokeWidth={5} />
      {/* twisting vine up the left post and along the beam */}
      <path d="M-240 0 C-200 -120 -280 -240 -232 -360 C-190 -470 -280 -580 -230 -700" stroke={OUT} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-240 0 C-200 -120 -280 -240 -232 -360 C-190 -470 -280 -580 -230 -700" stroke="#8d6e3f" strokeWidth={8} fill="none" strokeLinecap="round" />
      {[[-232, -180, -30], [-250, -330, 25], [-216, -480, -40], [-262, -600, 30]].map(([x, y, r], i) => <Leaf key={`p${i}`} x={x} y={y} r={r} s={0.8} />)}
      {/* grapes hang under the beam */}
      {slots.slice(0, k).map((x, i) => (
        <g key={`g${i}`} transform={`translate(${x} -692) scale(${i === 4 ? 0.9 : 1})`}><GrapeBunch t={t} seed={i} /></g>
      ))}
      {/* leaves along the top */}
      {[...Array(11)].map((_, i) => <Leaf key={`l${i}`} x={-270 + i * 54} y={-700 + (i % 2) * 14} r={(i % 2 ? 18 : -18) + Math.sin(t / 18 + i) * 4} s={i % 3 === 0 ? 1.05 : 0.9} />)}
    </g>
  );
};

// ---------- a little thought cloud with grapes in it (~260 wide; origin = centre) ----------
export const GrapeWish: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(0 ${Math.sin(t / 10) * 6})`}>
    <Defs31 />
    {[[-110, 120, 14], [-80, 90, 20]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff" stroke={OUT} strokeWidth={4} />)}
    <path d="M-110 40 C-150 10 -120 -60 -70 -50 C-60 -100 20 -110 40 -70 C90 -100 150 -50 120 0 C160 30 120 90 70 70 C40 100 -40 100 -60 70 C-110 90 -140 70 -110 40 Z" fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <g transform="translate(0 -60) scale(0.9)"><GrapeBunch t={t} /></g>
  </g>
);
