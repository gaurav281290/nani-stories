// Nani's Story Garden: thirty-eighth set (Lambikin: the little lamb who rolls home in a drum). Original artwork.
// Same style as art2-37: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, k: number) => ((t + k * 37) % 110 < 4 ? 0.12 : 1);

const Defs38: React.FC = () => (
  <defs>
    <radialGradient id="dk38" cx="0.45" cy="0.4" r="0.75"><stop offset="0" stopColor="#ff8787" /><stop offset="1" stopColor="#c92a2a" /></radialGradient>
    <radialGradient id="dh38" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#5c3d1e" /><stop offset="1" stopColor="#2b1a0e" /></radialGradient>
    <radialGradient id="ds38" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#fff9ec" /><stop offset="1" stopColor="#f0d3a0" /></radialGradient>
    <radialGradient id="lf38" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fff5f0" /><stop offset="1" stopColor="#f1d6c4" /></radialGradient>
    <radialGradient id="lw38" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dee2e6" /></radialGradient>
  </defs>
);

// ---------- Chhotu the lamb's face, front view (centre = face centre, ~130 wide) ----------
export const LambFace: React.FC<{ t: number; talk: number; mood?: string }> = ({ t, talk, mood }) => {
  const happy = mood === "happy" || mood === "laugh";
  const scared = mood === "scared";
  const eye = scared ? 1.25 : 1;
  return (
    <g>
      {/* ears */}
      {[-1, 1].map((k) => (
        <path key={k} transform={`rotate(${k * (8 + Math.sin(t / 9) * 5)})`} d={`M${k * 36} -14 Q${k * 86} -20 ${k * 92} 6 Q${k * 66} 22 ${k * 34} 8 Z`}
          fill="#f3c6b0" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      ))}
      <ellipse cx={0} cy={6} rx={50} ry={54} fill="url(#lf38)" stroke={OUT} strokeWidth={4} />
      {/* wool top-knot */}
      {[-26, -9, 9, 26].map((x, i) => <circle key={x} cx={x} cy={-44 - (i % 3 ? 6 : 0)} r={17} fill="url(#lw38)" stroke={OUT} strokeWidth={3.5} />)}
      {/* pink bow */}
      <g transform="translate(30 -56)"><path d="M0 0 L-16 -11 L-16 11 Z M0 0 L16 -11 L16 11 Z" fill="#f783ac" stroke={OUT} strokeWidth={3} strokeLinejoin="round" /><circle r={5.5} fill="#e64980" stroke={OUT} strokeWidth={3} /></g>
      {/* eyes */}
      {[-19, 19].map((x) => (
        <g key={x} transform={`translate(${x} -2) scale(${eye} ${eye * blink(t, 5)})`}>
          {happy && talk < 0.05
            ? <path d="M-9 2 Q0 -9 9 2" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            : <g><ellipse rx={10} ry={12} fill="white" stroke={OUT} strokeWidth={2.5} /><circle cx={1} cy={1} r={6} fill="#1b1b1b" /><circle cx={3} cy={-2} r={2.2} fill="white" /></g>}
        </g>
      ))}
      {[-34, 34].map((x) => <circle key={x} cx={x} cy={22} r={7} fill="#f08c8c" opacity={0.55} />)}
      <path d="M-6 18 Q0 23 6 18" stroke={OUT} strokeWidth={3} fill="#e8a0a0" strokeLinecap="round" />
      {talk > 0.05 || scared
        ? <ellipse cx={0} cy={36} rx={9} ry={3 + Math.max(talk, 0.4) * 8} fill="#7a2626" stroke="#f1e3d3" strokeWidth={2} />
        : <path d={happy ? "M-14 30 Q0 44 14 30" : "M-10 32 Q0 38 10 32"} stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// ---------- the dholak drum rolling on its side, seen end-on (origin = ground under the drum, ~280 tall at scale 1) ----------
// actions: roll (spins and bounces, dust behind; faces right = rolls right) · idle / still · bump (a little hop)
// kind: "lamb" = the near end is open and Chhotu peeks out (talks) · "closed" = drum skin on the end (no lamb)
export const RollDrum: React.FC<{ t: number; action: string; talk: number; kind?: string }> = ({ t, action, talk, kind }) => {
  const roll = action === "roll";
  const spin = roll ? t * 9 : action === "bump" ? Math.sin(t / 3) * 10 : 0;
  const bob = roll ? -Math.abs(Math.sin(t / 2.4)) * 10 : action === "bump" ? -Math.abs(Math.sin(t / 4)) * 26 : 0;
  const lamb = kind !== "closed";
  const R = 132;
  return (
    <g>
      <Defs38 />
      <ellipse cx={0} cy={2} rx={120} ry={13} fill="rgba(0,0,0,0.16)" />
      {roll && [0, 1, 2].map((i) => {
        const q = ((t / 7 + i / 3) % 1);
        return <circle key={i} cx={-R - 10 - q * 90} cy={-14 - q * 26} r={14 + q * 18} fill="#e9d8b4" stroke="#c9a96e" strokeWidth={3} opacity={(1 - q) * 0.85} />;
      })}
      <g transform={`translate(0 ${bob - R})`}>
        {/* the drum body showing behind the near end (a little to the left) */}
        <circle cx={-26} cy={-6} r={R} fill="#a61e1e" stroke={OUT} strokeWidth={5} />
        {/* near rim: spins as it rolls */}
        <g transform={`rotate(${spin})`}>
          <circle r={R} fill="url(#dk38)" stroke={OUT} strokeWidth={5} />
          {[...Array(12)].map((_, i) => (
            <path key={i} d={`M0 ${-R + 6} L0 ${-R + 26}`} transform={`rotate(${i * 30})`} stroke="#ffe066" strokeWidth={7} strokeLinecap="round" />
          ))}
          {[...Array(6)].map((_, i) => <circle key={i} cx={0} cy={-R + 16} r={7} fill="#2f9e44" stroke={OUT} strokeWidth={2.5} transform={`rotate(${i * 60 + 15})`} />)}
          <circle r={R - 30} fill="#fab005" stroke={OUT} strokeWidth={5} />
        </g>
        {lamb ? (
          <g>
            <circle r={R - 44} fill="url(#dh38)" stroke={OUT} strokeWidth={4} />
            <g transform={`translate(0 ${10 + Math.sin(t / 6) * 2}) scale(0.95)`}><LambFace t={t} talk={talk} mood={action === "roll" ? "happy" : action} /></g>
          </g>
        ) : (
          <g transform={`rotate(${spin})`}>
            <circle r={R - 44} fill="url(#ds38)" stroke={OUT} strokeWidth={3} />
            <circle r={30} fill="#5c3d1e" opacity={0.85} />
          </g>
        )}
      </g>
      {roll && <text x={-R - 40} y={-R * 2 - 10} textAnchor="middle" fontSize={44} fontWeight={800} fill="#e03131" stroke="#fff" strokeWidth={5} paintOrder="stroke"
        transform={`rotate(-12 ${-R - 40} ${-R * 2 - 10})`} opacity={0.6 + 0.4 * Math.abs(Math.sin(t / 5))}>ढम!</text>}
    </g>
  );
};

// ---------- Granny's round spectacles + shawl, to lay over a Sheep (used by Sheep kind "granny") ----------
export const GrannySpecs: React.FC = () => (
  <g>
    {[0, 26].map((x) => <circle key={x} cx={x} cy={0} r={14} fill="rgba(255,255,255,0.25)" stroke="#5f3dc4" strokeWidth={4} />)}
    <path d="M12 0 L14 0" stroke="#5f3dc4" strokeWidth={4} />
  </g>
);
