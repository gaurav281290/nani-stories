// Nani's Story Garden: story 19, The Monkey King's Bridge. Original artwork.
// Same style as art2: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Monkey } from "./art2";

const OUT = "#3b2414";

// ---------- one mango (origin = centre, ~44 tall) ----------
export const Mango: React.FC<{ t?: number; float?: boolean }> = ({ t = 0, float }) => (
  <g transform={float ? `translate(0 ${Math.sin(t / 8) * 5}) rotate(${Math.sin(t / 11) * 8})` : undefined}>
    {float && <ellipse cx={0} cy={20} rx={40} ry={7} fill="rgba(255,255,255,0.45)" />}
    <path d="M0 -22 C26 -24 30 6 16 18 C4 28 -22 24 -24 4 C-26 -14 -14 -21 0 -22 Z" fill="#ffa94d" stroke={OUT} strokeWidth={3.5} />
    <path d="M-6 -16 C8 -18 16 -8 14 2" stroke="#ffe066" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
    <path d="M2 -22 Q4 -30 0 -34" stroke="#5c3418" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M2 -30 Q18 -42 28 -30 Q16 -24 2 -30 Z" fill="#37b24d" stroke={OUT} strokeWidth={2.5} />
  </g>
);

// ---------- big mango tree (origin = trunk base, ~700 tall at scale 1) ----------
export const MangoTree: React.FC<{ t: number }> = ({ t }) => {
  const sway = Math.sin(t / 45) * 1.5;
  const fruits = [[-190, -470], [-120, -560], [-40, -610], [60, -590], [150, -520], [210, -450], [-200, -390], [-90, -460], [30, -500], [120, -430], [-20, -400], [190, -380], [-150, -520], [90, -640]];
  return (
    <g>
      <path d="M-55 0 Q-30 -200 -60 -360 L60 -360 Q30 -200 55 0 Z" fill="#7a4a2a" stroke={OUT} strokeWidth={5} />
      <path d="M-20 -100 Q-10 -200 -30 -320" stroke="#5c3418" strokeWidth={6} fill="none" />
      <path d="M0 -300 Q-140 -330 -230 -300" stroke="#7a4a2a" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M10 -320 Q140 -350 240 -320" stroke="#7a4a2a" strokeWidth={30} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 -360)`}>
        {[[-200, -420, 125], [0, -540, 175], [195, -430, 125], [-110, -400, 115], [100, -400, 115], [-120, -565, 115], [120, -575, 115], [0, -420, 125]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? "#2b8a3e" : i % 3 === 1 ? "#40c057" : "#2f9e44"} stroke={OUT} strokeWidth={i < 3 ? 5 : 0} />
        ))}
        {[[-150, -470], [60, -620], [170, -470], [-40, -480]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={24} fill="#b2f2bb" opacity={0.35} />)}
        {fruits.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(0.75)`}><Mango /></g>)}
      </g>
    </g>
  );
};

// ---------- the far (right) river bank, origin = its top-left edge; it runs right and down off-screen ----------
export const FarBank: React.FC = () => (
  <g>
    <defs><linearGradient id="fb19" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ce99a" /><stop offset="1" stopColor="#2f9e44" /></linearGradient></defs>
    <path d="M0 0 L1400 0 L1400 900 L60 900 Q-40 700 40 520 Q100 380 20 240 Q-50 110 0 0 Z" fill="url(#fb19)" stroke="#2b8a3e" strokeWidth={6} />
    <path d="M0 0 Q-50 110 20 240 Q100 380 40 520 Q-40 700 60 900" stroke="#a9773f" strokeWidth={16} fill="none" />
  </g>
);

// ---------- small king's crown for Mangu (origin = bottom centre, ~60 wide) ----------
export const MonkeyCrown: React.FC = () => (
  <g>
    <path d="M-34 0 L-38 -36 L-18 -18 L0 -44 L18 -18 L38 -36 L34 0 Z" fill="#ffd43b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-35} y={-8} width={70} height={10} rx={4} fill="#f59f00" stroke={OUT} strokeWidth={3} />
    <circle cx={0} cy={-22} r={6} fill="#f03e3e" stroke={OUT} strokeWidth={2} />
  </g>
);

// ---------- Mangu the monkey king as a bridge ----------
// origin = left end of the vine (tied to the near tree); the vine runs right, then Mangu's body, his hands grip the far branch at x = len.
// p: scene progress 0..1; n: little monkeys who walk across (they start at p = 0.08 and finish by ~0.9); tired: eyes shut, sweat drops.
export const MonkeyBridge: React.FC<{ t: number; p: number; n?: number; len?: number; tired?: boolean }> = ({ t, p, n = 0, len = 900, tired }) => {
  const bodyL = 300, vineEnd = len - bodyL;
  const sag = tired ? 46 : 30;
  const vineY = (x: number) => (x <= vineEnd ? sag * Math.sin((Math.PI * x) / vineEnd) : (tired ? 14 : 0) * Math.sin((Math.PI * (x - vineEnd)) / bodyL) - 36 * Math.sin((Math.PI * (x - vineEnd)) / bodyL));
  const breathe = Math.sin(t / 10) * 3;
  const cx = vineEnd + 150;
  const pts = [...Array(21)].map((_, i) => { const x = (vineEnd * i) / 20; return `${x},${vineY(x)}`; }).join(" ");
  return (
    <g>
      <defs>
        <radialGradient id="fur19" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#c58a4f" /><stop offset="1" stopColor="#7a4521" /></radialGradient>
        <radialGradient id="skin19" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#f6d6ad" /><stop offset="1" stopColor="#e0b07e" /></radialGradient>
      </defs>
      {/* knot on the near branch */}
      <circle cx={0} cy={0} r={14} fill="#5c940d" stroke={OUT} strokeWidth={4} />
      {/* the vine */}
      <polyline points={pts} fill="none" stroke={OUT} strokeWidth={16} strokeLinecap="round" />
      <polyline points={pts} fill="none" stroke="#74b816" strokeWidth={9} strokeLinecap="round" />
      {[...Array(8)].map((_, i) => { const x = (vineEnd * (i + 0.5)) / 8; return <path key={i} d={`M${x} ${vineY(x)} q10 14 22 6 q-6 -12 -22 -6 Z`} fill="#51cf66" stroke={OUT} strokeWidth={2} />; })}
      {/* far branch stub that Mangu holds */}
      <path d={`M${len - 10} -40 L${len + 160} -56`} stroke={OUT} strokeWidth={34} strokeLinecap="round" />
      <path d={`M${len - 10} -40 L${len + 160} -56`} stroke="#7a4a2a" strokeWidth={26} strokeLinecap="round" />
      {/* tail hanging down */}
      <path d={`M${vineEnd + 10} 0 C${vineEnd - 20} 70 ${vineEnd + 40} 120 ${vineEnd + 10} 160 C${vineEnd - 10} 180 ${vineEnd + 20} 196 ${vineEnd + 34} 182`} stroke={OUT} strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d={`M${vineEnd + 10} 0 C${vineEnd - 20} 70 ${vineEnd + 40} 120 ${vineEnd + 10} 160 C${vineEnd - 10} 180 ${vineEnd + 20} 196 ${vineEnd + 34} 182`} stroke="#8a5028" strokeWidth={11} fill="none" strokeLinecap="round" />
      {/* feet holding the end of the vine */}
      <ellipse cx={vineEnd} cy={0} rx={26} ry={16} fill="url(#skin19)" stroke={OUT} strokeWidth={4} />
      {/* body stretched flat */}
      <g transform={`translate(0 ${tired ? 10 : 0})`}>
        <path d={`M${vineEnd + 6} -10 Q${cx} ${-70 + breathe} ${len - 70} -40 Q${cx} ${36 + breathe} ${vineEnd + 6} 8 Z`} fill="url(#fur19)" stroke={OUT} strokeWidth={4} />
        <path d={`M${vineEnd + 60} 4 Q${cx} ${24 + breathe} ${len - 90} -20`} stroke="#f6d6ad" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
        {/* arms reaching to the branch */}
        <path d={`M${len - 90} -40 Q${len - 50} -72 ${len - 4} -56`} stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d={`M${len - 90} -40 Q${len - 50} -72 ${len - 4} -56`} stroke="#8a5028" strokeWidth={15} fill="none" strokeLinecap="round" />
        <circle cx={len} cy={-56} r={13} fill="url(#skin19)" stroke={OUT} strokeWidth={3} />
        {/* head, looking up at us */}
        <g transform={`translate(${len - 110} -96) rotate(${Math.sin(t / 25) * 3})`}>
          <circle cx={-50} cy={0} r={19} fill="url(#fur19)" stroke={OUT} strokeWidth={4} />
          <circle cx={50} cy={0} r={19} fill="url(#fur19)" stroke={OUT} strokeWidth={4} />
          <circle cx={0} cy={0} r={52} fill="url(#fur19)" stroke={OUT} strokeWidth={4} />
          <path d="M0 -6 C-9 -34 -44 -31 -40 -2 C-38 17 -26 26 0 38 C26 26 38 17 40 -2 C44 -31 9 -34 0 -6 Z" fill="url(#skin19)" />
          <g transform="translate(0 -46)"><MonkeyCrown /></g>
          {tired ? (
            <path d="M-24 -6 Q-15 0 -6 -6 M6 -6 Q15 0 24 -6" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
          ) : [-15, 15].map((x, i) => (
            <g key={i} transform={`translate(${x} -6)`}><ellipse rx={9} ry={11} fill="white" stroke={OUT} strokeWidth={2.5} /><circle cx={2} cy={1} r={5.5} fill="#1b1b1b" /><circle cx={4} cy={-2} r={1.8} fill="white" /></g>
          ))}
          <circle cx={-4} cy={14} r={2.5} fill="#5c3418" /><circle cx={4} cy={14} r={2.5} fill="#5c3418" />
          <path d={tired ? "M-10 28 Q0 22 10 28" : "M-13 25 Q0 37 13 25"} stroke="#7a2626" strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={-26} cy={16} r={7} fill="#f08c8c" opacity={0.4} /><circle cx={26} cy={16} r={7} fill="#f08c8c" opacity={0.4} />
          {tired && [0, 1].map((k) => <path key={k} d={`M${44 + k * 14} ${-30 + ((t * 0.8 + k * 20) % 40)} q6 10 0 14 q-6 -4 0 -14 Z`} fill="#74c0fc" stroke={OUT} strokeWidth={1.5} />)}
        </g>
      </g>
      {/* little monkeys walking across */}
      {[...Array(n)].map((_, i) => {
        const start = 0.08 + i * 0.12, q = Math.min(1, Math.max(0, (p - start) / 0.42));
        if (q <= 0) return null;
        const x = q * (len + 120);
        const y = x <= len ? vineY(x) - 6 - (x > vineEnd ? 30 : 0) : -60;
        return <g key={i} transform={`translate(${x} ${y}) scale(0.46)`}><Monkey t={t + i * 11} action={q < 1 ? "happy" : "wave"} talk={0} /></g>;
      })}
    </g>
  );
};

// ---------- long / short badge for the Short (origin = centre) ----------
export const LengthBadge: React.FC<{ t: number; long?: boolean }> = ({ t, long }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={long ? "#e7f5ff" : "#fff0f6"} stroke={long ? "#1c7ed6" : "#d6336c"} strokeWidth={14} />
    {long ? (
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M-82 0 H82" stroke={OUT} strokeWidth={26} /><path d="M-82 0 H82" stroke="#4dabf7" strokeWidth={16} />
        <path d="M-60 -24 L-88 0 L-60 24 M60 -24 L88 0 L60 24" stroke={OUT} strokeWidth={10} fill="none" />
      </g>
    ) : (
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M-22 0 H22" stroke={OUT} strokeWidth={26} /><path d="M-22 0 H22" stroke="#f783ac" strokeWidth={16} />
        <path d="M-60 -24 L-36 0 L-60 24 M60 -24 L36 0 L60 24" stroke={OUT} strokeWidth={10} fill="none" />
      </g>
    )}
  </g>
);
