// Nani's Story Garden: story 16, The Lion Who Was Brought to Life. Original artwork.
// Same style as art2: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Lion } from "./art3";

const OUT = "#3b2414";

// ---------- stone statue of a lion (origin = plinth's foot, faces right). kind: broken | stone | colour | plinth (empty) ----------
export const StoneLion: React.FC<{ kind?: string }> = ({ kind = "stone" }) => {
  const broken = kind === "broken";
  return (
    <g>
      <defs><filter id="stone16" colorInterpolationFilters="sRGB"><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncR type="linear" slope="0.82" intercept="0.1" /><feFuncG type="linear" slope="0.84" intercept="0.12" /><feFuncB type="linear" slope="0.88" intercept="0.15" /></feComponentTransfer></filter></defs>
      <ellipse cx={10} cy={4} rx={230} ry={18} fill="rgba(0,0,0,0.16)" />
      <path d="M-190 -46 H210 L226 0 H-206 Z" fill="#adb5bd" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-178 -46 H198 L190 -62 H-170 Z" fill="#ced4da" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {kind !== "plinth" && <g transform={`translate(0 -60) rotate(${broken ? -5 : 0})`}>
        <g filter={kind === "colour" ? undefined : "url(#stone16)"}><Lion t={50} action="idle" talk={0} /></g>
        {broken && <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-70 -198 l22 26 l-16 22 l28 30 l-10 24 M40 -204 l-14 28 l22 18 l-12 30 M62 -250 l18 22 l-10 20 l14 18 M222 -190 l-18 14 l8 18" stroke="#343a40" strokeWidth={7} />
          <path d="M-110 -188 q20 -22 46 -14 q22 -14 40 4 q-20 22 -44 14 q-24 12 -42 -4 Z M100 -292 q20 -20 44 -10 q26 -10 38 8 q-20 18 -42 10 q-24 8 -40 -8 Z" fill="#69b33f" stroke={OUT} strokeWidth={3.5} />
        </g>}
      </g>}
      {broken && [[-250, -4, 34], [-200, 6, 22], [262, 2, 38], [214, 10, 20], [310, 8, 18]].map(([x, y, r], i) => (
        <path key={i} d={`M${x - r} ${y} L${x - r * 0.7} ${y - r} L${x + r * 0.2} ${y - r * 1.3} L${x + r} ${y - r * 0.6} L${x + r * 0.9} ${y} Z`} fill={i % 2 ? "#ced4da" : "#adb5bd"} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      ))}
    </g>
  );
};

const star = (r: number) => [...Array(8)].map((_, i) => { const a = (i * Math.PI) / 4, q = i % 2 ? r * 0.38 : r; return `${i ? "L" : "M"}${(Math.sin(a) * q).toFixed(1)} ${(-Math.cos(a) * q).toFixed(1)}`; }).join(" ") + " Z";

// ---------- soft magic sparkles around something (origin = centre) ----------
export const Sparkles: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[...Array(16)].map((_, i) => {
      const q = ((t + i * 11) % 60) / 60, a = i * 2.4, r = 90 + q * 190;
      return <path key={i} d={star(16 + (i % 3) * 9)} transform={`translate(${Math.cos(a) * r * 1.2} ${Math.sin(a) * r * 0.8}) rotate(${t * 2 + i * 20})`}
        fill={["#ffd43b", "#f783ac", "#74c0fc", "#ffffff"][i % 4]} stroke={OUT} strokeWidth={3} strokeLinejoin="round" opacity={Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// ---------- asleep / awake badge for the Short (origin = centre) ----------
export const SleepBadge: React.FC<{ t: number; awake?: boolean }> = ({ t, awake }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={awake ? "#fff3bf" : "#364fc7"} stroke={awake ? "#f59f00" : "#1c2d7a"} strokeWidth={14} />
    {[-42, 42].map((x) => awake
      ? <g key={x} transform={`translate(${x} -14)`}><ellipse rx={28} ry={34} fill="white" stroke={OUT} strokeWidth={6} /><circle cx={4} cy={4} r={15} fill={OUT} /><circle cx={9} cy={-4} r={5} fill="white" /></g>
      : <path key={x} d={`M${x - 28} -12 Q${x} 18 ${x + 28} -12`} stroke="white" strokeWidth={10} fill="none" strokeLinecap="round" />)}
    <path d={awake ? "M-34 44 Q0 82 34 44" : "M-16 52 Q0 60 16 52"} stroke={awake ? OUT : "white"} strokeWidth={9} fill="none" strokeLinecap="round" />
    {!awake && [[56, -58, 1], [84, -92, 1.4]].map(([x, y, k]) => <path key={x} d="M-12 -12 H12 L-12 12 H12" transform={`translate(${x} ${y}) scale(${k})`} stroke="#ffd43b" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  </g>
);
