// Nani's Story Garden: thirteenth set (The Singing Donkey). Original artwork.
// Same style as art2-12: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

// ---------- Dhenchu the donkey (side view, ~270 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk run happy sad scared think proud sing (head up, eyes closed, mouth moves) eat (munches a cucumber) sleep
// load: carries two baskets of cucumbers
export const Donkey: React.FC<{ t: number; action: string; talk: number; load?: boolean }> = ({ t, action, talk, load }) => {
  const is = (...a: string[]) => a.includes(action);
  const step = is("run") ? Math.sin(t / 2.2) * 28 : is("walk") ? Math.sin(t / 4) * 15 : 0;
  const bob = is("run") ? -Math.abs(Math.sin(t / 2.2)) * 14 : is("walk") ? -Math.abs(Math.sin(t / 4)) * 5 : is("happy") ? -Math.abs(Math.sin(t / 5)) * 16 : is("sing") ? Math.sin(t / 5) * 4 : Math.sin(t / 14) * 2;
  const shake = is("scared") ? Math.sin(t * 1.7) * 3 : 0;
  const rot = is("sing") ? -34 + Math.sin(t / 6) * 6 : is("sad") ? 20 : is("sleep") ? 26 + Math.sin(t / 22) * 3 : is("proud") ? -14 : is("think") ? -10 : is("eat") ? 6 + Math.sin(t / 4) * 3 : Math.sin(t / 22) * 3;
  const m = Math.max(talk, is("sing") ? 0.4 + 0.45 * Math.abs(Math.sin(t / 7)) : is("eat") ? 0.12 + 0.3 * Math.abs(Math.sin(t / 3.5)) : 0);
  const ear = is("sad", "scared", "sleep", "run") ? -42 : Math.sin(t / 11) * 6;
  const closed = is("sing", "sleep");
  const worry = is("sad", "scared");
  const leg = (x: number, r: number, far: boolean) => (
    <g key={`${x}`} transform={`rotate(${r} ${x} -84)`}>
      <path d={`M${x - 14} -96 L${x - 10} -8 L${x + 11} -8 L${x + 15} -96 Z`} fill={far ? "#7d8794" : "url(#dkb)"} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x - 12} -20 H${x + 13} L${x + 16} 0 H${x - 14} Z`} fill="#4a3628" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <linearGradient id="dkb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c3cad3" /><stop offset="1" stopColor="#8d97a5" /></linearGradient>
        <radialGradient id="dkh" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#d3d9e0" /><stop offset="1" stopColor="#98a2b0" /></radialGradient>
      </defs>
      <ellipse cx={4} cy={2} rx={112} ry={12} fill="rgba(0,0,0,0.16)" />
      <g transform={`translate(0 ${bob})`}>
        {/* tail with a tuft */}
        <g transform={`rotate(${Math.sin(t / (is("happy", "sing") ? 4 : 12)) * 14} -92 -136)`}>
          <path d="M-90 -138 Q-124 -128 -122 -84" stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M-90 -138 Q-124 -128 -122 -84" stroke="#a3adba" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M-128 -92 Q-144 -56 -122 -42 Q-104 -60 -114 -92 Z" fill="#4a4036" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>
        {leg(-46, -step, true)}{leg(50, step, true)}
        <ellipse cx={0} cy={-126} rx={102} ry={52} fill="url(#dkb)" stroke={OUT} strokeWidth={4} />
        <ellipse cx={4} cy={-96} rx={66} ry={17} fill="#f1f3f5" opacity={0.8} />
        {leg(-68, step, false)}{leg(72, -step, false)}
        {/* neck + mane */}
        <path d="M44 -150 Q62 -206 92 -232 L134 -196 Q128 -140 96 -104 Z" fill="url(#dkb)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M30 -166 Q40 -184 46 -196 Q52 -212 64 -222 Q72 -238 92 -244 L98 -228 Q74 -204 56 -158 Z" fill="#4a4036" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        {/* red scarf */}
        <path d="M62 -138 Q92 -118 126 -152 L128 -134 Q96 -98 56 -120 Z" fill="#f03e3e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M76 -118 L62 -84 L82 -92 L92 -76 L98 -114 Z" fill="#f03e3e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        {[[80, -126], [104, -128], [82, -102]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#ffe066" />)}
        {/* head */}
        <g transform={`translate(112 -226) rotate(${rot})`}>
          <g transform={`rotate(${ear - 14} -12 -26)`}><path d="M-26 -24 Q-44 -92 -18 -116 Q6 -84 4 -28 Z" fill="#8d97a5" stroke={OUT} strokeWidth={4} strokeLinejoin="round" /></g>
          {/* long soft muzzle */}
          {m > 0.05 && <path d={`M30 18 L92 22 Q88 ${32 + m * 34} 60 ${36 + m * 32} Q34 ${32 + m * 14} 26 18 Z`} fill="#f1e7dc" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
          {m > 0.05 && <path d={`M40 20 L86 22 Q80 ${26 + m * 24} 60 ${28 + m * 24} Q44 ${26 + m * 10} 40 20 Z`} fill="#7a2626" stroke={OUT} strokeWidth={2.5} />}
          {m > 0.35 && <ellipse cx={62} cy={24 + m * 17} rx={12} ry={5} fill="#e8838a" />}
          <path d="M-36 -8 Q-34 -46 6 -44 Q34 -42 54 -22 Q96 -20 102 6 Q102 28 70 28 Q40 32 8 34 Q-34 32 -36 -8 Z" fill="url(#dkh)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M56 -20 Q98 -18 100 6 Q100 26 70 26 Q52 26 50 4 Q50 -12 56 -20 Z" fill="#f8f1e7" />
          {m > 0.2 && <path d="M60 26 h24 v9 q-12 4 -24 0 Z M72 26 v10" fill="white" stroke={OUT} strokeWidth={2.5} />}
          <ellipse cx={88} cy={-4} rx={4.5} ry={6} fill={OUT} />
          {m <= 0.05 && <path d={worry ? "M56 18 Q70 8 86 16" : "M54 12 Q72 26 90 14"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />}
          <g transform={`rotate(${ear} 6 -30)`}>
            <path d="M-12 -28 Q-22 -104 8 -130 Q34 -92 24 -26 Z" fill="url(#dkh)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-2 -38 Q-8 -92 8 -110 Q22 -84 15 -36 Z" fill="#f3b6a4" />
          </g>
          <path d="M-18 -36 Q-8 -66 22 -58 Q14 -50 30 -40 Q8 -44 -2 -30 Z" fill="#4a4036" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
          {closed ? <path d="M16 -8 Q28 4 40 -8" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /> : (
            <g transform={`translate(28 -10) scale(${is("scared") ? 1.25 : 1} ${(is("scared") ? 1.25 : 1) * blink(t, 3)})`}>
              <ellipse rx={12} ry={14} fill="white" stroke={OUT} strokeWidth={2.5} />
              <circle cx={3} cy={is("think") ? -5 : is("sad") ? 4 : 1} r={7} fill="#1b1b1b" /><circle cx={6} cy={-3} r={2.6} fill="white" />
            </g>
          )}
          {!closed && <path d={worry ? "M12 -26 L36 -33" : "M14 -30 Q28 -37 42 -28"} stroke="#4a4036" strokeWidth={4.5} fill="none" strokeLinecap="round" />}
          <circle cx={16} cy={14} r={9} fill="#f08c8c" opacity={0.45} />
          {is("eat") && <g transform={`translate(100 ${24 + Math.sin(t / 3.5) * 3}) rotate(16) scale(0.62)`}><Cucumber bitten /></g>}
        </g>
        {load && (
          <g>
            <path d="M-44 -172 Q0 -188 40 -172 L34 -120 Q0 -110 -38 -120 Z" fill="#f59f00" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {[-30, 0, 30].map((x) => <g key={x} transform={`translate(${x - 2} -134) rotate(${-70 + x * 0.6}) scale(0.5)`}><Cucumber /></g>)}
            <path d="M-56 -136 H54 L42 -66 Q0 -54 -44 -66 Z" fill="#d9a05b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-52 -116 H50 M-48 -94 H46 M-30 -134 L-26 -62 M0 -134 V-58 M30 -134 L26 -62" stroke="#8a5a2b" strokeWidth={4} fill="none" />
          </g>
        )}
        {is("sleep") && [0, 1, 2].map((i) => { const q = ((t + i * 34) % 102) / 102;
          return <text key={i} x={170 + q * 50} y={-250 - q * 90} fontSize={34 + q * 26} fontWeight={800} fontFamily="sans-serif" fill="white" stroke={OUT} strokeWidth={2} opacity={Math.sin(q * Math.PI)}>z</text>; })}
      </g>
    </g>
  );
};

// ---------- cucumber, ~130 long, origin = centre, lies flat ----------
export const Cucumber: React.FC<{ bitten?: boolean }> = ({ bitten }) => (
  <g>
    <defs><linearGradient id="cuc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#69db7c" /><stop offset="1" stopColor="#2b8a3e" /></linearGradient></defs>
    <path d="M-62 4 Q-60 -22 -24 -22 Q20 -20 48 -16 Q68 -8 62 8 Q56 22 24 22 Q-20 26 -44 22 Q-62 18 -62 4 Z" fill="url(#cuc)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-42 -6 Q0 -12 44 -4 M-42 8 Q0 8 42 10" stroke="#b2f2bb" strokeWidth={4} fill="none" strokeLinecap="round" strokeDasharray="20 10" />
    {bitten && <ellipse cx={-56} cy={2} rx={10} ry={19} fill="#ebfbee" stroke={OUT} strokeWidth={4} />}
  </g>
);

// ---------- a row of cucumber plants (~520 wide, ~150 tall, origin = ground centre) ----------
export const CucumberPatch: React.FC<{ t: number; seed?: number }> = ({ t, seed = 0 }) => (
  <g>
    <ellipse cx={0} cy={4} rx={270} ry={24} fill="#8a5a2b" stroke={OUT} strokeWidth={4} />
    {[-200, -100, 0, 100, 200].map((x, i) => (
      <g key={x} transform={`translate(${x} 0) rotate(${Math.sin(t / 22 + i + seed) * 2})`}>
        <path d={`M0 0 Q${i % 2 ? 14 : -14} -50 0 -104`} stroke="#2b8a3e" strokeWidth={8} fill="none" strokeLinecap="round" />
        {[[-34, -66, 28], [32, -82, 30], [0, -112, 28], [26, -34, 24]].map(([lx, ly, r], k) => (
          <path key={k} d={`M${lx} ${ly + r} Q${lx - r * 1.4} ${ly + r * 0.5} ${lx - r} ${ly - r * 0.4} L${lx - r * 0.4} ${ly - r * 0.4} L${lx} ${ly - r} L${lx + r * 0.4} ${ly - r * 0.4} L${lx + r} ${ly - r * 0.4} Q${lx + r * 1.4} ${ly + r * 0.5} ${lx} ${ly + r} Z`}
            fill={(k + i) % 2 ? "#51cf66" : "#37b24d"} stroke="#1f6b30" strokeWidth={4} strokeLinejoin="round" />
        ))}
        <g transform={`translate(${i % 2 ? -22 : 20} -36) rotate(${i % 2 ? 78 : 98}) scale(0.56)`}><Cucumber /></g>
        <circle cx={-12} cy={-92} r={9} fill="#ffd43b" stroke={OUT} strokeWidth={3} />
      </g>
    ))}
  </g>
);

// ---------- music notes floating up ----------
export const Notes: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const q = ((t * 1.1 + i * 25) % 100) / 100, col = ["#f03e3e", "#fab005", "#4c6ef5", "#e64980"][i];
      return (
        <g key={i} transform={`translate(${q * 190 + Math.sin(q * 8 + i) * 18} ${-q * 190 + i * 14}) rotate(${Math.sin(q * 7 + i) * 14}) scale(${0.7 + q * 0.6})`} opacity={Math.min(1, Math.sin(q * Math.PI) * 1.6)}>
          <g stroke="white" strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" fill="white"><ellipse cx={0} cy={0} rx={15} ry={11} /><path d="M13 -2 V-62 Q22 -44 38 -40" fill="none" /></g>
          <ellipse cx={0} cy={0} rx={15} ry={11} fill={col} /><path d="M13 -2 V-62 Q22 -44 38 -40" stroke={col} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      );
    })}
  </g>
);

// ---------- festival bunting (origin = centre of the string, ~1900 wide) ----------
export const Bunting: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M-960 -30 Q-480 90 0 0 Q480 90 960 -30" stroke={OUT} strokeWidth={6} fill="none" />
    {[...Array(17)].map((_, i) => {
      const x = -900 + i * 112, h = ((x + 960) % 960) / 960, y = (x < 0 ? -30 + h * 30 : -h * 30) + Math.sin(h * Math.PI) * 52;
      return <path key={i} d="M-34 0 H34 L0 72 Z" transform={`translate(${x} ${y}) rotate(${Math.sin(t / 10 + i) * 6})`} fill={["#f03e3e", "#fab005", "#4c6ef5", "#40c057", "#e64980"][i % 5]} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />;
    })}
  </g>
);

// ---------- day / night badge for the Short ----------
export const DayNight: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => (
  <g transform={`scale(${1 + Math.sin(t / 10) * 0.03})`}>
    <circle r={112} fill={night ? "#364fc7" : "#a5d8ff"} stroke="white" strokeWidth={14} /><circle r={120} fill="none" stroke={OUT} strokeWidth={5} />
    {night ? <g>
      <path d="M18 -66 A66 66 0 1 0 60 34 A54 54 0 0 1 18 -66 Z" fill="#ffe066" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {[[52, -40], [74, 0], [40, -2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5 + Math.sin(t / 5 + i) * 2} fill="white" />)}
    </g> : <g>
      {[...Array(10)].map((_, i) => <rect key={i} x={-7} y={-92} width={14} height={28} rx={7} fill="#fab005" stroke={OUT} strokeWidth={3} transform={`rotate(${i * 36 + t * 0.6})`} />)}
      <circle r={54} fill="#ffd43b" stroke={OUT} strokeWidth={5} /><circle cx={-18} cy={-8} r={6} fill={OUT} /><circle cx={18} cy={-8} r={6} fill={OUT} /><path d="M-20 14 Q0 34 20 14" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>}
  </g>
);
