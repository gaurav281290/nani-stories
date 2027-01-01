// Nani's Story Garden: forty-first set (The Jackal and the Crocodile). Original artwork.
// Same style as art2-40: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Croc } from "./art2";

const OUT = "#3b2414";
const TAN = "#d9a066";

const Defs41: React.FC = () => (
  <defs>
    <linearGradient id="rt41" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a87443" /><stop offset="1" stopColor="#6b4220" /></linearGradient>
    <linearGradient id="lg41" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8b884" /><stop offset="1" stopColor="#b97a42" /></linearGradient>
    <linearGradient id="hd41" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#82c91e" /><stop offset="1" stopColor="#2b8a3e" /></linearGradient>
  </defs>
);

// ---------- a gnarled tree root coming out of the bank and dipping into the water.
// ~240 wide, origin = the tip in the water; the root climbs up and to the LEFT of the origin.
export const Root: React.FC<{ t?: number }> = () => (
  <g>
    <Defs41 />
    <g strokeLinecap="round" strokeLinejoin="round">
      <path d="M-240 -170 Q-170 -160 -120 -110 Q-70 -60 -30 -40 Q0 -26 6 8" stroke={OUT} strokeWidth={34} fill="none" />
      <path d="M-240 -170 Q-170 -160 -120 -110 Q-70 -60 -30 -40 Q0 -26 6 8" stroke="url(#rt41)" strokeWidth={26} fill="none" />
      <path d="M-150 -132 Q-160 -90 -190 -70" stroke={OUT} strokeWidth={16} fill="none" />
      <path d="M-150 -132 Q-160 -90 -190 -70" stroke="#8a5a2b" strokeWidth={9} fill="none" />
      <path d="M-70 -62 Q-56 -30 -70 -6" stroke={OUT} strokeWidth={14} fill="none" />
      <path d="M-70 -62 Q-56 -30 -70 -6" stroke="#8a5a2b" strokeWidth={7} fill="none" />
      <path d="M-200 -160 Q-150 -140 -118 -112" stroke="rgba(255,255,255,0.3)" strokeWidth={5} fill="none" />
    </g>
    <ellipse cx={6} cy={10} rx={34} ry={7} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={4} />
  </g>
);

// ---------- Magru biting something: kind "leg" = a jackal's paw/leg (goes up out of his mouth),
// "root" = a piece of tree root. Same origin and facing as Croc (faces right; flip in the scene).
// The bitten thing sits at the snout, ~(225, 0) in croc units; the leg goes ~80 up from there.
export const CrocBite: React.FC<{ t: number; kind?: string; talk: number; action?: string }> = ({ t, kind = "leg", talk, action = "idle" }) => {
  const tug = Math.sin(t / 3) * 4;
  return (
    <g>
      <Defs41 />
      {kind === "leg" && (
        <g transform={`translate(${222 + tug} 0)`}>
          <path d="M-16 6 L-14 -80 L14 -80 L16 6 Z" fill="url(#lg41)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-6 -70 L-4 -20" stroke="rgba(255,255,255,0.35)" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      {kind === "root" && (
        <g transform={`translate(${222 + tug} 0)`} strokeLinecap="round">
          <path d="M-60 -60 Q-20 -30 0 0 Q14 22 40 30" stroke={OUT} strokeWidth={30} fill="none" />
          <path d="M-60 -60 Q-20 -30 0 0 Q14 22 40 30" stroke="url(#rt41)" strokeWidth={22} fill="none" />
        </g>
      )}
      <Croc t={t} action={action === "sad" ? "sad" : "idle"} talk={talk * 0.35} />
      {/* "chomp" marks at the snout */}
      {[0, 1, 2].map((i) => {
        const a = (-60 + i * 50) * Math.PI / 180;
        const q = 0.6 + 0.4 * Math.sin(t / 2 + i);
        return <path key={i} d={`M${262 + Math.cos(a) * 34} ${-6 + Math.sin(a) * 34} l${Math.cos(a) * 22 * q} ${Math.sin(a) * 22 * q}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />;
      })}
    </g>
  );
};

// ---------- Magru out of the water, crawling on four stubby legs (origin = ground under his belly; faces right)
export const CrocLand: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const walk = action === "walk" || action === "run";
  const st = walk ? Math.sin(t / 3) * 14 : 0;
  const legs = [[-80, st], [-40, -st], [60, -st], [100, st]];
  return (
    <g>
      <Defs41 />
      <ellipse cx={0} cy={4} rx={190} ry={14} fill="rgba(0,0,0,0.15)" />
      {legs.map(([x, s], i) => (
        <g key={i} transform={`translate(${x} -40) rotate(${s})`}>
          <path d="M-14 0 L-12 38 Q0 46 22 40 L14 0 Z" fill={i % 2 ? "#2b8a3e" : "#74b816"} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ))}
      <g transform="translate(0 -52)"><Croc t={t} action={walk ? "swim" : action} talk={talk} inWater={false} /></g>
    </g>
  );
};

// ---------- the jackal's den with eyes in the dark doorway (kind "croc" = Magru's yellow eyes + snout tip;
// otherwise empty). Same size and origin as Burrow (art6): ~300 wide, origin = bottom middle.
export const DenEyes: React.FC<{ t: number; kind?: string }> = ({ t, kind }) => {
  const bl = (t % 90) < 4 ? 0.15 : 1;
  return (
    <g>
      <path d="M-150 0 Q-120 -110 0 -120 Q120 -110 150 0 Z" fill="#a0784f" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-110 -30 Q-80 -70 -40 -84 M60 -90 Q100 -70 116 -40" stroke="#7c5a35" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-56 0 Q-56 -70 0 -72 Q56 -70 56 0 Z" fill="#2b1a0e" stroke={OUT} strokeWidth={4} />
      {kind === "croc" && (
        <g>
          {[-18, 18].map((x) => (
            <g key={x} transform={`translate(${x} -40) scale(1 ${bl})`}>
              <ellipse rx={12} ry={10} fill="#ffe066" />
              <ellipse rx={3} ry={8} fill="#1b1b1b" />
            </g>
          ))}
          <path d="M-30 0 Q-30 -16 0 -18 Q30 -16 30 0 Z" fill="#74b816" stroke={OUT} strokeWidth={3} />
          <circle cx={-9} cy={-10} r={3} fill={OUT} /><circle cx={9} cy={-10} r={3} fill={OUT} />
        </g>
      )}
      {[[-120, -6], [104, -10], [-30, -100]].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} q6 -20 14 -24 M${x + 6} ${y} q2 -16 -6 -26`} stroke="#40c057" strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
    </g>
  );
};

// ---------- a drag mark in the mud: a wavy tail line with claw prints beside it (~420 wide, origin = middle)
export const DragMarks: React.FC = () => (
  <g>
    <path d="M-210 0 Q-160 -14 -110 0 T-10 0 T90 0 T190 0" stroke="#8a5a2b" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.75} />
    {[-170, -90, -10, 70, 150].map((x, i) => (
      <g key={x} transform={`translate(${x} ${i % 2 ? 22 : -22})`} fill="#8a5a2b" opacity={0.75}>
        <ellipse rx={12} ry={8} />
        {[-10, 0, 10].map((dx) => <ellipse key={dx} cx={dx + 8} cy={dx * 0.4} rx={4} ry={3} />)}
      </g>
    ))}
  </g>
);

// ---------- a crocodile head peeking out of the water (eyes + snout), ~170 wide, origin = water surface
export const CrocPeek: React.FC<{ t: number; seed?: number }> = ({ t, seed = 0 }) => {
  const bob = Math.sin((t + seed * 13) / 7) * 4;
  const bl = ((t + seed * 23) % 80) < 4 ? 0.15 : 1;
  return (
    <g>
      <Defs41 />
      <g transform={`translate(0 ${bob})`}>
        <path d="M-80 4 Q-80 -40 -40 -46 Q20 -50 70 -30 Q96 -20 90 4 Z" fill="url(#hd41)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <ellipse cx={76} cy={-30} rx={6} ry={4} fill={OUT} />
        {[-48, -14].map((x) => (
          <g key={x}>
            <circle cx={x} cy={-48} r={20} fill="url(#hd41)" stroke={OUT} strokeWidth={4} />
            <g transform={`translate(${x + 2} -50) scale(1 ${bl})`}>
              <ellipse rx={12} ry={13} fill="white" stroke={OUT} strokeWidth={2.5} />
              <circle cx={3} cy={2} r={6.5} fill="#1b1b1b" /><circle cx={5} cy={-1} r={2.2} fill="white" />
            </g>
          </g>
        ))}
        <circle cx={30} cy={-18} r={8} fill="#f08c8c" opacity={0.35} />
      </g>
      <ellipse cx={4} cy={6} rx={104} ry={12} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={5} />
    </g>
  );
};

// ---------- a 2 x 2 group of peeking crocodiles for counting (n 0-4; origin = middle). pop: scale of the newest one
export const CrocRow: React.FC<{ t: number; n: number; pop?: number }> = ({ t, n, pop = 1 }) => {
  const k = Math.max(0, Math.min(4, Math.round(n)));
  return (
    <g>
      {[...Array(k)].map((_, i) => (
        <g key={i} transform={`translate(${(i % 2) * 230 - 115} ${Math.floor(i / 2) * 150 - 30}) scale(${i === k - 1 ? pop : 1})`}><CrocPeek t={t} seed={i} /></g>
      ))}
    </g>
  );
};

// ---------- a "think!" badge: a light bulb inside a star (moral of quick thinking), ~150 wide, origin = middle
export const ThinkBadge: React.FC<{ t: number }> = ({ t }) => {
  const s = 1 + Math.sin(t / 8) * 0.04;
  return (
    <g transform={`scale(${s})`}>
      <circle r={70} fill="#ffe066" stroke={OUT} strokeWidth={5} />
      <circle r={56} fill="none" stroke="#fab005" strokeWidth={4} strokeDasharray="10 8" />
      <path d="M-24 6 Q-40 -16 -26 -38 Q-10 -56 10 -50 Q34 -42 34 -16 Q34 2 18 14 L18 26 L-14 26 L-14 14 Q-20 10 -24 6 Z" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <rect x={-14} y={28} width={32} height={10} rx={4} fill="#868e96" stroke={OUT} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (-160 + i * 35) * Math.PI / 180;
        return <path key={i} d={`M${2 + Math.cos(a) * 52} ${-18 + Math.sin(a) * 52} l${Math.cos(a) * 12} ${Math.sin(a) * 12}`} stroke="#f08c00" strokeWidth={5} strokeLinecap="round" />;
      })}
    </g>
  );
};
