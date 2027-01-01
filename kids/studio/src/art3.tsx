// Nani's Story Garden: third character set (forest stories). Original artwork.
// Same style as art2: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

// ---------- lion head (shared by Lion and the well reflection), centre = face centre ----------
export const LionHead: React.FC<{ t: number; action: string; talk: number; id?: string }> = ({ t, action, talk, id = "ln" }) => {
  const roar = action === "roar";
  const angry = roar || action === "angry";
  const sad = action === "sad" || action === "wet";
  const wet = action === "wet";
  const m = Math.max(talk, roar ? 0.75 + 0.25 * Math.sin(t / 2) : action === "yawn" ? 0.75 + 0.25 * Math.sin(t / 14) : 0);
  const shake = roar ? Math.sin(t * 1.3) * 3 : 0;
  const closed = action === "sleep" || action === "yawn";
  return (
    <g transform={`translate(${shake} 0)`}>
      <defs>
        <radialGradient id={`${id}mane`} cx="0.4" cy="0.35" r="0.75"><stop offset="0" stopColor={wet ? "#c9822e" : "#e8862a"} /><stop offset="1" stopColor={wet ? "#8a4b12" : "#a8501a"} /></radialGradient>
        <radialGradient id={`${id}face`} cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#e9a947" /></radialGradient>
      </defs>
      {/* mane: soft scalloped ring (flat and droopy when wet) */}
      {[...Array(14)].map((_, i) => {
        const a = (i / 14) * Math.PI * 2 + (roar ? Math.sin(t / 3 + i) * 0.04 : 0);
        const r = wet ? 70 : 78 + (roar ? Math.sin(t / 2 + i) * 4 : 0);
        const dy = wet ? 12 : 0;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r + dy} r={wet ? 30 : 34} fill={`url(#${id}mane)`} stroke={OUT} strokeWidth={4} />;
      })}
      <circle r={wet ? 78 : 84} fill={`url(#${id}mane)`} />
      {/* ears */}
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * 44} ${sad ? -40 : -50}) rotate(${k * (sad ? 40 : 10)})`}>
          <circle r={17} fill={`url(#${id}face)`} stroke={OUT} strokeWidth={4} />
          <circle r={8} fill="#d9774b" />
        </g>
      ))}
      <ellipse cx={0} cy={4} rx={58} ry={56} fill={`url(#${id}face)`} stroke={OUT} strokeWidth={4} />
      {/* eyes */}
      {closed && [-22, 22].map((x) => <path key={x} d={`M${x - 11} -8 Q${x} 4 ${x + 11} -8`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />)}
      {!closed && [-22, 22].map((x, i) => (
        <g key={i} transform={`translate(${x} -8) scale(1 ${blink(t, 7 + i * 0)})`}>
          <ellipse rx={11} ry={sad ? 10 : 13} fill="white" stroke={OUT} strokeWidth={2.5} />
          <circle cx={2} cy={sad ? 3 : 1} r={6.5} fill="#1b1b1b" />
          <circle cx={4} cy={-3} r={2.2} fill="white" />
        </g>
      ))}
      <path d={angry ? "M-36 -30 L-10 -20 M36 -30 L10 -20" : sad ? "M-34 -22 L-12 -28 M34 -22 L12 -28" : "M-34 -28 Q-22 -34 -10 -28 M10 -28 Q22 -34 34 -28"}
        stroke="#5c2e0e" strokeWidth={5} fill="none" strokeLinecap="round" />
      {/* muzzle */}
      <ellipse cx={-13} cy={26} rx={18} ry={14} fill="#fff1d0" />
      <ellipse cx={13} cy={26} rx={18} ry={14} fill="#fff1d0" />
      <path d="M-11 10 L11 10 L0 22 Z" fill="#6b3a2a" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
      {m > 0.05 ? (
        <g>
          <ellipse cx={0} cy={44} rx={12 + m * 12} ry={4 + m * 16} fill="#7a2626" stroke={OUT} strokeWidth={2.5} />
          {m > 0.5 && <path d={`M${-8 - m * 8} ${34} l5 8 l5 -8 M${3 + m * 6} 34 l5 8 l5 -8`} fill="white" />}
          {m > 0.4 && <ellipse cx={0} cy={50 + m * 6} rx={9} ry={4} fill="#e8838a" />}
        </g>
      ) : (
        <path d={sad ? "M-14 46 Q0 38 14 46" : "M-16 38 Q0 50 16 38"} stroke="#7a2626" strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
      <circle cx={-38} cy={22} r={8} fill="#f08c8c" opacity={0.35} /><circle cx={38} cy={22} r={8} fill="#f08c8c" opacity={0.35} />
      {wet && [...Array(6)].map((_, i) => {
        const x = -70 + i * 28, y = 50 + ((t * 2 + i * 23) % 60);
        return <path key={i} d={`M${x} ${y} q-6 10 0 14 q6 -4 0 -14`} fill="#74c0fc" stroke="#1971c2" strokeWidth={1.5} />;
      })}
    </g>
  );
};

// ---------- Sheru the lion (side view on four paws, ~300 tall at scale 1, origin = feet, faces right) ----------
export const Lion: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const walk = action === "walk" || action === "wet";
  const roar = action === "roar";
  const sad = action === "sad" || action === "wet";
  const jump = action === "jump";
  const look = action === "look";
  const step = walk ? Math.sin(t / 4) * 14 : 0;
  const bob = jump ? -20 : walk ? -Math.abs(Math.sin(t / 4)) * 5 : Math.sin(t / 14) * 2;
  const tail = Math.sin(t / (roar ? 5 : 13)) * (roar ? 16 : 8);
  const headRot = action === "up" ? -24 : action === "sleep" ? 20 + Math.sin(t / 22) * 3 : look ? 30 : sad ? 12 : roar ? -10 : Math.sin(t / 25) * 3;
  const headY = action === "sleep" ? -165 : look ? -150 : sad ? -175 : -200;
  return (
    <g transform={`translate(0 ${bob})`}>
      <defs>
        <linearGradient id="lbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={action === "wet" ? "#e0aa52" : "#f4b860"} /><stop offset="1" stopColor="#c98532" /></linearGradient>
      </defs>
      <ellipse cx={10} cy={2} rx={150} ry={14} fill="rgba(0,0,0,0.15)" />
      {/* tail */}
      <g transform={`rotate(${tail} -120 -130)`}>
        <path d="M-120 -130 C-190 -120 -200 -190 -170 -215" stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M-120 -130 C-190 -120 -200 -190 -170 -215" stroke="#d99a45" strokeWidth={9} fill="none" strokeLinecap="round" />
        <ellipse cx={-168} cy={-225} rx={16} ry={22} fill="#a8501a" stroke={OUT} strokeWidth={4} />
      </g>
      {/* back legs (far side, darker) */}
      {[[-80, -step], [70, step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} -100)`}>
          <path d={`M${x - 18} -110 L${x - 16} -8 L${x + 18} -8 L${x + 20} -110 Z`} fill="#c98532" stroke={OUT} strokeWidth={4} />
          <ellipse cx={x + 4} cy={-8} rx={24} ry={12} fill="#e0a24e" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {/* body */}
      <ellipse cx={0} cy={-140} rx={140} ry={66} fill="url(#lbody)" stroke={OUT} strokeWidth={4} />
      <ellipse cx={10} cy={-115} rx={95} ry={26} fill="#ffd98a" opacity={0.55} />
      {/* near legs */}
      {[[-50, step], [100, -step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} -100)`}>
          <path d={`M${x - 20} -115 L${x - 18} -6 L${x + 20} -6 L${x + 22} -115 Z`} fill="url(#lbody)" stroke={OUT} strokeWidth={4} />
          <ellipse cx={x + 4} cy={-6} rx={27} ry={13} fill="#ffe0a3" stroke={OUT} strokeWidth={4} />
          {[-10, 2, 14].map((dx) => <line key={dx} x1={x + dx} y1={-12} x2={x + dx} y2={-2} stroke={OUT} strokeWidth={2.5} />)}
        </g>
      ))}
      {/* head */}
      <g transform={`translate(140 ${headY}) rotate(${headRot})`}>
        <LionHead t={t} action={action} talk={talk} id="lh" />
      </g>
      {action === "sleep" && [0, 1, 2].map((i) => { const q = ((t + i * 34) % 102) / 102;
        return <path key={i} d="M-14 -14 H14 L-14 14 H14" transform={`translate(${215 + q * 50} ${-250 - q * 110}) scale(${0.7 + q * 0.9})`} stroke="#4263eb" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(q * Math.PI)} />; })}
      {roar && (
        <g stroke="#ffffff" strokeWidth={7} strokeLinecap="round" opacity={0.85}>
          {[0, 1, 2].map((i) => {
            const r = 40 + ((t * 4 + i * 30) % 90);
            return <path key={i} d={`M${200 + r} ${-230} q20 ${40} 0 ${80}`} fill="none" opacity={1 - r / 130} />;
          })}
        </g>
      )}
    </g>
  );
};

// ---------- Golu the hare (~230 tall incl. ears at scale 1, origin = feet, faces right) ----------
export const Hare: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const scared = action === "scared";
  const happy = action === "happy" || action === "laugh";
  const run = action === "run";
  const hop = action === "hop" || action === "jump" || run;
  const sleep = action === "sleep";
  const sit = action === "sit" || sleep;
  const bow = action === "bow";
  const bob = sleep ? Math.sin(t / 22) * 2 : hop ? -Math.abs(Math.sin(t / 5)) * 45 : happy ? -Math.abs(Math.sin(t / 6)) * 20 : Math.sin(t / 12) * 2;
  const shake = scared ? Math.sin(t * 1.7) * 3 : 0;
  const earSway = Math.sin(t / 11) * 5;
  const armUp = sleep ? 30 : run ? 60 + Math.sin(t / 3) * 30 : action === "throw" ? -70 + Math.sin(t / 4) * 45 : happy ? -120 + Math.sin(t / 5) * 15 : action === "wave" ? -130 + Math.sin(t / 5) * 25 : scared ? -100 : bow ? -60 : action === "offer" ? -62 + Math.sin(t / 9) * 5 : 15;
  const m = Math.max(talk, action === "laugh" ? 0.6 + 0.4 * Math.sin(t / 3) : 0);
  return (
    <g transform={`translate(${shake} ${bob}) rotate(${bow ? 8 : run ? 10 : 0})`}>
      <defs>
        <radialGradient id="hfur" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#ced4da" /></radialGradient>
        <radialGradient id="hpink" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stopColor="#ffc9d6" /><stop offset="1" stopColor="#f59fb4" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={48} ry={9} fill="rgba(0,0,0,0.15)" />
      {/* tail puff */}
      <circle cx={-44} cy={-40} r={16} fill="url(#hfur)" stroke={OUT} strokeWidth={4} />
      {/* feet */}
      <ellipse cx={-14} cy={-8} rx={sit ? 30 : 24} ry={11} fill="url(#hfur)" stroke={OUT} strokeWidth={4} />
      <ellipse cx={26} cy={-8} rx={sit ? 30 : 24} ry={11} fill="url(#hfur)" stroke={OUT} strokeWidth={4} />
      {/* body */}
      <ellipse cx={4} cy={sit ? -46 : -58} rx={44} ry={sit ? 44 : 52} fill="url(#hfur)" stroke={OUT} strokeWidth={4} />
      <ellipse cx={10} cy={sit ? -40 : -52} rx={24} ry={30} fill="#fff8f0" />
      {/* back arm */}
      <path d="M-22 -92 Q-40 -70 -28 -50" stroke={OUT} strokeWidth={18} fill="none" strokeLinecap="round" />
      <path d="M-22 -92 Q-40 -70 -28 -50" stroke="#e9ecef" strokeWidth={11} fill="none" strokeLinecap="round" />
      {/* head */}
      <g transform={`translate(10 ${sit ? -118 : -132}) rotate(${scared ? -6 : sleep ? 16 + Math.sin(t / 22) * 3 : action === "think" ? 6 : Math.sin(t / 25) * 4})`}>
        {[-1, 1].map((k) => (
          <g key={k} transform={`translate(${k * 16} -30) rotate(${k * (scared ? 4 : 12) + earSway * k + (action === "sad" ? k * 45 : 0)})`}>
            <ellipse cx={0} cy={-52} rx={16} ry={54} fill="url(#hfur)" stroke={OUT} strokeWidth={4} />
            <ellipse cx={0} cy={-50} rx={8} ry={40} fill="url(#hpink)" />
          </g>
        ))}
        <circle r={46} fill="url(#hfur)" stroke={OUT} strokeWidth={4} />
        {sleep ? [-16, 16].map((x, i) => (
          <path key={i} d={`M${x - 10} -4 Q${x} 5 ${x + 10} -4`} stroke="#2b1b4a" strokeWidth={4} fill="none" strokeLinecap="round" />
        )) : [-16, 16].map((x, i) => (
          <g key={i} transform={`translate(${x} -6) scale(${scared ? 1.2 : 1} ${(scared ? 1.2 : 1) * blink(t, 9)})`}>
            <ellipse rx={10} ry={12} fill="white" stroke={OUT} strokeWidth={2.5} />
            <circle cx={scared ? 0 : 2} cy={action === "think" ? -4 : 1} r={6.5} fill="#2b1b4a" />
            <circle cx={4} cy={-3} r={2.2} fill="white" />
          </g>
        ))}
        <path d={scared ? "M-24 -24 L-8 -20 M24 -24 L8 -20" : action === "think" ? "M-24 -22 L-8 -26 M8 -24 L24 -22" : action === "sad" ? "M-26 -20 L-8 -27 M26 -20 L8 -27" : "M-24 -24 Q-16 -29 -8 -24 M8 -24 Q16 -29 24 -24"}
          stroke="#6c757d" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        <ellipse cx={0} cy={12} rx={7} ry={5} fill="#f06595" stroke={OUT} strokeWidth={2} />
        <path d="M-30 14 L-50 10 M-30 20 L-50 22 M30 14 L50 10 M30 20 L50 22" stroke="#868e96" strokeWidth={2} />
        {sleep ? (
          <ellipse cx={0} cy={26} rx={5} ry={4 + Math.sin(t / 11) * 1.5} fill="#7a2626" stroke={OUT} strokeWidth={2} />
        ) : m > 0.05 || scared ? (
          <ellipse cx={0} cy={28} rx={scared ? 7 : 8 + m * 4} ry={scared ? 9 : 2 + m * 9} fill="#7a2626" stroke={OUT} strokeWidth={2} />
        ) : (
          <path d={action === "sad" ? "M-10 30 Q0 21 10 30" : "M-10 22 Q0 32 10 22"} stroke="#7a2626" strokeWidth={3.5} fill="none" strokeLinecap="round" />
        )}
        <rect x={-6} y={18 + (m > 0.05 ? 0 : 2)} width={12} height={7} rx={2} fill="white" stroke={OUT} strokeWidth={1.5} />
        <circle cx={-28} cy={16} r={7} fill="#f08c8c" opacity={0.45} /><circle cx={28} cy={16} r={7} fill="#f08c8c" opacity={0.45} />
      </g>
      {/* front arm */}
      <g transform={`rotate(${armUp} 26 -92)`}>
        <path d="M26 -92 Q46 -70 40 -48" stroke={OUT} strokeWidth={18} fill="none" strokeLinecap="round" />
        <path d="M26 -92 Q46 -70 40 -48" stroke="#f1f3f5" strokeWidth={11} fill="none" strokeLinecap="round" />
        {action === "throw" && <g transform="translate(40 -44) scale(0.8)"><Carrot /></g>}
        {action === "offer" && <g transform="translate(44 -46) rotate(20) scale(1.15)"><Carrot /></g>}
      </g>
      {sleep && [0, 1, 2].map((i) => { const q = ((t + i * 34) % 102) / 102;
        return <path key={i} d="M-12 -12 H12 L-12 12 H12" transform={`translate(${70 + q * 45} ${-200 - q * 90}) scale(${0.7 + q * 0.8})`} stroke="#4263eb" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(q * Math.PI)} />; })}
    </g>
  );
};

export const Carrot: React.FC = () => (
  <g>
    <path d="M-10 -14 L10 -14 L2 40 Q0 46 -2 40 Z" fill="#fd7e14" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
    <path d="M-6 0 l6 2 M-3 14 l5 2 M-2 26 l3 1" stroke="#c2410c" strokeWidth={2} />
    <path d="M0 -14 q-10 -16 -4 -26 M0 -14 q2 -18 10 -24 M0 -14 q-2 -20 2 -30" stroke="#37b24d" strokeWidth={5} fill="none" strokeLinecap="round" />
  </g>
);

// woven basket that fills with carrots (n = carrots inside)
export const Basket: React.FC<{ n: number }> = ({ n }) => (
  <g>
    <ellipse cx={0} cy={2} rx={95} ry={12} fill="rgba(0,0,0,0.15)" />
    {[...Array(Math.min(8, Math.round(n)))].map((_, i) => (
      <g key={i} transform={`translate(${-56 + (i % 5) * 28} ${-112 - Math.floor(i / 5) * 22}) rotate(${(i % 2 ? 12 : -12)}) scale(1.3)`}><Carrot /></g>
    ))}
    <path d="M-90 -90 L-70 0 L70 0 L90 -90 Z" fill="#d9a35b" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${-86 + i * 2} ${-70 + i * 20} L${86 - i * 2} ${-70 + i * 20}`} stroke="#a86b2d" strokeWidth={6} />)}
    {[...Array(7)].map((_, i) => <line key={i} x1={-66 + i * 22} y1={-88} x2={-54 + i * 18} y2={-2} stroke="#a86b2d" strokeWidth={4} />)}
    <ellipse cx={0} cy={-90} rx={92} ry={14} fill="none" stroke={OUT} strokeWidth={6} />
  </g>
);

// big round bush (forest decoration)
export const Bush: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t / 30) * 1.5})`}>
    <circle cx={-50} cy={-40} r={50} fill="#37b24d" stroke="#2b8a3e" strokeWidth={5} />
    <circle cx={50} cy={-40} r={50} fill="#37b24d" stroke="#2b8a3e" strokeWidth={5} />
    <circle cx={0} cy={-70} r={60} fill="#51cf66" stroke="#2b8a3e" strokeWidth={5} />
    <rect x={-100} y={-40} width={200} height={40} fill="#40c057" />
    {[[-30, -80], [20, -60], [-60, -30], [60, -40]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#e03131" />)}
  </g>
);

// splash burst; p = 0..1 grows and fades
export const Splash: React.FC<{ p: number }> = ({ p }) => {
  if (p <= 0 || p >= 1) return null;
  const r = 40 + p * 160;
  return (
    <g opacity={1 - p}>
      {[...Array(10)].map((_, i) => {
        const a = Math.PI + (i / 9) * Math.PI;
        const x = Math.cos(a) * r, y = Math.sin(a) * r * 1.3 + p * p * 120;
        return <ellipse key={i} cx={x} cy={y} rx={14} ry={20} fill="#a5d8ff" stroke="#1971c2" strokeWidth={3} transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} />;
      })}
      <ellipse cx={0} cy={0} rx={r * 0.9} ry={r * 0.25} fill="none" stroke="#e7f5ff" strokeWidth={10} />
    </g>
  );
};

// looking down into the well: stone rim, deep water and a lion's face in it.
// kind: "reflect" (calm face), "roar" (face roars back, ripples), "wet" (the soaked lion himself in the water)
export const WellView: React.FC<{ t: number; kind: string }> = ({ t, kind }) => {
  const ripple = kind === "roar" ? 1 : kind === "wet" ? 1.4 : 0.4;
  return (
    <g>
      <defs>
        <radialGradient id="wvw" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#4dabf7" /><stop offset="1" stopColor="#0b3d6b" /></radialGradient>
        <clipPath id="wvclip"><ellipse cx={0} cy={0} rx={300} ry={250} /></clipPath>
      </defs>
      {/* stones */}
      <ellipse cx={0} cy={0} rx={380} ry={330} fill="#a89f91" stroke={OUT} strokeWidth={6} />
      {[...Array(16)].map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <ellipse key={i} cx={Math.cos(a) * 340} cy={Math.sin(a) * 290} rx={52} ry={34} fill={i % 2 ? "#bfb6a8" : "#958c7f"} stroke={OUT} strokeWidth={3}
          transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * 340} ${Math.sin(a) * 290})`} />;
      })}
      <ellipse cx={0} cy={0} rx={300} ry={250} fill="url(#wvw)" stroke={OUT} strokeWidth={6} />
      <g clipPath="url(#wvclip)">
        <g transform={`translate(${Math.sin(t / 7) * 6 * ripple} ${10 + Math.sin(t / 9) * 4 * ripple}) scale(${kind === "wet" ? 1.5 : 1.7})`} opacity={kind === "wet" ? 1 : 0.8}>
          <LionHead t={t} action={kind === "roar" ? "roar" : kind === "wet" ? "wet" : "angry"} talk={0} id={`wv${kind}`} />
        </g>
        {[...Array(4)].map((_, i) => {
          const r = ((t * 2 * ripple + i * 60) % 240) + 20;
          return <ellipse key={i} cx={0} cy={30} rx={r * 1.2} ry={r * 0.6} fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth={5} opacity={Math.max(0, 1 - r / 260)} />;
        })}
      </g>
    </g>
  );
};

// ---------- forest backdrop (drawn after sky + hills) ----------
export const ForestScene: React.FC<{ W: number; H: number; t: number; mood: string }> = ({ W, H, t, mood }) => {
  const gy = H * 0.7;
  const dim = mood === "evening";
  return (
    <g>
      <defs>
        <linearGradient id="fground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dim ? "#74b816" : "#94d82d"} /><stop offset="1" stopColor={dim ? "#4c8a0e" : "#66a80f"} /></linearGradient>
      </defs>
      {/* far tree line */}
      {[...Array(Math.ceil(W / 150) + 1)].map((_, i) => {
        const x = i * 150 + (i % 2) * 40, h = 150 + ((i * 53) % 90);
        return (
          <g key={i}>
            <rect x={x - 12} y={gy - h * 0.55} width={24} height={h * 0.6} fill={dim ? "#6b4a2e" : "#8a5a2b"} />
            <circle cx={x} cy={gy - h * 0.6} r={h * 0.42} fill={i % 2 ? (dim ? "#2f9e44" : "#40c057") : dim ? "#2b8a3e" : "#37b24d"} />
            <circle cx={x - h * 0.22} cy={gy - h * 0.45} r={h * 0.28} fill={dim ? "#2f9e44" : "#51cf66"} />
          </g>
        );
      })}
      <rect y={gy} width={W} height={H - gy} fill="url(#fground)" />
      {/* path */}
      <path d={`M${W * 0.35} ${H} Q${W * 0.5} ${gy + 80} ${W * 0.62} ${gy}  L${W * 0.68} ${gy} Q${W * 0.62} ${gy + 100} ${W * 0.58} ${H} Z`} fill="#e3c08a" opacity={0.75} />
      {[...Array(18)].map((_, i) => {
        const x = (i * 263) % W, y = gy + 20 + ((i * 97) % (H - gy - 30));
        return <path key={i} d={`M${x} ${y} l-6 -18 M${x} ${y} l0 -22 M${x} ${y} l6 -18`} stroke="#5c940d" strokeWidth={4} strokeLinecap="round" transform={`rotate(${Math.sin(t / 20 + i) * 3} ${x} ${y})`} />;
      })}
    </g>
  );
};
