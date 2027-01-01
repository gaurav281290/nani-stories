// Nani's Story Garden: tenth character set (The Crows and the Snake). Original artwork.
// Same style as art2-9: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);
type P = [number, number];

// ---------- Sarpu the snake (origin = ground centre, faces right, ~330 tall coiled) ----------
// actions: idle (coiled) tall (stretches up) slither (moves along) angry scared laugh think
export const Snake: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const is = (...a: string[]) => a.includes(action);
  const move = is("slither", "flee"), scared = is("scared", "flee"), angry = is("angry", "tall");
  const sway = Math.sin(t / 13) * 10 + (is("laugh") ? Math.sin(t / 2.4) * 6 : 0) + (action === "scared" ? Math.sin(t / 1.5) * 5 : 0);
  const m = Math.max(talk, is("laugh") ? 0.5 : scared ? 0.5 : 0);
  const line = (pts: P[]) => "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L");
  let head: P, neck: string, body: React.ReactNode = null;
  if (move) {
    const pts: P[] = [];
    for (let i = 0; i <= 60; i++) {
      const x = -330 + i * 7.5, k = Math.min(1, i / 14);
      pts.push([x, -26 - (Math.sin(i / 5.2 - t / (scared ? 2.4 : 4)) + 1) * 24 * k]);
    }
    const e = pts[60];
    head = [176 + sway * 0.4, -150];
    neck = `${line(pts)} Q${e[0] + 64} ${e[1]} ${head[0] - 8} ${head[1] + 14}`;
  } else {
    const h = is("tall") ? 470 : scared ? 215 : 290;
    head = [46 + sway, -h];
    neck = `M-20 -120 C150 -130 ${130 + sway} ${-h * 0.5 - 30} ${24 + sway * 0.5} ${-h * 0.62} S${-24 + sway} ${-h + 40} ${head[0] - 10} ${head[1] + 10}`;
    const ring = (cx: number, cy: number, rx: number, ry: number) => (
      <g key={cy}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#sn10)" stroke={OUT} strokeWidth={5} />
        {[-0.62, -0.22, 0.22, 0.62].map((q) => <ellipse key={q} cx={cx + rx * q} cy={cy + ry * 0.12} rx={15} ry={9} fill="#ffd43b" stroke={OUT} strokeWidth={2.5} opacity={0.95} />)}
      </g>
    );
    body = (
      <g>
        <path d={`M110 -24 Q190 -14 ${214} ${-46 + Math.sin(t / 5) * 10}`} stroke={OUT} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d={`M110 -24 Q190 -14 ${214} ${-46 + Math.sin(t / 5) * 10}`} stroke="#845ef7" strokeWidth={17} fill="none" strokeLinecap="round" />
        {ring(0, -34, 150, 36)}{ring(-4, -78, 122, 33)}{ring(-6, -116, 92, 29)}
      </g>
    );
  }
  return (
    <g>
      <defs>
        <linearGradient id="sn10" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b197fc" /><stop offset="1" stopColor="#7048e8" /></linearGradient>
        <radialGradient id="snh10" cx="0.45" cy="0.3" r="0.9"><stop offset="0" stopColor="#c5b3ff" /><stop offset="1" stopColor="#7950f2" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={move ? 300 : 170} ry={13} fill="rgba(0,0,0,0.16)" />
      {body}
      <path d={neck} stroke={OUT} strokeWidth={58} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={neck} stroke="#845ef7" strokeWidth={48} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={neck} stroke="#ffe066" strokeWidth={17} strokeDasharray="3 26" fill="none" strokeLinecap="round" />
      <g transform={`translate(${head[0]} ${head[1]}) rotate(${is("tall") ? -14 : scared ? 6 : Math.sin(t / 17) * 4})`}>
        {/* tongue */}
        {!scared && Math.sin(t / 9) > -0.2 && <path d={`M78 12 q24 ${Math.sin(t / 2) * 5} 40 4 m0 0 l16 -9 m-16 9 l16 9`} stroke="#f03e3e" strokeWidth={5} fill="none" strokeLinecap="round" />}
        {m > 0.05 && <path d={`M6 22 L80 14 Q70 ${34 + m * 34} 34 ${38 + m * 26} Q8 36 6 22 Z`} fill="#7a2626" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
        <path d="M-58 0 Q-60 -52 0 -58 Q52 -58 88 -12 Q100 10 78 20 Q30 34 -22 32 Q-58 28 -58 0 Z" fill="url(#snh10)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={80} cy={-6} r={3.5} fill={OUT} />
        {m <= 0.05 && <path d={scared ? "M30 22 Q52 8 78 16" : "M22 12 Q50 30 82 10"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />}
        <path d="M-34 -42 l16 -10 l14 12 l-16 9 Z" fill="#ffd43b" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        {([[8, -26], [44, -22]] as P[]).map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${scared ? 1.3 : 1} ${(scared ? 1.3 : 1) * blink(t, 3)})`}>
            <ellipse rx={15} ry={17} fill="white" stroke={OUT} strokeWidth={3.5} />
            <circle cx={4} cy={is("tall") ? -5 : 2} r={8} fill="#1b1b1b" /><circle cx={7} cy={-3} r={3} fill="white" />
          </g>
        ))}
        <path d={scared ? "M-8 -50 L14 -60 M40 -56 L62 -46" : angry ? "M-10 -56 L18 -44 M36 -42 L60 -50" : "M-8 -52 Q6 -60 20 -52 M34 -50 Q48 -56 60 -46"} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={-12} cy={8} r={11} fill="#f783ac" opacity={0.55} />
        {scared && <path d="M-44 -70 q-11 20 0 29 q11 -9 0 -29" fill="#74c0fc" stroke={OUT} strokeWidth={3} />}
      </g>
    </g>
  );
};

// ---------- a twig nest (origin = bottom centre, ~260 wide). kind: eggs | chicks | empty; n = how many ----------
const Egg: React.FC = () => (
  <g><ellipse cx={0} cy={-34} rx={27} ry={35} fill="#c3f0ea" stroke={OUT} strokeWidth={4} />
    <circle cx={-8} cy={-44} r={4} fill="#66b8ae" /><circle cx={9} cy={-30} r={5} fill="#66b8ae" /><circle cx={4} cy={-52} r={3} fill="#66b8ae" />
    <ellipse cx={-11} cy={-54} rx={5} ry={8} fill="#fff" opacity={0.8} /></g>
);
const Chick: React.FC<{ t: number; i: number; brown?: boolean }> = ({ t, i, brown }) => {
  const open = 0.35 + 0.65 * Math.abs(Math.sin(t / 5 + i * 1.3)), b = -Math.abs(Math.sin(t / 7 + i)) * 9;
  return (
    <g transform={`translate(0 ${b})`}>
      <ellipse cx={0} cy={-24} rx={33} ry={34} fill={brown ? "#b07840" : "#495064"} stroke={OUT} strokeWidth={4} />
      <circle cx={0} cy={-66} r={31} fill={brown ? "#d9a066" : "#5c647c"} stroke={OUT} strokeWidth={4} />
      <path d="M-8 -94 q-6 -18 4 -24 M4 -96 q2 -16 13 -18" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d={`M-13 -62 L0 ${-70 - open * 9} L13 -62 Z`} fill="#ffa94d" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M-13 -60 L0 ${-52 + open * 12} L13 -60 Z`} fill="#f76707" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
      {[-15, 15].map((x) => <g key={x} transform={`translate(${x} -78) scale(1 ${blink(t, i + 4)})`}><circle r={9} fill="white" stroke={OUT} strokeWidth={2.5} /><circle cx={1} cy={1} r={5} fill="#1b1b1b" /><circle cx={3} cy={-1} r={2} fill="white" /></g>)}
      <circle cx={-22} cy={-58} r={5} fill="#f783ac" opacity={0.7} /><circle cx={22} cy={-58} r={5} fill="#f783ac" opacity={0.7} />
    </g>
  );
};
export const Nest: React.FC<{ t: number; kind?: string; n?: number }> = ({ t, kind = "eggs", n = 3 }) => (
  <g>
    <ellipse cx={0} cy={-64} rx={118} ry={26} fill="#6b4423" stroke={OUT} strokeWidth={5} />
    {kind !== "empty" && [...Array(Math.max(0, Math.floor(n + 1e-6)))].map((_, i, a) => (
      <g key={i} transform={`translate(${(i - (a.length - 1) / 2) * 66} ${-50 - (i % 2) * 5}) rotate(${kind === "eggs" ? (i - (a.length - 1) / 2) * 9 : 0})`}>{kind === "chicks" || kind === "sparrowchicks" ? <Chick t={t} i={i} brown={kind === "sparrowchicks"} /> : <Egg />}</g>
    ))}
    <path d="M-130 -70 Q-112 2 0 4 Q112 2 130 -70 Q70 -36 0 -38 Q-70 -36 -130 -70 Z" fill="#a9713c" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-112 -48 L-50 -14 M-84 -32 L-8 -24 M-40 -34 L40 -6 M12 -34 L-34 -4 M60 -38 L20 -8 M106 -50 L52 -10 M84 -34 L4 -14" stroke="#6b4423" strokeWidth={5} strokeLinecap="round" />
    <path d="M-100 -54 L-30 -20 M-20 -28 L60 -12 M98 -46 L30 -20" stroke="#d9a35b" strokeWidth={4} strokeLinecap="round" />
    <path d="M-128 -66 l-22 -12 M126 -66 l24 -8 M-112 -42 l-20 2 M112 -42 l18 8" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
  </g>
);

// ---------- the big banyan: a long branch to the right holds the nest; a hole between the roots ----------
// origin = base centre. Branch top is at y = -430 for x 120..480. kind as in Nest, plus "|loot" to show the necklace in the hole.
export const NestTree: React.FC<{ t: number; kind?: string; n?: number }> = ({ t, kind = "eggs", n = 3 }) => {
  const [k, loot] = kind.split("|"), sway = Math.sin(t / 40) * 1.2;
  const leaf = (pts: number[][], a: string) => pts.map(([x, y, r], i) => <circle key={`${a}${i}`} cx={x} cy={y} r={r} fill={a} />);
  const blobs = [[-250, -600, 120], [-130, -700, 140], [40, -750, 150], [210, -720, 135], [350, -650, 110], [-60, -600, 120], [130, -630, 110], [-330, -540, 84]];
  return (
    <g>
      <defs>
        <linearGradient id="nt10" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9713c" /><stop offset="1" stopColor="#74451f" /></linearGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={250} ry={20} fill="rgba(0,0,0,0.16)" />
      {/* branches behind */}
      <path d="M-40 -380 Q-150 -440 -230 -560" stroke={OUT} strokeWidth={58} fill="none" strokeLinecap="round" />
      <path d="M-40 -380 Q-150 -440 -230 -560" stroke="#8a5a2b" strokeWidth={48} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 -500)`}>
        {blobs.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r + 5} fill={OUT} />)}
        {leaf(blobs.slice(0, 5), "#2f9e44")}{leaf(blobs.slice(5), "#37b24d")}
        {leaf([[-150, -730, 80], [30, -790, 84], [210, -760, 72], [-270, -630, 60], [340, -680, 56], [80, -670, 60]], "#51cf66")}
        {[[-200, -690], [0, -700], [160, -800], [280, -690], [-60, -800], [120, -600], [-290, -560]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={11} fill="#f03e3e" stroke={OUT} strokeWidth={3} />)}
      </g>
      {/* trunk, roots and the nest branch */}
      <path d="M-210 0 Q-120 -30 -104 -150 Q-96 -330 -112 -520 L90 -540 Q84 -470 130 -438 Q300 -420 486 -446 Q496 -420 470 -408 Q300 -374 150 -372 Q100 -360 98 -290 Q96 -120 120 -60 Q150 -16 220 0 Z" fill="url(#nt10)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-60 -480 Q-50 -360 -62 -240 M20 -500 Q34 -360 24 -250 M66 -330 Q60 -230 72 -150 M-84 -160 Q-92 -80 -130 -30" stroke="#5c3a1a" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* hanging roots */}
      {[-170, -210, 400, 440].map((x, i) => <path key={x} d={`M${x} ${i < 2 ? -500 : -412} q${Math.sin(t / 20 + i) * 8} 60 0 ${i % 2 ? 90 : 130}`} stroke="#8a5a2b" strokeWidth={7} fill="none" strokeLinecap="round" />)}
      {/* the hole */}
      <path d="M-76 0 Q-82 -120 0 -124 Q82 -120 76 0 Z" fill="#2b1a0e" stroke={OUT} strokeWidth={6} />
      <path d="M-76 0 Q-82 -120 0 -124 Q82 -120 76 0" stroke="#c98f4e" strokeWidth={7} fill="none" transform="translate(0 -3) scale(1.07)" />
      {loot && <g transform="translate(0 -62) scale(0.62)"><Necklace t={t} /></g>}
      {k !== "none" && <g transform="translate(300 -418)"><Nest t={t} kind={k} n={n} /></g>}
    </g>
  );
};

// ---------- the queen's golden necklace (origin = centre, ~170 wide) ----------
export const Necklace: React.FC<{ t: number; hang?: boolean }> = ({ t, hang }) => (
  <g>
    {hang && <path d="M-74 -8 Q-70 -70 0 -118 Q70 -70 74 -8" stroke={OUT} strokeWidth={21} fill="none" strokeLinecap="round" />}
    <path d={hang ? "M-74 -8 Q-70 50 0 56 Q70 50 74 -8" : "M-74 -62 Q-84 46 0 56 Q84 46 74 -62"} stroke={OUT} strokeWidth={21} fill="none" strokeLinecap="round" />
    <path d={hang ? "M0 -118 Q-70 -70 -74 -8 Q-70 50 0 56 Q70 50 74 -8 Q70 -70 0 -118" : "M-74 -62 Q-84 46 0 56 Q84 46 74 -62"} stroke="#ffd43b" strokeWidth={13} fill="none" strokeLinecap="round" />
    {[[-74, -8, "#f03e3e"], [-46, 40, "#40c057"], [46, 40, "#40c057"], [74, -8, "#f03e3e"]].map(([x, y, c], i) => <circle key={i} cx={x as number} cy={y as number} r={13} fill={c as string} stroke={OUT} strokeWidth={4} />)}
    <path d="M0 40 L28 66 L0 102 L-28 66 Z" fill="#4dabf7" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-10 62 L0 52 L6 60" stroke="white" strokeWidth={4} fill="none" strokeLinecap="round" />
    {[[-96, -50], [98, 22], [44, 96], [-52, 84]].map(([x, y], i) => {
      const k = Math.max(0, Math.sin(t / 7 + i * 1.7));
      return <path key={i} transform={`translate(${x} ${y}) scale(${k})`} d="M0 -24 L5 -5 L24 0 L5 5 L0 24 L-5 5 L-24 0 L-5 -5 Z" fill="#fff9db" stroke="#f59f00" strokeWidth={2.5} />;
    })}
  </g>
);

// ---------- a low table with a cushion; kind "necklace" shows the necklace on it ----------
export const JewelTable: React.FC<{ t: number; kind?: string }> = ({ t, kind }) => (
  <g>
    <ellipse cx={0} cy={2} rx={160} ry={14} fill="rgba(0,0,0,0.16)" />
    {[-110, 110].map((x) => <path key={x} d={`M${x - 16} -90 L${x - 10} 0 L${x + 10} 0 L${x + 16} -90 Z`} fill="#c2702b" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />)}
    <rect x={-150} y={-112} width={300} height={34} rx={12} fill="#e8890c" stroke={OUT} strokeWidth={5} />
    <path d="M-110 -112 Q-130 -164 -90 -160 Q0 -176 90 -160 Q130 -164 110 -112 Z" fill="#e64980" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-100 -124 Q0 -136 100 -124" stroke="#ffd43b" strokeWidth={5} fill="none" />
    {kind === "necklace" && <g transform="translate(0 -206) scale(0.95)"><Necklace t={t} /></g>}
  </g>
);

// ---------- a storybook palace (origin = bottom centre, ~1000 wide, ~640 tall) ----------
export const Palace: React.FC<{ t: number }> = ({ t }) => {
  const dome = (x: number, y: number, r: number, c: string) => (
    <g key={x} transform={`translate(${x} ${y})`}>
      <path d={`M${-r} 0 Q${-r * 1.25} ${-r * 0.9} 0 ${-r * 1.55} Q${r * 1.25} ${-r * 0.9} ${r} 0 Z`} fill={c} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M0 ${-r * 1.55} L0 ${-r * 1.55 - 60}`} stroke={OUT} strokeWidth={6} />
      <path d={`M2 ${-r * 1.55 - 60} q26 ${Math.sin(t / 8 + x) * 7} 48 10 q-22 8 -48 18 Z`} fill="#f03e3e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${-r * 0.5} -10 Q${-r * 0.6} ${-r * 0.8} 0 ${-r * 1.3} M${r * 0.5} -10 Q${r * 0.6} ${-r * 0.8} 0 ${-r * 1.3}`} stroke="rgba(255,255,255,0.45)" strokeWidth={5} fill="none" />
    </g>
  );
  const arch = (x: number, y: number, w: number, h: number, c: string) => <path key={`${x}${y}`} d={`M${x - w} ${y} L${x - w} ${y - h} Q${x - w} ${y - h - w} ${x} ${y - h - w * 1.5} Q${x + w} ${y - h - w} ${x + w} ${y - h} L${x + w} ${y} Z`} fill={c} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />;
  return (
    <g>
      <rect x={-500} y={-250} width={1000} height={250} fill="#ffd8a8" stroke={OUT} strokeWidth={6} />
      {[-430, 430].map((x) => <g key={x}><rect x={x - 78} y={-380} width={156} height={380} fill="#ffc078" stroke={OUT} strokeWidth={6} />{dome(x, -380, 84, "#e64980")}{arch(x, -230, 28, 50, "#845ef7")}</g>)}
      <rect x={-190} y={-390} width={380} height={390} fill="#ffe8cc" stroke={OUT} strokeWidth={6} />
      {dome(0, -390, 160, "#f783ac")}
      {[-110, 0, 110].map((x) => arch(x, -270, 30, 34, "#845ef7"))}
      {arch(0, 0, 80, 130, "#9c5221")}
      {[-300, 300].map((x) => arch(x, -60, 42, 70, "#845ef7"))}
      <path d="M-500 -250 L-190 -250 M190 -250 L500 -250" stroke="#f76707" strokeWidth={16} />
    </g>
  );
};

// ---------- Rani, the queen (front view, ~400 tall at scale 1, origin = feet) ----------
// actions: idle happy surprised (arms up) point wave
export const Rani: React.FC<{ t: number; action: string; talk: number; necklace?: boolean }> = ({ t, action, talk, necklace }) => {
  const is = (...a: string[]) => a.includes(action);
  const bob = is("happy") ? -Math.abs(Math.sin(t / 6)) * 10 : Math.sin(t / 15) * 2;
  const wv = Math.sin(t / 4) * 12, sur = is("surprised");
  const m = Math.max(talk, sur ? 0.5 : 0);
  let hl: P = [-70, -190], hr: P = [70, -190], el: P = [-104, -232], er: P = [104, -232];
  if (sur) { hl = [-112, -326 + wv / 3]; hr = [112, -326 - wv / 3]; el = [-118, -250]; er = [118, -250]; }
  else if (is("point")) { hr = [160, -286 + wv / 3]; er = [108, -262]; }
  else if (is("wave")) { hr = [112, -352 + wv]; er = [124, -270]; }
  else if (is("happy")) { hl = [-26, -226]; hr = [26, -226]; el = [-100, -200]; er = [100, -200]; }
  const arm = (a: P, b: P, c: P) => { const d = `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`; return (
    <g><path d={d} stroke={OUT} strokeWidth={31} fill="none" strokeLinecap="round" /><path d={d} stroke="#d99a6c" strokeWidth={23} fill="none" strokeLinecap="round" />
      <circle cx={c[0]} cy={c[1]} r={15} fill="#d99a6c" stroke={OUT} strokeWidth={4} />
      <path d={`M${a[0]} ${a[1]} L${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`} stroke={OUT} strokeWidth={38} strokeLinecap="round" /><path d={`M${a[0]} ${a[1]} L${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`} stroke="#0ca678" strokeWidth={30} strokeLinecap="round" /></g>
  ); };
  return (
    <g>
      <defs>
        <linearGradient id="rn10" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f06595" /><stop offset="1" stopColor="#c2255c" /></linearGradient>
        <radialGradient id="rnf10" cx="0.45" cy="0.35" r="0.8"><stop offset="0" stopColor="#f2c39b" /><stop offset="1" stopColor="#d99a6c" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={140} ry={13} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(0 ${bob})`}>
        {/* veil behind */}
        <path d="M-60 -386 Q-130 -260 -118 -70 L118 -70 Q130 -260 60 -386 Z" fill="#ffa8c5" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {/* long skirt */}
        <path d="M-46 -196 Q-120 -90 -138 -8 Q0 20 138 -8 Q120 -90 46 -196 Z" fill="url(#rn10)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-134 -30 Q0 0 134 -30" stroke="#ffd43b" strokeWidth={14} fill="none" />
        {[-70, -24, 24, 70].map((x) => <path key={x} d={`M${x * 0.45} -180 L${x * 1.15} -36`} stroke="#a61e4d" strokeWidth={4} opacity={0.55} />)}
        {/* blouse */}
        <path d="M-52 -292 Q0 -304 52 -292 L48 -186 Q0 -174 -48 -186 Z" fill="#12b886" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-48 -190 Q0 -178 48 -190" stroke="#ffd43b" strokeWidth={10} fill="none" />
        <rect x={-15} y={-312} width={30} height={26} fill="#d99a6c" />
        {necklace && <g transform="translate(0 -262) scale(0.46)"><Necklace t={t} /></g>}
        {arm([-48, -274], el, hl)}{arm([48, -274], er, hr)}
        {/* head */}
        <g transform={`translate(0 -352) rotate(${Math.sin(t / 19) * 3})`}>
          <circle r={56} fill="#2b1a0e" stroke={OUT} strokeWidth={4} cy={-6} />
          <circle r={50} cy={4} fill="url(#rnf10)" stroke={OUT} strokeWidth={4} />
          <path d="M-51 0 Q-50 -56 0 -54 Q50 -56 51 0 Q36 -32 0 -42 Q-36 -32 -51 0 Z" fill="#2b1a0e" />
          <path d="M-46 -42 L-56 -88 L-26 -62 L0 -104 L26 -62 L56 -88 L46 -42 Q0 -60 -46 -42 Z" fill="#ffd43b" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <circle cx={0} cy={-68} r={8} fill="#f03e3e" stroke={OUT} strokeWidth={3} />
          <circle cx={0} cy={-22} r={5} fill="#e03131" />
          {[-19, 19].map((x) => (
            <g key={x} transform={`translate(${x} 2) scale(${sur ? 1.25 : 1} ${(sur ? 1.25 : 1) * blink(t, 8)})`}>
              <ellipse rx={10} ry={12} fill="white" stroke={OUT} strokeWidth={3} /><circle cx={2} cy={1} r={6.5} fill="#1b1b1b" /><circle cx={4} cy={-2} r={2.3} fill="white" />
            </g>
          ))}
          <path d={sur ? "M-32 -20 L-10 -26 M10 -26 L32 -20" : "M-31 -16 Q-19 -24 -8 -16 M8 -16 Q19 -24 31 -16"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={-31} cy={20} r={8} fill="#f08c8c" opacity={0.55} /><circle cx={31} cy={20} r={8} fill="#f08c8c" opacity={0.55} />
          {m > 0.05 ? <ellipse cx={0} cy={30} rx={11} ry={4 + m * 9} fill="#7a2626" stroke={OUT} strokeWidth={3} /> : <path d="M-14 26 Q0 38 14 26" stroke="#a51111" strokeWidth={5} fill="none" strokeLinecap="round" />}
          {[-51, 51].map((x) => <circle key={x} cx={x} cy={24} r={7} fill="#ffd43b" stroke={OUT} strokeWidth={3} />)}
        </g>
      </g>
    </g>
  );
};

// ---------- a big up / down arrow (Short: up or down?) ----------
export const Arrow: React.FC<{ t: number; kind?: string }> = ({ t, kind = "up" }) => (
  <g transform={`rotate(${kind === "down" ? 180 : 0}) translate(0 ${Math.sin(t / 5) * 14})`}>
    <path d="M0 -120 L92 -14 L42 -14 L42 110 L-42 110 L-42 -14 L-92 -14 Z" fill={kind === "down" ? "#ff922b" : "#40c057"} stroke="white" strokeWidth={26} strokeLinejoin="round" />
    <path d="M0 -120 L92 -14 L42 -14 L42 110 L-42 110 L-42 -14 L-92 -14 Z" fill={kind === "down" ? "#ff922b" : "#40c057"} stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
  </g>
);
