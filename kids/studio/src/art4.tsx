// Nani's Story Garden: fourth character set (pond + sky stories). Original artwork.
// Same style as art2/art3: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Hut } from "./art";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

// ---------- Kambu the tortoise (side view, ~150 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk talk happy sad shy angry nod hang (biting a stick, body hanging) fall swim
export const Tortoise: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const walk = action === "walk";
  const happy = action === "happy";
  const sad = action === "sad";
  const shy = action === "shy";
  const angry = action === "angry";
  const hang = action === "hang";
  const fall = action === "fall";
  const swim = action === "swim";
  const step = walk ? Math.sin(t / 4) * 16 : fall ? 0 : 0;
  const bob = happy ? -Math.abs(Math.sin(t / 6)) * 14 : walk ? -Math.abs(Math.sin(t / 4)) * 4 : swim ? Math.sin(t / 10) * 4 : Math.sin(t / 14) * 2;
  const nod = action === "nod" ? Math.sin(t / 4) * 10 : 0;
  // head centre
  const hx = hang ? 105 : shy ? 112 : 140;
  const hy = hang ? -185 : shy ? -62 : -78 + nod + (sad ? 10 : 0);
  const m = Math.max(talk, fall ? 0.85 : 0);
  const legSplay = fall ? Math.sin(t / 2) * 20 + 30 : hang ? 20 + Math.sin(t / 6) * 8 : 0;
  const body = (
    <g>
      <defs>
        <radialGradient id="tshell" cx="0.4" cy="0.25" r="0.85"><stop offset="0" stopColor="#8ce99a" /><stop offset="1" stopColor="#2b8a3e" /></radialGradient>
        <radialGradient id="tskin" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#d8f5a2" /><stop offset="1" stopColor="#82c91e" /></radialGradient>
      </defs>
      {!fall && !hang && !swim && <ellipse cx={10} cy={2} rx={125} ry={12} fill="rgba(0,0,0,0.15)" />}
      {/* far legs (darker) */}
      {[[-62, -step], [52, step]].map(([x, s], i) => (
        <g key={`f${i}`} transform={`rotate(${s + (x < 0 ? legSplay : -legSplay)} ${x} -34)`}>
          <rect x={x - 17} y={-40} width={34} height={42} rx={14} fill="#74b816" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {/* tail */}
      <path d="M-108 -34 L-140 -22 L-106 -18 Z" fill="url(#tskin)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {/* neck + head */}
      <path d={`M80 -52 Q${(80 + hx) / 2 + 10} ${(hy - 52) / 2 - 6} ${hx - 10} ${hy + 6}`} stroke={OUT} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d={`M80 -52 Q${(80 + hx) / 2 + 10} ${(hy - 52) / 2 - 6} ${hx - 10} ${hy + 6}`} stroke="#a9e34b" strokeWidth={32} fill="none" strokeLinecap="round" />
      <g transform={`translate(${hx} ${hy}) rotate(${hang ? -10 : fall ? 15 : Math.sin(t / 22) * 4})`}>
        <ellipse rx={38} ry={33} fill="url(#tskin)" stroke={OUT} strokeWidth={4} />
        <g transform={`translate(8 -10) scale(${fall ? 1.25 : 1} ${(fall ? 1.25 : 1) * blink(t, 5)})`}>
          <ellipse rx={12} ry={14} fill="white" stroke={OUT} strokeWidth={2.5} />
          <circle cx={shy ? -1 : 3} cy={shy || sad ? 5 : 1} r={7} fill="#1b1b1b" />
          <circle cx={5} cy={-3} r={2.4} fill="white" />
        </g>
        <path d={angry ? "M-6 -32 L20 -22" : sad || shy ? "M-4 -24 L20 -32" : "M-4 -28 Q8 -36 20 -28"} stroke="#2b5a10" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        {m > 0.05 ? (
          <ellipse cx={26} cy={14} rx={7 + m * 5} ry={3 + m * 9} fill="#7a2626" stroke={OUT} strokeWidth={2.5} />
        ) : hang || angry ? (
          <path d="M8 14 L38 12" stroke={OUT} strokeWidth={4} strokeLinecap="round" />
        ) : (
          <path d={sad || shy ? "M10 18 Q22 10 34 16" : "M8 10 Q22 24 36 10"} stroke="#7a2626" strokeWidth={4} fill="none" strokeLinecap="round" />
        )}
        <circle cx={-8} cy={12} r={9} fill="#f08c8c" opacity={angry ? 0.8 : shy ? 0.75 : 0.4} />
        {angry && <circle cx={-8} cy={12} r={14} fill="#ff6b6b" opacity={0.35} />}
        {sad && <path d={`M14 ${6 + ((t * 1.5) % 30)} q-5 9 0 12 q5 -3 0 -12`} fill="#74c0fc" stroke="#1971c2" strokeWidth={1.5} />}
      </g>
      {/* shell */}
      <path d="M-112 -30 Q-104 -150 0 -152 Q104 -150 112 -30 Z" fill="url(#tshell)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-34 -122 L0 -138 L34 -122 L30 -80 L-30 -80 Z" fill="#51cf66" stroke="#2b8a3e" strokeWidth={4} strokeLinejoin="round" />
      <path d="M-30 -80 L-74 -66 M30 -80 L74 -66 M-34 -122 L-78 -110 M34 -122 L78 -110 M-30 -80 L-26 -38 M30 -80 L26 -38" stroke="#2b8a3e" strokeWidth={4} fill="none" strokeLinecap="round" />
      <ellipse cx={-30} cy={-118} rx={26} ry={10} fill="white" opacity={0.25} />
      <path d="M-120 -32 Q0 -14 120 -32 L118 -22 Q0 -2 -118 -22 Z" fill="#e9c46a" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      {/* near legs */}
      {[[-40, step], [72, -step]].map(([x, s], i) => (
        <g key={`n${i}`} transform={`rotate(${s + (x < 0 ? legSplay : -legSplay)} ${x} -30)`}>
          <rect x={x - 19} y={-36} width={38} height={40} rx={15} fill="url(#tskin)" stroke={OUT} strokeWidth={4} />
          <path d={`M${x - 8} 0 l0 -6 M${x + 2} 0 l0 -6 M${x + 12} 0 l0 -6`} stroke={OUT} strokeWidth={2.5} />
        </g>
      ))}
    </g>
  );
  if (fall) {
    return (
      <g transform={`rotate(${-25 + Math.sin(t / 3) * 10} 0 -80)`}>
        {body}
        <g stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.85}>
          {[-60, 0, 60].map((x, i) => <line key={i} x1={x} y1={-190 - ((t * 6 + i * 20) % 60)} x2={x} y2={-240 - ((t * 6 + i * 20) % 60)} />)}
        </g>
      </g>
    );
  }
  if (hang) return <g transform={`rotate(${Math.sin(t / 9) * 5} 130 -178)`}>{body}</g>;
  if (swim) {
    return (
      <g transform={`translate(0 ${bob})`}>
        <defs><clipPath id="tswim"><rect x={-300} y={-400} width={600} height={348} /></clipPath></defs>
        <g clipPath="url(#tswim)" transform="translate(0 6)">{body}</g>
        {[0, 1].map((i) => {
          const r = 1 + ((t / 40 + i * 0.5) % 1);
          return <ellipse key={i} cx={20} cy={-46} rx={120 * r} ry={14 * r} fill="none" stroke="white" strokeWidth={4} opacity={Math.max(0, 1.6 - r)} />;
        })}
      </g>
    );
  }
  return <g transform={`translate(0 ${bob})`}>{body}</g>;
};

// ---------- Hansu the goose (side view, ~230 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk talk happy sad think worried fly carry (fly, beak forward holding a stick)
export const Goose: React.FC<{ t: number; action: string; talk: number; seed?: number }> = ({ t, action, talk, seed = 0 }) => {
  const fly = action === "fly" || action === "carry";
  const carry = action === "carry";
  const happy = action === "happy";
  const sad = action === "sad" || action === "worried";
  const think = action === "think";
  const walk = action === "walk";
  const bob = fly ? Math.sin(t / 4 + seed) * 6 : happy ? -Math.abs(Math.sin(t / 6)) * 18 : walk ? -Math.abs(Math.sin(t / 4)) * 5 : Math.sin(t / 13 + seed) * 2;
  const flap = fly ? Math.sin(t / 3 + seed) * 45 : happy ? Math.sin(t / 4) * 25 - 10 : 0;
  const step = walk ? Math.sin(t / 4) * 14 : 0;
  // neck end / head centre
  const head = fly ? (carry ? [128, -126] : [124, -150]) : sad ? [70, -170] : think ? [62, -212] : [66, -206];
  const neckStart = fly ? [50, -112] : [40, -118];
  const m = carry ? 0 : talk;
  return (
    <g transform={`translate(0 ${bob})`}>
      <defs>
        <radialGradient id="gbody" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ced4da" /></radialGradient>
      </defs>
      {!fly && <ellipse cx={0} cy={2} rx={70} ry={10} fill="rgba(0,0,0,0.15)" />}
      {/* legs */}
      {!fly && [[-14, step], [16, -step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} -60)`}>
          <line x1={x} y1={-62} x2={x} y2={-6} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
          <line x1={x} y1={-62} x2={x} y2={-6} stroke="#fd7e14" strokeWidth={5} strokeLinecap="round" />
          <path d={`M${x - 6} -4 L${x + 22} -4 L${x + 10} -14 Z`} fill="#fd7e14" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        </g>
      ))}
      {fly && <path d="M-40 -82 L-80 -74 M-30 -80 L-74 -66" stroke="#fd7e14" strokeWidth={7} strokeLinecap="round" />}
      {/* far wing when flying */}
      {fly && (
        <g transform={`rotate(${flap * 0.8 - 8} -6 -116)`}>
          <path d="M-6 -116 Q-40 -220 -120 -230 Q-90 -150 -6 -116 Z" fill="#dee2e6" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {/* body + tail */}
      <path d="M-70 -112 L-112 -132 L-96 -98 Z" fill="url(#gbody)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={0} cy={-96} rx={78} ry={46} fill="url(#gbody)" stroke={OUT} strokeWidth={4} />
      {/* neck */}
      <path d={`M${neckStart[0]} ${neckStart[1]} Q${(neckStart[0] + head[0]) / 2 + (fly ? 0 : 22)} ${(neckStart[1] + head[1]) / 2} ${head[0]} ${head[1]}`} stroke={OUT} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M${neckStart[0]} ${neckStart[1]} Q${(neckStart[0] + head[0]) / 2 + (fly ? 0 : 22)} ${(neckStart[1] + head[1]) / 2} ${head[0]} ${head[1]}`} stroke="#f8f9fa" strokeWidth={26} fill="none" strokeLinecap="round" />
      {/* head */}
      <g transform={`translate(${head[0]} ${head[1]}) rotate(${carry ? 8 : sad ? 14 : Math.sin(t / 20 + seed) * 4})`}>
        <circle r={28} fill="url(#gbody)" stroke={OUT} strokeWidth={4} />
        {/* beak */}
        <path d={`M20 ${-6 - m * 6} L52 ${-2 - m * 4} L22 6 Z`} fill="#fd7e14" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        <path d={`M22 6 L48 ${8 + m * 10} L20 ${12 + m * 6} Z`} fill="#e8590c" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        <g transform={`translate(4 -8) scale(1 ${blink(t, 3 + seed)})`}>
          <ellipse rx={8} ry={10} fill="white" stroke={OUT} strokeWidth={2.5} />
          <circle cx={2} cy={think ? -3 : sad ? 3 : 1} r={5} fill="#1b1b1b" />
          <circle cx={3.5} cy={-2.5} r={1.8} fill="white" />
        </g>
        <path d={sad ? "M-8 -22 L12 -26" : think ? "M-6 -24 L12 -20" : "M-8 -22 Q2 -28 12 -22"} stroke="#868e96" strokeWidth={3} fill="none" strokeLinecap="round" />
        <circle cx={-8} cy={8} r={6} fill="#f08c8c" opacity={0.4} />
      </g>
      {/* near wing */}
      <g transform={`rotate(${fly ? flap - 15 : flap} -10 -110)`}>
        {fly ? (
          <path d="M-10 -110 Q-30 -230 -150 -240 Q-110 -150 -10 -110 Z" fill="#f1f3f5" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        ) : (
          <path d="M-46 -112 Q-10 -136 34 -104 Q0 -70 -50 -86 Z" fill="#e9ecef" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        )}
        {fly && <path d="M-60 -150 L-110 -196 M-40 -136 L-80 -190" stroke="#adb5bd" strokeWidth={3} />}
      </g>
    </g>
  );
};

// ---------- the flight: two geese carry a stick, Kambu bites the middle (origin = stick middle) ----------
// actions: carry, angry (tortoise cross, mouth shut), oops (mouth open, slipping), empty (no tortoise)
export const Flight: React.FC<{ t: number; action: string }> = ({ t, action }) => {
  const sway = Math.sin(t / 8) * 6;
  const geeseAct = action === "empty" || action === "oops" ? "fly" : "carry";
  const tAct = action === "angry" ? "angry" : "hang";
  return (
    <g transform={`translate(0 ${sway})`}>
      <g transform="translate(-330 126)"><Goose t={t} action={geeseAct} talk={0} seed={0} /></g>
      <rect x={-170} y={-7} width={460} height={14} rx={7} fill="#8a5a2b" stroke={OUT} strokeWidth={4} />
      <g transform="translate(110 126)"><Goose t={t} action={geeseAct} talk={0} seed={2} /></g>
      {action !== "empty" && (
        <g transform={`translate(${60 - 130} ${178 + (action === "oops" ? 40 : 0)})`}>
          <Tortoise t={t} action={action === "oops" ? "fall" : tAct} talk={action === "oops" ? 1 : 0} />
        </g>
      )}
    </g>
  );
};

export const Stick: React.FC = () => (
  <g>
    <rect x={-230} y={-10} width={460} height={18} rx={9} fill="#8a5a2b" stroke={OUT} strokeWidth={4} />
    <path d="M-160 -2 l40 0 M40 2 l60 0" stroke="#5c3d1e" strokeWidth={3} />
    <path d="M120 -8 q14 -22 30 -18" stroke="#8a5a2b" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- lotus flower (origin = base on the water) ----------
export const Lotus: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={46} ry={12} fill="#40c057" stroke="#2b8a3e" strokeWidth={3} />
    {[-50, -25, 25, 50].map((a, i) => (
      <path key={i} d="M0 0 Q-14 -24 0 -46 Q14 -24 0 0 Z" fill="#faa2c1" stroke="#c2255c" strokeWidth={3} transform={`rotate(${a})`} />
    ))}
    <path d="M0 0 Q-16 -28 0 -54 Q16 -28 0 0 Z" fill="#fcc2d7" stroke="#c2255c" strokeWidth={3} />
    <circle cx={0} cy={-8} r={6} fill="#ffd43b" />
  </g>
);

// n lotus flowers floating in a row (counting prop); the newest pops in
export const Lotuses: React.FC<{ n: number }> = ({ n }) => {
  const spots = [[-200, 0], [-100, 20], [0, -5], [100, 22], [200, 2]];
  const whole = Math.floor(n), part = n - whole;
  return (
    <g>
      {spots.slice(0, Math.min(5, Math.ceil(n))).map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}><Lotus s={i < whole ? 1 : Math.max(0.2, part)} /></g>
      ))}
    </g>
  );
};

// ---------- pond backdrop (bg "pond"); mood "hot" = the pond has dried to a muddy puddle ----------
export const PondScene: React.FC<{ W: number; H: number; t: number; mood: string }> = ({ W, H, t, mood }) => {
  const groundY = H * 0.7;
  const dry = mood === "hot";
  const cx = W * 0.66, cy = H * 0.85, rx = W * 0.3 * (dry ? 0.4 : 1), ry = H * 0.11 * (dry ? 0.45 : 1);
  const water = mood === "evening" ? ["#9775fa", "#5f3dc4"] : dry ? ["#a9805a", "#7a5530"] : ["#74c0fc", "#1971c2"];
  return (
    <g>
      <defs>
        <linearGradient id="pondw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={water[0]} /><stop offset="1" stopColor={water[1]} /></linearGradient>
      </defs>
      <rect y={groundY} width={W} height={H - groundY} fill={dry ? "#e0b26b" : "#94d82d"} />
      {[...Array(Math.ceil(W / 160))].map((_, i) => (
        <circle key={i} cx={i * 160 + 60} cy={groundY - 20 - (i % 2) * 16} r={46 + (i % 3) * 12} fill={dry ? (i % 2 ? "#b5a55a" : "#c9b46a") : i % 2 ? "#40c057" : "#51cf66"} />
      ))}
      <rect y={groundY} width={W} height={12} fill={dry ? "#c98f3f" : "#74b816"} />
      {dry && (
        <ellipse cx={cx} cy={cy} rx={W * 0.3} ry={H * 0.11} fill="#c9a06a" stroke="#a87b45" strokeWidth={6} />
      )}
      {dry && [...Array(10)].map((_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const x1 = cx + Math.cos(a) * rx * 1.2, y1 = cy + Math.sin(a) * ry * 1.3;
        const x2 = cx + Math.cos(a) * W * 0.27, y2 = cy + Math.sin(a) * H * 0.095;
        return <path key={i} d={`M${x1} ${y1} L${(x1 + x2) / 2 + 12} ${(y1 + y2) / 2 - 6} L${x2} ${y2}`} stroke="#8a5a2b" strokeWidth={4} fill="none" />;
      })}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="url(#pondw)" stroke={dry ? "#7a5530" : "#2b8a3e"} strokeWidth={8} />
      {!dry && [...Array(4)].map((_, i) => {
        const off = (t * 0.8 + i * 90) % 300;
        return <path key={i} d={`M${cx - rx * 0.7 + off + (i % 2) * 40} ${cy - ry * 0.5 + i * ry * 0.3} q30 -10 60 0`} stroke="rgba(255,255,255,0.4)" strokeWidth={4} fill="none" strokeLinecap="round" />;
      })}
      {!dry && [[-0.75, 0.1], [0.78, -0.1], [0.55, 0.45], [-0.5, -0.45]].map(([dx, dy], i) => (
        <g key={i} transform={`translate(${cx + dx * rx} ${cy + dy * ry}) rotate(${i * 50 + Math.sin(t / 30 + i) * 4})`}>
          <path d="M0 0 L34 -8 A36 16 0 1 1 34 8 Z" fill="#40c057" stroke="#2b8a3e" strokeWidth={3} />
        </g>
      ))}
      {!dry && <g transform={`translate(${cx + rx * 0.8} ${cy - ry * 0.1})`}><Lotus s={0.8} /></g>}
    </g>
  );
};

// ---------- high in the sky (bg "sky"): clouds rush past, tiny fields and village far below ----------
export const SkyScene: React.FC<{ W: number; H: number; t: number; mood: string }> = ({ W, H, t, mood }) => {
  const sky = mood === "evening" ? ["#f783ac", "#ffd8a8"] : ["#339af0", "#d0ebff"];
  const fy = H * 0.86;
  const cols = ["#8ce99a", "#ffe066", "#69db7c", "#c0eb75", "#b2f2bb", "#ffd8a8"];
  return (
    <g>
      <defs><linearGradient id="skyhi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#skyhi)" />
      {/* far fields */}
      <rect y={fy} width={W} height={H - fy} fill="#94d82d" />
      {[...Array(14)].map((_, i) => {
        const x = ((i * 170 - t * 0.6) % (W + 340) + W + 340) % (W + 340) - 170;
        return <rect key={i} x={x} y={fy + 6 + (i % 3) * 30} width={150} height={26} rx={4} fill={cols[i % cols.length]} stroke="#74b816" strokeWidth={2} />;
      })}
      {[...Array(6)].map((_, i) => {
        const x = ((i * 380 + 120 - t * 0.6) % (W + 380) + W + 380) % (W + 380) - 190;
        return i % 2 ? <g key={i} transform={`translate(${x} ${fy + 8}) scale(0.16)`}><Hut color={i % 4 === 1 ? "#e8b77a" : undefined} /></g>
          : <g key={i}><rect x={x - 3} y={fy - 4} width={6} height={14} fill="#8a5a2b" /><circle cx={x} cy={fy - 12} r={14} fill="#2f9e44" /></g>;
      })}
      {/* clouds rushing past (we are flying right) */}
      {[...Array(6)].map((_, i) => {
        const speed = 3 + (i % 3) * 1.5;
        const x = ((W * (0.2 + i * 0.3) - t * speed) % (W + 500) + W + 500) % (W + 500) - 250;
        const y = H * (0.1 + ((i * 37) % 60) / 100);
        const s = 0.7 + (i % 3) * 0.35;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.92}>
            <ellipse rx={110} ry={40} fill="white" /><circle cx={-50} cy={-18} r={42} fill="white" /><circle cx={30} cy={-32} r={54} fill="white" />
          </g>
        );
      })}
      {/* wind streaks */}
      {[...Array(7)].map((_, i) => {
        const x = ((i * 290 - t * 14) % (W + 300) + W + 300) % (W + 300) - 150;
        return <line key={i} x1={x} y1={H * (0.15 + i * 0.1)} x2={x + 90} y2={H * (0.15 + i * 0.1)} stroke="white" strokeWidth={5} strokeLinecap="round" opacity={0.6} />;
      })}
    </g>
  );
};
