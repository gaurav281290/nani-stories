// Nani's Story Garden: thirty-fourth set (The Crow and the Fox). Original artwork.
// Same style as art2-33: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";

const Defs34: React.FC = () => (
  <defs>
    <radialGradient id="rt34" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fbe3b3" /><stop offset="1" stopColor="#e0aa5c" /></radialGradient>
    <linearGradient id="pl34" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f3f5" /><stop offset="1" stopColor="#adb5bd" /></linearGradient>
  </defs>
);

// ---------- a small roti, origin = centre, radius ~60 (no steam, fits a crow's beak at scale 0.45) ----------
export const MiniRoti: React.FC<{ t?: number; tilt?: number }> = ({ t = 0, tilt = 0 }) => (
  <g transform={`rotate(${tilt + Math.sin(t / 11) * 3})`}>
    <Defs34 />
    <ellipse rx={60} ry={52} fill="url(#rt34)" stroke={OUT} strokeWidth={5} />
    {[[-24, -18, 9], [18, -26, 7], [28, 6, 10], [-8, 10, 7], [-32, 18, 6], [8, 32, 9]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.75} fill="#a8642a" opacity={0.6} />)}
  </g>
);

// ---------- a steel plate with n rotis stacked (origin = bottom centre, ~300 wide) ----------
export const RotiPlate: React.FC<{ t: number; n: number }> = ({ t, n }) => (
  <g>
    <Defs34 />
    <ellipse cx={0} cy={4} rx={170} ry={16} fill="rgba(0,0,0,0.15)" />
    <ellipse cx={0} cy={-22} rx={170} ry={36} fill="url(#pl34)" stroke={OUT} strokeWidth={5} />
    <ellipse cx={0} cy={-28} rx={128} ry={22} fill="#dee2e6" />
    {[...Array(Math.min(n, 6))].map((_, i) => (
      <g key={i} transform={`translate(${(i % 2 ? 8 : -8)} ${-40 - i * 22 + Math.sin(t / 9 + i) * 1.5}) scale(1.9 0.55)`}><MiniRoti tilt={i * 17} /></g>
    ))}
  </g>
);
