// Nani's Story Garden: thirty-seventh set (The Tiger, the Brahmin and the Jackal). Original artwork.
// Same style as art2-36: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, k: number) => ((t + k * 37) % 110 < 4 ? 0.12 : 1);

const Defs37: React.FC = () => (
  <defs>
    <linearGradient id="tg37" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#e8590c" /></linearGradient>
    <radialGradient id="th37" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#ffc078" /><stop offset="1" stopColor="#f76707" /></radialGradient>
    <linearGradient id="cw37" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a0663a" /><stop offset="1" stopColor="#6b3d1e" /></linearGradient>
    <linearGradient id="cb37" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#495057" /><stop offset="0.5" stopColor="#adb5bd" /><stop offset="1" stopColor="#495057" /></linearGradient>
  </defs>
);

// ---------- tiger head, centre = face centre, faces right; n = forehead stripes (0-4, default 3)
export const TigerHead: React.FC<{ t: number; action: string; talk: number; n?: number }> = ({ t, action, talk, n = 3 }) => {
  const is = (...a: string[]) => a.includes(action);
  const roar = is("roar"), angry = roar || is("angry");
  const happy = is("happy", "laugh"), sad = is("sad", "beg", "sorry");
  const m = Math.max(talk, roar ? 0.75 + 0.25 * Math.sin(t / 2) : is("laugh") ? 0.5 + 0.3 * Math.sin(t / 2.2) : 0);
  const stripes = [[-30, -62], [0, -70], [30, -62], [-58, -40]].slice(0, Math.max(0, Math.min(4, n)));
  return (
    <g>
      {/* ears */}
      {[-48, 48].map((x) => (
        <g key={x} transform={`translate(${x} -62) rotate(${(x < 0 ? -1 : 1) * (sad ? 30 : 10)})`}>
          <circle r={26} fill="url(#th37)" stroke={OUT} strokeWidth={5} />
          <circle r={13} fill="#ffd8a8" />
        </g>
      ))}
      {/* cheek ruff */}
      <path d="M-86 0 L-104 18 L-82 26 L-96 46 L-64 44 L-60 70 L-30 58 L0 76 L30 58 L60 70 L64 44 L96 46 L82 26 L104 18 L86 0 Z" fill="#fff4e6" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <ellipse rx={86} ry={78} fill="url(#th37)" stroke={OUT} strokeWidth={5} />
      {/* stripes */}
      {stripes.map(([x, y], i) => <path key={i} d={`M${x - 8} ${y - 10} Q${x} ${y + 16} ${x + 8} ${y - 10}`} fill="#212529" />)}
      {[-1, 1].map((k) => <g key={k} fill="#212529"><path d={`M${k * 86} -10 Q${k * 60} -4 ${k * 84} 4 Z`} /><path d={`M${k * 82} 20 Q${k * 58} 22 ${k * 78} 32 Z`} /></g>)}
      {/* muzzle */}
      <ellipse cx={0} cy={30} rx={46} ry={32} fill="#fff4e6" stroke={OUT} strokeWidth={4} />
      {/* eyes */}
      {[-30, 30].map((x) => happy
        ? <path key={x} d={`M${x - 15} -10 Q${x} -28 ${x + 15} -10`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
        : <g key={x} transform={`translate(${x} -12) scale(1 ${blink(t, 3)})`}>
            <ellipse rx={15} ry={sad ? 17 : 15} fill="#fff9db" stroke={OUT} strokeWidth={4} />
            <circle cx={is("think", "sly") ? 6 : 3} cy={is("think") ? -5 : 2} r={8} fill="#2b8a3e" />
            <circle cx={is("think", "sly") ? 6 : 3} cy={is("think") ? -5 : 2} r={4.5} fill="#111" />
            <circle cx={6} cy={-3} r={2.6} fill="white" />
            {is("sly") && <rect x={-17} y={-17} width={34} height={13} fill="url(#th37)" />}
          </g>)}
      {/* brows */}
      <path d={angry ? "M-46 -36 L-16 -24 M16 -24 L46 -36" : sad ? "M-44 -26 L-16 -36 M16 -36 L44 -26" : "M-44 -32 Q-30 -40 -16 -32 M16 -32 Q30 -40 44 -32"} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* nose + mouth */}
      <path d="M-13 12 L13 12 L0 26 Z" fill="#e64980" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
      {m > 0.05
        ? <g><ellipse cx={0} cy={44} rx={22} ry={6 + m * 18} fill="#a61e4d" stroke={OUT} strokeWidth={4} />{roar && <path d="M-14 34 L-10 44 L-6 34 M6 34 L10 44 L14 34" fill="white" stroke={OUT} strokeWidth={2} />}</g>
        : <path d={sad ? "M-18 48 Q0 38 18 48" : "M-20 36 Q-10 48 0 38 Q10 48 20 36"} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
      {/* whiskers */}
      {[-1, 1].map((k) => <g key={k} stroke={OUT} strokeWidth={2.5} strokeLinecap="round"><line x1={k * 32} y1={30} x2={k * 70} y2={22} /><line x1={k * 32} y1={38} x2={k * 72} y2={42} /></g>)}
      {sad && <ellipse cx={-34} cy={8 + ((t * 1.2) % 30)} rx={4} ry={6} fill="#74c0fc" opacity={0.85} />}
    </g>
  );
};

// ---------- Dhaari the tiger (side view, ~300 tall at scale 1, origin = feet, faces right)
// actions: idle, walk, run, roar, angry, happy, laugh, sad, beg (sits up, paws together), sorry, think, sly, jump
// n = number of body stripes (0-6, default 6; for the counting Short)
export const Tiger: React.FC<{ t: number; action: string; talk: number; n?: number }> = ({ t, action, talk, n = 6 }) => {
  const is = (...a: string[]) => a.includes(action);
  const walk = is("walk", "run"), run = is("run"), beg = is("beg", "sorry");
  const step = walk ? Math.sin(t / (run ? 2.6 : 4)) * (run ? 24 : 14) : 0;
  const bob = is("jump") ? -24 : walk ? -Math.abs(Math.sin(t / (run ? 2.6 : 4))) * (run ? 12 : 5) : is("happy", "laugh") ? -Math.abs(Math.sin(t / 6)) * 12 : Math.sin(t / 14) * 2;
  const tail = Math.sin(t / (is("roar", "angry") ? 5 : 13)) * (is("roar", "angry") ? 18 : 9);
  const shake = is("roar") ? Math.sin(t * 1.3) * 3 : 0;
  const bodyStripes = [-64, 8, 80, -28, 44, -100].slice(0, Math.max(0, Math.min(6, n)));
  const headRot = is("sad") ? 12 : is("roar") ? -10 : is("think") ? -6 : beg ? 8 : Math.sin(t / 25) * 3;
  return (
    <g transform={`translate(${shake} ${bob})`}>
      <Defs37 />
      <ellipse cx={10} cy={2} rx={150} ry={14} fill="rgba(0,0,0,0.15)" />
      <g transform={beg ? "rotate(-9 -110 -10)" : undefined}>
        {/* tail */}
        <g transform={`rotate(${tail} -125 -130)`}>
          <path d="M-125 -130 C-200 -120 -210 -200 -175 -230" stroke={OUT} strokeWidth={17} fill="none" strokeLinecap="round" />
          <path d="M-125 -130 C-200 -120 -210 -200 -175 -230" stroke="#fd7e14" strokeWidth={10} fill="none" strokeLinecap="round" />
          {[0.35, 0.6, 0.85].map((q) => <circle key={q} cx={-125 - 70 * q - 10 * Math.sin(q * 3)} cy={-130 - 100 * q * q} r={6} fill="#212529" />)}
          <circle cx={-175} cy={-232} r={10} fill="#212529" stroke={OUT} strokeWidth={3} />
        </g>
        {/* far legs */}
        {[[-80, -step], [70, step]].map(([x, s], i) => (
          <g key={i} transform={`rotate(${s} ${x} -100)`}>
            <path d={`M${x - 18} -110 L${x - 16} -8 L${x + 18} -8 L${x + 20} -110 Z`} fill="#d9480f" stroke={OUT} strokeWidth={4} />
            <ellipse cx={x + 4} cy={-8} rx={24} ry={12} fill="#ffe8cc" stroke={OUT} strokeWidth={4} />
          </g>
        ))}
        {/* body */}
        <ellipse cx={0} cy={-140} rx={145} ry={64} fill="url(#tg37)" stroke={OUT} strokeWidth={4} />
        <ellipse cx={10} cy={-102} rx={100} ry={22} fill="#fff4e6" />
        {bodyStripes.map((x, i) => <path key={i} d={`M${x - (n < 6 ? 15 : 10)} -200 Q${x + 6} -160 ${x - 4} -124 Q${x + 18} -160 ${x + (n < 6 ? 15 : 10)} -200 Z`} fill="#212529" />)}
        {/* near legs (front pair lifted when begging) */}
        {[[-50, step], [100, -step]].map(([x, s], i) => (
          <g key={i} transform={beg && i === 1 ? `rotate(-70 ${x} -110)` : `rotate(${s} ${x} -100)`}>
            <path d={`M${x - 20} -115 L${x - 18} -6 L${x + 20} -6 L${x + 22} -115 Z`} fill="url(#tg37)" stroke={OUT} strokeWidth={4} />
            {n >= 6 && <path d={`M${x - 19} -70 L${x + 21} -66 M${x - 19} -44 L${x + 21} -40`} stroke="#212529" strokeWidth={7} />}
            <ellipse cx={x + 4} cy={-6} rx={27} ry={13} fill="#fff4e6" stroke={OUT} strokeWidth={4} />
            {[-10, 2, 14].map((dx) => <line key={dx} x1={x + dx} y1={-12} x2={x + dx} y2={-2} stroke={OUT} strokeWidth={2.5} />)}
          </g>
        ))}
        {/* head */}
        <g transform={`translate(150 ${is("sad") ? -180 : -205}) rotate(${headRot})`}>
          <TigerHead t={t} action={action} talk={talk} />
        </g>
      </g>
      {is("roar") && (
        <g stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.85}>
          {[0, 1, 2].map((i) => { const r = 40 + ((t * 4 + i * 30) % 90); return <path key={i} d={`M${230 + r} -230 q20 40 0 80`} fill="none" opacity={1 - r / 130} />; })}
        </g>
      )}
      {is("think") && [0, 1, 2].map((i) => <circle key={i} cx={250 + i * 22} cy={-300 - i * 26} r={6 + i * 4} fill="white" stroke={OUT} strokeWidth={3} opacity={0.9} />)}
    </g>
  );
};

// ---------- the cage (origin = bottom centre, ~560 wide, ~400 tall). Drawn in front of the actors (top: true).
// kind: open | closed | closing (open, shuts at `at`) | opening (shut, opens at `at`). The door is on the right (+x) side.
export const Cage: React.FC<{ t: number; kind?: string; p?: number; at?: number; lockY?: number }> = ({ t, kind = "closed", p = 0, at = 0.5, lockY }) => {
  const shut0 = kind === "closed" || kind === "opening";
  const switched = (kind === "closing" || kind === "opening") && p >= at;
  const shut = switched ? !shut0 : shut0;
  // door swing: 0 = shut, 1 = wide open; ease over ~8% of the scene after the switch
  const q = switched ? Math.min(1, (p - at) / 0.08) : 1;
  const open = shut ? (kind === "closing" ? 1 - q : 0) : (kind === "opening" ? q : 1);
  const W = 280, H = 390;
  const bars = [-210, -150, -90, -30, 30, 90, 150];
  return (
    <g>
      <Defs37 />
      {/* back bars (thin, faded) */}
      {bars.map((x) => <line key={`b${x}`} x1={x + 20} y1={-H + 20} x2={x + 20} y2={-30} stroke="#868e96" strokeWidth={6} opacity={0.35} />)}
      {/* floor + roof */}
      <rect x={-W} y={-30} width={W * 2} height={30} rx={6} fill="url(#cw37)" stroke={OUT} strokeWidth={5} />
      <rect x={-W - 10} y={-H - 10} width={W * 2 + 20} height={34} rx={8} fill="url(#cw37)" stroke={OUT} strokeWidth={5} />
      {/* wheels */}
      {[-W + 70, W - 70].map((x) => <g key={x} transform={`translate(${x} 4)`}><circle r={30} fill="#8d5524" stroke={OUT} strokeWidth={5} /><circle r={8} fill={OUT} /></g>)}
      {/* front bars */}
      {bars.map((x) => <rect key={x} x={x - 7} y={-H + 24} width={14} height={H - 54} rx={7} fill="url(#cb37)" stroke={OUT} strokeWidth={3} />)}
      {/* corner posts */}
      {[-W, W - 24].map((x) => <rect key={x} x={x} y={-H + 14} width={24} height={H - 30} rx={6} fill="url(#cw37)" stroke={OUT} strokeWidth={5} />)}
      {/* door, hinged on the right post (x = W): scaleX 1 = swung out to the right (open), -1 = shut across the right end */}
      <g transform={`translate(${W - 12} 0) scale(${2 * open - 1} 1)`}>
        <rect x={0} y={-H + 40} width={130} height={H - 86} rx={8} fill="rgba(255,255,255,0.08)" stroke="url(#cw37)" strokeWidth={14} />
        <rect x={0} y={-H + 40} width={130} height={H - 86} rx={8} fill="none" stroke={OUT} strokeWidth={3} />
        {[44, 88].map((x) => <rect key={x} x={x - 6} y={-H + 40} width={12} height={H - 86} rx={6} fill="url(#cb37)" stroke={OUT} strokeWidth={3} />)}
      </g>
      {/* latch / lock when shut */}
      {open < 0.05 && <g transform={`translate(${W - 150} ${lockY ?? -H / 2})`}>
        <path d="M-12 -14 Q-12 -38 0 -38 Q12 -38 12 -14" stroke="#495057" strokeWidth={6} fill="none" />
        <rect x={-18} y={-16} width={36} height={30} rx={6} fill="#fcc419" stroke={OUT} strokeWidth={4} />
        <circle cx={0} cy={-2} r={4} fill={OUT} />
      </g>}
    </g>
  );
};
