// Nani's Story Garden: twenty-seventh set (The Jackal and the Otters). Original artwork.
// Same style as art2-26: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

// two otter brothers: Chhapak (kind "a", darker, orange scarf) and Dubki (kind "b", lighter, blue scarf)
const LOOK: Record<string, { fur: [string, string]; scarf: string }> = {
  a: { fur: ["#a8743f", "#6b4220"], scarf: "#ff922b" },
  b: { fur: ["#c99560", "#8a5a2e"], scarf: "#4dabf7" },
};

const Defs27: React.FC<{ k: string }> = ({ k }) => {
  const L = LOOK[k] || LOOK.a;
  return (
    <defs>
      <radialGradient id={`ot27${k}`} cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor={L.fur[0]} /><stop offset="1" stopColor={L.fur[1]} /></radialGradient>
      <radialGradient id="mel27" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#8ce99a" /><stop offset="1" stopColor="#2b8a3e" /></radialGradient>
      <radialGradient id="red27" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#ff8787" /><stop offset="1" stopColor="#e03131" /></radialGradient>
    </defs>
  );
};

// ---------- otter head (3/4 view facing right, centre of the head at 0,0, ~110 wide) ----------
const OtterHead: React.FC<{ t: number; k: string; mood: string; talk: number; seed: number }> = ({ t, k, mood, talk, seed }) => {
  const sad = mood === "sad", angry = mood === "angry", happy = mood === "happy", think = mood === "think";
  const eyeY = sad ? 3 : 0;
  return (
    <g>
      {/* ears */}
      {[[-30, -40], [26, -46]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y + (sad ? 10 : 0)})`}>
          <circle r={14} fill={`url(#ot27${k})`} stroke={OUT} strokeWidth={4} />
          <circle r={6} fill="#f3c6a0" />
        </g>
      ))}
      <ellipse rx={54} ry={48} fill={`url(#ot27${k})`} stroke={OUT} strokeWidth={4.5} />
      {/* muzzle */}
      <ellipse cx={22} cy={18} rx={34} ry={24} fill="#f6dcb8" stroke={OUT} strokeWidth={3.5} />
      {/* eyes */}
      {[[-4, -12], [32, -14]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(1 ${think ? 0.7 : blink(t, 3 + seed * 2)})`}>
          <circle r={11} fill="white" stroke={OUT} strokeWidth={3} />
          <circle cx={3} cy={eyeY + (think ? -3 : 0)} r={6.5} fill="#1b1b1b" />
          <circle cx={5} cy={eyeY - 3} r={2.3} fill="white" />
        </g>
      ))}
      {angry && <path d="M-16 -30 L6 -22 M22 -24 L44 -32" stroke={OUT} strokeWidth={5} strokeLinecap="round" />}
      {sad && <path d="M-14 -26 L4 -32 M24 -32 L42 -26" stroke={OUT} strokeWidth={4.5} strokeLinecap="round" />}
      {sad && <ellipse cx={-6} cy={6 + (t % 40) * 0.6} rx={4} ry={6} fill="#74c0fc" opacity={0.85} />}
      {/* nose + mouth */}
      <ellipse cx={30} cy={6} rx={11} ry={8} fill="#3b2414" />
      <ellipse cx={27} cy={3} rx={4} ry={2.5} fill="white" opacity={0.6} />
      {talk > 0.05 || happy ? (
        <path d={`M14 22 Q30 ${30 + Math.max(talk, happy ? 0.6 : 0) * 14} 46 22 Z`} fill="#c2410c" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
      ) : sad ? <path d="M16 32 Q30 22 44 32" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
        : angry ? <path d="M16 28 L44 28" stroke={OUT} strokeWidth={4} strokeLinecap="round" />
          : <path d="M18 24 Q30 32 42 24" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />}
      {/* whiskers */}
      {[-1, 1].map((d) => <path key={d} d={`M48 ${16 + d * 4} q16 ${d * 6} 30 ${d * 4}`} stroke={OUT} strokeWidth={2.5} fill="none" strokeLinecap="round" />)}
      <circle cx={-18} cy={12} r={9} fill={angry ? "#ff6b6b" : "#ff8787"} opacity={angry ? 0.8 : 0.5} />
    </g>
  );
};

// ---------- an otter (origin = feet, faces right). Upright ~270 tall at scale 1; walk/push/swim are on four paws, ~170 tall ----------
// kind: a = Chhapak, b = Dubki. action: idle | happy | angry | sad | think | eat | point | walk | push | swim
// hold: a melon piece in the paws ("end" | "half" | "slice")
export const Otter: React.FC<{ t: number; action: string; talk: number; kind?: string; seed?: number; hold?: string }> = ({ t, action, talk, kind = "a", seed = 0, hold }) => {
  const k = LOOK[kind] ? kind : "a";
  const L = LOOK[k];
  const mood = action === "happy" || action === "eat" ? "happy" : action === "angry" ? "angry" : action === "sad" ? "sad" : action === "think" ? "think" : "idle";
  const four = action === "walk" || action === "push" || action === "swim";
  if (four) {
    const step = action === "walk" ? Math.sin(t / 4 + seed) : action === "push" ? Math.sin(t / 7 + seed) * 0.5 : 0;
    const swim = action === "swim";
    const bob = swim ? Math.sin(t / 9 + seed) * 5 : -Math.abs(step) * 5;
    const tailW = Math.sin(t / 8 + seed) * 8;
    const body = (
      <g transform={`translate(0 ${bob})`}>
        <path d={`M-90 -54 Q-160 -40 -206 ${-6 + tailW} Q-150 -14 -88 -20 Z`} fill={`url(#ot27${k})`} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        {!swim && [[-62, step], [-30, -step], [44, -step], [76, step]].map(([x, s], i) => (
          <g key={i} transform={`rotate(${s * 16} ${x} -40)`}>
            <rect x={x - 14} y={-44} width={28} height={44} rx={13} fill={L.fur[1]} stroke={OUT} strokeWidth={4} />
          </g>
        ))}
        <ellipse cx={0} cy={-62} rx={112} ry={48} fill={`url(#ot27${k})`} stroke={OUT} strokeWidth={4.5} />
        <path d="M-70 -30 Q0 -8 80 -32 Q20 -20 -70 -30 Z" fill="#f6dcb8" opacity={0.8} />
        <ellipse cx={-20} cy={-92} rx={50} ry={9} fill="white" opacity={0.18} />
        <path d="M70 -98 Q92 -60 84 -30" stroke={L.scarf} strokeWidth={16} fill="none" strokeLinecap="round" />
        {action === "push" && <g>
          <rect x={98} y={-58} width={44} height={22} rx={11} fill={L.fur[1]} stroke={OUT} strokeWidth={4} transform={`rotate(-10 98 -58)`} />
          <rect x={92} y={-34} width={44} height={22} rx={11} fill={L.fur[1]} stroke={OUT} strokeWidth={4} />
        </g>}
        <g transform={`translate(${action === "push" ? 112 : 118} ${action === "push" ? -92 : -104}) rotate(${action === "push" ? 10 : Math.sin(t / 20) * 3}) scale(0.92)`}>
          <OtterHead t={t} k={k} mood={action === "push" ? "angry" : "happy"} talk={talk} seed={seed} />
        </g>
      </g>
    );
    if (swim) {
      const ripple = [0, 1].map((i) => {
        const q = (t / 40 + i * 0.5 + seed * 0.3) % 1;
        return <ellipse key={i} cx={20} cy={0} rx={130 + q * 70} ry={14 + q * 10} fill="none" stroke="white" strokeWidth={4} opacity={1 - q} />;
      });
      return (
        <g>
          <Defs27 k={k} />
          {ripple}
          <defs><clipPath id={`osw${k}${seed}`}><rect x={-400} y={-400} width={800} height={404} /></clipPath></defs>
          <g clipPath={`url(#osw${k}${seed})`}><g transform="translate(0 52)">{body}</g></g>
          <path d="M-110 4 Q20 20 150 4" stroke="#d0ebff" strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>
      );
    }
    return <g><Defs27 k={k} /><ellipse cx={0} cy={2} rx={130} ry={12} fill="rgba(0,0,0,0.15)" />{body}</g>;
  }
  // upright
  const hop = mood === "happy" ? -Math.abs(Math.sin(t / 6 + seed)) * 14 : 0;
  const stamp = mood === "angry" ? Math.sin(t / 2.5) * 3 : 0;
  const sway = Math.sin(t / 22 + seed) * 2;
  const tailW = Math.sin(t / 10 + seed) * 6;
  const paw = (x: number, y: number, key: string) => <ellipse key={key} cx={x} cy={y} rx={15} ry={13} fill={L.fur[1]} stroke={OUT} strokeWidth={4} />;
  const arm = (x1: number, y1: number, x2: number, y2: number, key: string) => (
    <g key={key}>
      <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={OUT} strokeWidth={26} strokeLinecap="round" />
      <path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={L.fur[1]} strokeWidth={18} strokeLinecap="round" />
      {paw(x2, y2, key + "p")}
    </g>
  );
  let arms: React.ReactNode;
  if (mood === "happy" && action !== "eat") arms = [arm(-30, -150, -62, -232 + Math.sin(t / 5) * 8, "l"), arm(38, -150, 78, -230 - Math.sin(t / 5) * 8, "r")];
  else if (mood === "angry") arms = [arm(-34, -140, -66, -96, "l"), arm(40, -140, 72, -96, "r"), arm(-66, -96, -40, -74, "l2"), arm(72, -96, 46, -74, "r2")];
  else if (mood === "sad") arms = [arm(-30, -140, -44, -70, "l"), arm(36, -140, 46, -70, "r")];
  else if (mood === "think") arms = [arm(-30, -140, -40, -80, "l"), arm(36, -140, 66, -176, "r")];
  else if (action === "point") arms = [arm(-30, -140, -40, -80, "l"), arm(36, -146, 120, -178, "r")];
  else if (action === "eat" || hold) arms = [arm(-28, -146, 26, -168, "l"), arm(40, -146, 62, -170, "r")];
  else arms = [arm(-26, -146, 4, -116, "l"), arm(36, -146, 30, -114, "r")];
  const eatBob = action === "eat" ? Math.abs(Math.sin(t / 4)) * 6 : 0;
  return (
    <g>
      <Defs27 k={k} />
      <ellipse cx={0} cy={2} rx={90} ry={12} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(${stamp} ${hop}) rotate(${sway} 0 0)`}>
        <path d={`M-30 -36 Q-110 -36 -146 ${-2 + tailW} Q-100 10 -26 -10 Z`} fill={`url(#ot27${k})`} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        <ellipse cx={-24} cy={-8} rx={28} ry={13} fill={L.fur[1]} stroke={OUT} strokeWidth={4} />
        <ellipse cx={28} cy={-8} rx={28} ry={13} fill={L.fur[1]} stroke={OUT} strokeWidth={4} />
        <path d="M-58 -40 Q-70 -150 -30 -180 Q6 -200 44 -180 Q78 -150 66 -40 Q60 -6 4 -6 Q-52 -6 -58 -40 Z" fill={`url(#ot27${k})`} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M-26 -40 Q-36 -130 8 -160 Q46 -130 38 -40 Q30 -18 6 -18 Q-20 -18 -26 -40 Z" fill="#f6dcb8" />
        <path d="M-36 -176 Q10 -150 56 -176" stroke={L.scarf} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M40 -170 L58 -132 L34 -136 Z" fill={L.scarf} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        {arms}
        {hold && <g transform={`translate(44 ${-178 + eatBob}) scale(0.42)`}><Melon t={t} kind={hold} /></g>}
        <g transform={`translate(8 ${-222 + (mood === "sad" ? 8 : 0) + eatBob * 0.5}) rotate(${mood === "sad" ? 10 : mood === "think" ? -8 : Math.sin(t / 18 + seed) * 3})`}>
          <OtterHead t={t} k={k} mood={mood} talk={talk} seed={seed} />
        </g>
      </g>
    </g>
  );
};

// ---------- a watermelon (origin = bottom centre; whole one ~300 wide, ~190 tall at scale 1) ----------
// kind: whole | float (whole, bobbing) | cut (three pieces; gap 0..1 pulls them apart) | end (a small end piece, mostly rind)
//       | middle (the big juicy middle) | half (half a melon, red face up) | slice (a triangle slice)
export const Melon: React.FC<{ t: number; kind?: string; gap?: number }> = ({ t, kind = "whole", gap = 1 }) => {
  const stripes = (rx: number, ry: number, cy: number) => [-0.6, -0.2, 0.2, 0.6].map((f, i) => (
    <path key={i} d={`M${f * rx} ${cy - ry * Math.sqrt(1 - f * f) + 4} Q${f * rx + (i % 2 ? 14 : -14)} ${cy} ${f * rx} ${cy + ry * Math.sqrt(1 - f * f) - 4}`} stroke="#1f6b2e" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.75} />
  ));
  const seeds = (cx: number, cy: number, r: number, n: number) => [...Array(n)].map((_, i) => {
    const a = i * 2.4, d = r * (0.35 + 0.5 * ((i * 37) % 10) / 10);
    return <ellipse key={i} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d * 0.9} rx={4} ry={7} fill="#2b1a10" transform={`rotate(${i * 40} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d * 0.9})`} />;
  });
  const whole = (
    <g>
      <ellipse cx={0} cy={-95} rx={150} ry={95} fill="url(#mel27)" stroke={OUT} strokeWidth={5} />
      <g>{stripes(150, 95, -95)}</g>
      <ellipse cx={-50} cy={-150} rx={50} ry={14} fill="white" opacity={0.3} transform="rotate(-12 -50 -150)" />
      <path d="M140 -110 q20 -10 22 -30" stroke="#5c940d" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
  // the juicy round cross-section of the middle, ~ r 95
  const face = (cx: number, cy: number, r: number) => (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="url(#mel27)" stroke={OUT} strokeWidth={5} />
      <circle cx={cx} cy={cy} r={r - 12} fill="#f8f9fa" />
      <circle cx={cx} cy={cy} r={r - 20} fill="url(#red27)" />
      {seeds(cx, cy, r - 24, 9)}
    </g>
  );
  const end = (dir: number) => (
    <g>
      <path d={`M0 0 Q${dir * -70} -10 ${dir * -70} -95 Q${dir * -70} -180 0 -190 Z`} fill="url(#mel27)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d={`M${dir * -26} -84 Q${dir * -40} -90 ${dir * -26} -112`} stroke="#1f6b2e" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.7} />
      <ellipse cx={dir * 3} cy={-95} rx={12} ry={92} fill="#f8f9fa" stroke={OUT} strokeWidth={4} />
      <ellipse cx={dir * 3} cy={-95} rx={5} ry={70} fill="#ff8787" />
    </g>
  );
  const middle = (
    <g>
      <path d="M-70 -190 L70 -190 Q110 -95 70 0 L-70 0 Q-110 -95 -70 -190 Z" fill="url(#mel27)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <g>{stripes(80, 92, -95)}</g>
      {face(66, -95, 94)}
    </g>
  );
  const bob = Math.sin(t / 10) * 6;
  if (kind === "float") return <g transform={`translate(0 ${bob}) rotate(${Math.sin(t / 14) * 4} 0 -95)`}><Defs27 k="a" />{whole}</g>;
  if (kind === "whole") return <g><Defs27 k="a" /><ellipse cx={0} cy={4} rx={160} ry={14} fill="rgba(0,0,0,0.15)" />{whole}</g>;
  if (kind === "end") return <g><Defs27 k="a" /><ellipse cx={0} cy={4} rx={60} ry={10} fill="rgba(0,0,0,0.15)" />{end(1)}</g>;
  if (kind === "middle") return <g><Defs27 k="a" /><ellipse cx={0} cy={4} rx={120} ry={12} fill="rgba(0,0,0,0.15)" />{middle}</g>;
  if (kind === "cut") {
    const g = gap * 70;
    return (
      <g>
        <Defs27 k="a" />
        <ellipse cx={0} cy={4} rx={220} ry={14} fill="rgba(0,0,0,0.15)" />
        <g transform={`translate(${-80 - g} 0)`}>{end(1)}</g>
        <g transform={`translate(${80 + g} 0) scale(-1 1)`}>{end(1)}</g>
        <g transform="scale(0.85 1)">{middle}</g>
      </g>
    );
  }
  if (kind === "half") return (
    <g>
      <Defs27 k="a" />
      <ellipse cx={0} cy={4} rx={130} ry={12} fill="rgba(0,0,0,0.15)" />
      <path d="M-130 -60 Q-120 10 0 4 Q120 10 130 -60 Z" fill="url(#mel27)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={-62} rx={130} ry={40} fill="#f8f9fa" stroke={OUT} strokeWidth={5} />
      <ellipse cx={0} cy={-62} rx={116} ry={32} fill="url(#red27)" />
      {[...Array(9)].map((_, i) => <ellipse key={i} cx={-90 + i * 22} cy={-62 + ((i * 7) % 3 - 1) * 12} rx={3.5} ry={6} fill="#2b1a10" />)}
    </g>
  );
  // slice: a triangle wedge, origin = rind bottom centre, ~120 wide
  return (
    <g transform={`rotate(${Math.sin(t / 12) * 3})`}>
      <Defs27 k="a" />
      <path d="M-64 -14 Q0 10 64 -14 L0 -130 Z" fill="url(#red27)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M-66 -12 Q0 14 66 -12 Q60 4 0 14 Q-60 4 -66 -12 Z" fill="#2f9e44" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-58 -20 Q0 2 58 -20" stroke="#f8f9fa" strokeWidth={6} fill="none" />
      {[[-18, -50], [14, -60], [-4, -86], [24, -36], [-30, -32]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={3.5} ry={6} fill="#2b1a10" />)}
    </g>
  );
};

// ---------- a plate with n melon slices (origin = plate centre bottom, ~260 wide) ----------
export const SlicePlate: React.FC<{ t: number; n?: number }> = ({ t, n = 1 }) => {
  const w = 72;
  return (
    <g>
      <Defs27 k="a" />
      <ellipse cx={0} cy={0} rx={150} ry={30} fill="#f1f3f5" stroke={OUT} strokeWidth={5} />
      <ellipse cx={0} cy={-4} rx={112} ry={18} fill="#dee2e6" />
      {[...Array(n)].map((_, i) => (
        <g key={i} transform={`translate(${(i - (n - 1) / 2) * w} ${-8 - Math.abs(Math.sin(t / 8 + i)) * 4}) scale(0.62)`}><Melon t={t + i * 9} kind="slice" /></g>
      ))}
    </g>
  );
};

// ---------- fair / not fair badge: green circle with = or red circle with ≠ (centre, ~200 wide) ----------
export const FairBadge: React.FC<{ t: number; fair?: boolean }> = ({ t, fair = true }) => {
  const c = fair ? "#37b24d" : "#f03e3e";
  return (
    <g transform={`scale(${1 + Math.sin(t / 7) * 0.05})`}>
      <circle r={100} fill="#fff" stroke={c} strokeWidth={16} />
      <rect x={-56} y={-34} width={112} height={22} rx={11} fill={c} stroke={OUT} strokeWidth={3} />
      <rect x={-56} y={12} width={112} height={22} rx={11} fill={c} stroke={OUT} strokeWidth={3} />
      {!fair && <path d="M34 -66 L-34 66" stroke={c} strokeWidth={22} strokeLinecap="round" />}
      {fair && [[-96, -78], [98, -70]].map(([x, y], i) => (
        <path key={i} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" transform={`translate(${x} ${y}) scale(${0.9 + 0.3 * Math.sin(t / 5 + i * 2)})`} fill="#fab005" />
      ))}
    </g>
  );
};

// ---------- a "khat!" chop burst (centre, ~160 wide) ----------
export const ChopBurst: React.FC<{ q: number }> = ({ q }) => (
  <g transform={`scale(${0.4 + q * 0.8})`} opacity={1 - Math.max(0, q - 0.6) * 2.5}>
    <path d="M0 -80 L18 -26 L74 -40 L34 4 L70 50 L14 30 L0 86 L-14 30 L-70 50 L-34 4 L-74 -40 L-18 -26 Z" fill="#ffe066" stroke="#f08c00" strokeWidth={6} strokeLinejoin="round" />
  </g>
);

// ---------- riverbank backdrop: a river band behind, grass in front (draw after the hills) ----------
export const BankScene: React.FC<{ W: number; H: number; t: number; mood: string }> = ({ W, H, t, mood }) => {
  const top = H * 0.48, shore = H * 0.64;
  const water = mood === "evening" ? ["#9775fa", "#5f3dc4"] : ["#74c0fc", "#1971c2"];
  return (
    <g>
      <defs><linearGradient id="bank27" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={water[0]} /><stop offset="1" stopColor={water[1]} /></linearGradient></defs>
      <rect y={top - 30} width={W} height={36} fill="#69db7c" />
      <rect y={top} width={W} height={shore - top + 10} fill="url(#bank27)" />
      {[0, 1, 2].map((i) => {
        const y = top + 22 + i * ((shore - top) / 3.2);
        const off = (t * (1.1 + i * 0.4) + i * 120) % 260;
        return (
          <g key={i} stroke="rgba(255,255,255,0.4)" strokeWidth={4} fill="none" strokeLinecap="round">
            {[...Array(Math.ceil(W / 260) + 1)].map((_, k) => <path key={k} d={`M${k * 260 - off + (i % 2) * 130} ${y} q30 -10 60 0`} />)}
          </g>
        );
      })}
      <path d={`M0 ${shore} Q${W * 0.25} ${shore - 18} ${W * 0.5} ${shore} T${W} ${shore} L${W} ${H} L0 ${H} Z`} fill="#94d82d" />
      <path d={`M0 ${shore} Q${W * 0.25} ${shore - 18} ${W * 0.5} ${shore} T${W} ${shore}`} stroke="#d9a95b" strokeWidth={14} fill="none" />
    </g>
  );
};
