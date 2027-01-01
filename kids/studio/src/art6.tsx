// Nani's Story Garden: sixth character set (The Doves and the Hunter's Net). Original artwork.
// Same style as art2-5: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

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

const DOVE_GREYS = ["#a5b4cf", "#b8c1d6", "#9aa9c6", "#c3c9da", "#aab7d0"];

// ---------- a dove (side view, ~170 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk talk peck happy sad scared think fly. tint: body colour (the king dove is whiter). crown: king's little crown.
export const Dove: React.FC<{ t: number; action: string; talk: number; seed?: number; tint?: string; crown?: boolean }> = ({ t, action, talk, seed = 0, tint, crown }) => {
  const fly = action === "fly" || action === "jump";
  const peck = action === "peck";
  const happy = action === "happy";
  const sad = action === "sad";
  const scared = action === "scared";
  const think = action === "think";
  const walk = action === "walk";
  const body = tint || DOVE_GREYS[seed % DOVE_GREYS.length];
  const id = `dv${body.replace("#", "")}${seed}`;
  const dark = mix(body, "#1b1b3a", 0.35), light = mix(body, "#ffffff", 0.5);
  const bob = fly ? Math.sin(t / 4 + seed) * 6 : happy ? -Math.abs(Math.sin(t / 5 + seed)) * 16 : walk ? -Math.abs(Math.sin(t / 4)) * 4 : Math.sin(t / 12 + seed) * 2;
  const shake = scared ? Math.sin(t * 1.9 + seed) * 3 : 0;
  const flap = fly ? Math.sin(t / 2.6 + seed) * 50 : happy ? Math.sin(t / 3) * 22 : scared ? Math.sin(t / 2) * 18 : 0;
  const step = walk ? Math.sin(t / 4) * 14 : 0;
  // head bob forward/down while pecking
  const pk = peck ? Math.max(0, Math.sin(t / 3.5 + seed)) : 0;
  const head: [number, number] = fly ? [64, -96] : peck ? [58 + pk * 18, -118 + pk * 70] : sad ? [50, -112] : think ? [44, -138] : [48, -134];
  const m = talk;
  return (
    <g transform={`translate(${shake} ${bob})`}>
      <defs>
        <radialGradient id={`${id}b`} cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor={light} /><stop offset="1" stopColor={dark} /></radialGradient>
        <linearGradient id={`${id}n`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8ce99a" /><stop offset="0.5" stopColor="#b197fc" /><stop offset="1" stopColor="#748ffc" /></linearGradient>
      </defs>
      {!fly && <ellipse cx={0} cy={2} rx={52} ry={8} fill="rgba(0,0,0,0.15)" />}
      {/* legs */}
      {!fly && [[-10, step], [12, -step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} -40)`}>
          <line x1={x} y1={-42} x2={x} y2={-6} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
          <line x1={x} y1={-42} x2={x} y2={-6} stroke="#f783ac" strokeWidth={4} strokeLinecap="round" />
          <path d={`M${x - 6} -3 L${x + 16} -3 M${x} -3 L${x + 8} -11`} stroke="#f783ac" strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
      {/* far wing when flying */}
      {fly && (
        <g transform={`rotate(${flap * 0.8 - 6} -4 -78)`}>
          <path d="M-4 -78 Q-30 -160 -96 -168 Q-74 -110 -4 -78 Z" fill={dark} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {/* tail */}
      <path d={fly ? "M-48 -70 L-104 -84 L-100 -54 Z" : "M-46 -72 L-92 -50 L-80 -34 Z"} fill={dark} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d={fly ? "M-96 -80 L-99 -58" : "M-86 -47 L-80 -39"} stroke="#343a40" strokeWidth={5} />
      {/* body */}
      <ellipse cx={0} cy={fly ? -72 : -70} rx={56} ry={fly ? 30 : 38} fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} transform={fly ? "rotate(-6 0 -72)" : ""} />
      {/* neck (shiny green-purple) */}
      <path d={`M24 -94 Q${(24 + head[0]) / 2 + 10} ${(-94 + head[1]) / 2} ${head[0]} ${head[1]}`} stroke={OUT} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M24 -94 Q${(24 + head[0]) / 2 + 10} ${(-94 + head[1]) / 2} ${head[0]} ${head[1]}`} stroke={`url(#${id}n)`} strokeWidth={26} fill="none" strokeLinecap="round" />
      {/* head */}
      <g transform={`translate(${head[0]} ${head[1]}) rotate(${peck ? 30 * pk : sad ? 16 : scared ? -8 : Math.sin(t / 18 + seed) * 5})`}>
        <circle r={22} fill={`url(#${id}b)`} stroke={OUT} strokeWidth={4} />
        {/* beak */}
        <path d={`M17 ${-3 - m * 4} L36 ${1 - m * 2} L18 4 Z`} fill="#495057" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
        <path d={`M18 4 L33 ${5 + m * 8} L16 ${8 + m * 5} Z`} fill="#343a40" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={16} cy={-4} r={3.5} fill="#f1f3f5" />
        <g transform={`translate(4 -6) scale(${scared ? 1.25 : 1} ${(scared ? 1.25 : 1) * blink(t, 3 + seed)})`}>
          <circle r={8} fill="#ff922b" stroke={OUT} strokeWidth={2.5} />
          <circle cx={1.5} cy={think ? -2 : sad ? 2 : 0.5} r={4.5} fill="#1b1b1b" />
          <circle cx={3} cy={-2} r={1.6} fill="white" />
        </g>
        <path d={sad || scared ? "M-6 -18 L12 -22" : think ? "M-4 -20 L12 -17" : "M-6 -18 Q3 -24 12 -18"} stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />
        <circle cx={-6} cy={7} r={5} fill="#f08c8c" opacity={0.4} />
        {crown && (
          <g transform="translate(-4 -20) scale(0.42)">
            <path d="M-30 0 L-34 -36 L-16 -16 L0 -44 L16 -16 L34 -36 L30 0 Z" fill="#ffd43b" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <circle cx={0} cy={-18} r={6} fill="#f03e3e" stroke={OUT} strokeWidth={3} />
          </g>
        )}
      </g>
      {/* near wing */}
      <g transform={`rotate(${fly ? flap - 12 : -flap} -6 -78)`}>
        {fly ? (
          <path d="M-6 -78 Q-20 -176 -112 -184 Q-84 -114 -6 -78 Z" fill={light} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        ) : (
          <path d="M-40 -84 Q-6 -104 30 -78 Q4 -48 -42 -58 Z" fill={mix(body, "#ffffff", 0.25)} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        )}
        {fly ? <path d="M-40 -118 L-78 -160 M-26 -104 L-58 -150" stroke={dark} strokeWidth={3} /> : <path d="M-26 -70 L2 -74 M-22 -62 L-2 -64" stroke={dark} strokeWidth={4} strokeLinecap="round" />}
      </g>
      {scared && (
        <g fill="#74c0fc" stroke={OUT} strokeWidth={2}>
          <path d="M84 -170 q-8 14 0 20 q8 -6 0 -20" />
        </g>
      )}
    </g>
  );
};

// ---------- Hiru the mouse (side view, ~120 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk run talk happy sad think nibble (fast teeth, head forward) wave
export const Mouse: React.FC<{ t: number; action: string; talk: number; tint?: string; crown?: boolean }> = ({ t, action, talk, tint, crown }) => {
  const gid = tint ? `msb${tint.replace("#", "")}` : "msb";
  const fur = tint || "#adb5bd";
  const walk = action === "walk";
  const run = action === "run";
  const happy = action === "happy" || action === "wave";
  const sad = action === "sad";
  const think = action === "think";
  const nibble = action === "nibble";
  const wave = action === "wave";
  const step = run ? Math.sin(t / 2) * 26 : walk ? Math.sin(t / 4) * 14 : 0;
  const bob = run ? -Math.abs(Math.sin(t / 2)) * 12 : walk ? -Math.abs(Math.sin(t / 4)) * 4 : happy ? -Math.abs(Math.sin(t / 5)) * 14 : nibble ? Math.sin(t * 1.3) * 2 : Math.sin(t / 13) * 2;
  const tail = Math.sin(t / 9) * 14;
  const m = nibble ? 0.35 + 0.35 * Math.abs(Math.sin(t * 1.2)) : Math.max(talk, action === "laugh" ? 0.6 : 0);
  const hx = nibble ? 74 : 56, hy = nibble ? -62 : think ? -96 : -88;
  return (
    <g transform={`translate(0 ${bob})`}>
      <defs>
        <radialGradient id={gid} cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor={tint ? mix(tint, "#ffffff", 0.4) : "#ced4da"} /><stop offset="1" stopColor={tint ? mix(tint, "#2b1a0e", 0.25) : "#868e96"} /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={58} ry={8} fill="rgba(0,0,0,0.15)" />
      {/* long tail */}
      <path d={`M-48 -40 C-100 ${-40 + tail} -120 ${-6 - tail} -150 ${-20 + tail}`} stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d={`M-48 -40 C-100 ${-40 + tail} -120 ${-6 - tail} -150 ${-20 + tail}`} stroke="#f3b6a4" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* back foot */}
      <g transform={`rotate(${-step} -24 -20)`}><ellipse cx={-20} cy={-5} rx={20} ry={8} fill="#f3b6a4" stroke={OUT} strokeWidth={3.5} /></g>
      {/* body */}
      <ellipse cx={0} cy={-44} rx={56} ry={40} fill={`url(#${gid})`} stroke={OUT} strokeWidth={4} />
      <ellipse cx={14} cy={-30} rx={30} ry={18} fill="#e9ecef" opacity={0.85} />
      {/* front foot */}
      <g transform={`rotate(${step} 26 -20)`}><ellipse cx={32} cy={-5} rx={18} ry={8} fill="#f3b6a4" stroke={OUT} strokeWidth={3.5} /></g>
      {/* arm */}
      <g transform={wave ? `rotate(${-120 + Math.sin(t / 3) * 25} 30 -54)` : nibble ? "rotate(-50 30 -54)" : ""}>
        <path d="M30 -54 Q44 -40 50 -30" stroke={OUT} strokeWidth={11} fill="none" strokeLinecap="round" />
        <path d="M30 -54 Q44 -40 50 -30" stroke={fur} strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={51} cy={-29} r={6} fill="#f3b6a4" stroke={OUT} strokeWidth={2.5} />
      </g>
      {/* head */}
      <g transform={`translate(${hx} ${hy}) rotate(${sad ? 14 : think ? -8 : Math.sin(t / 20) * 4})`}>
        {/* ears */}
        <circle cx={-22} cy={-30} r={24} fill={fur} stroke={OUT} strokeWidth={4} />
        <circle cx={-22} cy={-30} r={14} fill="#f3b6a4" />
        <circle cx={6} cy={-36} r={22} fill={fur} stroke={OUT} strokeWidth={4} />
        <circle cx={6} cy={-36} r={12} fill="#f3b6a4" />
        <path d="M-24 -10 Q-26 -30 4 -24 Q36 -20 56 2 Q50 16 30 18 Q-10 26 -24 -10 Z" fill={`url(#${gid})`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <circle cx={56} cy={2} r={8} fill="#e8838a" stroke={OUT} strokeWidth={2.5} />
        {/* whiskers */}
        <path d="M44 6 L76 -2 M44 10 L78 12 M42 14 L72 24" stroke={OUT} strokeWidth={2} />
        {/* mouth + teeth */}
        {m > 0.05 ? (
          <g>
            <path d={`M28 12 L48 10 Q44 ${12 + m * 18} 30 ${14 + m * 12} Z`} fill="#7a2626" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
            <rect x={40} y={10} width={7} height={8} rx={1.5} fill="white" stroke={OUT} strokeWidth={1.5} />
          </g>
        ) : (
          <g>
            <path d={sad ? "M28 16 Q38 10 48 14" : "M28 12 Q38 20 48 12"} stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />
            <rect x={40} y={12} width={6} height={7} rx={1.5} fill="white" stroke={OUT} strokeWidth={1.5} />
          </g>
        )}
        <g transform={`translate(18 -8) scale(1 ${blink(t, 7)})`}>
          <ellipse rx={7} ry={9} fill="white" stroke={OUT} strokeWidth={2.5} />
          <circle cx={2} cy={think ? -3 : sad ? 2 : 1} r={4.5} fill="#1b1b1b" />
          <circle cx={3.5} cy={-2} r={1.6} fill="white" />
        </g>
        <path d={sad ? "M8 -18 L26 -22" : think ? "M10 -20 L26 -18" : "M8 -18 Q18 -24 26 -18"} stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />
        <circle cx={6} cy={8} r={6} fill="#f08c8c" opacity={0.45} />
        {crown && (
          <g transform="translate(-6 -46) scale(0.62)">
            <path d="M-30 0 L-34 -36 L-16 -16 L0 -44 L16 -16 L34 -36 L30 0 Z" fill="#ffd43b" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
            <circle cx={0} cy={-18} r={6} fill="#f03e3e" stroke={OUT} strokeWidth={3} />
          </g>
        )}
      </g>
      {nibble && (
        <g stroke={OUT} strokeWidth={3} strokeLinecap="round">
          {[0, 1, 2].map((i) => {
            const r = (t * 2 + i * 12) % 36;
            return <line key={i} x1={150 + r} y1={-60 - r * 0.6 + i * 14} x2={160 + r} y2={-66 - r * 0.6 + i * 14} opacity={1 - r / 36} />;
          })}
        </g>
      )}
    </g>
  );
};

// ---------- the hunter (comic, front-ish, ~400 tall at scale 1, origin = feet, faces right) ----------
// actions: idle sneak (crouched, peeking) happy (rubs hands) surprised (arms up, O mouth) run tired (sits, fans himself)
export const Hunter: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const sneak = action === "sneak";
  const surprised = action === "surprised";
  const run = action === "run" || action === "walk";
  const happy = action === "happy";
  const tired = action === "tired";
  const step = run ? Math.sin(t / (action === "run" ? 2.4 : 4)) * 24 : 0;
  const crouch = sneak ? 60 : tired ? 110 : 0;
  const bob = run ? -Math.abs(Math.sin(t / 2.4)) * 10 : happy ? -Math.abs(Math.sin(t / 6)) * 6 : Math.sin(t / 14) * 2;
  const m = Math.max(talk, surprised ? 0.8 : 0);
  const armL = surprised ? -150 + Math.sin(t / 3) * 10 : happy ? -30 + Math.sin(t / 2) * 8 : run ? step * 1.2 : tired ? -100 + Math.sin(t / 3) * 20 : 0;
  const armR = surprised ? 150 - Math.sin(t / 3) * 10 : happy ? 30 - Math.sin(t / 2) * 8 : run ? -step * 1.2 : 10;
  return (
    <g transform={`translate(0 ${bob})`}>
      <ellipse cx={0} cy={2} rx={90} ry={12} fill="rgba(0,0,0,0.15)" />
      {/* legs */}
      {!tired && [[-24, step], [24, -step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} ${-150 + crouch})`}>
          <rect x={x - 14} y={-150 + crouch} width={28} height={146 - crouch} rx={10} fill="#8d6e63" stroke={OUT} strokeWidth={4} />
          <ellipse cx={x + 10} cy={-6} rx={26} ry={10} fill="#5c3d1e" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {tired && <g>
        <ellipse cx={0} cy={-26} rx={80} ry={26} fill="#8d6e63" stroke={OUT} strokeWidth={4} />
        <ellipse cx={-60} cy={-6} rx={24} ry={10} fill="#5c3d1e" stroke={OUT} strokeWidth={4} />
        <ellipse cx={66} cy={-6} rx={24} ry={10} fill="#5c3d1e" stroke={OUT} strokeWidth={4} />
      </g>}
      <g transform={`translate(0 ${crouch})`}>
        {/* dhoti + kurta */}
        <path d="M-60 -150 L-70 -290 Q0 -320 70 -290 L60 -150 Z" fill="#fff3bf" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-62 -160 L62 -160" stroke="#e8590c" strokeWidth={8} />
        <path d="M-70 -290 Q0 -250 70 -290" stroke="#d9a441" strokeWidth={4} fill="none" />
        {/* arms */}
        <g transform={`rotate(${armL} -62 -272)`}>
          <rect x={-78} y={-276} width={28} height={110} rx={12} fill="#fff3bf" stroke={OUT} strokeWidth={4} />
          <circle cx={-64} cy={-160} r={16} fill="#d08c5c" stroke={OUT} strokeWidth={4} />
        </g>
        <g transform={`rotate(${armR} 62 -272)`}>
          <rect x={50} y={-276} width={28} height={110} rx={12} fill="#fff3bf" stroke={OUT} strokeWidth={4} />
          <circle cx={64} cy={-160} r={16} fill="#d08c5c" stroke={OUT} strokeWidth={4} />
        </g>
        {/* head */}
        <g transform={`translate(4 -338) rotate(${sneak ? 8 : tired ? 10 : Math.sin(t / 22) * 3})`}>
          <circle r={50} fill="#d08c5c" stroke={OUT} strokeWidth={4} />
          {/* turban */}
          <path d="M-54 -14 Q-60 -78 0 -84 Q62 -80 56 -14 Q0 -36 -54 -14 Z" fill="#f03e3e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-50 -30 Q0 -60 52 -32 M-40 -56 Q4 -76 44 -54" stroke="#c92a2a" strokeWidth={5} fill="none" />
          <circle cx={30} cy={-52} r={9} fill="#ffd43b" stroke={OUT} strokeWidth={3} />
          {/* eyes */}
          {[-18, 20].map((x, i) => (
            <g key={i} transform={`translate(${x} -6) scale(${surprised ? 1.3 : 1} ${(surprised ? 1.3 : 1) * blink(t, 9 + i)})`}>
              <ellipse rx={9} ry={10} fill="white" stroke={OUT} strokeWidth={2.5} />
              <circle cx={sneak ? 4 : 2} cy={1} r={5} fill="#1b1b1b" />
            </g>
          ))}
          <path d={surprised ? "M-30 -24 Q-18 -32 -6 -24 M8 -24 Q20 -32 32 -24" : "M-30 -20 L-6 -18 M8 -18 L32 -20"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={2} cy={8} rx={8} ry={7} fill="#b5703f" />
          {/* big curly moustache */}
          <path d="M2 18 Q-20 10 -40 22 Q-46 12 -36 8 M2 18 Q24 10 44 22 Q50 12 40 8" stroke="#2b1a0e" strokeWidth={8} fill="none" strokeLinecap="round" />
          {m > 0.05
            ? <ellipse cx={2} cy={34} rx={surprised ? 10 : 14} ry={4 + m * 10} fill="#7a2626" stroke={OUT} strokeWidth={2.5} />
            : <path d={tired ? "M-10 36 Q2 30 14 36" : "M-10 32 Q2 40 14 32"} stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
          {tired && <path d="M48 -10 q8 14 0 20 q-8 -6 0 -20" fill="#74c0fc" stroke={OUT} strokeWidth={2} />}
        </g>
      </g>
    </g>
  );
};

// ---------- the net ----------
// kind "spread": lying flat on the ground (origin = centre). "over": a dome covering the doves (origin = bottom centre).
// "torn": cut pieces lying on the ground. "hang": draped under the flying doves (origin = top centre).
const netGrid = (w: number, h: number, curve: (x: number) => number, n = 9) => {
  const lines: string[] = [];
  for (let i = 0; i <= n; i++) {
    const x = -w / 2 + (w * i) / n;
    lines.push(`M${x} 0 L${x * 0.85} ${-curve(x)}`);
  }
  for (let j = 1; j <= 5; j++) {
    const f = j / 6;
    let d = "";
    for (let i = 0; i <= 20; i++) {
      const x = -w / 2 + (w * i) / 20;
      const y = -curve(x) * f;
      d += `${i ? "L" : "M"}${x * (1 - 0.15 * f)} ${y}`;
    }
    lines.push(d);
  }
  return lines;
};
export const Net: React.FC<{ kind?: string; t?: number }> = ({ kind = "spread", t = 0 }) => {
  if (kind === "spread") {
    const rows = 5, cols = 11;
    return (
      <g>
        <ellipse cx={0} cy={0} rx={300} ry={46} fill="rgba(0,0,0,0.08)" />
        <g stroke="#8a6a3b" strokeWidth={3} opacity={0.85} fill="none">
          {[...Array(cols + 1)].map((_, i) => <path key={`c${i}`} d={`M${-290 + i * 53} -38 L${-270 + i * 49} 38`} />)}
          {[...Array(rows + 1)].map((_, j) => <path key={`r${j}`} d={`M${-290 + j * 4} ${-38 + j * 15.2} L${290 - j * 4} ${-38 + j * 15.2}`} />)}
        </g>
        {[[-300, -40], [300, -40], [-280, 40], [280, 40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#5c3d1e" stroke={OUT} strokeWidth={2} />)}
      </g>
    );
  }
  if (kind === "torn") {
    return (
      <g stroke="#8a6a3b" strokeWidth={3} fill="none">
        {[[-200, 0, -10], [-40, 10, 14], [140, -4, -6], [260, 8, 20]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-50 -12 L50 -12 M-50 0 L50 0 M-50 12 L50 12 M-40 -16 L-36 16 M-10 -16 L-8 16 M20 -16 L22 16" />
          </g>
        ))}
      </g>
    );
  }
  if (kind === "hang") {
    // hangs from x = -360..360 at the top, sagging down (origin = top centre)
    const w = 720, sag = 130 + Math.sin(t / 7) * 8;
    const lines: string[] = [];
    for (let i = 0; i <= 12; i++) {
      const x = -w / 2 + (w * i) / 12;
      const y = sag * (1 - Math.pow((2 * x) / w, 2));
      lines.push(`M${x} 0 L${x * 0.9} ${y + 30}`);
    }
    for (let j = 0; j <= 4; j++) {
      let d = "";
      for (let i = 0; i <= 24; i++) {
        const x = -w / 2 + (w * i) / 24;
        const y = (sag * (1 - Math.pow((2 * x) / w, 2)) + 30) * (j / 4);
        d += `${i ? "L" : "M"}${x * (1 - 0.1 * (j / 4))} ${y}`;
      }
      lines.push(d);
    }
    return (
      <g>
        <g stroke={OUT} strokeWidth={6} fill="none" opacity={0.35}>{lines.map((d, i) => <path key={i} d={d} />)}</g>
        <g stroke="#a47a45" strokeWidth={3.5} fill="none">{lines.map((d, i) => <path key={i} d={d} />)}</g>
      </g>
    );
  }
  // "over": dome
  const lines = netGrid(560, 220, (x) => 200 * Math.sqrt(Math.max(0, 1 - Math.pow((2 * x) / 560, 2))) + 10);
  return (
    <g>
      <g stroke={OUT} strokeWidth={6} fill="none" opacity={0.3}>{lines.map((d, i) => <path key={i} d={d} />)}</g>
      <g stroke="#a47a45" strokeWidth={3.5} fill="none">{lines.map((d, i) => <path key={i} d={d} />)}</g>
      {[-270, 270, -140, 140].map((x, i) => <circle key={i} cx={x} cy={-2} r={7} fill="#5c3d1e" stroke={OUT} strokeWidth={2} />)}
    </g>
  );
};

// ---------- the flock: five doves flying together, carrying the net (origin = net top centre) ----------
export const Flock: React.FC<{ t: number; action: string }> = ({ t, action }) => {
  const sway = Math.sin(t / 9) * 8;
  const free = action === "free"; // no net (after the mouse cut it)
  const xs = [-340, -170, 0, 170, 340];
  return (
    <g transform={`translate(0 ${sway})`}>
      {!free && <Net kind="hang" t={t} />}
      {xs.map((x, i) => (
        <g key={i} transform={`translate(${x} ${70 + (i % 2) * 14}) scale(0.95)`}>
          <Dove t={t + i * 7} action="fly" talk={0} seed={i} tint={i === 2 ? "#e9ecef" : undefined} crown={i === 2} />
        </g>
      ))}
    </g>
  );
};

// ---------- rice grains scattered (origin = centre of the patch) ----------
export const Grains: React.FC<{ n?: number }> = ({ n = 40 }) => (
  <g>
    {[...Array(Math.round(n))].map((_, i) => {
      const x = ((i * 97) % 520) - 260, y = ((i * 53) % 60) - 30;
      return <ellipse key={i} cx={x} cy={y} rx={7} ry={3.5} fill="#fff9db" stroke="#c9a227" strokeWidth={1.5} transform={`rotate(${(i * 47) % 180} ${x} ${y})`} />;
    })}
  </g>
);

// ---------- the mouse's burrow at the foot of a tree (origin = bottom centre) ----------
export const Burrow: React.FC = () => (
  <g>
    <path d="M-150 0 Q-120 -110 0 -120 Q120 -110 150 0 Z" fill="#a0784f" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-110 -30 Q-80 -70 -40 -84 M60 -90 Q100 -70 116 -40" stroke="#7c5a35" strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M-56 0 Q-56 -70 0 -72 Q56 -70 56 0 Z" fill="#2b1a0e" stroke={OUT} strokeWidth={4} />
    <path d="M-150 0 Q-170 -10 -186 4 M150 0 Q176 -8 190 6" stroke="#8a5a2b" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[[-120, -6], [104, -10], [-30, -100]].map(([x, y], i) => (
      <path key={i} d={`M${x} ${y} q6 -20 14 -24 M${x + 6} ${y} q2 -16 -6 -26`} stroke="#40c057" strokeWidth={4} fill="none" strokeLinecap="round" />
    ))}
  </g>
);

// a row of n doves sitting in a line (counting prop); the newest pops in
export const DoveRow: React.FC<{ t: number; n: number }> = ({ t, n }) => {
  const whole = Math.floor(n), part = n - whole;
  const xs = [-280, -140, 0, 140, 280];
  return (
    <g>
      {xs.slice(0, Math.min(5, Math.ceil(n))).map((x, i) => (
        <g key={i} transform={`translate(${x} 0) scale(${i < whole ? 0.9 : 0.9 * Math.max(0.2, part)})`}>
          <Dove t={t + i * 11} action={i < whole ? "happy" : "idle"} talk={0} seed={i} />
        </g>
      ))}
    </g>
  );
};
