// Nani's Story Garden — hand-drawn SVG cartoon kit (original artwork, no external assets).
// Every piece is drawn around its own origin and placed by <Actor>/<Prop> in Story.tsx.
import React from "react";

export const C = {
  skin: "#b97a52", skinShade: "#9c6240", hair: "#e4e4ea", hairShade: "#b9b9c4",
  saree: "#d6336c", sareeDark: "#a61e4d", gold: "#f6c445", blouse: "#2b8a3e",
  ink: "#2a1f1a", crow: "#22252f", crowSheen: "#3a3f50", crowNeck: "#7c8290", beak: "#f2a93b",
  pot: "#c8693a", potDark: "#9a4a22", potIn: "#4a2412", water: "#4fb3e8", waterTop: "#a9e1ff",
  pebble: "#9aa0a8", pebbleDark: "#6d737c", leaf: "#3fa34d", leafDark: "#2b7a37", trunk: "#7a4a2a",
  mud: "#dba26a", thatch: "#a8763e", marigold: "#ff9f1c", grass: "#7cc957",
};

const blinkScale = (t: number, seed = 0) => {
  const p = (t + seed * 37) % 110;
  return p < 4 ? 0.15 : 1;
};

// ---------- Nani (seated storyteller, ~430 tall at scale 1, origin = floor centre) ----------
export const Nani: React.FC<{ t: number; talk: number; action?: string }> = ({ t, talk, action }) => {
  const breathe = Math.sin(t / 22) * 3;
  const wave = action === "wave" ? Math.sin(t / 5) * 18 - 30 : 0;
  const mouthOpen = Math.max(0, talk);
  return (
    <g>
      {/* cane chair */}
      <rect x={-150} y={-330} width={300} height={250} rx={60} fill="#b7793b" />
      <rect x={-128} y={-310} width={256} height={210} rx={48} fill="#d9a35b" />
      {[...Array(6)].map((_, i) => (
        <line key={i} x1={-110 + i * 44} y1={-300} x2={-110 + i * 44} y2={-110} stroke="#b7793b" strokeWidth={6} />
      ))}
      <rect x={-160} y={-110} width={320} height={40} rx={18} fill="#9a6230" />
      <rect x={-140} y={-70} width={22} height={70} fill="#7a4a24" />
      <rect x={118} y={-70} width={22} height={70} fill="#7a4a24" />
      <g transform={`translate(0 ${breathe})`}>
        {/* saree body */}
        <path d="M-105 -95 Q-120 -200 -70 -235 L70 -235 Q120 -200 105 -95 Q130 -40 95 -12 L-95 -12 Q-130 -40 -105 -95 Z" fill={C.saree} />
        <path d="M-95 -12 Q-130 -40 -105 -95 L105 -95 Q130 -40 95 -12 Z" fill={C.sareeDark} opacity={0.45} />
        {/* pallu over shoulder with gold border */}
        <path d="M-70 -235 L20 -235 L95 -100 L55 -95 Z" fill={C.sareeDark} />
        <path d="M20 -235 L95 -100" stroke={C.gold} strokeWidth={12} strokeLinecap="round" />
        <path d="M-95 -20 L95 -20" stroke={C.gold} strokeWidth={10} />
        {/* feet */}
        <ellipse cx={-40} cy={-6} rx={30} ry={12} fill={C.skinShade} />
        <ellipse cx={40} cy={-6} rx={30} ry={12} fill={C.skinShade} />
        {/* left arm resting with a book */}
        <path d="M-70 -225 Q-110 -170 -60 -125" stroke={C.blouse} strokeWidth={34} fill="none" strokeLinecap="round" />
        <circle cx={-52} cy={-122} r={16} fill={C.skin} />
        <rect x={-50} y={-150} width={80} height={56} rx={6} fill="#e9ecef" stroke="#c92a2a" strokeWidth={8} transform="rotate(-12 -10 -122)" />
        {/* right arm (waves) */}
        <g transform={`rotate(${wave} 70 -222)`}>
          <path d={action === "wave" ? "M70 -222 Q120 -250 130 -310" : "M70 -222 Q110 -170 50 -128"} stroke={C.blouse} strokeWidth={34} fill="none" strokeLinecap="round" />
          <circle cx={action === "wave" ? 132 : 46} cy={action === "wave" ? -322 : -126} r={18} fill={C.skin} />
          {action === "wave" && <circle cx={132} cy={-322} r={6} fill={C.gold} />}
        </g>
        {/* neck + head */}
        <rect x={-18} y={-262} width={36} height={34} fill={C.skinShade} />
        <g transform={`translate(0 -318) rotate(${Math.sin(t / 30) * 3})`}>
          <circle cx={0} cy={-62} r={34} fill={C.hair} />
          <circle cx={0} cy={0} r={64} fill={C.skin} />
          <path d="M-64 -6 Q-62 -66 0 -68 Q62 -66 64 -6 Q48 -46 0 -48 Q-48 -46 -64 -6 Z" fill={C.hair} />
          <path d="M0 -68 L0 -46" stroke={C.hairShade} strokeWidth={3} />
          <circle cx={-66} cy={8} r={10} fill={C.skin} />
          <circle cx={66} cy={8} r={10} fill={C.skin} />
          <circle cx={-68} cy={24} r={6} fill={C.gold} />
          <circle cx={68} cy={24} r={6} fill={C.gold} />
          {/* eyes behind round glasses */}
          <g transform={`translate(-24 0) scale(1 ${blinkScale(t, 1)})`}><circle r={6} fill={C.ink} /></g>
          <g transform={`translate(24 0) scale(1 ${blinkScale(t, 1)})`}><circle r={6} fill={C.ink} /></g>
          <circle cx={-24} cy={0} r={18} fill="rgba(255,255,255,0.18)" stroke="#5c3d2e" strokeWidth={5} />
          <circle cx={24} cy={0} r={18} fill="rgba(255,255,255,0.18)" stroke="#5c3d2e" strokeWidth={5} />
          <path d="M-6 0 L6 0" stroke="#5c3d2e" strokeWidth={5} />
          <circle cx={0} cy={-30} r={6} fill="#e03131" />
          <path d="M-4 14 Q0 22 4 14" stroke={C.skinShade} strokeWidth={4} fill="none" />
          <circle cx={-40} cy={26} r={10} fill="#f08c8c" opacity={0.45} />
          <circle cx={40} cy={26} r={10} fill="#f08c8c" opacity={0.45} />
          {mouthOpen > 0.05 ? (
            <g><ellipse cx={0} cy={36} rx={11 + mouthOpen * 5} ry={3 + mouthOpen * 12} fill="#7a2626" />{mouthOpen > 0.45 && <ellipse cx={0} cy={42 + mouthOpen * 4} rx={7} ry={3 + mouthOpen * 2} fill="#e8838a" />}</g>
          ) : (
            <path d="M-16 32 Q0 46 16 32" stroke="#7a2626" strokeWidth={5} fill="none" strokeLinecap="round" />
          )}
        </g>
      </g>
    </g>
  );
};

// ---------- Kalu the house crow (~240 wide at scale 1, origin = feet) ----------
export const Crow: React.FC<{ t: number; action: string; talk: number; carry?: boolean; bow?: boolean; held?: React.ReactNode; bite?: React.ReactNode }> = ({ t, action, talk, carry, bow, held, bite }) => {
  const flying = action === "fly";
  const flap = flying ? Math.sin(t * 0.55) * 38 : action === "happy" ? Math.sin(t * 0.4) * 20 - 10 : 0;
  const bob = flying ? Math.sin(t / 5) * 8 : action === "happy" ? -Math.abs(Math.sin(t / 6)) * 30 : action === "hop" ? -Math.abs(Math.sin(t / 7)) * 22 : Math.sin(t / 10) * 2;
  const tilt = action === "drink" ? 38 + Math.sin(t / 6) * 4 : action === "sad" ? 8 : action === "think" ? -8 : 0;
  const headDrop = action === "sad" ? 14 : 0;
  const beakOpen = Math.max(talk, action === "happy" ? 0.5 + 0.5 * Math.sin(t / 4) : 0);
  return (
    <g transform={`translate(0 ${bob - 70})`}>
      <g transform={`rotate(${tilt} 20 40)`}>
        {!flying && (
          <g stroke={C.beak} strokeWidth={7} strokeLinecap="round" fill="none">
            <path d="M-6 50 L-12 72 M-12 72 L-26 76 M-12 72 L0 78" />
            <path d="M22 50 L18 72 M18 72 L4 76 M18 72 L30 78" />
          </g>
        )}
        <path d="M-70 5 L-130 -20 L-120 10 L-135 30 L-70 30 Z" fill={C.crow} />
        <ellipse cx={0} cy={10} rx={82} ry={56} fill={C.crow} />
        <ellipse cx={10} cy={26} rx={50} ry={28} fill={C.crowSheen} />
        <ellipse cx={54} cy={-22} rx={34} ry={30} fill={C.crowNeck} />
        <g transform={`translate(0 ${headDrop})`}>
          <circle cx={72} cy={-48} r={42} fill={C.crow} />
          <g transform={`translate(88 -58) scale(1 ${blinkScale(t, 2)})`}>
            <circle r={14} fill="white" />
            <circle cx={action === "think" ? 3 : 4} cy={action === "think" ? -5 : 1} r={7.5} fill="#111" />
            <circle cx={6} cy={-3} r={2.5} fill="white" />
          </g>
          {action === "sad" && <path d="M76 -76 L100 -70" stroke="#111" strokeWidth={5} strokeLinecap="round" />}
          <g transform="translate(106 -46)">
            <path d="M0 -10 L52 -2 L0 4 Z" fill={C.beak} />
            <g transform={`rotate(${beakOpen * 22})`}>
              <path d="M0 2 L44 4 L0 12 Z" fill="#d98a1f" />
            </g>
            {carry && <ellipse cx={50} cy={6} rx={13} ry={10} fill={C.pebble} stroke={C.pebbleDark} strokeWidth={3} />}
            {bite && <g transform="translate(50 20) scale(0.8)">{bite}</g>}
          </g>
          <circle cx={78} cy={-22} r={8} fill="#f08c8c" opacity={0.35} />
          {held && <g transform="translate(148 46) scale(0.8)">{held}</g>}
          {bow && <g transform="translate(58 -92) rotate(-14)" stroke="#a61e4d" strokeWidth={4} strokeLinejoin="round">
            <path d="M0 0 Q-34 -30 -38 -2 Q-36 22 0 0 Z M0 0 Q34 -30 38 -2 Q36 22 0 0 Z" fill="#ff6b9d" /><circle r={9} fill="#ffd43b" />
          </g>}
        </g>
        <g transform={`rotate(${-flap} 0 -12)`}>
          <path d="M10 -14 Q-60 -40 -95 10 Q-40 20 30 18 Z" fill="#171920" />
          <path d="M-50 -2 L-80 12 M-30 0 L-60 16" stroke={C.crowSheen} strokeWidth={4} />
        </g>
      </g>
    </g>
  );
};

// ---------- clay pot (matka) with cut-away window showing water + pebbles ----------
export const Pot: React.FC<{ t: number; water: number; pebbles: number; splash: number }> = ({ t, water, pebbles, splash }) => {
  const top = -235, bottom = -30;
  const level = bottom - (bottom - top) * Math.max(0, Math.min(1, water));
  const wob = Math.sin(t / 6) * 3;
  return (
    <g>
      <ellipse cx={0} cy={-6} rx={130} ry={18} fill="rgba(0,0,0,0.18)" />
      <path d="M-70 -235 Q-160 -200 -150 -110 Q-140 -10 0 -6 Q140 -10 150 -110 Q160 -200 70 -235 Z" fill={C.pot} />
      <path d="M-150 -120 Q0 -90 150 -120 L148 -100 Q0 -70 -148 -100 Z" fill={C.potDark} />
      {[...Array(9)].map((_, i) => (
        <path key={i} d={`M${-128 + i * 30} -160 l15 -18 l15 18`} stroke="#f8e3c4" strokeWidth={5} fill="none" />
      ))}
      <ellipse cx={0} cy={-240} rx={86} ry={22} fill={C.potDark} />
      <ellipse cx={0} cy={-242} rx={66} ry={14} fill={C.potIn} />
      {/* cut-away window */}
      <defs>
        <clipPath id="potwin"><ellipse cx={0} cy={-120} rx={62} ry={98} /></clipPath>
      </defs>
      <ellipse cx={0} cy={-120} rx={66} ry={102} fill="#f8e3c4" />
      <g clipPath="url(#potwin)">
        <rect x={-70} y={-230} width={140} height={220} fill={C.potIn} />
        <path d={`M-70 ${level} Q-35 ${level - 6 + wob} 0 ${level} Q35 ${level + 6 - wob} 70 ${level} L70 -10 L-70 -10 Z`} fill={C.water} />
        <path d={`M-70 ${level} Q-35 ${level - 6 + wob} 0 ${level} Q35 ${level + 6 - wob} 70 ${level}`} stroke={C.waterTop} strokeWidth={6} fill="none" />
        {[...Array(Math.round(pebbles))].map((_, i) => {
          const row = Math.floor(i / 4), col = i % 4;
          return <ellipse key={i} cx={-42 + col * 28 + (row % 2) * 14} cy={-34 - row * 18} rx={15} ry={10} fill={C.pebble} stroke={C.pebbleDark} strokeWidth={2.5} />;
        })}
      </g>
      {splash > 0 && (
        <g opacity={splash}>
          {[-40, -15, 15, 40].map((dx, i) => (
            <circle key={i} cx={dx * (1.4 - splash * 0.4)} cy={-262 - (1 - splash) * 40 - (i % 2) * 12} r={8} fill={C.waterTop} />
          ))}
        </g>
      )}
    </g>
  );
};

export const PebblePile: React.FC<{ n: number }> = ({ n }) => (
  <g>
    {[...Array(Math.max(0, Math.round(n)))].map((_, i) => (
      <ellipse key={i} cx={(i % 5) * 32 - 64 + (Math.floor(i / 5) % 2) * 16} cy={-10 - Math.floor(i / 5) * 16} rx={16} ry={11} fill={C.pebble} stroke={C.pebbleDark} strokeWidth={3} />
    ))}
  </g>
);

export const Tree: React.FC<{ t: number; kind?: "neem" | "dry" }> = ({ t, kind = "neem" }) => {
  const sway = Math.sin(t / 40) * 2;
  const dry = kind === "dry";
  return (
    <g>
      <path d="M-30 0 Q-20 -160 -40 -300 L40 -300 Q20 -160 30 0 Z" fill={C.trunk} />
      <path d="M-10 -220 Q-90 -260 -130 -330" stroke={C.trunk} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M10 -240 Q90 -280 120 -350" stroke={C.trunk} strokeWidth={22} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 -300)`}>
        {[[-150, -360, 110], [0, -440, 140], [150, -370, 110], [-70, -330, 100], [80, -320, 100], [0, -330, 120]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={dry ? (i % 2 ? "#c9a227" : "#b08a1e") : i % 2 ? C.leafDark : C.leaf} />
        ))}
        {!dry && [[-110, -400], [60, -470], [140, -350], [-20, -360]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={14} fill="#8ce99a" opacity={0.5} />
        ))}
      </g>
    </g>
  );
};

export const Hut: React.FC<{ color?: string }> = ({ color = C.mud }) => (
  <g>
    <rect x={-120} y={-170} width={240} height={170} rx={10} fill={color} />
    <path d="M-160 -150 L0 -290 L160 -150 Z" fill={C.thatch} />
    <path d="M-160 -150 L0 -290 L160 -150" stroke="#8a5a2b" strokeWidth={10} fill="none" />
    <rect x={-35} y={-100} width={70} height={100} rx={30} fill="#6b3f1f" />
    <rect x={55} y={-130} width={45} height={40} rx={6} fill="#ffe8a3" stroke="#6b3f1f" strokeWidth={6} />
    {[...Array(5)].map((_, i) => <circle key={i} cx={-95 + i * 12} cy={-20} r={5} fill="#fff4e6" />)}
  </g>
);

export const Well: React.FC<{ dry?: boolean }> = ({ dry }) => (
  <g>
    <ellipse cx={0} cy={-90} rx={110} ry={26} fill="#5c3d2e" />
    <path d="M-110 -90 L-110 0 L110 0 L110 -90 Z" fill="#a89f91" />
    {[...Array(4)].map((_, i) => <line key={i} x1={-110} y1={-70 + i * 20} x2={110} y2={-70 + i * 20} stroke="#8a8174" strokeWidth={4} />)}
    <ellipse cx={0} cy={-90} rx={90} ry={18} fill={dry ? "#3b2a20" : "#1f4e79"} />
    <rect x={-100} y={-210} width={14} height={120} fill={C.trunk} />
    <rect x={86} y={-210} width={14} height={120} fill={C.trunk} />
    <rect x={-110} y={-220} width={220} height={16} rx={6} fill="#8a5a2b" />
  </g>
);

export const Flower: React.FC<{ color?: string; t: number }> = ({ color = C.marigold, t }) => (
  <g transform={`rotate(${Math.sin(t / 25) * 4})`}>
    <path d="M0 0 Q4 -40 0 -80" stroke={C.leafDark} strokeWidth={6} fill="none" />
    <ellipse cx={-14} cy={-40} rx={14} ry={6} fill={C.leaf} transform="rotate(-30 -14 -40)" />
    {[...Array(8)].map((_, i) => (
      <ellipse key={i} cx={0} cy={-80} rx={9} ry={20} fill={color} transform={`rotate(${i * 45} 0 -80) translate(0 -14)`} />
    ))}
    <circle cx={0} cy={-80} r={11} fill="#e8590c" />
  </g>
);

export const Rangoli: React.FC<{ t: number }> = ({ t }) => {
  const cols = ["#f03e3e", "#fab005", "#4c6ef5", "#40c057", "#e64980"];
  return (
    <g transform={`rotate(${t * 0.15}) scale(1 0.32)`}>
      {[...Array(10)].map((_, i) => (
        <ellipse key={i} cx={0} cy={-80} rx={26} ry={70} fill={cols[i % 5]} opacity={0.9} transform={`rotate(${i * 36})`} />
      ))}
      {[...Array(10)].map((_, i) => (
        <circle key={i} cx={0} cy={-150} r={14} fill={cols[(i + 2) % 5]} transform={`rotate(${i * 36 + 18})`} />
      ))}
      <circle r={44} fill="#fff4e6" />
      <circle r={22} fill="#f03e3e" />
    </g>
  );
};

export const Bulb: React.FC<{ p: number }> = ({ p }) => (
  <g transform={`scale(${p})`} opacity={Math.min(1, p * 1.5)}>
    {[...Array(8)].map((_, i) => (
      <line key={i} x1={0} y1={-70} x2={0} y2={-95} stroke="#fcc419" strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45 - 157})`} />
    ))}
    <circle cx={0} cy={0} r={48} fill="#ffe066" stroke="#f59f00" strokeWidth={6} />
    <rect x={-20} y={40} width={40} height={30} rx={6} fill="#868e96" />
    <path d="M-12 10 L0 -16 L12 10" stroke="#f59f00" strokeWidth={6} fill="none" />
  </g>
);
