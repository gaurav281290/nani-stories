// Nani's Story Garden: twelfth set (The Jackal and the Drum). Original artwork.
// Same style as art2-11: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";

// frames to the nearest drum beat -> 0..1 how hard the skin is being hit right now
export const hitAmount = (dt: number) => (dt < 0 ? Math.exp(dt / 2.5) : Math.exp(-dt / 5));

// ---------- big village drum (nagada), ~175 tall at scale 1, origin = ground centre ----------
// dt: frames since the last beat (negative = next beat is coming)
export const Drum: React.FC<{ dt: number }> = ({ dt }) => {
  const h = hitAmount(dt);
  const wob = dt >= 0 ? Math.sin(dt * 1.6) * 7 * Math.exp(-dt / 6) : 0;
  const ring = dt >= 0 && dt < 16 ? dt / 16 : -1;
  return (
    <g>
      <defs>
        <linearGradient id="drb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a61e1e" /><stop offset="0.4" stopColor="#f25555" /><stop offset="1" stopColor="#8f1717" /></linearGradient>
        <radialGradient id="drs" cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#fff9ec" /><stop offset="1" stopColor="#f0d3a0" /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={112} ry={12} fill="rgba(0,0,0,0.16)" />
      <g transform={`scale(${1 + h * 0.03} ${1 - h * 0.04})`}>
        <path d="M-104 -146 Q-122 -70 -70 -4 Q0 12 70 -4 Q122 -70 104 -146 Z" fill="url(#drb)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-104 -128 L-78 -22 L-50 -112 L-24 -14 L0 -108 L24 -14 L50 -112 L78 -22 L104 -128" stroke={OUT} strokeWidth={10} fill="none" strokeLinejoin="round" />
        <path d="M-104 -128 L-78 -22 L-50 -112 L-24 -14 L0 -108 L24 -14 L50 -112 L78 -22 L104 -128" stroke="#ffe066" strokeWidth={5} fill="none" strokeLinejoin="round" />
        <path d="M-74 -18 Q0 4 74 -18 L70 -4 Q0 12 -70 -4 Z" fill="#fab005" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-108 -150 L-108 -130 Q0 -86 108 -130 L108 -150 Z" fill="#fab005" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {[-84, -44, 0, 44, 84].map((x) => <circle key={x} cx={x} cy={-112 - Math.abs(x) * 0.17} r={6} fill="#2f9e44" stroke={OUT} strokeWidth={2.5} />)}
        <ellipse cx={0} cy={-150} rx={108} ry={29} fill="#fab005" stroke={OUT} strokeWidth={5} />
        <ellipse cx={0} cy={-151 + wob * 0.4} rx={94} ry={22} fill="url(#drs)" stroke={OUT} strokeWidth={3} />
        <ellipse cx={0} cy={-150 + wob} rx={40} ry={9} fill="#5c3d1e" opacity={0.85} />
      </g>
      {ring >= 0 && [-1, 1].map((k) => [0, 1].map((i) => (
        <path key={`${k}${i}`} d={`M${k * (118 + i * 30 + ring * 46)} ${-206 - i * 14} Q${k * (146 + i * 34 + ring * 52)} -150 ${k * (118 + i * 30 + ring * 46)} ${-94 + i * 14}`}
          stroke="#ffffff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={(1 - ring) * 0.95} />
      )))}
    </g>
  );
};

// ---------- the secret: a tree whose branch taps the drum when the wind blows (origin = ground under the drum) ----------
export const DrumTree: React.FC<{ t: number; dt: number; wind?: boolean }> = ({ t, dt, wind }) => {
  const h = hitAmount(dt);
  const rot = 23 * (1 - h) + Math.sin(t / 15) * 1.5 * (1 - h);
  const sway = Math.sin(t / 18) * 5;
  const leaf = (x: number, y: number, r: number, c = "#51cf66") => <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill={c} stroke="#2b8a3e" strokeWidth={5} />;
  return (
    <g>
      <defs><linearGradient id="dtt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#a9713f" /><stop offset="1" stopColor="#6f4320" /></linearGradient></defs>
      <ellipse cx={300} cy={2} rx={110} ry={14} fill="rgba(0,0,0,0.15)" />
      <path d="M236 2 Q272 -40 266 -200 L262 -520 L350 -520 L344 -200 Q340 -40 378 2 Q340 -14 308 0 Q276 -14 236 2 Z" fill="url(#dtt)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M292 -120 q10 -50 2 -100 M318 -240 q-8 -50 2 -100" stroke="#5c3d1e" strokeWidth={5} fill="none" strokeLinecap="round" />
      <Drum dt={dt} />
      {/* the tapping branch */}
      <g transform={`rotate(${rot} 280 -400)`}>
        <path d="M296 -420 Q170 -390 96 -270 Q56 -210 16 -160 Q60 -186 112 -250 Q190 -350 296 -376 Z" fill="url(#dtt)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {[[176, -352, 24], [120, -300, -8], [84, -236, 30], [150, -284, 150], [206, -338, 160]].map(([x, y, a], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a - 100})`}>
            <path d="M0 0 Q26 -26 60 0 Q26 26 0 0 Z" fill={i % 2 ? "#69db7c" : "#40c057"} stroke="#2b8a3e" strokeWidth={4} strokeLinejoin="round" />
            <path d="M6 0 L46 0" stroke="#2b8a3e" strokeWidth={3} />
          </g>
        ))}
      </g>
      <g transform={`translate(${sway} 0)`}>
        {leaf(190, -560, 78, "#37b24d")}{leaf(420, -560, 84, "#37b24d")}{leaf(305, -540, 88, "#40c057")}{leaf(245, -640, 86)}{leaf(370, -645, 88)}
      </g>
      {wind && [0, 1, 2].map((i) => {
        const q = ((t * 1.4 + i * 34) % 100) / 100;
        return <path key={i} d={`M${420 - q * 620} ${-470 + i * 85} q-40 -22 -80 0 t-80 0 q-30 14 -34 -10 q2 -20 20 -14`} stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.9} />;
      })}
    </g>
  );
};

// ---------- sound from far away: arcs travelling left from the origin ----------
export const SoundWaves: React.FC<{ t: number; small?: boolean }> = ({ t, small }) => (
  <g>
    {[0, 1, 2].slice(0, small ? 2 : 3).map((i) => {
      const q = ((t * (small ? 0.9 : 1.6) + i * 33) % 100) / 100, r = (small ? 30 : 60) + q * (small ? 70 : 260);
      return <path key={i} d={`M${-r * 0.8} ${-r * 0.6} Q${-r * 1.25} 0 ${-r * 0.8} ${r * 0.6}`} stroke="#e8590c" strokeWidth={small ? 8 : 14} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
    })}
  </g>
);

// ---------- what Chandu imagines: a huge but silly, friendly-looking noisy monster ----------
export const NoiseBubble: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(0 ${Math.sin(t / 16) * 4})`}>
    <circle cx={-128} cy={138} r={13} fill="white" stroke={OUT} strokeWidth={4} /><circle cx={-104} cy={108} r={21} fill="white" stroke={OUT} strokeWidth={4} />
    <ellipse rx={176} ry={126} fill="white" stroke={OUT} strokeWidth={5} />
    <g transform={`translate(0 ${-Math.abs(Math.sin(t / 7)) * 8}) rotate(${Math.sin(t / 7) * 3})`}>
      <path d="M-84 92 Q-104 -50 -50 -66 L-58 -100 L-26 -76 Q0 -84 26 -76 L58 -100 L50 -66 Q104 -50 84 92 Q56 76 42 94 Q20 78 0 94 Q-20 78 -42 94 Q-56 76 -84 92 Z" fill="#9775fa" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {[[-28, 0], [28, 0]].map(([x], i) => <g key={i} transform={`translate(${x} -26)`}><circle r={20} fill="white" stroke={OUT} strokeWidth={4} /><circle cx={0} cy={3} r={9} fill="#1b1b1b" /><circle cx={4} cy={-2} r={3} fill="white" /></g>)}
      <path d="M-44 14 Q0 8 44 14 Q36 58 0 58 Q-36 58 -44 14 Z" fill="#5c2a7a" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-26 13 l8 14 l8 -15 M10 12 l8 15 l8 -14" fill="white" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
      <ellipse cx={0} cy={48} rx={18} ry={8} fill="#f783ac" />
    </g>
  </g>
);

// ---------- loud / soft badge for the Short ----------
export const VolumeBadge: React.FC<{ t: number; loud?: boolean }> = ({ t, loud }) => {
  const n = loud ? 5 : 1, c = loud ? "#f03e3e" : "#1c7ed6", k = 1 + Math.sin(t / (loud ? 3 : 12)) * (loud ? 0.05 : 0.02);
  return (
    <g transform={`scale(${k})`}>
      <rect x={-170} y={-95} width={340} height={190} rx={48} fill="white" stroke={OUT} strokeWidth={6} />
      <path d="M-134 -22 L-104 -22 L-66 -56 L-66 56 L-104 22 L-134 22 Z" fill={c} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2, 3, 4].map((i) => {
        const hh = 34 + i * 24;
        return <rect key={i} x={-38 + i * 36} y={62 - hh} width={25} height={hh} rx={8} fill={i < n ? c : "#e9ecef"} stroke={OUT} strokeWidth={4} />;
      })}
    </g>
  );
};
