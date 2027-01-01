// Nani's Story Garden: twenty-fifth character set (The Woodpecker and the Lion). Original artwork.
// Same style as art2-24: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

const Defs25: React.FC = () => (
  <defs>
    <radialGradient id="lm25" cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor="#e8862a" /><stop offset="1" stopColor="#a8501a" /></radialGradient>
    <radialGradient id="lf25" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#e9a947" /></radialGradient>
    <linearGradient id="lb25" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4b860" /><stop offset="1" stopColor="#c98532" /></linearGradient>
    <linearGradient id="bn25" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#e3d9c6" /></linearGradient>
  </defs>
);

// ---------- a cartoon bone (centre, ~140 wide at scale 1) ----------
export const Bone: React.FC<{ t?: number; small?: boolean }> = ({ t = 0, small }) => (
  <g transform={`rotate(${small ? 0 : Math.sin(t / 15) * 4}) scale(${small ? 0.42 : 1})`}>
    <Defs25 />
    <path d="M-48 -12 H48 A22 22 0 1 1 62 0 A22 22 0 1 1 48 12 H-48 A22 22 0 1 1 -62 0 A22 22 0 1 1 -48 -12 Z" fill="url(#bn25)" stroke={OUT} strokeWidth={small ? 7 : 5} strokeLinejoin="round" />
    <path d="M-40 -3 H36" stroke="#cfc3ad" strokeWidth={4} strokeLinecap="round" />
  </g>
);

// ---------- Sheru the lion sitting, seen from the front, mouth open wide (~390 tall at scale 1, origin = feet) ----------
// actions: gape (mouth wide open, sad brows, paw on cheek) ok (mouth open, calm, for the woodpecker to work) happy (mouth shut, big smile)
// bone: a bone stuck in the throat. stick: a twig props the jaws open
// The mouth centre is at about (0, -232) * scale from the feet: put the woodpecker there.
export const LionGape: React.FC<{ t: number; action: string; talk: number; bone?: boolean; stick?: boolean }> = ({ t, action, talk, bone, stick }) => {
  const happy = action === "happy";
  const gape = action === "gape";
  const open = happy ? Math.max(0, talk) * 0.45 : stick ? 1 : gape ? 0.92 + Math.sin(t / 9) * 0.06 : Math.max(0.85, talk);
  const sway = Math.sin(t / 22) * (happy ? 3 : 1.5);
  const paw = gape ? Math.sin(t / 6) * 5 : 0;
  const ry = 8 + open * 50;
  return (
    <g>
      <Defs25 />
      <ellipse cx={0} cy={2} rx={130} ry={14} fill="rgba(0,0,0,0.15)" />
      {/* tail curling round the side */}
      <path d={`M90 -30 C170 -20 ${190 + Math.sin(t / 12) * 8} -90 160 -130`} stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d={`M90 -30 C170 -20 ${190 + Math.sin(t / 12) * 8} -90 160 -130`} stroke="#d99a45" strokeWidth={9} fill="none" strokeLinecap="round" />
      <ellipse cx={160} cy={-140} rx={16} ry={22} fill="#a8501a" stroke={OUT} strokeWidth={4} />
      {/* sitting body + back paws */}
      <path d="M-104 -10 Q-122 -150 -60 -186 L60 -186 Q122 -150 104 -10 Z" fill="url(#lb25)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
      <ellipse cx={0} cy={-80} rx={52} ry={66} fill="#ffe0a3" opacity={0.7} />
      {[-1, 1].map((k) => (
        <g key={k}>
          <ellipse cx={k * 96} cy={-12} rx={44} ry={20} fill="#e0a24e" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {/* front legs; the left paw lifts to the cheek when it hurts */}
      {[-1, 1].map((k) => {
        const up = gape && k === -1;
        return up ? (
          <g key={k} transform={`rotate(${paw} -60 -160)`}>
            <path d="M-78 -150 Q-120 -210 -100 -250" stroke={OUT} strokeWidth={44} fill="none" strokeLinecap="round" />
            <path d="M-78 -150 Q-120 -210 -100 -250" stroke="#f4b860" strokeWidth={36} fill="none" strokeLinecap="round" />
            <ellipse cx={-98} cy={-258} rx={24} ry={20} fill="#ffe0a3" stroke={OUT} strokeWidth={4} />
          </g>
        ) : (
          <g key={k}>
            <path d={`M${k * 40 - 20} -170 L${k * 40 - 22} -8 L${k * 40 + 22} -8 L${k * 40 + 20} -170 Z`} fill="url(#lb25)" stroke={OUT} strokeWidth={4} />
            <ellipse cx={k * 40} cy={-8} rx={28} ry={13} fill="#ffe0a3" stroke={OUT} strokeWidth={4} />
            {[-10, 2, 14].map((dx) => <line key={dx} x1={k * 40 + dx - 2} y1={-14} x2={k * 40 + dx - 2} y2={-3} stroke={OUT} strokeWidth={2.5} />)}
          </g>
        );
      })}
      {/* head */}
      <g transform={`translate(0 -290) rotate(${sway})`}>
        {[...Array(16)].map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <circle key={i} cx={Math.cos(a) * 104} cy={Math.sin(a) * 100} r={42} fill="url(#lm25)" stroke={OUT} strokeWidth={4} />;
        })}
        <circle r={112} fill="url(#lm25)" />
        {[-1, 1].map((k) => (
          <g key={k} transform={`translate(${k * 62} -72) rotate(${k * (gape ? 30 : 12)})`}>
            <circle r={22} fill="url(#lf25)" stroke={OUT} strokeWidth={4} /><circle r={10} fill="#d9774b" />
          </g>
        ))}
        <ellipse cx={0} cy={12} rx={86} ry={84} fill="url(#lf25)" stroke={OUT} strokeWidth={4.5} />
        {/* eyes */}
        {happy ? [-30, 30].map((x) => <path key={x} d={`M${x - 14} -30 Q${x} -44 ${x + 14} -30`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />)
          : [-30, 30].map((x, i) => (
            <g key={i} transform={`translate(${x} -32) scale(1 ${blink(t, 3)})`}>
              <ellipse rx={14} ry={gape ? 12 : 15} fill="white" stroke={OUT} strokeWidth={3} />
              <circle cx={0} cy={gape ? 3 : 2} r={8} fill="#1b1b1b" /><circle cx={3} cy={-2} r={2.8} fill="white" />
            </g>
          ))}
        <path d={gape ? "M-48 -50 L-16 -58 M48 -50 L16 -58" : "M-46 -56 Q-30 -64 -14 -56 M14 -56 Q30 -64 46 -56"} stroke="#5c2e0e" strokeWidth={6} fill="none" strokeLinecap="round" />
        {gape && <path d="M-50 -18 q-6 12 0 16 q6 -4 0 -16" fill="#74c0fc" stroke="#1971c2" strokeWidth={2} transform={`translate(0 ${(t * 1.5) % 30})`} />}
        {/* nose + upper muzzle */}
        <ellipse cx={-18} cy={-2} rx={22} ry={14} fill="#fff1d0" />
        <ellipse cx={18} cy={-2} rx={22} ry={14} fill="#fff1d0" />
        <path d="M-14 -18 L14 -18 L0 -4 Z" fill="#6b3a2a" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
        {/* mouth */}
        {open > 0.08 ? (
          <g>
            <ellipse cx={0} cy={14 + ry} rx={22 + open * 36} ry={ry} fill="#5a1717" stroke={OUT} strokeWidth={4} />
            <ellipse cx={0} cy={14 + ry * 1.25} rx={(22 + open * 36) * 0.55} ry={ry * 0.55} fill="#3a0d0d" />
            {bone && <g transform={`translate(0 ${14 + ry * 1.15})`}><Bone small /></g>}
            <ellipse cx={0} cy={14 + ry * 1.75} rx={(22 + open * 36) * 0.7} ry={ry * 0.24} fill="#e8838a" stroke={OUT} strokeWidth={2.5} />
            {open > 0.4 && [-1, 1].map((k) => (
              <g key={k} fill="white" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round">
                <path d={`M${k * (8 + open * 18)} ${16} l${k * 9} 0 l${-k * 4} ${14} Z`} />
                <path d={`M${k * (8 + open * 18)} ${12 + ry * 2} l${k * 9} 0 l${-k * 4} ${-13} Z`} />
              </g>
            ))}
            {stick && (
              <g>
                <rect x={-7} y={10} width={14} height={ry * 2 + 8} rx={6} fill="#8a5a2b" stroke={OUT} strokeWidth={3.5} />
                <path d={`M-2 ${24} v${ry * 1.4}`} stroke="#5c3d1e" strokeWidth={2.5} />
              </g>
            )}
          </g>
        ) : (
          <path d="M-28 22 Q0 46 28 22" stroke="#7a2626" strokeWidth={6} fill="none" strokeLinecap="round" />
        )}
        <circle cx={-56} cy={22} r={11} fill="#f08c8c" opacity={0.4} /><circle cx={56} cy={22} r={11} fill="#f08c8c" opacity={0.4} />
      </g>
    </g>
  );
};

// ---------- "thank you" badge: a speech bubble with two hands joined in namaste (centre, ~260 wide) ----------
export const ThanksBadge: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <path d="M-128 -20 Q-128 -108 0 -108 Q128 -108 128 -20 Q128 66 10 68 L-52 118 L-46 62 Q-128 48 -128 -20 Z" fill="#fff3bf" stroke="#f08c00" strokeWidth={14} strokeLinejoin="round" />
    {[-1, 1].map((k) => (
      <g key={k}>
        <path d={`M${k * 3} 52 L${k * 50} 44 Q${k * 58} 10 ${k * 46} -12 Q${k * 26} -84 ${k * 10} -84 Q${k * 3} -80 ${k * 3} -60 Z`} fill="#f7c08a" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d={`M${k * 44} 6 q${k * 16} -20 ${k * 4} -40`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        {[-58, -40, -22].map((y) => <path key={y} d={`M${k * 8} ${y} l${k * 18} ${-6}`} stroke="#c9844a" strokeWidth={4} strokeLinecap="round" />)}
      </g>
    ))}
    {[-1, 1].map((k) => <path key={k} d={`M${k * 30} 52 h${k * 26} v20 h${-k * 40} Z`} fill="#e8590c" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />)}
    {[[-92, -62], [94, -56], [-84, 30]].map(([x, y], i) => (
      <path key={i} d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4 Z" transform={`translate(${x} ${y}) scale(${0.9 + 0.3 * Math.sin(t / 5 + i * 2)})`} fill="#fab005" />
    ))}
  </g>
);
