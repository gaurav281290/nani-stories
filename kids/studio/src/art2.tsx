// Nani's Story Garden: second character set (river stories). Original artwork.
// Style: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

// ---------- Chiku the monkey (~270 tall at scale 1, origin = feet, faces right) ----------
// tail: "log" = hangs down into the split log he sits on, "patch" = small bandage on it
export const Monkey: React.FC<{ t: number; action: string; talk: number; tail?: string; crown?: boolean }> = ({ t, action, talk, tail, crown }) => {
  const scared = action === "scared" || action === "stuck";
  const happy = action === "happy" || action === "laugh";
  const jump = action === "jump";
  const sit = ["sit", "ride", "pull", "pop", "stuck", "swing"].includes(action);
  const bob = jump ? -Math.abs(Math.sin(t / 5)) * 40 : happy ? -Math.abs(Math.sin(t / 6)) * 18 : Math.sin(t / 12) * 2;
  const shake = scared ? Math.sin(t * 1.7) * 3 : 0;
  const tailSway = Math.sin(t / 14) * 10;
  const armUp = action === "throw" ? -60 + Math.sin(t / 4) * 40 : happy ? -110 + Math.sin(t / 5) * 15 : action === "pull" ? -52 + Math.sin(t / 3) * 5 : action === "pop" ? -75 : action === "swing" ? -100 : action === "wave" ? -120 + Math.sin(t / 5) * 25 : scared ? -95 : 10;
  const m = Math.max(talk, action === "laugh" || action === "swing" ? 0.6 + 0.4 * Math.sin(t / 3) : 0);
  const lean = action === "pull" ? -7 + Math.sin(t / 3) * 4 : 0;
  return (
    <g transform={`translate(${shake} ${bob})`}>
      <defs>
        <radialGradient id="fur" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#b5713f" /><stop offset="1" stopColor="#7a4521" /></radialGradient>
        <radialGradient id="skinM" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#f6d6ad" /><stop offset="1" stopColor="#e0b07e" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={60} ry={10} fill="rgba(0,0,0,0.15)" />
      {/* tail */}
      {tail === "log" ? (
        <g fill="none">
          <path d="M-36 -62 C-120 -84 -128 -20 -110 32" stroke={OUT} strokeWidth={20} /><path d="M-36 -62 C-120 -84 -128 -20 -110 33" stroke="#8a5028" strokeWidth={13} />
          {action === "stuck" && [-1, 0, 1].map((k) => <path key={k} d={`M${-150 + k * 14} ${2 + k * 24} l-34 ${k * 12}`} stroke="#f03e3e" strokeWidth={8} strokeLinecap="round" opacity={0.55 + 0.45 * Math.sin(t / 4)} />)}
        </g>
      ) : <g transform={`rotate(${tailSway} -40 -70)`}>
        <path d="M-40 -70 C-120 -60 -140 -170 -90 -185 C-55 -195 -45 -160 -70 -155" stroke={OUT} strokeWidth={20} fill="none" strokeLinecap="round" />
        <path d="M-40 -70 C-120 -60 -140 -170 -90 -185 C-55 -195 -45 -160 -70 -155" stroke="#8a5028" strokeWidth={13} fill="none" strokeLinecap="round" />
        {tail === "patch" && <g transform="translate(-121 -135) rotate(-78)"><rect x={-22} y={-14} width={44} height={28} rx={8} fill="#fff" stroke={OUT} strokeWidth={4} /><path d="M-8 0 H8 M0 -8 V8" stroke="#f03e3e" strokeWidth={5} strokeLinecap="round" /></g>}
      </g>}
      <g transform={`rotate(${lean} 0 0)`}>
      {/* legs */}
      {sit ? (
        <g stroke={OUT} strokeWidth={4}>
          <ellipse cx={-10} cy={-30} rx={42} ry={22} fill="url(#fur)" />
          <ellipse cx={34} cy={-14} rx={20} ry={12} fill="url(#skinM)" />
        </g>
      ) : (
        <g stroke={OUT} strokeWidth={4}>
          <path d="M-22 -60 Q-34 -25 -30 -6 L-6 -6 Q-8 -30 2 -55 Z" fill="url(#fur)" />
          <path d="M18 -60 Q30 -25 26 -6 L50 -6 Q48 -30 38 -58 Z" fill="url(#fur)" />
          <ellipse cx={-16} cy={-5} rx={20} ry={9} fill="url(#skinM)" />
          <ellipse cx={40} cy={-5} rx={20} ry={9} fill="url(#skinM)" />
        </g>
      )}
      {/* body */}
      <ellipse cx={8} cy={-100} rx={52} ry={62} fill="url(#fur)" stroke={OUT} strokeWidth={4} />
      <ellipse cx={18} cy={-90} rx={30} ry={40} fill="url(#skinM)" />
      {/* back arm */}
      <path d="M-20 -130 Q-50 -95 -36 -62" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M-20 -130 Q-50 -95 -36 -62" stroke="#7a4521" strokeWidth={15} fill="none" strokeLinecap="round" />
      {/* head */}
      <g transform={`translate(18 -190) rotate(${scared ? -6 : Math.sin(t / 25) * 4})`}>
        <circle cx={-58} cy={0} r={22} fill="url(#fur)" stroke={OUT} strokeWidth={4} />
        <circle cx={-58} cy={0} r={12} fill="#f0b9a0" />
        <circle cx={58} cy={0} r={22} fill="url(#fur)" stroke={OUT} strokeWidth={4} />
        <circle cx={58} cy={0} r={12} fill="#f0b9a0" />
        <circle cx={0} cy={0} r={60} fill="url(#fur)" stroke={OUT} strokeWidth={4} />
        <path d="M0 -6 C-10 -40 -50 -36 -46 -2 C-44 20 -30 30 0 44 C30 30 44 20 46 -2 C50 -36 10 -40 0 -6 Z" fill="url(#skinM)" />
        <ellipse cx={0} cy={26} rx={34} ry={24} fill="url(#skinM)" />
        <path d="M-18 -46 Q0 -62 18 -46" stroke="#5c3418" strokeWidth={6} fill="none" strokeLinecap="round" />
        {crown && <g transform="translate(0 -52)"><path d="M-36 0 L-40 -38 L-19 -19 L0 -46 L19 -19 L40 -38 L36 0 Z" fill="#ffd43b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" /><rect x={-37} y={-8} width={74} height={10} rx={4} fill="#f59f00" stroke={OUT} strokeWidth={3} /><circle cx={0} cy={-23} r={6} fill="#f03e3e" stroke={OUT} strokeWidth={2} /></g>}
        {[-17, 17].map((x, i) => (
          <g key={i} transform={`translate(${x} -6) scale(${scared ? 1.25 : 1} ${(scared ? 1.25 : 1) * blink(t, 3)})`}>
            <ellipse rx={11} ry={13} fill="white" stroke={OUT} strokeWidth={2.5} />
            <circle cx={scared ? 0 : 3} cy={action === "think" ? -5 : 1} r={6.5} fill="#1b1b1b" />
            <circle cx={5} cy={-3} r={2.2} fill="white" />
          </g>
        ))}
        <path d={action === "stuck" ? "M-28 -24 L-10 -33 M28 -24 L10 -33" : scared ? "M-26 -26 L-8 -20 M26 -26 L8 -20" : action === "think" ? "M-26 -24 L-8 -28 M8 -26 L26 -24" : "M-26 -26 Q-17 -32 -8 -26 M8 -26 Q17 -32 26 -26"} stroke="#4a2a12" strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={-5} cy={16} r={3} fill="#5c3418" /><circle cx={5} cy={16} r={3} fill="#5c3418" />
        {m > 0.05 || scared ? (
          <g>
            <ellipse cx={0} cy={33} rx={scared ? 9 : 12 + m * 5} ry={scared ? 11 : 3 + m * 11} fill="#7a2626" stroke={OUT} strokeWidth={2} />
            {m > 0.45 && <ellipse cx={0} cy={38 + m * 4} rx={7} ry={3} fill="#e8838a" />}
          </g>
        ) : (
          <path d="M-16 30 Q0 44 16 30" stroke="#7a2626" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        )}
        <circle cx={-30} cy={20} r={8} fill="#f08c8c" opacity={0.4} /><circle cx={30} cy={20} r={8} fill="#f08c8c" opacity={0.4} />
      </g>
      {/* front arm */}
      <g transform={`rotate(${armUp} 38 -132)`}>
        <path d="M38 -132 Q66 -100 60 -70" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
        <path d="M38 -132 Q66 -100 60 -70" stroke="#8a5028" strokeWidth={15} fill="none" strokeLinecap="round" />
        <circle cx={60} cy={-66} r={12} fill="url(#skinM)" stroke={OUT} strokeWidth={3} />
        {action === "throw" && <Jamun />}
        {action === "pop" && <g transform="translate(60 -66) rotate(92) translate(0 70)"><Wedge /></g>}
      </g>
      </g>
    </g>
  );
};

// ---------- Magru the crocodile (origin = waterline at body centre, faces right) ----------
export const Croc: React.FC<{ t: number; action: string; talk: number; wife?: boolean; inWater?: boolean }> = ({ t, action, talk, wife, inWater = true }) => {
  const swim = action === "swim";
  const sad = action === "sad";
  const eat = action === "eat";
  const body = wife ? ["#8ce99a", "#2f9e44"] : ["#74b816", "#2b8a3e"];
  const bob = Math.sin(t / (swim ? 6 : 14)) * (swim ? 5 : 3);
  const tail = Math.sin(t / (swim ? 4 : 12)) * (swim ? 14 : 5);
  const jaw = Math.max(talk, eat ? 0.5 + 0.5 * Math.sin(t / 3) : 0, action === "laugh" ? 0.6 : 0) * 24;
  const id = wife ? "cw" : "cm";
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={body[0]} /><stop offset="1" stopColor={body[1]} /></linearGradient>
        <clipPath id={`${id}clip`}><rect x={-400} y={-300} width={800} height={inWater ? 306 : 400} /></clipPath>
      </defs>
      <g clipPath={`url(#${id}clip)`}>
        <g transform={`translate(0 ${bob})`}>
          <g transform={`rotate(${tail} -120 0)`}>
            <path d="M-120 -30 Q-210 -40 -280 -10 Q-210 10 -120 30 Z" fill={`url(#${id}g)`} stroke={OUT} strokeWidth={4} />
            {[0, 1, 2].map((i) => <path key={i} d={`M${-150 - i * 35} -30 l12 -16 l12 14`} fill={body[1]} stroke={OUT} strokeWidth={3} />)}
          </g>
          <ellipse cx={0} cy={0} rx={150} ry={48} fill={`url(#${id}g)`} stroke={OUT} strokeWidth={4} />
          {[...Array(6)].map((_, i) => <path key={i} d={`M${-90 + i * 32} -44 l14 -18 l14 16`} fill={body[1]} stroke={OUT} strokeWidth={3} />)}
          {[...Array(5)].map((_, i) => <ellipse key={i} cx={-60 + i * 34} cy={-8} rx={10} ry={6} fill={body[1]} opacity={0.5} />)}
          {/* head */}
          <g transform={`translate(110 -10) rotate(${sad ? 6 : 0})`}>
            <path d={`M0 ${14 + jaw * 0.2} L150 ${16 + jaw} Q168 ${22 + jaw} 150 ${30 + jaw} L0 34 Z`} fill="#e9f5c9" stroke={OUT} strokeWidth={4} />
            <path d="M-10 -30 Q60 -46 150 -10 Q178 2 152 16 L0 16 Z" fill={`url(#${id}g)`} stroke={OUT} strokeWidth={4} />
            {[...Array(6)].map((_, i) => <path key={i} d={`M${30 + i * 20} 15 l6 9 l6 -9`} fill="white" stroke={OUT} strokeWidth={1.5} />)}
            <circle cx={150} cy={-8} r={4} fill={OUT} />
            <circle cx={30} cy={-40} r={26} fill={`url(#${id}g)`} stroke={OUT} strokeWidth={4} />
            <g transform={`translate(32 -44) scale(1 ${blink(t, wife ? 5 : 1)})`}>
              <ellipse rx={15} ry={16} fill="white" stroke={OUT} strokeWidth={2.5} />
              <circle cx={4} cy={2} r={8} fill="#1b1b1b" /><circle cx={7} cy={-2} r={2.6} fill="white" />
            </g>
            {sad && <path d="M14 -62 Q32 -54 50 -60" stroke={OUT} strokeWidth={5} fill={body[1]} />}
            {wife && (
              <g>
                <path d="M20 -60 l-6 -10 M30 -62 l-2 -11 M40 -61 l3 -10" stroke={OUT} strokeWidth={3} strokeLinecap="round" />
                <g transform="translate(-6 -62)">{[...Array(6)].map((_, i) => <ellipse key={i} cx={0} cy={-10} rx={6} ry={11} fill="#f783ac" transform={`rotate(${i * 60})`} />)}<circle r={6} fill="#ffd43b" /></g>
              </g>
            )}
            <circle cx={70} cy={-2} r={9} fill="#f08c8c" opacity={0.35} />
          </g>
        </g>
      </g>
      {inWater && (
        <g fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={5} strokeLinecap="round">
          <path d={`M${-170 - (t % 30)} 8 q20 -8 40 0`} />
          <path d={`M${180 + (t % 30)} 10 q20 -8 40 0`} />
          <path d="M-110 10 q110 18 230 0" stroke="rgba(255,255,255,0.45)" />
        </g>
      )}
    </g>
  );
};

// wooden wedge (origin = where it enters the log, ~130 tall above it)
export const Wedge: React.FC = () => (
  <g>
    <path d="M-27 -128 L27 -128 L15 18 L-15 18 Z" fill="#ffd43b" stroke="#3b2414" strokeWidth={5} strokeLinejoin="round" />
    <path d="M-10 -116 L-5 2 M9 -112 L6 -20" stroke="#e8a10c" strokeWidth={5} strokeLinecap="round" />
    <rect x={-33} y={-140} width={66} height={24} rx={9} fill="#f59f00" stroke="#3b2414" strokeWidth={5} />
  </g>
);

export const Jamun: React.FC = () => (
  <g transform="translate(64 -58)">
    <ellipse cx={0} cy={0} rx={11} ry={14} fill="#5f3dc4" stroke="#2b1d5c" strokeWidth={2.5} />
    <ellipse cx={-4} cy={-5} rx={3} ry={4} fill="#b197fc" />
  </g>
);

export const JamunTree: React.FC<{ t: number }> = ({ t }) => {
  const sway = Math.sin(t / 45) * 1.5;
  const fruits = [[-190, -470], [-120, -560], [-40, -610], [60, -590], [150, -520], [210, -450], [-200, -390], [-90, -460], [30, -500], [120, -430], [-20, -400], [190, -380], [-150, -520], [90, -640]];
  return (
    <g>
      <path d="M-50 0 Q-30 -200 -60 -360 L60 -360 Q30 -200 50 0 Z" fill="#7a4a2a" stroke={OUT} strokeWidth={5} />
      <path d="M-20 -100 Q-10 -200 -30 -320" stroke="#5c3418" strokeWidth={6} fill="none" />
      <path d="M0 -300 Q-140 -330 -230 -300" stroke="#7a4a2a" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M10 -320 Q140 -350 240 -320" stroke="#7a4a2a" strokeWidth={30} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 -360)`}>
        {[[-200, -420, 120], [0, -540, 170], [190, -430, 120], [-110, -400, 110], [100, -400, 110], [-120, -560, 110], [120, -570, 110], [0, -420, 120]].map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={i % 3 === 0 ? "#2b8a3e" : i % 3 === 1 ? "#37b24d" : "#2f9e44"} stroke={OUT} strokeWidth={i < 3 ? 5 : 0} />
        ))}
        {[[-150, -470], [60, -620], [170, -470], [-40, -480]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={22} fill="#8ce99a" opacity={0.35} />)}
        {fruits.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <ellipse rx={11} ry={14} fill="#5f3dc4" stroke="#2b1d5c" strokeWidth={2.5} />
            <ellipse cx={-4} cy={-5} rx={3} ry={4} fill="#b197fc" />
          </g>
        ))}
      </g>
    </g>
  );
};

export const Rock: React.FC = () => (
  <g>
    <path d="M-150 0 Q-140 -80 -60 -100 Q20 -120 90 -90 Q160 -60 150 0 Z" fill="#868e96" stroke={OUT} strokeWidth={5} />
    <path d="M-90 -70 Q-30 -95 40 -85" stroke="#adb5bd" strokeWidth={10} fill="none" strokeLinecap="round" />
  </g>
);

export const Reeds: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[...Array(7)].map((_, i) => (
      <g key={i} transform={`translate(${i * 18 - 54} 0) rotate(${Math.sin(t / 20 + i) * 4})`}>
        <path d={`M0 0 Q${i % 2 ? 8 : -8} -80 0 ${-140 - (i % 3) * 25}`} stroke="#5c940d" strokeWidth={7} fill="none" strokeLinecap="round" />
        {i % 2 === 0 && <ellipse cx={0} cy={-150 - (i % 3) * 25} rx={7} ry={20} fill="#8a5a2b" />}
      </g>
    ))}
  </g>
);

// ---------- river backdrop (drawn after sky + hills) ----------
export const RiverScene: React.FC<{ W: number; H: number; t: number; mood: string }> = ({ W, H, t, mood }) => {
  const top = H * 0.6;
  const bankX = W * 0.3;
  const water = mood === "evening" ? ["#9775fa", "#5f3dc4"] : ["#74c0fc", "#1971c2"];
  return (
    <g>
      <defs>
        <linearGradient id="riv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={water[0]} /><stop offset="1" stopColor={water[1]} /></linearGradient>
        <linearGradient id="bank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ce99a" /><stop offset="1" stopColor="#2f9e44" /></linearGradient>
      </defs>
      {/* far bank with a row of trees */}
      <rect y={top - 40} width={W} height={50} fill="#69db7c" />
      {[...Array(Math.ceil(W / 120))].map((_, i) => (
        <circle key={i} cx={i * 120 + 40} cy={top - 50 - (i % 2) * 18} r={44 + (i % 3) * 10} fill={i % 2 ? "#40c057" : "#51cf66"} />
      ))}
      <rect y={top} width={W} height={H - top} fill="url(#riv)" />
      {[...Array(9)].map((_, i) => {
        const y = top + 30 + i * ((H - top) / 9);
        const off = (t * (1.2 + (i % 3) * 0.4) + i * 140) % 260;
        return (
          <g key={i} stroke="rgba(255,255,255,0.35)" strokeWidth={4} fill="none" strokeLinecap="round">
            {[...Array(Math.ceil(W / 260) + 1)].map((_, k) => (
              <path key={k} d={`M${k * 260 - off + (i % 2) * 130} ${y} q30 -10 60 0`} />
            ))}
          </g>
        );
      })}
      {/* near (left) bank */}
      <path d={`M0 ${top - 20} L${bankX} ${top - 20} Q${bankX + 80} ${top + 120} ${bankX - 20} ${H * 0.82} Q${bankX - 60} ${H * 0.92} ${bankX + 40} ${H} L0 ${H} Z`}
        fill="url(#bank)" stroke="#2b8a3e" strokeWidth={6} />
      <path d={`M${bankX} ${top - 20} Q${bankX + 80} ${top + 120} ${bankX - 20} ${H * 0.82} Q${bankX - 60} ${H * 0.92} ${bankX + 40} ${H}`}
        stroke="#a9773f" strokeWidth={16} fill="none" />
    </g>
  );
};
