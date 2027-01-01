// Nani's Story Garden: seventh character set (The Brahmin and the Three Tricksters). Original artwork.
// Same style as art2-6: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);
type P = [number, number];

// ---------- goat head (origin = back of the jaw, faces right) ----------
const GoatHead: React.FC<{ t: number; m: number; mood?: string }> = ({ t, m, mood }) => (
  <g>
    <path d="M-8 -34 Q-22 -70 -50 -74 Q-34 -54 -26 -26 Z" fill="#c9a77c" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M8 -36 Q2 -76 -22 -90 Q-12 -62 -10 -32 Z" fill="#d9bb92" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    {/* beard */}
    <path d={`M24 ${24 + m * 14} Q30 ${56 + m * 14} 18 ${64 + m * 14} Q6 46 8 22 Z`} fill="#e9ecef" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
    {m > 0.05 && <path d={`M14 14 L58 16 Q54 ${22 + m * 20} 30 ${26 + m * 16} Q12 ${24 + m * 8} 8 14 Z`} fill="#7a2626" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />}
    <path d="M-28 -16 Q-22 -42 10 -38 Q36 -32 62 -6 Q74 10 60 18 Q36 26 4 24 Q-28 18 -28 -16 Z" fill="url(#gt7)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M44 -20 Q74 -2 70 10 Q62 20 46 18 Q40 0 44 -20 Z" fill="#ffe3d3" opacity={0.8} />
    <path d="M62 2 q4 2 4 6" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
    {m <= 0.05 && <path d={mood === "sad" ? "M42 18 Q50 10 60 14" : "M40 12 Q50 20 62 12"} stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />}
    {/* ear */}
    <path d={`M-14 -18 Q-54 ${-22 + Math.sin(t / 9) * 5} -64 ${6 + Math.sin(t / 9) * 8} Q-36 14 -12 -2 Z`} fill="#f1d9bd" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <g transform={`translate(18 -12) scale(1 ${blink(t, 5)})`}>
      <ellipse rx={9} ry={11} fill="white" stroke={OUT} strokeWidth={2.5} />
      <circle cx={2} cy={mood === "sad" ? 3 : 1} r={6} fill="#1b1b1b" /><circle cx={4} cy={-2} r={2.2} fill="white" />
    </g>
    <path d={mood === "sad" ? "M6 -26 L24 -32" : "M8 -30 Q18 -36 28 -28"} stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />
    <circle cx={10} cy={10} r={8} fill="#f08c8c" opacity={0.45} />
  </g>
);
const GoatDefs: React.FC = () => (
  <defs>
    <radialGradient id="gt7" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#d8cfc4" /></radialGradient>
  </defs>
);

export const legs = (action: string, t: number) => action === "run" ? Math.sin(t / 2.2) * 30 : action === "walk" ? Math.sin(t / 4) * 16 : 0;
export const Legs: React.FC<{ s: number; fill: string; hoof: string; h: number }> = ({ s, fill, hoof, h }) => (
  <>
    {([[-50, s], [-30, -s], [34, -s], [54, s]] as P[]).map(([x, r], i) => (
      <g key={i} transform={`rotate(${r} ${x} ${-h - 10})`}>
        <rect x={x - 9} y={-h - 12} width={18} height={h + 10} rx={8} fill={fill} stroke={OUT} strokeWidth={4} />
        <path d={`M${x - 10} -12 h22 v10 h-22 Z`} fill={hoof} stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
      </g>
    ))}
  </>
);

// ---------- Chunmun the goat (side view, ~210 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk run happy sad bleat (head up, mouth opens by itself) wave=happy
export const Goat: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const happy = action === "happy" || action === "wave";
  const bleat = action === "bleat";
  const bob = happy ? -Math.abs(Math.sin(t / 5)) * 16 : action === "run" ? -Math.abs(Math.sin(t / 2.2)) * 10 : Math.sin(t / 13) * 2;
  const m = bleat ? Math.max(talk, 0.25 + 0.3 * Math.abs(Math.sin(t / 5))) : talk;
  return (
    <g>
      <GoatDefs />
      <ellipse cx={4} cy={2} rx={88} ry={10} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(0 ${bob})`}>
        <path d={`M-78 -104 Q-100 ${-128 + Math.sin(t / 4) * 8} -94 -148 Q-72 -140 -60 -118 Z`} fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <Legs s={legs(action, t)} fill="#ece4da" hoof="#5c3d1e" h={58} />
        <ellipse cx={0} cy={-92} rx={86} ry={44} fill="url(#gt7)" stroke={OUT} strokeWidth={4} />
        <path d="M-50 -122 Q-20 -138 10 -120 Q0 -92 -30 -96 Q-52 -102 -50 -122 Z" fill="#c9a77c" opacity={0.7} />
        <path d="M46 -110 L70 -150 L100 -128 L80 -78 Z" fill="#eee7de" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <g transform={`translate(82 -152) rotate(${bleat ? -16 : action === "sad" ? 14 : Math.sin(t / 18) * 4})`}><GoatHead t={t} m={m} mood={action} /></g>
        {/* collar with a bell */}
        <path d="M56 -122 Q76 -104 96 -112" stroke="#e03131" strokeWidth={9} fill="none" strokeLinecap="round" />
        <circle cx={80} cy={-98} r={10} fill="#ffd43b" stroke={OUT} strokeWidth={3} /><circle cx={80} cy={-94} r={2.5} fill={OUT} />
      </g>
    </g>
  );
};

// ---------- a friendly dog (same size as the goat) ----------
export const DogHead: React.FC<{ t: number; m: number; mood?: string }> = ({ t, m, mood }) => (
  <g>
    {m > 0.05 && <path d={`M16 14 L62 12 Q56 ${22 + m * 22} 32 ${26 + m * 16} Z`} fill="#7a2626" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />}
    <path d="M-38 -10 Q-34 -50 4 -48 Q34 -46 40 -18 Q72 -16 74 2 Q70 20 42 20 Q10 34 -18 24 Q-40 14 -38 -10 Z" fill="url(#dg7)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={50} cy={4} rx={22} ry={14} fill="#fff4e6" opacity={0.85} />
    <ellipse cx={70} cy={-7} rx={10} ry={8} fill="#2b1a0e" /><circle cx={67} cy={-10} r={2.5} fill="white" />
    {mood === "happy" && m <= 0.05 && <path d="M40 17 Q38 44 50 44 Q62 42 58 15 Z" fill="#ff8787" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />}
    {m <= 0.05 && <path d={mood === "sad" ? "M38 19 Q50 8 62 17" : "M36 14 Q50 24 64 12"} stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />}
    <path d={`M-18 -42 Q-60 ${-40 + Math.sin(t / 8) * 4} -56 12 Q-30 18 -16 -14 Z`} fill="#8a5a2b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    {mood === "sleep" ? <path d="M7 -18 Q18 -7 29 -18" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" /> : <g transform={`translate(18 -18) scale(1 ${blink(t, 11)})`}>
      <ellipse rx={9} ry={11} fill="white" stroke={OUT} strokeWidth={2.5} /><circle cx={2} cy={mood === "sad" ? 4 : 1} r={6} fill="#1b1b1b" /><circle cx={4} cy={-2} r={2.2} fill="white" />
    </g>}
    {mood === "sad" && <path d="M24 -4 q-8 14 0 20 q8 -6 0 -20" fill="#74c0fc" stroke={OUT} strokeWidth={2.5} />}
    <path d={mood === "sad" ? "M4 -29 L23 -40" : "M6 -36 Q18 -42 28 -34"} stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />
  </g>
);
export const DogDefs: React.FC = () => (
  <defs><radialGradient id="dg7" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#f4c78a" /><stop offset="1" stopColor="#c98a45" /></radialGradient></defs>
);
// bone: carries a bone in the mouth (The Greedy Dog). collar: collar colour. The head shows sad / happy moods.
export const Dog: React.FC<{ t: number; action: string; talk: number; bone?: boolean; collar?: string; held?: React.ReactNode }> = ({ t, action, talk, bone, collar, held }) => {
  const happy = action === "happy";
  const bob = happy ? -Math.abs(Math.sin(t / 5)) * 14 : Math.sin(t / 13) * 2;
  return (
    <g>
      <DogDefs />
      <ellipse cx={4} cy={2} rx={84} ry={10} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(0 ${bob})`}>
        <g transform={`rotate(${Math.sin(t / 2.5) * 18} -76 -98)`}>
          <path d="M-70 -98 Q-116 -110 -112 -152" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" />
          <path d="M-70 -98 Q-116 -110 -112 -152" stroke="#d99a55" strokeWidth={14} fill="none" strokeLinecap="round" />
        </g>
        <Legs s={legs(action, t)} fill="#e0a760" hoof="#fff4e6" h={54} />
        <ellipse cx={0} cy={-86} rx={82} ry={40} fill="url(#dg7)" stroke={OUT} strokeWidth={4} />
        <path d="M40 -106 L58 -140 L96 -120 L74 -74 Z" fill="#e8b26d" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <g transform={`translate(72 -146) rotate(${action === "sad" ? 10 : Math.sin(t / 16) * 5})`}><DogHead t={t} m={bone ? Math.min(talk, 0.25) : talk} mood={bone ? undefined : action} />{bone && <g transform="translate(46 18) rotate(-6) scale(0.48)">{held}</g>}</g>
        <path d="M46 -112 Q66 -94 88 -104" stroke={collar || "#1c7ed6"} strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

// ---------- a person, 3/4 view (~400 tall at scale 1, origin = feet, faces right) ----------
type Look = { skin: string; kurta: string; kurtaDark: string; dhoti: string; belly: number; head: "shikha" | "turban" | "cap" | "band" | "hair"; headCol: string; headDark?: string; tash: "curl" | "thin" | "beard" | "grey" | "none" | "white" };
const LOOKS: Record<string, Look> = {
  pandit: { skin: "#d99a6c", kurta: "#fff9db", kurtaDark: "#f1dfa5", dhoti: "#ffffff", belly: 20, head: "shikha", headCol: "#f08c00", tash: "grey" },
  a: { skin: "#c98555", kurta: "#74b816", kurtaDark: "#4c7d0c", dhoti: "#e9d8a6", belly: 0, head: "turban", headCol: "#ae3ec9", tash: "curl" },
  b: { skin: "#d99a6c", kurta: "#4dabf7", kurtaDark: "#1971c2", dhoti: "#dee2e6", belly: 28, head: "cap", headCol: "#f59f00", tash: "thin" },
  c: { skin: "#b87445", kurta: "#ff922b", kurtaDark: "#d9480f", dhoti: "#c5b8e8", belly: -8, head: "band", headCol: "#2f9e44", tash: "beard" },
  // The Mice That Ate Iron: Deenu the honest fruit seller, Seth Dhaniram
  deenu: { skin: "#c98555", kurta: "#38d9a9", kurtaDark: "#0c8599", dhoti: "#fff9db", belly: -4, head: "turban", headCol: "#f03e3e", headDark: "#a51111", tash: "thin" },
  // The Crows and the Snake: the palace guards (carry a wooden staff)
  guard: { skin: "#c98555", kurta: "#f03e3e", kurtaDark: "#a51111", dhoti: "#fff9db", belly: 6, head: "turban", headCol: "#fab005", headDark: "#e8590c", tash: "curl" },
  guard2: { skin: "#b87445", kurta: "#4263eb", kurtaDark: "#1c3fa8", dhoti: "#fff9db", belly: 20, head: "turban", headCol: "#ff922b", headDark: "#d9480f", tash: "thin" },
  // The Banyan Deer: the king (golden turban with a jewel and a feather)
  raja: { skin: "#d99a6c", kurta: "#845ef7", kurtaDark: "#5f3dc4", dhoti: "#fff9db", belly: 14, head: "turban", headCol: "#fcc419", headDark: "#e8590c", tash: "curl" },
  // The Singing Donkey: the cucumber farmer
  farmer: { skin: "#b87445", kurta: "#ffd43b", kurtaDark: "#f08c00", dhoti: "#fff9db", belly: 8, head: "turban", headCol: "#2f9e44", headDark: "#1b5e2b", tash: "curl" },
  // The Monkey and the Wedge: Bansi the carpenter (hammer with "thump", saw with "saw")
  carpenter: { skin: "#c98555", kurta: "#ff8787", kurtaDark: "#c92a2a", dhoti: "#fff9db", belly: 4, head: "turban", headCol: "#4263eb", headDark: "#1c3fa8", tash: "curl" },
  // The Lion Who Was Brought to Life: three clever friends and wise Sonu (young, no moustache)
  akku: { skin: "#d99a6c", kurta: "#ff922b", kurtaDark: "#d9480f", dhoti: "#fff9db", belly: 0, head: "cap", headCol: "#f03e3e", tash: "none" },
  bakku: { skin: "#c98555", kurta: "#da77f2", kurtaDark: "#9c36b5", dhoti: "#fff9db", belly: 22, head: "turban", headCol: "#fab005", headDark: "#e8590c", tash: "none" },
  tikku: { skin: "#d99a6c", kurta: "#4dabf7", kurtaDark: "#1971c2", dhoti: "#fff9db", belly: -8, head: "band", headCol: "#e64980", tash: "none" },
  sonu: { skin: "#b87445", kurta: "#51cf66", kurtaDark: "#2b8a3e", dhoti: "#fff9db", belly: 0, head: "hair", headCol: "#2b1a0e", tash: "none" },
  // The Hare in the Moon: the old traveller (white beard, walking stick)
  baba: { skin: "#d99a6c", kurta: "#a9826a", kurtaDark: "#7a5a46", dhoti: "#e9d8c4", belly: -2, head: "turban", headCol: "#f1f3f5", headDark: "#adb5bd", tash: "white" },
  // The Elephant and the Dog: the wise minister
  mantri: { skin: "#c98555", kurta: "#20c997", kurtaDark: "#087f5b", dhoti: "#fff9db", belly: 4, head: "turban", headCol: "#e64980", headDark: "#a61e4d", tash: "white" },
  // The Bull Who Won the Bet: Ramu, Nandi's owner
  ramu: { skin: "#c98555", kurta: "#4dabf7", kurtaDark: "#1864ab", dhoti: "#fff9db", belly: -2, head: "turban", headCol: "#ff922b", headDark: "#d9480f", tash: "thin" },
  // The Sparrow and the Crow: Kallu the potter (kumhar), clay-brown kurta, white turban
  kumhar: { skin: "#b87445", kurta: "#e8a06a", kurtaDark: "#b5652f", dhoti: "#fff9db", belly: 12, head: "turban", headCol: "#f8f9fa", headDark: "#ced4da", tash: "curl" },
  // The Boy Who Cried Wolf: Gopal the young shepherd (orange headband, shepherd's crook)
  gopal: { skin: "#c98555", kurta: "#fcc419", kurtaDark: "#e67700", dhoti: "#fff9db", belly: -10, head: "band", headCol: "#ff6b6b", tash: "none" },
  // The Wind and the Sun: the traveller (pale blue kurta, teal turban; the red shawl is drawn by art35 Traveller)
  musafir: { skin: "#c98555", kurta: "#e7f5ff", kurtaDark: "#91a7ff", dhoti: "#fff9db", belly: -4, head: "turban", headCol: "#20c997", headDark: "#087f5b", tash: "thin" },
  seth: { skin: "#d99a6c", kurta: "#e599f7", kurtaDark: "#9c36b5", dhoti: "#ffffff", belly: 34, head: "cap", headCol: "#fab005", tash: "curl" },
};

const Limb: React.FC<{ a: P; b: P; c: P; col: string; skin: string }> = ({ a, b, c, col, skin }) => {
  const d = `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`;
  return (
    <g>
      <path d={d} stroke={OUT} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d={d} stroke={col} strokeWidth={28} fill="none" strokeLinecap="round" />
      <circle cx={c[0]} cy={c[1]} r={17} fill={skin} stroke={OUT} strokeWidth={4} />
    </g>
  );
};

// actions: idle walk run think happy laugh surprised point sneak sorry hug. goat: carries Chunmun on the shoulders.
export const Man: React.FC<{ t: number; action: string; talk: number; look: string; goat?: boolean }> = ({ t, action, talk, look, goat }) => {
  const L = LOOKS[look] || LOOKS.pandit;
  const is = (...a: string[]) => a.includes(action);
  const step = is("run") ? Math.sin(t / 2.4) * 28 : is("walk") ? Math.sin(t / 4.5) * 15 : is("dangle", "danglepoint") ? Math.sin(t / 12) * 8 : 0;
  const rest = is("lie", "sleep", "kick"); // lying on the cot (art17)
  const bob = rest ? 0 : is("run") ? -Math.abs(Math.sin(t / 2.4)) * 12 : is("walk") ? -Math.abs(Math.sin(t / 4.5)) * 5 : is("laugh") ? Math.sin(t / 2.2) * 5 : is("happy", "dance") ? -Math.abs(Math.sin(t / 5)) * 14 : Math.sin(t / 14) * 2;
  const m = Math.max(talk, is("laugh") ? 0.5 + 0.3 * Math.sin(t / 2.2) : is("surprised") ? 0.7 : 0);
  const w = 64 + L.belly;
  const sl: P = [-56, -270], sr: P = [56, -270];
  const sw = Math.sin(t / (is("run") ? 2.4 : 4.5)) * (is("run", "walk") ? 26 : 3);
  let hl: P = [-74 + sw, -165], hr: P = [74 - sw, -165], el: P = [-92, -220], er: P = [92, -220];
  if (goat) { hl = [-58, -226]; hr = [58, -226]; el = [-104, -216]; er = [104, -216]; }
  else if (is("thump")) { hr = [104, -206 - Math.abs(Math.sin(t / 5)) * 34]; er = [116, -240]; }
  else if (is("saw")) { hr = [128 + Math.sin(t / 4) * 24, -196]; er = [104, -250]; }
  else if (is("magic")) { hr = [140 + Math.sin(t / 5) * 10, -322 + Math.cos(t / 5) * 10]; er = [112, -268]; }
  else if (is("read")) { hl = [-34, -206]; hr = [42, -206]; el = [-104, -196]; er = [106, -196]; }
  else if (is("reach")) { hr = [128, -120]; er = [120, -220]; }
  else if (is("point")) { hr = [168 + Math.sin(t / 5) * 5, -290]; er = [110, -268]; }
  else if (is("happy", "dance")) { hl = [-116, -388 + sw]; hr = [116, -388 - sw]; el = [-120, -300]; er = [120, -300]; }
  else if (is("surprised")) { hl = [-112, -330 + Math.sin(t / 3) * 6]; hr = [112, -330 - Math.sin(t / 3) * 6]; el = [-120, -250]; er = [120, -250]; }
  else if (is("think")) { hr = [34, -286]; er = [118, -214]; }
  else if (is("laugh")) { hl = [-20, -190]; hr = [30, -186]; el = [-112, -200]; er = [112, -200]; }
  else if (is("sneak")) { hr = [58, -300]; er = [112, -240]; }
  else if (is("sorry")) { hl = [-6, -236]; hr = [12, -236]; el = [-100, -190]; er = [100, -190]; }
  else if (is("hug")) { hl = [60, -150]; hr = [130, -160]; el = [-50, -150]; er = [110, -220]; }
  const tilt = rest ? 0 : is("think") ? -8 : is("sorry") ? 12 : is("laugh") ? -10 + Math.sin(t / 2.2) * 4 : is("sneak") ? 8 : Math.sin(t / 20) * 3;
  const worry = is("think", "surprised", "sorry");
  const id = `mn7${look}`;
  return (
    <g>
      <GoatDefs />
      <defs>
        <radialGradient id={`${id}s`} cx="0.45" cy="0.35" r="0.8"><stop offset="0" stopColor="#f0bd92" /><stop offset="1" stopColor={L.skin} /></radialGradient>
        <linearGradient id={`${id}k`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={L.kurta} /><stop offset="1" stopColor={L.kurtaDark} /></linearGradient>
      </defs>
      {!rest && <ellipse cx={0} cy={2} rx={92} ry={12} fill="rgba(0,0,0,0.15)" />}
      <g transform={`translate(0 ${bob})`}>
        {/* legs in a loose dhoti, sandals */}
        {([[-28, step], [28, is("kick") ? -58 - Math.sin(t / 4) * 5 : is("dance") ? -46 * Math.max(0, Math.sin(t / 5)) : -step]] as P[]).map(([x, s], i) => (
          <g key={i} transform={`rotate(${s} ${x} -150)`}>
            <rect x={x - 10} y={-60} width={20} height={54} rx={8} fill={L.skin} stroke={OUT} strokeWidth={4} />
            <path d={`M${x - 28} -160 L${x + 28} -160 L${x + 20} -42 Q${x} -32 ${x - 20} -42 Z`} fill={L.dhoti} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M${x - 4} -130 L${x} -50`} stroke="rgba(60,40,20,0.2)" strokeWidth={4} />
            <path d={`M${x - 16} 0 Q${x - 16} -18 ${x + 6} -18 Q${x + 36} -14 ${x + 36} 0 Z`} fill="#7a4a21" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ))}
        {/* goat's body lies behind the neck */}
        {goat && (
          <g>
            <path d="M-128 -306 Q-158 -318 -156 -344 Q-132 -340 -116 -322 Z" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={0} cy={-300} rx={134} ry={40} fill="url(#gt7)" stroke={OUT} strokeWidth={4} />
            <path d="M-100 -322 Q-74 -338 -54 -322 Q-64 -300 -84 -302 Q-100 -306 -100 -322 Z" fill="#c9a77c" opacity={0.7} />
          </g>
        )}
        {/* torso */}
        <path d={`M-54 -290 Q0 -304 54 -290 Q${w + 6} -240 ${w + 4} -190 L${w} -138 Q0 -122 ${-w} -138 L${-w - 4} -190 Q${-w - 6} -240 -54 -290 Z`} fill={`url(#${id}k)`} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        {look === "pandit" ? (
          <g>
            {/* saffron shawl */}
            <path d={`M-52 -290 Q-10 -230 ${w - 4} -160 L${w} -138 L${w - 34} -132 Q-30 -200 -60 -262 Z`} fill="#ff922b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d={`M-48 -272 Q-10 -210 ${w - 14} -146`} stroke="#ffd43b" strokeWidth={5} fill="none" />
          </g>
        ) : (
          <g>
            <path d="M0 -296 L0 -220" stroke={L.kurtaDark} strokeWidth={5} />
            {[-280, -256, -232].map((y) => <circle key={y} cx={0} cy={y} r={4.5} fill="#fff3bf" stroke={OUT} strokeWidth={2} />)}
            <path d={`M${-w} -158 Q0 -142 ${w} -158`} stroke={L.headCol} strokeWidth={14} fill="none" />
          </g>
        )}
        {look === "raja" && <g>{[-34, -18, 0, 18, 34].map((x) => <circle key={x} cx={x} cy={-262 + (34 - Math.abs(x)) * 0.8} r={10} fill="#ffd43b" stroke={OUT} strokeWidth={3} />)}</g>}
        {/* goat's legs hang down in front and are held by the hands */}
        {goat && ([[-84, -54], [84, 54]] as P[]).map(([x, hx], i) => (
          <g key={i}>
            <path d={`M${x} -296 L${hx + (i ? 8 : -8)} -208`} stroke={OUT} strokeWidth={24} strokeLinecap="round" />
            <path d={`M${x} -296 L${hx + (i ? 8 : -8)} -208`} stroke="#f3ede5" strokeWidth={16} strokeLinecap="round" />
            <circle cx={hx + (i ? 8 : -8)} cy={-203} r={9} fill="#5c3d1e" stroke={OUT} strokeWidth={3} />
          </g>
        ))}
        {look.startsWith("guard") && !is("point") && <g strokeLinecap="round">
          <path d={`M${hr[0]} ${hr[1] - 190} L${hr[0]} ${hr[1] + 168}`} stroke={OUT} strokeWidth={20} /><path d={`M${hr[0]} ${hr[1] - 190} L${hr[0]} ${hr[1] + 168}`} stroke="#c98f4e" strokeWidth={12} />
        </g>}
        {look === "baba" && !is("happy", "hug", "sorry") && <g strokeLinecap="round"><path d={`M${hl[0]} ${hl[1] - 90} L${hl[0]} 0`} stroke={OUT} strokeWidth={18} /><path d={`M${hl[0]} ${hl[1] - 90} L${hl[0]} 0`} stroke="#8a5a2b" strokeWidth={10} /></g>}
        {look === "gopal" && !is("happy", "dance", "surprised", "point", "hug", "sorry", "laugh", "think", "sneak") && <g strokeLinecap="round" fill="none">
          <path d={`M${hr[0]} ${hr[1] + 160} L${hr[0]} ${hr[1] - 150} Q${hr[0]} ${hr[1] - 196} ${hr[0] + 36} ${hr[1] - 190} Q${hr[0] + 60} ${hr[1] - 176} ${hr[0] + 48} ${hr[1] - 150}`} stroke={OUT} strokeWidth={18} />
          <path d={`M${hr[0]} ${hr[1] + 160} L${hr[0]} ${hr[1] - 150} Q${hr[0]} ${hr[1] - 196} ${hr[0] + 36} ${hr[1] - 190} Q${hr[0] + 60} ${hr[1] - 176} ${hr[0] + 48} ${hr[1] - 150}`} stroke="#a0692f" strokeWidth={10} />
        </g>}
        {look === "carpenter" && is("thump") && <g transform={`translate(${hr[0]} ${hr[1]}) rotate(${66 - Math.abs(Math.sin(t / 5)) * 50})`}>
          <rect x={-9} y={-108} width={18} height={128} rx={8} fill="#c98f4e" stroke={OUT} strokeWidth={4} /><rect x={-40} y={-136} width={80} height={42} rx={9} fill="#868e96" stroke={OUT} strokeWidth={5} />
        </g>}
        {look === "carpenter" && is("saw") && <g transform={`translate(${hr[0]} ${hr[1]}) rotate(14)`}>
          <path d="M10 -24 L190 -10 L190 8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 l-12 8 l-12 -8 L10 18 Z" fill="#dee2e6" stroke={OUT} strokeWidth={4} strokeLinejoin="round" /><rect x={-24} y={-32} width={48} height={58} rx={14} fill="#8a5a2b" stroke={OUT} strokeWidth={5} />
        </g>}
        {is("magic") && <g transform={`translate(${hr[0]} ${hr[1]}) rotate(38)`}>
          <path d="M0 14 V-96" stroke={OUT} strokeWidth={15} strokeLinecap="round" /><path d="M0 14 V-96" stroke="#845ef7" strokeWidth={8} strokeLinecap="round" />
          <path d="M0 -136 L10 -110 L38 -108 L16 -90 L24 -64 L0 -79 L-24 -64 L-16 -90 L-38 -108 L-10 -110 Z" fill="#ffd43b" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>}
        {is("read") && <g transform="translate(4 -214)">
          <path d="M0 -44 Q-40 -64 -84 -48 V34 Q-40 18 0 38 Q40 18 84 34 V-48 Q40 -64 0 -44 Z" fill={L.headCol} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d="M0 -44 V38" stroke={OUT} strokeWidth={5} /><path d="M42 -34 l7 14 15 2 -11 10 3 15 -14 -7 -14 7 3 -15 -11 -10 15 -2 Z M-42 -34 l7 14 15 2 -11 10 3 15 -14 -7 -14 7 3 -15 -11 -10 15 -2 Z" fill="#fff3bf" />
        </g>}
        {!is("think", "sneak", "point") && <Limb a={sr} b={er} c={hr} col={L.kurta} skin={L.skin} />}
        <Limb a={sl} b={el} c={hl} col={L.kurta} skin={L.skin} />
        {/* head */}
        <g transform={`translate(4 -340) rotate(${tilt})`}>
          {L.head === "shikha" && <path d={`M-30 -38 Q-66 -64 ${-70 + Math.sin(t / 7) * 5} -26`} stroke="#6b6b6b" strokeWidth={12} fill="none" strokeLinecap="round" />}
          <circle cx={-48} cy={4} r={12} fill={L.skin} stroke={OUT} strokeWidth={4} />
          <circle r={52} fill={`url(#${id}s)`} stroke={OUT} strokeWidth={4} />
          {L.head === "shikha" && <g>
            <path d="M-51 -8 Q-54 -50 -8 -52 Q-34 -38 -38 -6 Z" fill="#8a8a8a" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
            {/* tilak */}
            <path d="M14 -42 L14 -22" stroke="#e03131" strokeWidth={6} strokeLinecap="round" />
            <path d="M0 -40 Q2 -20 14 -18 Q26 -20 28 -40" stroke="#ffd43b" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>}
          {L.head === "turban" && <g>
            <path d="M-56 -14 Q-66 -80 0 -86 Q66 -82 56 -16 Q0 -38 -56 -14 Z" fill={L.headCol} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-54 -32 Q0 -62 54 -34 M-44 -60 Q4 -80 46 -58" stroke={L.headDark || "#862e9c"} strokeWidth={5} fill="none" />
            <path d="M-52 -20 Q-84 -8 -76 26 Q-60 20 -46 -10 Z" fill={L.headCol} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>}
          {look === "raja" && <g>
            <path d="M20 -72 Q8 -118 34 -142 Q60 -116 36 -70 Z" fill="#4dabf7" stroke={OUT} strokeWidth={4} strokeLinejoin="round" /><circle cx={34} cy={-112} r={9} fill="#12b886" stroke={OUT} strokeWidth={3} />
            <path d="M12 -56 L28 -80 L44 -56 L28 -38 Z" fill="#f03e3e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>}
          {L.head === "hair" && <path d="M-54 4 Q-68 -60 -22 -66 Q8 -84 34 -62 Q62 -50 52 -14 Q40 -34 16 -34 Q-12 -22 -36 -24 Q-44 -12 -54 4 Z" fill={L.headCol} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
          {L.head === "cap" && <path d="M-52 -18 L-38 -66 Q4 -80 44 -64 L54 -20 Q0 -40 -52 -18 Z" fill={L.headCol} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />}
          {L.head === "band" && <g>
            <path d="M-52 -8 Q-62 -62 -20 -62 Q0 -80 22 -62 Q58 -60 52 -14 Q0 -44 -52 -8 Z" fill="#2b1a0e" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-52 -18 Q0 -48 53 -20" stroke={OUT} strokeWidth={18} fill="none" /><path d="M-52 -18 Q0 -48 53 -20" stroke={L.headCol} strokeWidth={11} fill="none" />
          </g>}
          {/* eyes */}
          {is("laugh", "sleep", "kick") && [-8, 28].map((x, i) => <path key={`l${i}`} d={is("laugh") ? `M${x - 11} 2 Q${x} -16 ${x + 11} 2` : `M${x - 11} -6 Q${x} 10 ${x + 11} -6`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />)}
          {!is("laugh", "sleep", "kick") && [-8, 28].map((x, i) => (
            <g key={i} transform={`translate(${x} -4) scale(${is("surprised") ? 1.25 : 1} ${(is("surprised") ? 1.25 : 1) * blink(t, 9 + look.length)})`}>
              <ellipse rx={10} ry={12} fill="white" stroke={OUT} strokeWidth={2.5} />
              <circle cx={is("think") ? 3 : 3} cy={is("think") ? -5 : is("sorry") ? 4 : 1} r={6} fill="#1b1b1b" /><circle cx={5} cy={-2} r={2} fill="white" />
            </g>
          ))}
          {look === "pandit" && <g stroke="#495057" strokeWidth={3.5} fill="none"><circle cx={-8} cy={-3} r={17} /><circle cx={28} cy={-3} r={17} /></g>}
          <path d={worry ? "M-20 -22 L2 -28 M20 -28 L40 -22" : look === "pandit" || look === "deenu" || (look === "ramu" && !is("point")) ? "M-20 -25 Q-8 -31 2 -25 M18 -25 Q28 -31 40 -25" : "M-20 -26 L2 -19 M18 -19 L40 -26"} stroke={L.tash === "white" ? "#f8f9fa" : L.tash === "grey" ? "#6b6b6b" : OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          <ellipse cx={14} cy={12} rx={10} ry={8} fill={L.skin} stroke={OUT} strokeWidth={2.5} />
          <circle cx={-18} cy={20} r={8} fill="#f08c8c" opacity={0.4} /><circle cx={38} cy={18} r={7} fill="#f08c8c" opacity={0.4} />
          {L.tash === "white" && <path d="M-42 12 Q-44 84 12 124 Q58 86 50 10 Q34 28 14 22 Q-16 28 -42 12 Z" fill="#f8f9fa" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />}
          {L.tash === "beard" && <path d="M-40 14 Q-30 70 12 70 Q48 64 48 12 Q34 30 14 24 Q-16 30 -40 14 Z" fill="#2b1a0e" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />}
          {m > 0.05
            ? <ellipse cx={14} cy={36} rx={is("surprised") ? 10 : 15} ry={4 + m * 9} fill="#7a2626" stroke={OUT} strokeWidth={2.5} />
            : <path d={worry ? "M4 38 Q14 31 24 38" : "M2 34 Q14 43 26 34"} stroke={L.tash === "beard" ? "#f1c9a8" : OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />}
          {L.tash === "curl" && <path d="M14 24 Q-6 18 -24 30 Q-34 22 -24 14 M14 24 Q34 18 48 28 Q58 22 50 14" stroke="#2b1a0e" strokeWidth={7} fill="none" strokeLinecap="round" />}
          {L.tash === "thin" && <path d="M14 23 Q0 20 -10 27 M14 23 Q28 20 36 27" stroke="#2b1a0e" strokeWidth={5} fill="none" strokeLinecap="round" />}
          {L.tash === "grey" && <path d="M14 22 Q0 18 -14 28 Q0 32 14 26 Q28 32 40 27 Q28 18 14 22 Z" fill="#adb5bd" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />}
        </g>
        {is("think", "sneak", "point") && !goat && <Limb a={sr} b={er} c={hr} col={L.kurta} skin={L.skin} />}
        {goat && (is("think", "sneak", "point")) && <Limb a={sr} b={er} c={hr} col={L.kurta} skin={L.skin} />}
        {goat && <g transform={`translate(132 -336) rotate(${Math.sin(t / 15) * 5}) scale(0.95)`}><GoatHead t={t} m={0} /></g>}
      </g>
    </g>
  );
};

// ---------- thought bubble: goat or dog? (origin = centre; tail points down-left) ----------
export const Bubble: React.FC<{ t: number; kind?: string }> = ({ t, kind = "dog" }) => (
  <g transform={`translate(0 ${Math.sin(t / 12) * 5})`}>
    <GoatDefs /><DogDefs />
    <g fill="white" stroke={OUT} strokeWidth={4}>
      <circle cx={-110} cy={118} r={11} /><circle cx={-86} cy={88} r={18} />
      <path d="M-120 20 Q-160 -30 -104 -62 Q-84 -118 -20 -100 Q40 -130 84 -90 Q146 -78 130 -20 Q160 40 94 58 Q50 96 -10 70 Q-80 90 -120 20 Z" strokeLinejoin="round" />
    </g>
    {kind === "goat" ? <g transform="translate(-14 4) scale(1.05)"><GoatHead t={t} m={0} /></g>
      : kind === "both" ? <g>
        <g transform="translate(-72 0) scale(0.72)"><GoatHead t={t} m={0} /></g>
        <g transform="translate(62 4) scale(0.72)"><DogHead t={t} m={0} /></g>
      </g> : <g transform="translate(-12 4) scale(1.1)"><DogHead t={t} m={0} /></g>}
  </g>
);
