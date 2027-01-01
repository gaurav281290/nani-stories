// Nani's Story Garden: fourteenth set (The Monkey and the Wedge). Original artwork.
// Same style as art2-13: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Monkey, Wedge } from "./art2";

const OUT = "#3b2414";

// ---------- big log on two wooden stands, split along its length (origin = ground centre, top of the log at y -205) ----------
// open: the split stands open; wedge: the wedge sits in the split at x -60
export const WoodLog: React.FC<{ open?: boolean; wedge?: boolean; whole?: boolean; snap?: number }> = ({ open, wedge, whole, snap = 99 }) => {
  const j = snap < 12 ? Math.sin(snap * 2.2) * 6 * (1 - snap / 12) : 0; // little jolt when it snaps shut
  return (
    <g>
      <defs>
        <linearGradient id="wlb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c98f4e" /><stop offset="0.5" stopColor="#a66a34" /><stop offset="1" stopColor="#6f4320" /></linearGradient>
        <radialGradient id="wle" cx="0.45" cy="0.45" r="0.7"><stop offset="0" stopColor="#ffe3b0" /><stop offset="1" stopColor="#e0ab68" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={4} rx={320} ry={18} fill="rgba(0,0,0,0.15)" />
      {[-200, 190].map((x) => (
        <g key={x} stroke={OUT} strokeWidth={5} strokeLinejoin="round" fill="#8a5a2b">
          <path d={`M${x - 70} 2 L${x + 30} -120 L${x + 52} -108 L${x - 44} 2 Z`} /><path d={`M${x + 70} 2 L${x - 30} -120 L${x - 52} -108 L${x + 44} 2 Z`} fill="#a9713f" />
        </g>
      ))}
      <g transform={`translate(0 ${j})`}>
        <path d="M-300 -205 Q0 -214 300 -205 L300 -85 Q0 -76 -300 -85 Q-336 -145 -300 -205 Z" fill="url(#wlb)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-270 -112 q90 10 190 2 M-40 -104 q120 8 250 -4 M-290 -140 q60 8 120 2 M40 -128 q90 6 180 -2" stroke="#5c3418" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
        <ellipse cx={-240} cy={-160} rx={16} ry={11} fill="#6f4320" stroke={OUT} strokeWidth={3} />
        <ellipse cx={300} cy={-145} rx={32} ry={60} fill="url(#wle)" stroke={OUT} strokeWidth={5} />
        <ellipse cx={300} cy={-142} rx={20} ry={38} fill="none" stroke="#b97f3f" strokeWidth={4} /><ellipse cx={300} cy={-140} rx={9} ry={17} fill="none" stroke="#b97f3f" strokeWidth={4} />
        {!whole && (open
          ? <path d="M-190 -172 Q40 -200 318 -200 L326 -152 Q40 -144 -190 -172 Z" fill="#3a1f0d" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          : <path d="M-190 -172 Q40 -176 324 -172" stroke="#3a1f0d" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        {wedge && <g transform="translate(-60 -165)"><Wedge /></g>}
      </g>
      {snap < 14 && [-1, 0, 1].map((k) => <path key={k} d={`M${150 + k * 60} ${-240 - (k ? 0 : 20)} l${k * 18} -46`} stroke="#fff3bf" strokeWidth={10} strokeLinecap="round" opacity={1 - snap / 14} />)}
    </g>
  );
};

// ---------- stack of cut planks (~260 wide) ----------
export const Planks: React.FC = () => (
  <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
    <ellipse cx={0} cy={3} rx={150} ry={12} fill="rgba(0,0,0,0.15)" stroke="none" />
    {[[0, 0], [14, -30], [-10, -60], [6, -90]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <rect x={-135} y={-28} width={270} height={28} rx={5} fill={i % 2 ? "#e0ab68" : "#d1924f"} />
        <path d="M-110 -14 q60 -7 120 0 M40 -12 q35 5 70 -1" stroke="#9a6431" strokeWidth={3} fill="none" />
      </g>
    ))}
  </g>
);

// ---------- garden swing (~470 tall, origin = ground centre). rider: Chiku sits on it ----------
export const Swing: React.FC<{ t: number; rider?: boolean; talk?: number }> = ({ t, rider, talk = 0 }) => {
  const a = Math.sin(t / 15) * (rider ? 17 : 4);
  const post = (x: number) => <g key={x} stroke={OUT} strokeWidth={5} strokeLinejoin="round"><path d={`M${x} -520 L${x - 66} 0 L${x - 40} 0 L${x + 12} -500 Z`} fill="#a9713f" /><path d={`M${x} -520 L${x + 66} 0 L${x + 40} 0 L${x - 12} -500 Z`} fill="#c98f4e" /></g>;
  return (
    <g>
      <ellipse cx={0} cy={4} rx={290} ry={16} fill="rgba(0,0,0,0.15)" />
      {post(-220)}{post(220)}
      <rect x={-260} y={-540} width={520} height={34} rx={14} fill="#c98f4e" stroke={OUT} strokeWidth={5} />
      <g transform={`rotate(${a} 0 -520)`}>
        {[-78, 78].map((x) => <g key={x}><path d={`M${x} -510 V-84`} stroke={OUT} strokeWidth={13} /><path d={`M${x} -510 V-84`} stroke="#ffe8a3" strokeWidth={7} strokeDasharray="14 5" /></g>)}
        <rect x={-104} y={-96} width={208} height={24} rx={8} fill="#f76707" stroke={OUT} strokeWidth={5} />
        {rider && <g transform="translate(-4 -92) scale(1.05)"><Monkey t={t} action="swing" talk={talk} /></g>}
        {[-78, 78].map((x) => <circle key={x} cx={x} cy={-506} r={11} fill="#fab005" stroke={OUT} strokeWidth={4} />)}
      </g>
    </g>
  );
};

// ---------- Short: a wooden box with mangoes, closed / open (~230 tall) ----------
export const MangoBox: React.FC<{ t: number; open?: boolean }> = ({ t, open }) => (
  <g>
    <defs><linearGradient id="mbx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4dabf7" /><stop offset="1" stopColor="#1864ab" /></linearGradient></defs>
    <ellipse cx={0} cy={3} rx={165} ry={14} fill="rgba(0,0,0,0.15)" />
    {open && <g>
      <path d="M-142 -150 L-120 -290 Q0 -316 120 -290 L142 -150 Z" fill="#ffa94d" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-142} y={-168} width={284} height={40} fill="#0b3d6b" stroke={OUT} strokeWidth={5} />
      {[[-86, -166, -20], [0, -186, 8], [84, -166, 24]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y + Math.sin(t / 8 + i) * 3}) rotate(${r})`}>
          <path d="M-44 8 Q-50 -42 2 -44 Q52 -40 46 6 Q36 46 -4 44 Q-38 42 -44 8 Z" fill="#ffc107" stroke={OUT} strokeWidth={5} /><path d="M18 -38 Q46 -24 42 8" stroke="#ff7b39" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d="M2 -44 q2 -16 10 -20" stroke={OUT} strokeWidth={6} fill="none" /><path d="M10 -56 q26 -18 40 4 q-22 12 -40 -4 Z" fill="#40c057" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
    </g>}
    <rect x={-142} y={-140} width={284} height={140} rx={10} fill="url(#mbx)" stroke={OUT} strokeWidth={5} />
    <path d="M-142 -96 H142 M-142 -46 H142" stroke="#0b3d6b" strokeWidth={4} opacity={0.5} />
    {!open && <path d="M-152 -140 Q-150 -198 -110 -202 H110 Q150 -198 152 -140 Z" fill="#ffa94d" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
    <rect x={-24} y={-156} width={48} height={50} rx={9} fill="#fab005" stroke={OUT} strokeWidth={5} /><circle cx={0} cy={-132} r={7} fill={OUT} />
  </g>
);

// ---------- Short: umbrella, closed / open (~330 tall, origin = tip of the handle) ----------
export const Umbrella: React.FC<{ t: number; open?: boolean }> = ({ t, open }) => (
  <g transform={`rotate(${Math.sin(t / 16) * 3})`}>
    <path d="M0 -330 V-24 Q0 6 -26 6 Q-48 6 -48 -18" stroke={OUT} strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M0 -330 V-24 Q0 6 -26 6 Q-48 6 -48 -18" stroke="#c98f4e" strokeWidth={9} fill="none" strokeLinecap="round" />
    {open ? <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
      <path d="M-220 -180 Q-200 -350 0 -356 Q200 -350 220 -180 Q184 -214 147 -180 Q110 -214 73 -180 Q36 -214 0 -180 Q-36 -214 -73 -180 Q-110 -214 -147 -180 Q-184 -214 -220 -180 Z" fill="#f03e3e" />
      <path d="M-147 -180 Q-130 -330 0 -356 Q-60 -300 -73 -180 Q-110 -214 -147 -180 Z M147 -180 Q130 -330 0 -356 Q60 -300 73 -180 Q110 -214 147 -180 Z" fill="#ffd43b" />
    </g> : <g stroke={OUT} strokeWidth={5} strokeLinejoin="round">
      <path d="M0 -350 Q-40 -210 -32 -96 L0 -112 L32 -96 Q40 -210 0 -350 Z" fill="#f03e3e" /><path d="M0 -340 Q-14 -210 -10 -106 L0 -112 L10 -106 Q14 -210 0 -340 Z" fill="#ffd43b" strokeWidth={3} />
      <rect x={-37} y={-166} width={74} height={18} rx={8} fill="#4263eb" strokeWidth={4} />
    </g>}
    <path d="M0 -352 V-376" stroke={OUT} strokeWidth={11} strokeLinecap="round" />
  </g>
);

// ---------- Short: answer badge, open or closed padlock ----------
export const LockBadge: React.FC<{ t: number; open?: boolean }> = ({ t, open }) => (
  <g transform={`scale(${1 + Math.sin(t / 10) * 0.03})`}>
    <circle r={112} fill={open ? "#8ce99a" : "#ffa8a8"} stroke="white" strokeWidth={14} /><circle r={120} fill="none" stroke={OUT} strokeWidth={5} />
    <g transform={open ? "rotate(34 34 -14)" : ""}><path d="M-34 -8 V-38 A34 34 0 0 1 34 -38 V-8" stroke={OUT} strokeWidth={28} fill="none" /><path d="M-34 -8 V-38 A34 34 0 0 1 34 -38 V-8" stroke="#dee2e6" strokeWidth={17} fill="none" /></g>
    <rect x={-56} y={-14} width={112} height={84} rx={16} fill={open ? "#2f9e44" : "#f03e3e"} stroke={OUT} strokeWidth={6} />
    <circle cx={0} cy={20} r={11} fill={OUT} /><path d="M0 22 V46" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
  </g>
);
