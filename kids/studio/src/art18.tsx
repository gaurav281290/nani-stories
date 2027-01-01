// Nani's Story Garden: story 18, The Banyan Deer. Original artwork.
// Same style as art2: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);
const COATS: Record<string, [string, string, string]> = { // light, dark, far legs
  king: ["#ffe066", "#f59f00", "#d9820a"], doe: ["#e8b27a", "#c07a3c", "#a3652f"], fawn: ["#f2c08a", "#cf8a4a", "#b5733a"], herd: ["#d9a066", "#a9672f", "#8f5526"],
};

// ---------- deer (side view, ~290 tall at scale 1 without antlers, origin = feet, faces right) ----------
// kind: king (Sona: golden, antlers, flower garland) | doe (Meena: flower at the ear) | fawn (Chhutku: big head, spots) | herd
// actions: idle walk run happy sad (tear) scared think kind (head bowed, eyes closed, smile)
export const Deer: React.FC<{ t: number; action: string; talk: number; kind?: string; seed?: number }> = ({ t, action, talk: m, kind = "herd", seed = 0 }) => {
  const is = (...a: string[]) => a.includes(action);
  const [c0, c1, c2] = COATS[kind] || COATS.herd, king = kind === "king", fawn = kind === "fawn", id = `dr18${kind}`;
  const step = is("run") ? Math.sin(t / 2.2) * 32 : is("walk") ? Math.sin(t / 4) * 17 : 0;
  const bob = is("run") ? -Math.abs(Math.sin(t / 2.2)) * 20 : is("walk") ? -Math.abs(Math.sin(t / 4)) * 5 : is("happy") ? -Math.abs(Math.sin(t / 5)) * 18 : Math.sin(t / 14) * 2;
  const shake = is("scared") ? Math.sin(t * 1.7) * 3 : 0;
  const rot = is("sad") ? 18 : is("kind") ? 20 : is("think") ? -10 : is("happy") ? -8 : Math.sin(t / 22) * 3;
  const worry = is("sad", "scared"), big = is("scared") ? 1.25 : 1;
  const ear = worry ? 34 : Math.sin(t / 11 + seed) * 6;
  const leg = (x: number, r: number, far: boolean) => (
    <g transform={`rotate(${r} ${x} -104)`}>
      <path d={`M${x - 14} -116 L${x - 8} -10 L${x + 8} -10 L${x + 14} -116 Z`} fill={far ? c2 : `url(#${id}b)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${x - 9} -20 H${x + 9} L${x + 13} 0 H${x - 11} Z`} fill="#4a3628" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
  const antler = (k: string, fill: string) => (
    <g key={k}>
      {[[OUT, 19], [fill, 11]].map(([c, w]) => <path key={c} d="M0 0 Q-34 -44 -20 -104 Q-12 -134 10 -150 M-24 -58 Q-58 -74 -62 -112 M-20 -98 Q6 -96 22 -114" stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" />)}
    </g>
  );
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></linearGradient>
        <radialGradient id={`${id}h`} cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor={c0} /><stop offset="1" stopColor={c1} /></radialGradient>
      </defs>
      <ellipse cx={4} cy={2} rx={104} ry={11} fill="rgba(0,0,0,0.16)" />
      <g transform={`translate(0 ${bob})`}>
        <g transform={`rotate(${Math.sin(t / (is("happy") ? 3 : 10)) * 12} -84 -166)`}>
          <path d="M-78 -160 Q-112 -176 -120 -206 Q-84 -212 -66 -182 Z" fill="#fffdf5" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>
        {leg(-44, -step, true)}{leg(48, step, true)}
        <path d="M-92 -150 Q-92 -196 -40 -194 Q20 -200 66 -192 Q100 -176 88 -136 Q70 -102 0 -102 Q-88 -100 -92 -150 Z" fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-56 -110 Q0 -124 64 -114 Q40 -102 0 -103 Q-36 -102 -56 -110 Z" fill="#fff8e7" />
        {[[-66, -166, 8], [-38, -178, 9], [-8, -170, 8], [-46, -148, 7], [-16, -146, 7], [22, -180, 8], [18, -154, 6]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fffaf0" opacity={0.95} />)}
        {leg(-66, step, false)}{leg(68, -step, false)}
        {/* neck */}
        <path d="M36 -184 Q62 -230 70 -276 L122 -262 Q124 -200 92 -134 Z" fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M112 -244 Q114 -196 88 -146 Q84 -190 98 -244 Z" fill="#fff8e7" />
        {king && [[46, -192], [60, -174], [78, -164], [97, -166], [112, -180]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}><circle r={14} fill={i % 2 ? "#ffffff" : "#f03e3e"} stroke={OUT} strokeWidth={3} /><circle r={5} fill="#fcc419" /></g>
        ))}
        {/* head */}
        <g transform={`translate(96 -282) rotate(${rot}) scale(${fawn ? 1.22 : 1})`}>
          {king && <g transform="translate(6 -34) rotate(16) scale(0.86)">{antler("f", "#a8672f")}</g>}
          <g transform={`rotate(${ear - 30} -20 -22)`}><path d="M-26 -14 Q-72 -42 -82 -72 Q-40 -78 -10 -32 Z" fill={c1} stroke={OUT} strokeWidth={4} strokeLinejoin="round" /></g>
          {m > 0.05 && <path d={`M28 20 L74 18 Q72 ${28 + m * 26} 50 ${30 + m * 24} Q32 ${28 + m * 12} 28 20 Z`} fill="#7a2626" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
          {m > 0.35 && <ellipse cx={51} cy={22 + m * 15} rx={10} ry={4} fill="#e8838a" />}
          <path d="M-38 -4 Q-38 -46 6 -46 Q34 -44 48 -20 Q84 -14 86 6 Q84 24 56 24 Q30 34 2 34 Q-36 32 -38 -4 Z" fill={`url(#${id}h)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M50 2 Q78 -2 84 8 Q80 22 56 22 Q34 30 12 31 Q30 10 50 2 Z" fill="#fff8e7" />
          <ellipse cx={78} cy={-5} rx={11} ry={8.5} fill="#2b1a0e" /><ellipse cx={75} cy={-8} rx={3.5} ry={2.2} fill="white" opacity={0.8} />
          {m <= 0.05 && <path d={worry ? "M48 20 Q58 12 70 17" : "M44 14 Q58 25 72 14"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />}
          {is("kind") ? <path d="M6 -8 Q18 6 32 -8" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /> : (
            <g transform={`translate(19 -11) scale(${big} ${big * blink(t, 5 + seed)})`}>
              <ellipse rx={14} ry={16} fill="white" stroke={OUT} strokeWidth={2.5} />
              <circle cx={3} cy={is("think") ? -5 : is("sad") ? 4 : 1} r={9.5} fill="#2b1a0e" /><circle cx={7} cy={-4} r={3.6} fill="white" /><circle cx={1} cy={5} r={1.8} fill="white" />
            </g>
          )}
          {!king && !is("kind") && <path d="M6 -24 L-2 -31 M13 -28 L8 -37" stroke={OUT} strokeWidth={3.5} strokeLinecap="round" />}
          {worry && <path d="M6 -33 L32 -40" stroke={OUT} strokeWidth={4.5} strokeLinecap="round" />}
          <circle cx={10} cy={14} r={9} fill="#f08c8c" opacity={0.5} />
          {is("sad") && (() => { const q = (t % 50) / 50; return <path d="M0 -12 Q11 4 0 10 Q-11 4 0 -12 Z" transform={`translate(22 ${14 + q * 48})`} fill="#4dabf7" stroke="#1c7ed6" strokeWidth={2} opacity={1 - q * 0.6} />; })()}
          <g transform={`rotate(${-ear} -14 -24)`}>
            <path d="M-26 -16 Q-84 -22 -104 -48 Q-62 -68 -8 -36 Z" fill={`url(#${id}h)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-32 -24 Q-70 -28 -86 -45 Q-56 -54 -20 -34 Z" fill="#f7b9a5" />
          </g>
          {king && <g transform="translate(-10 -38) scale(0.92)">{antler("n", "#c98f4e")}</g>}
          {kind === "doe" && <g transform="translate(-8 -44)">{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-13} rx={8.5} ry={12} fill="#f06595" stroke={OUT} strokeWidth={2.5} transform={`rotate(${a})`} />)}<circle r={7.5} fill="#ffd43b" stroke={OUT} strokeWidth={2.5} /></g>}
        </g>
      </g>
    </g>
  );
};

// ---------- the great banyan (origin = foot of the trunk, ~1100 wide, ~900 tall) ----------
export const Banyan: React.FC<{ t: number }> = ({ t }) => {
  const root = (x: number, y: number, w: number, i: number) => {
    const sw = Math.sin(t / 26 + i) * 5;
    return <g key={x}>{[[OUT, w + 9], ["#a8733f", w]].map(([c, q]) => <path key={c} d={`M${x} ${y} Q${x + 10 + sw} ${y / 2} ${x + (x > 0 ? 8 : -8)} -4`} stroke={c as string} strokeWidth={q as number} fill="none" strokeLinecap="round" />)}</g>;
  };
  const leaves: [number, number, number][] = [[-430, -560, 130], [-270, -680, 160], [-60, -760, 185], [170, -730, 175], [350, -640, 150], [470, -540, 115], [-160, -560, 160], [80, -570, 170], [280, -540, 135]];
  return (
    <g>
      <defs>
        <linearGradient id="by18" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b9814a" /><stop offset="1" stopColor="#85542a" /></linearGradient>
        <radialGradient id="bl18" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#69db7c" /><stop offset="1" stopColor="#2b8a3e" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={420} ry={22} fill="rgba(0,0,0,0.16)" />
      {[[-380, -520, 15], [-290, -520, 20], [300, -520, 20], [395, -500, 14], [-210, -500, 12], [225, -500, 12]].map(([x, y, w], i) => root(x, y, w, i))}
      <path d="M-150 6 Q-84 -40 -92 -200 Q-98 -330 -220 -520 L-120 -560 Q-60 -440 -30 -410 L-20 -600 H60 L54 -410 Q100 -460 150 -560 L240 -520 Q110 -330 100 -200 Q96 -40 160 6 Q110 -4 76 8 Q30 -10 0 8 Q-40 -10 -76 8 Q-110 -4 -150 6 Z" fill="url(#by18)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-40 -30 Q-30 -160 -54 -300 M10 -20 Q0 -200 14 -380 M56 -34 Q44 -170 66 -290" stroke="#6b411c" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
      <g>{leaves.map(([x, y, r], i) => <circle key={i} cx={x + Math.sin(t / 30 + i) * 4} cy={y} r={r + 6} fill={OUT} />)}</g>
      <g>{leaves.map(([x, y, r], i) => <circle key={i} cx={x + Math.sin(t / 30 + i) * 4} cy={y} r={r} fill="url(#bl18)" />)}</g>
      {[...Array(26)].map((_, i) => { const [x, y, r] = leaves[i % 9], a = i * 2.4; return <path key={i} d="M-16 0 Q0 -16 16 0 Q0 16 -16 0 Z" transform={`translate(${x + Math.cos(a) * r * 0.6} ${y + Math.sin(a) * r * 0.6}) rotate(${i * 47})`} fill={i % 3 ? "#8ce99a" : "#2f9e44"} opacity={0.85} />; })}
      {[[-340, -600], [-180, -730], [60, -800], [240, -660], [410, -570], [-40, -600], [140, -600]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill="#e8590c" stroke={OUT} strokeWidth={3.5} />)}
    </g>
  );
};

// ---------- the king's wooden pen (origin = ground, middle; ~1000 wide). open: the gate in the middle stands wide open ----------
export const Pen: React.FC<{ open?: boolean }> = ({ open }) => {
  const rail = (a: number, b: number, y: number) => <rect key={`${a}${y}`} x={a} y={y} width={b - a} height={24} rx={10} fill="#d9a05b" stroke={OUT} strokeWidth={5} />;
  const post = (x: number, h = 190) => <path key={x} d={`M${x - 17} 0 V${-h} L${x} ${-h - 24} L${x + 17} ${-h} V0 Z`} fill="#b9773f" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />;
  return (
    <g>
      {[-150, -84].map((y) => <g key={y}>{rail(-500, -160, y)}{rail(160, 500, y)}</g>)}
      {[-490, -380, -270, 270, 380, 490].map((x) => post(x, 170))}
      {open ? [-1, 1].map((k) => <path key={k} d={`M${k * 160} -176 L${k * 222} -214 V14 L${k * 160} -14 Z M${k * 160} -120 L${k * 222} -140 M${k * 160} -66 L${k * 222} -60`} fill="#e8b777" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />)
        : <g>{[-150, -84].map((y) => rail(-150, 150, y))}{[-75, 0, 75].map((x) => post(x, 150))}<rect x={-26} y={-134} width={52} height={46} rx={9} fill="#ffd43b" stroke={OUT} strokeWidth={5} /><circle cx={0} cy={-114} r={7} fill={OUT} /></g>}
      {[-160, 160].map((x) => post(x, 214))}
    </g>
  );
};

// ---------- a little snail (origin = foot, faces right) ----------
export const Snail: React.FC<{ t: number; still?: boolean }> = ({ t, still }) => {
  const q = still ? 0 : Math.sin(t / 12) * 6;
  return (
    <g transform={`translate(${still ? 0 : t * 0.25} 0)`}>
      <path d={`M${-96 + q} 0 Q-70 -26 -20 -24 L46 -26 Q60 -60 70 -84 Q96 -104 112 -78 Q116 -30 ${92 + q} 0 Z`} fill="#ffd8a8" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {[78, 102].map((x, i) => <g key={x}><path d={`M${x} -88 L${x + 2 + i * 8} -124`} stroke={OUT} strokeWidth={6} strokeLinecap="round" /><circle cx={x + 2 + i * 8} cy={-128} r={11} fill="white" stroke={OUT} strokeWidth={4} /><circle cx={x + 5 + i * 8} cy={-128} r={5} fill={OUT} /></g>)}
      <path d="M86 -54 Q98 -46 106 -58" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" /><circle cx={80} cy={-58} r={6} fill="#f08c8c" opacity={0.6} />
      <circle cx={-10} cy={-78} r={62} fill="#f783ac" stroke={OUT} strokeWidth={5} />
      <path d="M-10 -78 q14 -6 14 10 q-4 22 -28 14 q-24 -18 -6 -42 q30 -24 52 4 q12 40 -22 56" stroke="#a61e4d" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ---------- fast / slow badge for the Short (origin = centre) ----------
export const SpeedBadge: React.FC<{ t: number; fast?: boolean }> = ({ t, fast }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={fast ? "#fff3bf" : "#d3f9d8"} stroke={fast ? "#f76707" : "#2f9e44"} strokeWidth={14} />
    {fast ? <g><path d="M22 -84 L-40 12 H-4 L-22 84 L48 -18 H10 Z" fill="#ffd43b" stroke={OUT} strokeWidth={7} strokeLinejoin="round" /><path d="M-92 -26 H-52 M-98 8 H-62 M-88 42 H-50" stroke="#f76707" strokeWidth={10} strokeLinecap="round" /></g>
      : <g transform="translate(-4 52) scale(0.78)"><Snail t={0} still /></g>}
  </g>
);
