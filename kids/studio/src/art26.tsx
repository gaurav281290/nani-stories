// Nani's Story Garden: twenty-sixth set (The Partridge, the Monkey and the Elephant). Original artwork.
// Same style as art2-25: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";

const Defs26: React.FC = () => (
  <defs>
    <radialGradient id="lf26" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#8ce99a" /><stop offset="1" stopColor="#2b8a3e" /></radialGradient>
    <linearGradient id="st26" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b9814a" /><stop offset="1" stopColor="#85542a" /></linearGradient>
    <radialGradient id="sd26" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#e6a35c" /><stop offset="1" stopColor="#8a4f1c" /></radialGradient>
  </defs>
);

const leaf = (x: number, y: number, r: number, rot: number, key: string | number) => (
  <path key={key} d={`M0 0 Q${r * 0.55} ${-r * 0.55} 0 ${-r} Q${-r * 0.55} ${-r * 0.55} 0 0 Z`} transform={`translate(${x} ${y}) rotate(${rot})`} fill="url(#lf26)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
);

// ---------- a banyan seed (centre, ~50 wide at scale 1) ----------
export const Seed: React.FC<{ t?: number }> = ({ t = 0 }) => (
  <g transform={`rotate(${Math.sin(t / 10) * 6})`}>
    <Defs26 />
    <ellipse rx={26} ry={19} fill="url(#sd26)" stroke={OUT} strokeWidth={4.5} />
    <path d="M-12 -6 Q-2 -12 8 -8" stroke="#f5c38a" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- a banyan growing up (origin = ground, middle) ----------
// kind: seed (a seed in a soil mound, ~70 tall) | sprout (two leaves, ~120) | small (a little plant, ~220) | bush (a round young banyan, ~330)
export const Sapling: React.FC<{ t: number; kind?: string }> = ({ t, kind = "small" }) => {
  const sw = Math.sin(t / 18) * 4;
  const mound = <path d="M-90 4 Q-60 -40 0 -42 Q60 -40 90 4 Z" fill="#a0693a" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />;
  return (
    <g>
      <Defs26 />
      <ellipse cx={0} cy={4} rx={kind === "bush" ? 190 : 110} ry={12} fill="rgba(0,0,0,0.15)" />
      {kind === "seed" && <g>{mound}<g transform="translate(0 -44)"><Seed t={t} /></g></g>}
      {kind === "sprout" && (
        <g>
          {mound}
          <g transform={`rotate(${sw} 0 -40)`}>
            <path d="M0 -40 Q4 -80 0 -110" stroke={OUT} strokeWidth={11} fill="none" strokeLinecap="round" />
            <path d="M0 -40 Q4 -80 0 -110" stroke="#69db7c" strokeWidth={6} fill="none" strokeLinecap="round" />
            {leaf(0, -108, 56, -60, "l")}{leaf(0, -108, 56, 60, "r")}
          </g>
        </g>
      )}
      {kind === "small" && (
        <g>
          {mound}
          <g transform={`rotate(${sw} 0 -40)`}>
            <path d="M0 -38 Q-8 -120 4 -210" stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" />
            <path d="M0 -38 Q-8 -120 4 -210" stroke="#a8733f" strokeWidth={9} fill="none" strokeLinecap="round" />
            {[[-4, -90, 62, -70], [-4, -120, 62, 70], [0, -160, 66, -55], [0, -168, 66, 60], [4, -206, 70, 0]].map(([x, y, r, a], i) => leaf(x, y, r, a, i))}
          </g>
        </g>
      )}
      {kind === "bush" && (
        <g transform={`rotate(${sw * 0.4} 0 0)`}>
          <path d="M-26 4 Q-18 -60 -24 -130 H26 Q18 -60 26 4 Z" fill="url(#st26)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          {[[-110, -170, 80], [0, -240, 100], [110, -170, 80], [-60, -130, 70], [60, -130, 70]].map(([x, y, r], i) => <circle key={`o${i}`} cx={x} cy={y} r={r + 6} fill={OUT} />)}
          {[[-110, -170, 80], [0, -240, 100], [110, -170, 80], [-60, -130, 70], [60, -130, 70]].map(([x, y, r], i) => <circle key={`f${i}`} cx={x} cy={y} r={r} fill="url(#lf26)" />)}
          {[[-120, -190], [-20, -280], [70, -230], [120, -150], [-70, -130], [20, -170]].map(([x, y], i) => <path key={i} d="M-16 0 Q0 -16 16 0 Q0 16 -16 0 Z" transform={`translate(${x} ${y}) rotate(${i * 47})`} fill={i % 2 ? "#8ce99a" : "#2f9e44"} opacity={0.85} />)}
        </g>
      )}
    </g>
  );
};

// ---------- a big round number badge, 1 to 9 (centre, ~200 wide) ----------
const STEP = ["#ff6b6b", "#ff922b", "#fcc419", "#51cf66", "#339af0", "#845ef7", "#f06595", "#20c997", "#e8590c"];
export const StepBadge: React.FC<{ t: number; n?: number }> = ({ t, n = 1 }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.05})`}>
    <circle r={100} fill="#fff" stroke={STEP[(n - 1) % 9]} strokeWidth={16} />
    <text y={46} textAnchor="middle" fontFamily="'Baloo 2', sans-serif" fontWeight={800} fontSize={150} fill={STEP[(n - 1) % 9]} stroke={OUT} strokeWidth={4}>{n}</text>
    {[[-96, -78], [98, -70]].map(([x, y], i) => (
      <path key={i} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" transform={`translate(${x} ${y}) scale(${0.9 + 0.3 * Math.sin(t / 5 + i * 2)})`} fill="#fab005" />
    ))}
  </g>
);
