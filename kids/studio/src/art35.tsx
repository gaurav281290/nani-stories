// Nani's Story Garden: thirty-fifth set (The Wind and the Sun). Original artwork.
// Same style as art2-34: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Man } from "./art7";

const OUT = "#3b2414";
const blink = (t: number, k: number) => ((t + k * 37) % 110 < 4 ? 0.12 : 1);

const Defs35: React.FC = () => (
  <defs>
    <radialGradient id="su35" cx="0.42" cy="0.36" r="0.75"><stop offset="0" stopColor="#fff3bf" /><stop offset="0.55" stopColor="#ffd43b" /><stop offset="1" stopColor="#fd7e14" /></radialGradient>
    <radialGradient id="sg35" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff3bf" stopOpacity={0.75} /><stop offset="1" stopColor="#ffd43b" stopOpacity={0} /></radialGradient>
    <linearGradient id="cl35" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f3ff" /><stop offset="1" stopColor="#91a7ff" /></linearGradient>
    <linearGradient id="wc35" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d0ebff" /></linearGradient>
    <linearGradient id="sh35" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e64980" /><stop offset="1" stopColor="#a61e4d" /></linearGradient>
  </defs>
);

// ---------- Suraj, the friendly sun. origin = centre, radius 170.
// actions: idle, talk, happy (bounces, smiling eyes), shine (big warm glow, long rays), proud, laugh, think
export const Suraj: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk: m0 }) => {
  const is = (...a: string[]) => a.includes(action);
  const shine = is("shine");
  const bob = Math.sin(t / 14) * 6 - (is("happy", "laugh") ? Math.abs(Math.sin(t / 6)) * 14 : 0);
  const rayLen = shine ? 120 + Math.sin(t / 4) * 22 : 78 + Math.sin(t / 10) * 6;
  const m = Math.max(m0, is("laugh") ? 0.5 + 0.3 * Math.sin(t / 2.2) : 0);
  const smileEyes = is("happy", "laugh", "shine");
  return (
    <g transform={`translate(0 ${bob})`}>
      <Defs35 />
      <circle r={shine ? 360 + Math.sin(t / 5) * 18 : 270} fill="url(#sg35)" />
      <g transform={`rotate(${t * (shine ? 0.9 : 0.35)})`}>
        {[...Array(14)].map((_, i) => (
          <path key={i} d={`M-20 -186 L0 ${-186 - rayLen} L20 -186 Z`} fill={i % 2 ? "#ffa94d" : "#ffd43b"} stroke={OUT} strokeWidth={5} strokeLinejoin="round" transform={`rotate(${i * (360 / 14)})`} />
        ))}
      </g>
      <circle r={170} fill="url(#su35)" stroke={OUT} strokeWidth={6} />
      {/* face */}
      {[-58, 58].map((x) => smileEyes
        ? <path key={x} d={`M${x - 24} -10 Q${x} -46 ${x + 24} -10`} stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
        : <g key={x} transform={`translate(${x} -22) scale(1 ${blink(t, 4)})`}><ellipse rx={22} ry={28} fill="white" stroke={OUT} strokeWidth={5} /><circle cx={is("think") ? 8 : 4} cy={is("think") ? -8 : 4} r={13} fill="#1b1b1b" /><circle cx={9} cy={-3} r={5} fill="white" /></g>)}
      <path d={is("think") ? "M-86 -70 Q-58 -60 -32 -66 M32 -76 Q58 -90 86 -76" : is("proud") ? "M-88 -62 Q-60 -86 -30 -72 M30 -72 Q60 -86 88 -62" : "M-86 -66 Q-58 -84 -32 -68 M32 -68 Q58 -84 86 -66"} stroke="#c2410c" strokeWidth={11} fill="none" strokeLinecap="round" />
      <circle cx={-100} cy={40} r={26} fill="#ff6b6b" opacity={0.45} /><circle cx={100} cy={40} r={26} fill="#ff6b6b" opacity={0.45} />
      {m > 0.05
        ? <ellipse cx={0} cy={62} rx={34} ry={10 + m * 22} fill="#9c2a12" stroke={OUT} strokeWidth={5} />
        : <path d={is("think") ? "M-30 66 Q0 58 30 66" : "M-52 50 Q0 104 52 50"} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// ---------- Pawan, the wind: a puffy blue-grey cloud with a face. origin = centre, ~460 wide.
// actions: idle, talk, blow (puffed cheeks, gusts streaming to +x), huff (very hard blow, shakes), tired, sad, proud, laugh
// flip the actor to blow towards -x.
export const Pawan: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk: m0 }) => {
  const is = (...a: string[]) => a.includes(action);
  const blow = is("blow", "huff"), huff = is("huff");
  const shake = huff ? Math.sin(t * 1.7) * 5 : 0;
  const bob = Math.sin(t / 12) * 8 + (is("tired", "sad") ? 10 : 0);
  const puff = blow ? 1.06 + Math.sin(t / 3) * 0.03 : 1;
  const m = Math.max(m0, is("laugh") ? 0.5 + 0.3 * Math.sin(t / 2.2) : 0);
  const gusts = blow ? (huff ? 6 : 4) : 0;
  return (
    <g transform={`translate(${shake} ${bob})`}>
      <Defs35 />
      {/* gusts */}
      {[...Array(gusts)].map((_, i) => {
        const q = ((t * (huff ? 2.6 : 1.8) + i * (100 / gusts)) % 100) / 100;
        const y = -60 + (i % 3) * 50 + (i > 2 ? 25 : 0);
        return <path key={i} d={`M0 0 Q70 -26 140 0 T280 -6 Q320 -30 300 -52 Q280 -62 272 -42`} transform={`translate(${240 + q * 760} ${y})`} stroke="#d0ebff" strokeWidth={13} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />;
      })}
      {blow && [...Array(huff ? 8 : 5)].map((_, i) => { const q = ((t * 1.4 + i * 19) % 100) / 100; return <circle key={`d${i}`} cx={250 + q * 900} cy={-30 + Math.sin(i * 2.3) * 70 + q * 30} r={8} fill="white" opacity={Math.sin(q * Math.PI)} />; })}
      <g transform={`scale(${puff})`}>
        <path d="M-200 80 Q-250 80 -250 30 Q-250 -20 -196 -26 Q-200 -100 -128 -110 Q-100 -170 -30 -160 Q20 -200 82 -160 Q150 -170 170 -100 Q240 -96 240 -30 Q262 30 220 70 Q200 96 160 90 Q0 110 -200 80 Z" fill="url(#cl35)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-180 -40 Q-150 -90 -100 -84 M10 -130 Q50 -150 90 -126" stroke="white" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.8} />
        {/* face, looks towards +x */}
        <g transform="translate(40 -10)">
          {[-50, 40].map((x) => is("laugh", "proud")
            ? <path key={x} d={`M${x - 20} -16 Q${x} -46 ${x + 20} -16`} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
            : is("tired")
            ? <path key={x} d={`M${x - 20} -22 Q${x} -8 ${x + 20} -22`} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
            : <g key={x} transform={`translate(${x} -24) scale(${blow ? 0.85 : 1} ${(blow ? 0.7 : 1) * blink(t, 7)})`}><ellipse rx={18} ry={24} fill="white" stroke={OUT} strokeWidth={4.5} /><circle cx={6} cy={is("sad") ? 8 : 2} r={11} fill="#1b1b1b" /><circle cx={10} cy={-4} r={4} fill="white" /></g>)}
          <path d={blow ? "M-76 -60 L-30 -48 M20 -48 L66 -60" : is("sad", "tired") ? "M-72 -48 Q-50 -60 -28 -54 M18 -54 Q40 -60 62 -48" : "M-72 -56 Q-50 -70 -28 -58 M18 -58 Q40 -70 62 -56"} stroke="#364fc7" strokeWidth={8} fill="none" strokeLinecap="round" />
          {blow
            ? <g>
                <circle cx={-80} cy={30} r={34} fill="#bac8ff" stroke={OUT} strokeWidth={4} /><circle cx={76} cy={30} r={34} fill="#bac8ff" stroke={OUT} strokeWidth={4} />
                <ellipse cx={4} cy={34} rx={20} ry={18} fill="#3b2a6b" stroke={OUT} strokeWidth={5} />
              </g>
            : <g>
                <circle cx={-80} cy={20} r={20} fill="#ff8787" opacity={0.4} /><circle cx={70} cy={20} r={20} fill="#ff8787" opacity={0.4} />
                {m > 0.05
                  ? <ellipse cx={-4} cy={32} rx={26} ry={8 + m * 16} fill="#3b2a6b" stroke={OUT} strokeWidth={4.5} />
                  : <path d={is("sad", "tired") ? "M-30 40 Q-4 24 22 40" : "M-34 24 Q-4 56 26 24"} stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />}
              </g>}
        </g>
      </g>
      {is("tired") && [0, 1].map((i) => { const q = ((t * 1.2 + i * 50) % 100) / 100; return <path key={`s${i}`} d="M0 0 Q12 -14 0 -28" transform={`translate(${-150 + i * 40} ${-170 - q * 60})`} stroke="white" strokeWidth={8} fill="none" strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
    </g>
  );
};

// ---------- the traveller (Man look "musafir") with his red shawl.
// shawl: "wrap" (over the shoulders), "flap" (one end streams to +x in the wind), "tight" (use action "sorry": hugs it shut, shivers),
// "hot" (wrap, sweat drops), "off" (no shawl on; folded over the left arm)
const bobOf = (t: number, action: string) => action === "run" ? -Math.abs(Math.sin(t / 2.4)) * 12 : action === "walk" ? -Math.abs(Math.sin(t / 4.5)) * 5
  : action === "laugh" ? Math.sin(t / 2.2) * 5 : action === "happy" || action === "dance" ? -Math.abs(Math.sin(t / 5)) * 14 : Math.sin(t / 14) * 2;

const ShawlBorder: React.FC<{ d: string }> = ({ d }) => <path d={d} stroke="#ffd43b" strokeWidth={6} fill="none" strokeDasharray="14 10" strokeLinecap="round" />;

export const Traveller: React.FC<{ t: number; action: string; talk: number; shawl?: string }> = ({ t, action, talk, shawl = "wrap" }) => {
  const tight = shawl === "tight";
  const jitter = tight ? Math.sin(t * 1.9) * 3 : 0;
  const bob = bobOf(t, action);
  const sw = Math.sin(t / (action === "run" ? 2.4 : 4.5)) * (action === "run" || action === "walk" ? 26 : 3);
  const flapW = Math.sin(t / 2.2) * 18, flapW2 = Math.cos(t / 2.6) * 22;
  return (
    <g transform={`translate(${jitter} 0)`}>
      <Defs35 />
      <Man t={t} action={action} talk={talk} look="musafir" />
      <g transform={`translate(0 ${bob})`}>
        {shawl === "off" && action !== "happy" && action !== "surprised" && (
          <g transform={`translate(${-74 + sw} -175)`}>
            <path d="M-26 -14 Q0 -24 26 -14 L22 70 Q0 80 -22 70 Z" fill="url(#sh35)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <ShawlBorder d="M-20 62 Q0 70 20 62" />
            <circle cx={0} cy={-8} r={17} fill="#d99a6c" stroke={OUT} strokeWidth={4} />
          </g>
        )}
        {shawl !== "off" && !tight && (
          <g>
            {shawl === "flap" && <g>
              <path d={`M50 -286 Q130 ${-300 + flapW} 220 ${-276 - flapW2} Q290 ${-262 + flapW} 330 ${-280 - flapW2 * 0.6} L326 ${-226 - flapW2 * 0.6} Q280 ${-212 + flapW} 214 ${-222 - flapW2} Q130 ${-246 + flapW} 60 -236 Z`} fill="url(#sh35)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              <path d={`M326 ${-280 - flapW2 * 0.6} L326 ${-226 - flapW2 * 0.6}`} stroke="#ffd43b" strokeWidth={6} strokeDasharray="10 8" />
            </g>}
            {/* over both shoulders, ends hanging in front */}
            <path d="M-70 -296 Q0 -312 70 -296 Q84 -270 76 -240 L54 -238 Q30 -262 0 -246 Q-30 -262 -54 -238 L-76 -240 Q-84 -270 -70 -296 Z" fill="url(#sh35)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-56 -252 Q-50 -200 -44 -148 L-14 -150 Q-20 -210 -18 -256 Z" fill="url(#sh35)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {shawl !== "flap" && <path d="M56 -252 Q50 -200 44 -148 L14 -150 Q20 -210 18 -256 Z" fill="url(#sh35)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
            <ShawlBorder d="M-42 -156 L-16 -158" />
            {shawl !== "flap" && <ShawlBorder d="M42 -156 L16 -158" />}
          </g>
        )}
        {tight && (
          <g>
            <path d="M-84 -300 Q0 -320 84 -300 Q104 -230 92 -146 Q0 -128 -92 -146 Q-104 -230 -84 -300 Z" fill="url(#sh35)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-6 -296 Q-14 -220 4 -140" stroke="#a61e4d" strokeWidth={5} fill="none" />
            <ShawlBorder d="M-88 -150 Q0 -134 88 -150" />
            <circle cx={-10} cy={-236} r={17} fill="#d99a6c" stroke={OUT} strokeWidth={4} /><circle cx={16} cy={-228} r={17} fill="#d99a6c" stroke={OUT} strokeWidth={4} />
            {[0, 1].map((i) => <path key={i} d={`M${i ? 120 : -120} -330 l${i ? 14 : -14} -8 M${i ? 124 : -124} -300 l${i ? 16 : -16} 0`} stroke="#74c0fc" strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t / 2 + i)} />)}
          </g>
        )}
        {(shawl === "hot") && [0, 1, 2].map((i) => {
          const q = ((t * 1.1 + i * 33) % 100) / 100;
          return <path key={`sw${i}`} d="M0 -16 Q10 0 0 8 Q-10 0 0 -16 Z" transform={`translate(${[-60, 70, 40][i]} ${-380 + q * 60})`} fill="#74c0fc" stroke={OUT} strokeWidth={3} opacity={Math.sin(q * Math.PI)} />;
        })}
      </g>
    </g>
  );
};

// ---------- the shawl folded on the ground (origin = bottom centre, ~170 wide)
export const FoldedShawl: React.FC = () => (
  <g>
    <Defs35 />
    <ellipse cx={0} cy={2} rx={96} ry={10} fill="rgba(0,0,0,0.15)" />
    <path d="M-84 0 Q-90 -26 -78 -44 L78 -44 Q90 -26 84 0 Z" fill="url(#sh35)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-78 -44 Q0 -62 78 -44 Q60 -30 0 -32 Q-60 -30 -78 -44 Z" fill="#f06595" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <ShawlBorder d="M-80 -12 L80 -12" />
  </g>
);

// ---------- clouds for the counting Short: n little white clouds in two rows of three (origin = centre).
// the newest one pops in with `pop` (0..1)
const SmallCloud: React.FC<{ t: number; seed: number }> = ({ t, seed }) => (
  <g transform={`translate(0 ${Math.sin(t / 13 + seed) * 6})`}>
    <path d="M-90 40 Q-120 40 -118 12 Q-116 -14 -88 -14 Q-84 -56 -40 -58 Q-14 -90 26 -70 Q70 -82 80 -40 Q118 -36 118 4 Q118 40 84 40 Z" fill="url(#wc35)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <g transform={`scale(1 ${blink(t, seed + 2)})`}><circle cx={-22} cy={-6} r={8} fill="#1b1b1b" /><circle cx={22} cy={-6} r={8} fill="#1b1b1b" /></g>
    <path d="M-14 12 Q0 24 14 12" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
    <circle cx={-44} cy={10} r={9} fill="#ff8787" opacity={0.4} /><circle cx={44} cy={10} r={9} fill="#ff8787" opacity={0.4} />
  </g>
);
export const CloudRow: React.FC<{ t: number; n: number; pop?: number }> = ({ t, n, pop = 1 }) => (
  <g>
    <Defs35 />
    {[...Array(Math.min(n, 6))].map((_, i) => {
      const x = ((i % 2) - 0.5) * 300, y = Math.floor(i / 2) * 200 - 200;
      const k = i === n - 1 ? Math.max(0, pop) : 1;
      return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><SmallCloud t={t} seed={i} /></g>;
    })}
  </g>
);
