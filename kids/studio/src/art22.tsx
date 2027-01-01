// Nani's Story Garden: twenty-second character set (The Hare in the Moon). Original artwork.
// Same style as art2-21: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

const MoonDefs: React.FC = () => (
  <defs>
    <radialGradient id="mn22" cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor="#fffbe6" /><stop offset="0.6" stopColor="#ffec99" /><stop offset="1" stopColor="#fcc419" /></radialGradient>
    <radialGradient id="gl22"><stop offset="0.55" stopColor="#fff3bf" stopOpacity={0.6} /><stop offset="1" stopColor="#fff3bf" stopOpacity={0} /></radialGradient>
  </defs>
);

// the hare's picture on the moon: a soft golden-brown sitting hare with a carrot (about 200 tall, origin = centre)
const HarePicture: React.FC = () => (
  <g fill="#c98a2b">
    <ellipse cx={-34} cy={-74} rx={15} ry={50} transform="rotate(-24 -34 -74)" />
    <ellipse cx={4} cy={-80} rx={15} ry={50} transform="rotate(8 4 -80)" />
    <circle cx={0} cy={-14} r={38} />
    <ellipse cx={-22} cy={52} rx={52} ry={46} />
    <circle cx={-76} cy={62} r={17} />
    <ellipse cx={8} cy={92} rx={42} ry={13} />
    <path d="M10 28 Q40 30 48 16" stroke="#c98a2b" strokeWidth={18} fill="none" strokeLinecap="round" />
    <path d="M44 22 L82 -14 L62 -30 Z" stroke="#c98a2b" strokeWidth={8} strokeLinejoin="round" />
    <path d="M74 -24 L96 -44 M72 -26 L80 -52" stroke="#c98a2b" strokeWidth={9} strokeLinecap="round" />
    <circle cx={14} cy={-20} r={6} fill="#fff3bf" />
  </g>
);

// ---------- the full moon (origin = centre, radius 180). q = how much of the hare's picture is drawn (0..1) ----------
export const HareMoon: React.FC<{ t: number; q?: number }> = ({ t, q = 1 }) => (
  <g>
    <MoonDefs />
    <circle r={270 + Math.sin(t / 16) * 8} fill="url(#gl22)" />
    <circle r={180} fill="url(#mn22)" stroke="#e8a317" strokeWidth={6} />
    {[[-118, -70, 20], [122, -50, 15], [-128, 50, 13], [112, 82, 21], [-30, 150, 12], [60, -140, 13]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffd966" opacity={0.75} />)}
    {q > 0 && <g opacity={q} transform={`translate(4 0) scale(${1.1 + 0.15 * q})`}><HarePicture /></g>}
  </g>
);

// ---------- Chanda Mama, the kind moon uncle (origin = centre of the face, radius 180, floats) ----------
// actions: idle happy love (eyes closed, warm smile) point (one hand out to the right)
export const ChandaMama: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk: m }) => {
  const happy = action === "happy", love = action === "love", point = action === "point";
  const bob = Math.sin(t / 14) * 8 - (happy ? Math.abs(Math.sin(t / 6)) * 14 : 0), sw = Math.sin(t / 6) * 10;
  const hand = (k: number, x: number, y: number) => (
    <g>
      <path d={`M${k * 160} 60 Q${k * 215} ${70} ${x} ${y}`} stroke={OUT} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d={`M${k * 160} 60 Q${k * 215} ${70} ${x} ${y}`} stroke="#ffe066" strokeWidth={27} fill="none" strokeLinecap="round" />
      <circle cx={x} cy={y} r={24} fill="#fff3bf" stroke={OUT} strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(0 ${bob}) rotate(${Math.sin(t / 26) * 3})`}>
      <MoonDefs />
      <circle r={280 + Math.sin(t / 12) * 10} fill="url(#gl22)" />
      {hand(-1, happy ? -236 : -222, happy ? -50 + sw : 120)}
      {hand(1, point ? 276 : happy ? 236 : 222, point ? 20 + sw : happy ? -50 - sw : 120)}
      <circle r={180} fill="url(#mn22)" stroke={OUT} strokeWidth={6} />
      {[[-128, -60, 16], [128, -72, 12], [-20, 152, 12], [120, 98, 13]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffd966" />)}
      {/* night cap with a star */}
      <path d="M-148 -108 Q-90 -250 60 -262 Q190 -256 212 -150 Q150 -196 112 -150 Q-10 -190 -148 -108 Z" fill="#5c7cfa" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-158 -96 Q-10 -190 128 -128" stroke={OUT} strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-158 -96 Q-10 -190 128 -128" stroke="#dbe4ff" strokeWidth={31} fill="none" strokeLinecap="round" />
      <path d="M0 -30 L8 -10 L30 -9 L13 5 L19 26 L0 14 L-19 26 L-13 5 L-30 -9 L-8 -10 Z" transform={`translate(214 -134) rotate(${sw}) scale(1.25)`} fill="#ffd43b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {/* face */}
      {[-56, 56].map((x) => love || happy
        ? <path key={x} d={`M${x - 26} ${love ? -26 : -14} Q${x} ${love ? 4 : -48} ${x + 26} ${love ? -26 : -14}`} stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
        : <g key={x} transform={`translate(${x} -24) scale(1 ${blink(t, 6)})`}><ellipse rx={24} ry={30} fill="white" stroke={OUT} strokeWidth={5} /><circle cx={4} cy={4} r={14} fill="#1b1b1b" /><circle cx={9} cy={-3} r={5} fill="white" /></g>)}
      <path d="M-86 -66 Q-58 -84 -32 -68 M32 -68 Q58 -84 86 -66" stroke="#fff" strokeWidth={15} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={22} rx={20} ry={16} fill="#ffd43b" stroke={OUT} strokeWidth={5} />
      <circle cx={-98} cy={38} r={25} fill="#ff8787" opacity={0.5} /><circle cx={98} cy={38} r={25} fill="#ff8787" opacity={0.5} />
      {m > 0.05 ? <g><path d={`M-48 66 Q0 ${78} 48 66 Q${40} ${96 + m * 44} 0 ${98 + m * 44} Q-40 ${96 + m * 44} -48 66 Z`} fill="#7a2626" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />{m > 0.3 && <ellipse cy={88 + m * 40} rx={20} ry={8} fill="#e8838a" />}</g>
        : <path d="M-54 66 Q0 116 54 66" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// ---------- Golu's soft grass bed (origin = bottom centre, ~380 wide) ----------
export const GrassBed: React.FC = () => (
  <g>
    <ellipse cy={2} rx={195} ry={14} fill="rgba(0,0,0,0.16)" />
    <path d="M-190 0 Q-206 -44 -158 -52 Q-120 -78 -70 -60 Q0 -80 70 -60 Q124 -78 158 -52 Q206 -44 190 0 Z" fill="#e9c75a" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[...Array(15)].map((_, i) => { const x = -168 + i * 24; return <path key={i} d={`M${x} -10 Q${x + (i % 2 ? 6 : -6)} -40 ${x + (i % 2 ? 20 : -18)} -62`} stroke={["#fff3bf", "#a8842a", "#f7e08a"][i % 3]} strokeWidth={6} fill="none" strokeLinecap="round" />; })}
    {[[-150, -56, "#f783ac"], [146, -56, "#ffd43b"], [4, -66, "#ffffff"]].map(([x, y, c], i) => <g key={i} transform={`translate(${x} ${y})`}>{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={Math.cos(a * Math.PI / 180) * 11} cy={Math.sin(a * Math.PI / 180) * 11} r={8} fill={c as string} stroke={OUT} strokeWidth={2} />)}<circle r={7} fill="#fab005" /></g>)}
  </g>
);

// ---------- cold wind (origin = centre, ~500 wide) ----------
export const ColdWind: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[0, 1, 2].map((i) => { const q = ((t * 1.3 + i * 33) % 100) / 100;
      return <path key={i} d="M-150 0 Q-60 -34 20 0 T140 -14 Q176 -40 150 -58 Q124 -66 122 -42" transform={`translate(${-150 + q * 300} ${-90 + i * 90})`} stroke="#d0ebff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
    {[...Array(7)].map((_, i) => { const q = ((t + i * 23) % 90) / 90; return <circle key={i} cx={-240 + i * 80 + q * 60} cy={-150 + q * 320} r={7} fill="white" opacity={Math.sin(q * Math.PI)} />; })}
  </g>
);

// ---------- things for the round / triangle Short (origin = centre) ----------
const Plate: React.FC = () => <g><ellipse cy={96} rx={190} ry={40} fill="#ced4da" stroke={OUT} strokeWidth={6} /><ellipse cy={88} rx={150} ry={26} fill="#f1f3f5" /></g>;
const steam = (t: number) => [-50, 0, 50].map((x, i) => <path key={x} d={`M${x} -150 q18 -20 0 -40 q-18 -20 0 -40`} transform={`translate(0 ${Math.sin(t / 9 + i) * 7})`} stroke="white" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />);

export const Roti: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><radialGradient id="rt22" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fbe3b3" /><stop offset="1" stopColor="#e0aa5c" /></radialGradient></defs>
    {steam(t)}
    <circle r={140} fill="url(#rt22)" stroke={OUT} strokeWidth={6} />
    {[[-60, -50, 20], [40, -70, 14], [70, 10, 22], [-20, 20, 16], [-80, 40, 13], [20, 80, 20], [0, -20, 9]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.75} fill="#a8642a" opacity={0.6} />)}
  </g>
);

export const Samosa: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="sm22" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffc069" /><stop offset="1" stopColor="#c9782b" /></linearGradient></defs>
    <Plate />
    {steam(t)}
    <path d="M0 -140 Q14 -138 24 -120 L140 64 Q150 92 116 96 Q0 112 -116 96 Q-150 92 -140 64 L-24 -120 Q-14 -138 0 -140 Z" fill="url(#sm22)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-10 -96 Q24 -20 96 72" stroke="#a85f1c" strokeWidth={6} fill="none" strokeLinecap="round" />
    {[[-50, 20], [-20, 60], [-70, 70], [30, 66], [-16, -30]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={13} ry={7} fill="#ffdd9e" opacity={0.75} />)}
  </g>
);

export const Mountain: React.FC = () => (
  <g>
    <path d="M0 -230 L250 200 L-250 200 Z" fill="#7c8fb5" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    <path d="M0 -230 L250 200 L60 200 L30 40 Z" fill="#5f7199" opacity={0.7} />
    <path d="M0 -230 L82 -90 L46 -104 L22 -70 L-6 -104 L-40 -72 L-82 -90 Z" fill="white" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

export const ShapeBadge: React.FC<{ t: number; round?: boolean }> = ({ t, round }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={round ? "#fff9db" : "#e6fcf5"} stroke={round ? "#f08c00" : "#0ca678"} strokeWidth={14} />
    {round ? <circle r={62} fill="#ffd43b" stroke={OUT} strokeWidth={8} /> : <path d="M0 -72 L72 50 L-72 50 Z" fill="#38d9a9" stroke={OUT} strokeWidth={8} strokeLinejoin="round" />}
  </g>
);
