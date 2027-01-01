// Nani's Story Garden: twenty-ninth set (The Hare and the Tortoise). Original artwork.
// Same style as art2-28: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";

const Defs29: React.FC = () => (
  <defs>
    <linearGradient id="pole29" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ced4da" /></linearGradient>
    <radialGradient id="gold29" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffe066" /><stop offset="1" stopColor="#f08c00" /></radialGradient>
  </defs>
);

// ---------- finish line: two striped poles and a red ribbon (origin = ground, middle; ~420 wide, ~300 tall) ----------
// q = 0: ribbon whole; q > 0: the ribbon is broken and its halves swing down (q goes 0 -> 1)
export const FinishLine: React.FC<{ t: number; q?: number }> = ({ t, q = 0 }) => {
  const pole = (x: number) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <rect x={-12} y={-300} width={24} height={300} rx={8} fill="url(#pole29)" stroke={OUT} strokeWidth={4.5} />
      {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={-10} y={-280 + k * 58} width={20} height={26} fill="#fa5252" />)}
      <circle cy={-308} r={16} fill="url(#gold29)" stroke={OUT} strokeWidth={4} />
      <path d={`M10 -300 L70 ${-284 + Math.sin(t / 8 + x) * 5} L10 -262 Z`} fill="#fab005" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
  const sag = 22 + Math.sin(t / 12) * 4;
  const swing = q * 72; // degrees each half falls
  return (
    <g>
      <Defs29 />
      <ellipse cy={4} rx={230} ry={10} fill="rgba(0,0,0,0.12)" />
      {pole(-200)}
      {pole(200)}
      {q <= 0 ? (
        <path d={`M-190 -170 Q0 ${-170 + sag * 2} 190 -170`} stroke={OUT} strokeWidth={20} fill="none" strokeLinecap="round" />
      ) : null}
      {q <= 0 ? (
        <path d={`M-190 -170 Q0 ${-170 + sag * 2} 190 -170`} stroke="#e03131" strokeWidth={12} fill="none" strokeLinecap="round" />
      ) : (
        [-1, 1].map((k) => (
          <g key={k} transform={`translate(${k * -190} -170) rotate(${k * -swing})`}>
            <path d={`M0 0 Q${k * 95} ${sag} ${k * 175} ${sag * 0.6}`} stroke={OUT} strokeWidth={20} fill="none" strokeLinecap="round" />
            <path d={`M0 0 Q${k * 95} ${sag} ${k * 175} ${sag * 0.6}`} stroke="#e03131" strokeWidth={12} fill="none" strokeLinecap="round" />
          </g>
        ))
      )}
    </g>
  );
};

// ---------- a gold medal on a ribbon (centre; ~170 tall) ----------
export const Medal: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t / 9) * 5})`}>
    <Defs29 />
    <path d="M-40 -110 L-8 -20 L8 -20 L40 -110 L18 -110 L0 -52 L-18 -110 Z" fill="#4dabf7" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
    <circle cy={20} r={52} fill="url(#gold29)" stroke={OUT} strokeWidth={5} />
    <circle cy={20} r={36} fill="none" stroke="#e67700" strokeWidth={4} />
    <path d="M0 -6 L8 12 L28 14 L13 27 L18 46 L0 36 L-18 46 L-13 27 L-28 14 L-8 12 Z" fill="#fff3bf" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    {[[-62, -30], [64, -8]].map(([x, y], i) => (
      <path key={i} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" transform={`translate(${x} ${y}) scale(${0.9 + 0.3 * Math.sin(t / 5 + i * 2)})`} fill="#fab005" />
    ))}
  </g>
);
