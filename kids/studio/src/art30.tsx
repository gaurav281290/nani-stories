// Nani's Story Garden: thirtieth set (The Ant and the Grasshopper). Original artwork.
// Same style as art2-29: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

const Defs30: React.FC = () => (
  <defs>
    <radialGradient id="ant30" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stopColor="#f0703a" /><stop offset="1" stopColor="#9c2f0c" /></radialGradient>
    <radialGradient id="hop30" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stopColor="#a9e34b" /><stop offset="1" stopColor="#2b8a3e" /></radialGradient>
    <radialGradient id="hopc30" cx="0.38" cy="0.3" r="0.85"><stop offset="0" stopColor="#b2e0d0" /><stop offset="1" stopColor="#3b7d6a" /></radialGradient>
    <linearGradient id="wing30" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d8f5a2" /><stop offset="1" stopColor="#74b816" /></linearGradient>
    <radialGradient id="grain30" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffe8a3" /><stop offset="1" stopColor="#e0a030" /></radialGradient>
    <radialGradient id="hill30" cx="0.4" cy="0.2" r="0.9"><stop offset="0" stopColor="#d9a066" /><stop offset="1" stopColor="#8a5a2e" /></radialGradient>
    <linearGradient id="wheat30" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd43b" /><stop offset="1" stopColor="#e8a317" /></linearGradient>
  </defs>
);

// ---------- one big wheat grain (centre, ~70 wide) ----------
export const Grain: React.FC<{ r?: number }> = ({ r = 0 }) => (
  <g transform={`rotate(${r})`}>
    <Defs30 />
    <ellipse rx={34} ry={20} fill="url(#grain30)" stroke={OUT} strokeWidth={4} />
    <path d="M-24 0 Q0 6 24 0" stroke="#b07316" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    <ellipse cx={-10} cy={-8} rx={10} ry={4} fill="white" opacity={0.5} />
  </g>
);

const limb = (x1: number, y1: number, x2: number, y2: number, fill: string, w: number, key: string) => (
  <g key={key}>
    <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={OUT} strokeWidth={w + 7} strokeLinecap="round" />
    <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={fill} strokeWidth={w} strokeLinecap="round" />
  </g>
);

// ---------- Chinki the ant (stands upright, origin = feet, faces right, ~265 tall incl. antennae at scale 1) ----------
// action: idle | happy | wave | sad | think | point | walk | give | sleep. hold: "grain" (walk: carries it over her head)
export const Ant: React.FC<{ t: number; action: string; talk: number; hold?: string; seed?: number }> = ({ t, action, talk, hold, seed = 0 }) => {
  const DARK = "#7a240a";
  const walk = action === "walk";
  const happy = action === "happy";
  const sad = action === "sad";
  const think = action === "think";
  const step = walk ? Math.sin(t / 3.5 + seed) : 0;
  const bob = walk ? -Math.abs(step) * 6 : happy ? -Math.abs(Math.sin(t / 6 + seed)) * 14 : Math.sin(t / 20 + seed) * 2;
  const carry = hold === "grain" && (walk || action === "idle" || action === "happy");
  const give = action === "give";
  // hands
  let arms: [number, number, number, number][];
  if (carry) arms = [[-6, -126, -10, -214], [16, -126, 40, -214]];
  else if (happy) arms = [[-6, -126, -44, -196 + Math.sin(t / 5) * 8], [16, -126, 62, -196 - Math.sin(t / 5) * 8]];
  else if (action === "wave") arms = [[-6, -126, -24, -80], [16, -126, 66 + Math.sin(t / 3) * 12, -200]];
  else if (sad) arms = [[-6, -126, -16, -76], [16, -126, 26, -76]];
  else if (think) arms = [[-6, -126, -18, -80], [16, -126, 34, -148]];
  else if (action === "point" || give) arms = [[-6, -126, -18, -80], [16, -126, 92, -134]];
  else arms = [[-6, -126, -26, -84], [16, -126, 40, -84]];
  const ant = (x: number, y: number) => `M${x} ${y}`;
  const headY = -172, headX = 14;
  const antW = Math.sin(t / 7 + seed) * 6;
  const mouthOpen = Math.max(talk, happy ? 0.55 : 0);
  return (
    <g>
      <Defs30 />
      <ellipse cy={2} rx={70} ry={10} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(0 ${bob})`}>
        {/* legs */}
        {[[-14, step], [16, -step]].map(([x, s], i) => (
          <g key={i} transform={`rotate(${s * 20} ${x} -50)`}>
            {limb(x, -54, x + 2, -10, i ? "#a33a10" : DARK, 10, `l${i}`)}
            <ellipse cx={x + 10} cy={-6} rx={16} ry={9} fill={i ? "#a33a10" : DARK} stroke={OUT} strokeWidth={3.5} />
          </g>
        ))}
        {/* abdomen (behind) */}
        <ellipse cx={-42} cy={-74} rx={46} ry={38} fill="url(#ant30)" stroke={OUT} strokeWidth={4.5} transform="rotate(-18 -42 -74)" />
        <path d="M-74 -86 Q-44 -70 -14 -92" stroke={DARK} strokeWidth={4} fill="none" opacity={0.6} />
        <path d="M-80 -62 Q-48 -44 -18 -66" stroke={DARK} strokeWidth={4} fill="none" opacity={0.6} />
        <ellipse cx={-52} cy={-96} rx={16} ry={7} fill="white" opacity={0.28} />
        {/* little middle legs */}
        {limb(-4, -100, -30, -54, DARK, 7, "m1")}
        {limb(14, -100, 36, -56, DARK, 7, "m2")}
        {/* torso */}
        <ellipse cx={4} cy={-106} rx={26} ry={30} fill="url(#ant30)" stroke={OUT} strokeWidth={4.5} />
        {/* back arm */}
        {limb(arms[0][0], arms[0][1], arms[0][2], arms[0][3], DARK, 9, "a0")}
        <circle cx={arms[0][2]} cy={arms[0][3]} r={9} fill={DARK} stroke={OUT} strokeWidth={3.5} />
        {/* antennae */}
        {[[-2, -206, -24 + antW, -258], [26, -210, 48 - antW, -262]].map(([x1, y1, x2, y2], i) => (
          <g key={i}>
            <path d={`${ant(x1, y1)} Q${(x1 + x2) / 2 + (i ? 14 : -14)} ${y1 - 20} ${x2} ${y2}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
            <circle cx={x2} cy={y2} r={8} fill="#f0703a" stroke={OUT} strokeWidth={3.5} />
          </g>
        ))}
        {/* head */}
        <g transform={`translate(${headX} ${headY}) rotate(${sad ? 8 : think ? -6 : Math.sin(t / 18 + seed) * 3})`}>
          <circle r={44} fill="url(#ant30)" stroke={OUT} strokeWidth={4.5} />
          <ellipse cx={-12} cy={-22} rx={16} ry={7} fill="white" opacity={0.3} />
          {/* pink bow (Chinki) */}
          <g transform="translate(-30 -30) rotate(-20)">
            <path d="M0 0 L-18 -12 L-18 12 Z M0 0 L18 -12 L18 12 Z" fill="#f783ac" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
            <circle r={6} fill="#e64980" stroke={OUT} strokeWidth={2.5} />
          </g>
          {[[0, -6], [26, -8]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(1 ${think ? 0.75 : blink(t, 2 + seed)})`}>
              <ellipse rx={12} ry={14} fill="white" stroke={OUT} strokeWidth={3} />
              <circle cx={3} cy={sad ? 4 : think ? -4 : 1} r={7.5} fill="#1b1b1b" />
              <circle cx={6} cy={sad ? 0 : -3} r={2.6} fill="white" />
              <path d={`M${-8} -14 l-4 -6 M${0} -15 l0 -7 M${8} -14 l4 -6`} stroke={OUT} strokeWidth={2.5} strokeLinecap="round" />
            </g>
          ))}
          {sad && <path d="M-10 -26 L8 -32 M18 -32 L36 -26" stroke={OUT} strokeWidth={4} strokeLinecap="round" />}
          <circle cx={-14} cy={14} r={8} fill="#ff8787" opacity={0.6} />
          <circle cx={36} cy={12} r={6} fill="#ff8787" opacity={0.6} />
          {mouthOpen > 0.05 ? (
            <path d={`M10 18 Q22 ${24 + mouthOpen * 14} 34 18 Z`} fill="#c2410c" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
          ) : sad ? <path d="M10 26 Q22 18 34 26" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            : <path d="M10 18 Q22 28 34 18" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
        </g>
        {/* front arm */}
        {limb(arms[1][0], arms[1][1], arms[1][2], arms[1][3], "#a33a10", 9, "a1")}
        <circle cx={arms[1][2]} cy={arms[1][3]} r={9} fill="#a33a10" stroke={OUT} strokeWidth={3.5} />
        {carry && <g transform="translate(15 -232)"><Grain r={Math.sin(t / 6) * 4} /></g>}
        {give && <g transform="translate(108 -146) scale(0.9)"><Grain r={-10} /></g>}
      </g>
    </g>
  );
};

// ---------- Tiddu the grasshopper (stands upright, origin = feet, faces right, ~300 tall incl. antennae at scale 1) ----------
// action: idle | happy | sing | dance | laugh | sad | cold | bow | walk | knock | eat | wave | think
export const Grasshopper: React.FC<{ t: number; action: string; talk: number; seed?: number }> = ({ t, action, talk, seed = 0 }) => {
  const cold = action === "cold";
  const sad = action === "sad" || cold || action === "bow";
  const dance = action === "dance";
  const sing = action === "sing" || dance;
  const happy = action === "happy" || action === "laugh" || sing || action === "eat";
  const walk = action === "walk";
  const think = action === "think";
  const body = cold ? "url(#hopc30)" : "url(#hop30)";
  const DARK = cold ? "#2f6b5a" : "#2b8a3e";
  const LIGHT = cold ? "#9cc9b8" : "#82c91e";
  const shiver = cold ? Math.sin(t * 2.3) * 3 : 0;
  const step = walk ? Math.sin(t / 4 + seed) : 0;
  const bob = dance ? -Math.abs(Math.sin(t / 5 + seed)) * 26 : action === "happy" || action === "laugh" ? -Math.abs(Math.sin(t / 6 + seed)) * 10 : walk ? -Math.abs(step) * 6 : Math.sin(t / 20 + seed) * 2;
  const sway = sing ? Math.sin(t / 8 + seed) * 6 : action === "bow" ? 14 : 0;
  const headX = 26, headY = -206;
  const antW = Math.sin(t / 8 + seed) * 5;
  // arms (shoulder -> hand)
  let arms: [number, number, number, number][];
  if (cold) arms = [[2, -160, 40, -128], [20, -160, 52, -134]];
  else if (dance) arms = [[0, -160, -40, -226 + Math.sin(t / 4) * 14], [20, -160, 70, -222 - Math.sin(t / 4) * 14]];
  else if (action === "sing") arms = [[0, -160, -20, -110], [20, -160, 74, -210 + Math.sin(t / 6) * 8]];
  else if (action === "happy" || action === "laugh") arms = [[0, -160, -34, -216], [20, -160, 66, -214]];
  else if (action === "wave") arms = [[0, -160, -14, -108], [20, -160, 72 + Math.sin(t / 3) * 12, -228]];
  else if (action === "knock") arms = [[0, -160, -14, -108], [20, -160, 84 + Math.max(0, Math.sin(t / 2.2)) * 16, -170]];
  else if (action === "eat") arms = [[0, -160, 40, -186], [20, -160, 56, -186]];
  else if (think) arms = [[0, -160, -14, -108], [20, -160, 40, -188]];
  else if (sad) arms = [[0, -160, -6, -104], [20, -160, 30, -104]];
  else arms = [[0, -160, -18, -108], [20, -160, 40, -110]];
  const mouthOpen = Math.max(talk, action === "laugh" ? 0.5 + 0.5 * Math.abs(Math.sin(t / 3)) : sing ? 0.45 + 0.3 * Math.sin(t / 5) : action === "happy" ? 0.5 : 0);
  return (
    <g>
      <Defs30 />
      <ellipse cy={2} rx={110} ry={11} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(${shiver} ${bob}) rotate(${sway} 0 -60)`}>
        {/* far hind leg */}
        <g transform={`rotate(${step * -10} -20 -90)`}>
          {limb(-20, -92, -86, -150, DARK, 14, "hb1")}
          {limb(-86, -150, -54, -6, DARK, 9, "hb2")}
          <ellipse cx={-46} cy={-5} rx={16} ry={8} fill={DARK} stroke={OUT} strokeWidth={3.5} />
        </g>
        {/* abdomen + wing */}
        <ellipse cx={-56} cy={-108} rx={76} ry={28} fill={body} stroke={OUT} strokeWidth={4.5} transform="rotate(28 -56 -108)" />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-100 + k * 22} ${-138 + k * 14} q10 14 -2 26`} stroke={DARK} strokeWidth={3} fill="none" opacity={0.55} />)}
        <path d="M6 -168 Q-70 -150 -132 -64 Q-60 -110 10 -138 Z" fill="url(#wing30)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" opacity={cold ? 0.75 : 1} />
        <path d="M0 -152 Q-60 -124 -118 -74" stroke="#5c940d" strokeWidth={2.5} fill="none" />
        {/* thin front legs */}
        {[[2, step], [24, -step]].map(([x, s], i) => (
          <g key={i} transform={`rotate(${s * 18} ${x} -120)`}>
            {limb(x, -124, x - 4 + i * 6, -10, i ? LIGHT : DARK, 8, `f${i}`)}
            <ellipse cx={x + 6 + i * 6} cy={-6} rx={14} ry={8} fill={i ? LIGHT : DARK} stroke={OUT} strokeWidth={3.5} />
          </g>
        ))}
        {/* torso */}
        <ellipse cx={12} cy={-146} rx={28} ry={38} fill={body} stroke={OUT} strokeWidth={4.5} />
        <ellipse cx={20} cy={-136} rx={14} ry={24} fill={cold ? "#d3ede4" : "#e9fac8"} opacity={0.9} />
        {/* back arm */}
        {limb(arms[0][0], arms[0][1], arms[0][2], arms[0][3], DARK, 8, "a0")}
        <circle cx={arms[0][2]} cy={arms[0][3]} r={8} fill={DARK} stroke={OUT} strokeWidth={3.5} />
        {/* near hind leg (big, bent like a chevron) */}
        <g transform={`rotate(${step * 10 + (dance ? Math.sin(t / 5) * 6 : 0)} -10 -90)`}>
          {limb(-10, -88, -70, -168, LIGHT, 17, "h1")}
          {limb(-70, -168, -26, -8, LIGHT, 10, "h2")}
          <ellipse cx={-16} cy={-6} rx={18} ry={9} fill={LIGHT} stroke={OUT} strokeWidth={3.5} />
          {[0, 1, 2].map((k) => <path key={k} d={`M${-62 + k * 8} ${-140 + k * 30} l-10 -2`} stroke={OUT} strokeWidth={3} strokeLinecap="round" />)}
        </g>
        {/* antennae, long and swept back */}
        {[[8, -244, -60 + antW, -318], [30, -248, -14 - antW, -330]].map(([x1, y1, x2, y2], i) => (
          <path key={i} d={`M${x1} ${y1} Q${x1 - 8} ${y1 - 60} ${x2} ${y2}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        ))}
        {/* head */}
        <g transform={`translate(${headX} ${headY}) rotate(${action === "bow" ? 18 : sad ? 8 : think ? -8 : sing ? Math.sin(t / 8 + seed) * 6 : 0})`}>
          <ellipse rx={40} ry={46} fill={body} stroke={OUT} strokeWidth={4.5} />
          <ellipse cx={-12} cy={-26} rx={14} ry={7} fill="white" opacity={0.3} />
          {[[-4, -14], [26, -16]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(1 ${think || action === "laugh" ? 0.6 : blink(t, 5 + seed)})`}>
              <ellipse rx={13} ry={16} fill="white" stroke={OUT} strokeWidth={3} />
              <circle cx={3} cy={sad ? 5 : think ? -5 : 1} r={8} fill="#1b1b1b" />
              <circle cx={6} cy={sad ? 1 : -3} r={2.8} fill="white" />
            </g>
          ))}
          {sad && <path d="M-16 -36 L2 -42 M16 -42 L36 -36" stroke={OUT} strokeWidth={4} strokeLinecap="round" />}
          {cold && <ellipse cx={-14} cy={8 + (t % 40) * 0.5} rx={3.5} ry={5} fill="#74c0fc" opacity={0.85} />}
          <circle cx={-18} cy={12} r={8} fill={cold ? "#a5d8ff" : "#ff8787"} opacity={0.6} />
          {mouthOpen > 0.05 ? (
            <path d={`M6 20 Q20 ${26 + mouthOpen * 16} 34 20 Z`} fill="#c2410c" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
          ) : cold ? <path d="M6 24 l7 -4 l7 4 l7 -4 l7 4" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            : sad ? <path d="M8 28 Q20 20 32 28" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
              : <path d="M8 20 Q20 30 32 20" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
        </g>
        {/* front arm */}
        {limb(arms[1][0], arms[1][1], arms[1][2], arms[1][3], LIGHT, 8, "a1")}
        <circle cx={arms[1][2]} cy={arms[1][3]} r={8} fill={LIGHT} stroke={OUT} strokeWidth={3.5} />
        {action === "eat" && <g transform="translate(50 -194) scale(0.6)"><Grain r={-20} /></g>}
        {/* a warm scarf when cold */}
        {cold && <g>
          <path d="M-8 -180 Q16 -168 42 -182" stroke={OUT} strokeWidth={20} fill="none" strokeLinecap="round" />
          <path d="M-8 -180 Q16 -168 42 -182" stroke="#e8590c" strokeWidth={13} fill="none" strokeLinecap="round" />
          <path d="M-4 -176 L-14 -138" stroke={OUT} strokeWidth={18} strokeLinecap="round" />
          <path d="M-4 -176 L-14 -138" stroke="#e8590c" strokeWidth={11} strokeLinecap="round" />
        </g>}
      </g>
      {sing && [0, 1, 2].map((i) => {
        const q = ((t * 1.2 + i * 33 + seed * 11) % 100) / 100;
        const col = ["#f03e3e", "#4c6ef5", "#e64980"][i];
        return (
          <g key={i} transform={`translate(${70 + i * 26 + Math.sin(q * 6 + i) * 18} ${-230 - q * 150})`} opacity={Math.sin(q * Math.PI)}>
            <ellipse cx={0} cy={0} rx={11} ry={8} fill={col} stroke={OUT} strokeWidth={2.5} transform="rotate(-20)" />
            <path d="M9 -3 L9 -40 L24 -32" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      {cold && [0, 1].map((i) => <path key={i} d={`M${-90 - i * 10} ${-160 + i * 50} l-14 -6 M${100 + i * 8} ${-150 + i * 46} l14 -6`} stroke="#74c0fc" strokeWidth={4} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t + i)} />)}
    </g>
  );
};

// ---------- the ants' home: a round earth mound with a little door (origin = bottom centre, ~380 wide, ~230 tall) ----------
export const AntHill: React.FC<{ open?: boolean; snow?: boolean }> = ({ open = true, snow }) => (
  <g>
    <Defs30 />
    <ellipse cy={4} rx={200} ry={14} fill="rgba(0,0,0,0.15)" />
    <path d="M-190 0 Q-170 -170 0 -230 Q170 -170 190 0 Z" fill="url(#hill30)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[[-110, -60], [-60, -150], [80, -120], [120, -40], [20, -190], [-20, -30], [60, -60]].map(([x, y], i) => (
      <ellipse key={i} cx={x} cy={y} rx={9} ry={5} fill="#6b4220" opacity={0.45} transform={`rotate(${i * 40} ${x} ${y})`} />
    ))}
    {snow && <path d="M-120 -150 Q-60 -214 0 -228 Q60 -214 120 -150 Q90 -170 60 -158 Q30 -180 0 -168 Q-30 -182 -60 -160 Q-92 -172 -120 -150 Z" fill="white" stroke="#ced4da" strokeWidth={3} />}
    {/* door */}
    <path d="M-50 0 L-50 -66 Q0 -116 50 -66 L50 0 Z" fill="#3b2414" stroke={OUT} strokeWidth={5} />
    {!open && <g>
      <path d="M-44 -2 L-44 -64 Q0 -108 44 -64 L44 -2 Z" fill="#c98a4b" stroke={OUT} strokeWidth={4} />
      <path d="M0 -94 L0 -2" stroke={OUT} strokeWidth={3} />
      <circle cx={24} cy={-46} r={5} fill="#fab005" stroke={OUT} strokeWidth={2.5} />
    </g>}
    {open && <ellipse cx={0} cy={-30} rx={30} ry={20} fill="#ffd43b" opacity={0.35} />}
    {/* little round window */}
    <circle cx={110} cy={-110} r={20} fill="#ffe066" stroke={OUT} strokeWidth={4} />
    <path d="M110 -130 L110 -90 M90 -110 L130 -110" stroke={OUT} strokeWidth={3} />
  </g>
);

// ---------- a heap of wheat grains (origin = bottom centre). n = how many grains (1..40) ----------
export const GrainPile: React.FC<{ n?: number }> = ({ n = 10 }) => {
  const k = Math.max(0, Math.min(40, Math.round(n)));
  const out: React.ReactNode[] = [];
  let i = 0;
  for (let row = 0; i < k; row++) {
    const per = Math.min(k - i, Math.max(1, 6 - row));
    for (let c = 0; c < per && i < k; c++, i++) {
      const x = (c - (per - 1) / 2) * 62 + (row % 2 ? 8 : 0);
      const y = -22 - row * 30;
      out.push(<g key={i} transform={`translate(${x} ${y})`}><Grain r={((i * 37) % 40) - 20} /></g>);
    }
  }
  return <g>{k > 0 && <ellipse cy={2} rx={Math.min(6, k) * 34} ry={10} fill="rgba(0,0,0,0.12)" />}{out}</g>;
};

// ---------- a patch of golden wheat (origin = bottom centre, ~440 wide, ~260 tall). bare = cut stubble (winter) ----------
export const Wheat: React.FC<{ t: number; bare?: boolean; seed?: number }> = ({ t, bare, seed = 0 }) => (
  <g>
    <Defs30 />
    {[...Array(9)].map((_, i) => {
      const x = -200 + i * 50, h = bare ? 40 + (i % 3) * 8 : 200 + ((i * 37 + seed * 13) % 60);
      const w = bare ? 0 : Math.sin(t / 14 + i * 0.7 + seed) * 10;
      return (
        <g key={i}>
          <path d={`M${x} 0 Q${x + w * 0.4} ${-h / 2} ${x + w} ${-h}`} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d={`M${x} 0 Q${x + w * 0.4} ${-h / 2} ${x + w} ${-h}`} stroke={bare ? "#c9a46b" : "#e8a317"} strokeWidth={4.5} fill="none" strokeLinecap="round" />
          {!bare && [0, 1, 2, 3].map((k) => (
            <g key={k}>
              <ellipse cx={x + w - 8} cy={-h + 14 + k * 16} rx={7} ry={12} fill="url(#wheat30)" stroke={OUT} strokeWidth={2.5} transform={`rotate(-25 ${x + w - 8} ${-h + 14 + k * 16})`} />
              <ellipse cx={x + w + 8} cy={-h + 22 + k * 16} rx={7} ry={12} fill="url(#wheat30)" stroke={OUT} strokeWidth={2.5} transform={`rotate(25 ${x + w + 8} ${-h + 22 + k * 16})`} />
            </g>
          ))}
          {!bare && <ellipse cx={x + w} cy={-h + 2} rx={6} ry={11} fill="url(#wheat30)" stroke={OUT} strokeWidth={2.5} />}
        </g>
      );
    })}
  </g>
);

// ---------- falling snowflakes over the whole picture (used by the "cold" mood) ----------
export const SnowFall: React.FC<{ t: number; W: number; H: number }> = ({ t, W, H }) => (
  <g>
    {[...Array(34)].map((_, i) => {
      const sp = 0.6 + (i % 5) * 0.18;
      const y = ((t * sp * 2.2 + i * 97) % (H + 60)) - 30;
      const x = (i * 211) % W + Math.sin(t / 20 + i) * 24;
      const r = 4 + (i % 4) * 2;
      return <circle key={i} cx={x} cy={y} r={r} fill="white" opacity={0.85} />;
    })}
  </g>
);
