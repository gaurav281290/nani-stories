// Nani's Story Garden: ninth character set (The Elephants and the Mice). Original artwork.
// Same style as art2-8: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Mouse } from "./art6";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);
const hex = (c: string) => {
  const n = parseInt(c.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (c: string, d: string, f: number) => {
  const a = hex(c), b = hex(d);
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * f).toString(16).padStart(2, "0")).join("");
};

type P = [number, number];
// tapered trunk: a bezier sampled into a polygon, thick at the face and thin at the tip
const trunkPath = (a: P, b: P, c: P, d: P, w0: number, w1: number) => {
  const left: string[] = [], right: string[] = [], rings: string[] = [];
  const N = 22;
  for (let i = 0; i <= N; i++) {
    const q = i / N, r = 1 - q;
    const x = r * r * r * a[0] + 3 * r * r * q * b[0] + 3 * r * q * q * c[0] + q * q * q * d[0];
    const y = r * r * r * a[1] + 3 * r * r * q * b[1] + 3 * r * q * q * c[1] + q * q * q * d[1];
    const dx = 3 * r * r * (b[0] - a[0]) + 6 * r * q * (c[0] - b[0]) + 3 * q * q * (d[0] - c[0]);
    const dy = 3 * r * r * (b[1] - a[1]) + 6 * r * q * (c[1] - b[1]) + 3 * q * q * (d[1] - c[1]);
    const l = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * q) / 2, nx = -dy / l, ny = dx / l;
    left.push(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`);
    right.unshift(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`);
    if (i > 5 && i < N - 1 && i % 3 === 0) rings.push(`M${x - nx * w * 0.75} ${y - ny * w * 0.75} L${x + nx * w * 0.2} ${y + ny * w * 0.2}`);
  }
  return { d: `M${left.join(" L")} L${right.join(" L")} Z`, rings: rings.join(" ") };
};

// ---------- an elephant (side view, ~400 tall at scale 1, origin = feet, faces right) ----------
// actions: doze (eyes shut, swaying) idle walk happy (trunk up) sad scared trumpet (trunk up, calling) struggle (in the net) think
export const Elephant: React.FC<{ t: number; action: string; talk: number; tint?: string; crown?: boolean; seed?: number; royal?: boolean; rider?: React.ReactNode }> = ({ t, action, talk, tint = "#93a5c4", crown, seed = 0, royal, rider }) => {
  const nap = action === "nap", doze = action === "doze" || nap, walk = action === "walk" || action === "doze", happy = action === "happy", sad = action === "sad", think = action === "think";
  const struggle = action === "struggle", trumpet = action === "trumpet", scared = action === "scared" || struggle;
  const id = `el${tint.replace("#", "")}${seed}`;
  const dark = mix(tint, "#1b1b3a", 0.32), light = mix(tint, "#ffffff", 0.42), far = mix(tint, "#1b1b3a", 0.22);
  const step = walk ? Math.sin(t / 5 + seed) * 15 : 0;
  const bob = walk ? -Math.abs(Math.sin(t / 5 + seed)) * 8 : happy ? -Math.abs(Math.sin(t / 6 + seed)) * 10 : Math.sin(t / 15 + seed) * 2;
  const shake = struggle ? Math.sin(t / 1.6) * 7 : 0;
  const ear = Math.sin(t / (happy || scared ? 4 : 11) + seed) * (happy || scared ? 12 : 6);
  const sw = Math.sin(t / 10 + seed) * 12;
  const m = Math.max(talk, trumpet ? 0.8 : 0, happy ? 0.35 : 0);
  const up = happy || trumpet;
  const tr = action === "swing"
    ? trunkPath([62, 6], [150, 70], [70 + sw * 0.8, 250], [252 + sw * 1.6, 128], 62, 30)
    : action === "feed" ? trunkPath([62, 6], [150, 40], [150, 120], [178, 206 + Math.sin(t / 6) * 8], 62, 28)
    : up
    ? trunkPath([62, 6], [150, 46], [172, -50], [126 + sw * 0.6, -142], 62, 28)
    : sad ? trunkPath([62, 6], [112, 50], [84, 130], [78 + sw * 0.4, 206], 62, 28)
    : think ? trunkPath([62, 6], [130, 50], [150, 110], [78, 62], 62, 26)
    : trunkPath([62, 6], [124, 46], [84, 140], [132 + sw, 186], 62, 28);
  const leg = (x: number, s: number, c: string, k: string) => (
    <g key={k} transform={`rotate(${s} ${x} -150)`}>
      <path d={`M${x - 33} -134 Q${x - 33} -172 ${x} -172 Q${x + 33} -172 ${x + 33} -134 L${x + 32} -14 Q${x + 33} 0 ${x + 18} 0 L${x - 16} 0 Q${x - 31} 0 ${x - 31} -14 Z`} fill={c} />
      <path d={`M${x - 33} -128 L${x - 31} -14 Q${x - 31} 0 ${x - 16} 0 L${x + 18} 0 Q${x + 33} 0 ${x + 32} -14 L${x + 33} -128`} fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      {[-16, 2, 20].map((q) => <path key={q} d={`M${x + q - 7} -3 q7 -15 14 0 Z`} fill="#f1e9dc" stroke={OUT} strokeWidth={2} />)}
    </g>
  );
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <radialGradient id={`${id}b`} cx="0.42" cy="0.22" r="0.9"><stop offset="0" stopColor={light} /><stop offset="0.6" stopColor={tint} /><stop offset="1" stopColor={dark} /></radialGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tint} stopOpacity={0} /><stop offset="0.28" stopColor={tint} /><stop offset="1" stopColor={mix(tint, "#ffffff", 0.12)} /></linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={tint} /><stop offset="1" stopColor={light} /></linearGradient>
      </defs>
      <ellipse cx={20} cy={4} rx={200} ry={16} fill="rgba(0,0,0,0.16)" />
      {leg(-62, -step, far, "l1")}
      {leg(112, step, far, "l2")}
      <g transform={`translate(0 ${bob})`}>
        {/* tail */}
        <path d={`M-160 -260 Q-206 ${-220 + sw} -196 ${-150 + sw}`} stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d={`M-160 -260 Q-206 ${-220 + sw} -196 ${-150 + sw}`} stroke={tint} strokeWidth={8} fill="none" strokeLinecap="round" />
        <path d={`M-196 ${-156 + sw} q-18 22 -4 36 q16 -10 12 -34 Z`} fill="#343a40" stroke={OUT} strokeWidth={3} />
        {/* body, long and fairly flat on top */}
        <path d="M-176 -210 Q-176 -334 -40 -338 Q110 -344 158 -262 Q178 -170 130 -118 Q0 -84 -130 -116 Q-176 -150 -176 -210 Z" fill={`url(#${id}b)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {royal && <g>
          <path d="M-112 -332 Q-20 -348 74 -326 Q92 -250 80 -176 Q-16 -152 -122 -178 Q-134 -256 -112 -332 Z" fill="#c2255c" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-114 -200 Q-16 -176 78 -198" stroke="#ffd43b" strokeWidth={13} fill="none" />
          {[-84, -36, 12, 58].map((x) => <path key={x} d={`M${x} -292 l15 21 l-15 21 l-15 -21 Z`} fill="#ffd43b" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />)}
          {[-108, -76, -44, -12, 20, 52, 76].map((x, i) => <circle key={x} cx={x} cy={-166 + Math.abs(i - 3) * -3} r={8} fill="#ffd43b" stroke={OUT} strokeWidth={3} />)}
        </g>}
        <path d="M-120 -128 Q0 -100 110 -130" stroke={dark} strokeWidth={4} fill="none" opacity={0.5} strokeLinecap="round" />
      </g>
      {leg(-112, step, `url(#${id}l)`, "l3")}
      {leg(62, -step, `url(#${id}l)`, "l4")}
      {/* head */}
      <g transform={`translate(172 ${-296 + bob + (sad ? 22 : 0)}) rotate(${sad ? 10 : up ? -9 : think ? -4 : Math.sin(t / 20 + seed) * 2.5})`}>
        {/* mouth behind the trunk */}
        <path d={`M6 58 Q40 ${72 + m * 34} 76 48 L60 28 L6 40 Z`} fill={m > 0.05 ? "#7a2626" : tint} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-70 -8 Q-72 -92 8 -94 Q84 -92 88 -12 Q88 50 34 64 Q-60 66 -70 -8 Z" fill={`url(#${id}b)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {/* tusk */}
        <path d="M40 40 Q62 78 104 70 Q78 60 66 32 Z" fill="#fff9ec" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        {/* somebody sits in the curl of the trunk */}
        {rider && <g transform={`translate(${168 + sw * 1.1} 206) rotate(${sw * 0.5}) scale(0.92)`}>{rider}</g>}
        {/* trunk */}
        <path d={tr.d} fill={`url(#${id}t)`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d={tr.rings} stroke={dark} strokeWidth={3.5} strokeLinecap="round" opacity={0.7} />
        <ellipse cx={58} cy={-2} rx={25} ry={24} fill={mix(tint, "#ffffff", 0.18)} />
        {/* smile / frown on the cheek */}
        <path d={sad || struggle ? "M2 50 Q16 36 32 44" : "M-2 34 Q12 54 34 46"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={-2} cy={22} r={12} fill="#f08c8c" opacity={0.45} />
        {/* eye */}
        <g transform={`translate(26 -28) scale(${scared ? 1.25 : 1} ${(scared ? 1.25 : 1) * blink(t, 5 + seed)})`}>
          {doze ? <path d="M-14 0 Q0 15 15 0" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /> : <>
          <ellipse rx={13} ry={16} fill="white" stroke={OUT} strokeWidth={3.5} />
          <circle cx={3} cy={think ? 5 : sad ? 5 : 2} r={8} fill="#1b1b1b" />
          <circle cx={6} cy={-2} r={3} fill="white" /></>}
        </g>
        <path d={sad || scared ? "M8 -50 L40 -60" : "M8 -54 Q26 -66 42 -52"} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        {/* ear */}
        <g transform={`rotate(${ear} -34 -44)`}>
          <path d="M-30 -62 Q-120 -96 -142 -16 Q-146 62 -84 82 Q-46 78 -26 22 Q-16 -20 -30 -62 Z" fill={mix(tint, "#ffffff", 0.12)} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-46 -42 Q-104 -62 -118 -10 Q-118 44 -82 56 Q-58 48 -44 12 Q-36 -14 -46 -42 Z" fill="#f3b6a4" opacity={0.8} />
        </g>
        {royal && <g>
          <path d="M-40 -84 Q8 -104 58 -80 L62 -62 Q10 -84 -46 -64 Z" fill="#c2255c" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={14} cy={-80} r={13} fill="#ffd43b" stroke={OUT} strokeWidth={4} /><circle cx={14} cy={-80} r={5} fill="#12b886" />
        </g>}
        {crown && (
          <g transform="translate(10 -90) rotate(4)">
            <path d="M-38 4 L-46 -44 L-20 -18 L0 -58 L20 -18 L46 -44 L38 4 Z" fill="#ffd43b" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-38 4 L38 4" stroke="#e8890c" strokeWidth={7} strokeLinecap="round" />
            <circle cx={0} cy={-18} r={7} fill="#f03e3e" stroke={OUT} strokeWidth={3} />
          </g>
        )}
        {trumpet && [0, 1, 2].map((i) => {
          const r = (t * 1.6 + i * 22) % 66;
          return <path key={i} d={`M${124 - r * 0.5} ${-172 - r} q${22 + r * 0.5} -20 ${44 + r} 0`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={1 - r / 66} />;
        })}
        {scared && <path d="M78 -78 q-11 20 0 29 q11 -9 0 -29" fill="#74c0fc" stroke={OUT} strokeWidth={3} />}
      </g>
    </g>
  );
};

// ---------- a big rope net over an elephant (origin = bottom centre, ~720 wide, 500 tall) ----------
export const BigNet: React.FC<{ t: number; shake?: boolean }> = ({ t, shake }) => {
  const w = 720, h = 500, j = shake ? Math.sin(t / 1.6) * 7 : 0;
  const top = (x: number) => h * Math.pow(Math.max(0, 1 - Math.pow(Math.abs((2 * x) / w), 2.6)), 0.5);
  const lines: string[] = [];
  for (let i = 1; i < 12; i++) {
    const x = -w / 2 + (w * i) / 12;
    lines.push(`M${x} 0 Q${x + j} ${-top(x) / 2} ${x * 0.9 + j} ${-top(x * 0.9)}`);
  }
  for (let k = 0; k <= 8; k++) {
    const f = k / 8;
    let d = "";
    for (let i = 0; i <= 40; i++) {
      const x = -w / 2 + (w * i) / 40;
      d += `${i ? "L" : "M"}${(x + j * f).toFixed(1)} ${(-top(x) * f + Math.sin(i / 2 + k) * 2).toFixed(1)}`;
    }
    lines.push(d);
  }
  return (
    <g>
      <g stroke={OUT} strokeWidth={9} fill="none" opacity={0.35}>{lines.map((d, i) => <path key={i} d={d} />)}</g>
      <g stroke="#b98a50" strokeWidth={5.5} fill="none">{lines.map((d, i) => <path key={i} d={d} />)}</g>
      {[-356, -180, 0, 180, 356].map((x, i) => (
        <g key={i}><path d={`M${x - 9} -30 L${x + 9} -30 L${x + 3} 12 L${x - 3} 12 Z`} fill="#8a5a2b" stroke={OUT} strokeWidth={3} /><ellipse cx={x} cy={-30} rx={13} ry={6} fill="#b07a43" stroke={OUT} strokeWidth={3} /></g>
      ))}
    </g>
  );
};

// ---------- a trampled burrow: flattened earth with cracks (origin = bottom centre) ----------
export const BrokenBurrow: React.FC = () => (
  <g>
    <path d="M-160 0 Q-130 -44 -70 -40 L-44 -20 L-10 -46 L26 -18 L60 -42 Q130 -42 160 0 Z" fill="#a0784f" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-44 -20 L-52 -4 M26 -18 L18 -2 M84 -34 L92 -14 M-100 -32 L-96 -12" stroke="#5c3d1e" strokeWidth={4} strokeLinecap="round" />
    {[[-190, -4, 13], [-128, -58, 10], [8, -70, 11], [120, -62, 9], [188, -6, 14]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#8a6238" stroke={OUT} strokeWidth={3.5} />
    ))}
  </g>
);

// ---------- puffs of dust under heavy feet (origin = ground centre) ----------
export const Dust: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[-300, -170, -40, 90, 220, 330].map((x, i) => {
      const r = ((t + i * 9) % 30) / 30;
      return <g key={i} opacity={0.75 * (1 - r)} transform={`translate(${x - r * 30} ${-r * 34}) scale(${0.6 + r * 0.8})`}>
        <circle r={26} fill="#e8d3ab" /><circle cx={26} cy={6} r={18} fill="#e8d3ab" /><circle cx={-24} cy={7} r={17} fill="#e8d3ab" />
      </g>;
    })}
  </g>
);

// ---------- n mice sitting in a line, e.g. on the elephant's back (counting prop) ----------
export const MouseRow: React.FC<{ t: number; n: number }> = ({ t, n }) => {
  const whole = Math.floor(n + 1e-6);
  return (
    <g>
      {[-212, -106, 0, 106, 212].slice(0, whole).map((x, i) => (
        <g key={i} transform={`translate(${x} ${[10, 2, 0, 2, 12][i]}) scale(0.72)`}>
          <Mouse t={t + i * 9} action={i === whole - 1 ? "wave" : "idle"} talk={0} crown={i === 0} tint={MICE[i]} />
        </g>
      ))}
    </g>
  );
};
export const MICE = ["#b8bfc7", "#c9a27c", "#d9d2c5", "#a58d7f", "#aeb9cf"];
