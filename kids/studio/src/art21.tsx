// Nani's Story Garden: character set for The Golden Goose (Suvannahamsa Jataka). Original artwork.
// Same style as art2-20: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);
type P = [number, number];

const TONES = {
  gold: { light: "#fff3a8", body: "#ffd43b", dark: "#f08c00", line: "#d9780a", tip: "#fff9db" },
  white: { light: "#ffffff", body: "#f8f9fa", dark: "#c5ced8", line: "#aab4bf", tip: "#ffffff" },
};
const tone = (kind?: string) => (kind === "white" ? TONES.white : TONES.gold);
const Star: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <path d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20 Z" transform={`translate(${x} ${y}) scale(${Math.max(0, s)})`} fill="#fffbe0" stroke="#f08c00" strokeWidth={2.5} />
);

// ---------- Sunehra the swan (side view, ~270 tall at scale 1, origin = feet, faces right) ----------
// kind: gold | white. actions: idle walk happy sad scared think give (bows, beak forward) fly
export const Swan: React.FC<{ t: number; action: string; talk: number; kind?: string; seed?: number }> = ({ t, action, talk: m, kind = "gold", seed = 0 }) => {
  const c = tone(kind), id = `sw21${kind}`;
  const is = (...a: string[]) => a.includes(action);
  const fly = is("fly", "jump"), happy = is("happy"), sad = is("sad"), scared = is("scared"), walk = is("walk"), give = is("give"), think = is("think");
  const bob = fly ? Math.sin(t / 5) * 8 : happy ? -Math.abs(Math.sin(t / 6)) * 16 : walk ? -Math.abs(Math.sin(t / 4)) * 5 : Math.sin(t / 14) * 2;
  const shake = scared ? Math.sin(t * 1.8) * 3 : 0;
  const flap = fly ? Math.sin(t / 3.2) * 42 : happy ? 14 + Math.sin(t / 3.5) * 18 : scared ? 22 + Math.sin(t / 2) * 16 : 0;
  const step = walk ? Math.sin(t / 4) * 15 : 0;
  const head: P = fly ? [166, -166] : give ? [138, -152] : sad ? [92, -176] : [76, -236];
  const neck = fly ? `M54 -112 Q104 -112 ${head[0]} ${head[1]}` : give ? `M56 -104 Q92 -224 ${head[0]} ${head[1]}` : sad ? `M56 -104 Q130 -232 ${head[0]} ${head[1]}` : `M54 -100 Q128 -140 76 -176 Q46 -206 ${head[0]} ${head[1]}`;
  return (
    <g transform={`translate(${shake} ${bob})`}>
      <defs>
        <radialGradient id={id} cx="0.4" cy="0.25" r="0.95"><stop offset="0" stopColor={c.light} /><stop offset="0.55" stopColor={c.body} /><stop offset="1" stopColor={c.dark} /></radialGradient>
      </defs>
      {!fly && <ellipse cx={2} cy={2} rx={84} ry={10} fill="rgba(0,0,0,0.15)" />}
      {!fly && [[-16, step], [20, -step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} -52)`}>
          <path d={`M${x} -54 V-6`} stroke={OUT} strokeWidth={13} strokeLinecap="round" />
          <path d={`M${x - 9} -3 L${x + 29} -3 L${x + 6} -20 Z`} fill="#fd7e14" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M${x} -54 V-10`} stroke="#fd7e14" strokeWidth={6} strokeLinecap="round" />
        </g>
      ))}
      {fly && <path d="M-46 -72 L-92 -62 M-36 -66 L-84 -50" stroke="#fd7e14" strokeWidth={8} strokeLinecap="round" />}
      {/* far wing in flight */}
      {fly && <path d="M10 -112 Q-14 -226 -104 -250 Q-100 -160 -34 -100 Z" transform={`rotate(${flap * 0.8 - 6} -4 -108)`} fill={c.dark} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
      {/* tail */}
      <path d="M-62 -112 L-124 -146 L-114 -118 L-134 -108 L-108 -92 L-112 -74 L-60 -74 Z" fill={c.dark} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
      {/* neck outline goes behind the body, fill in front, so the joint is smooth */}
      <path d={neck} stroke={OUT} strokeWidth={41} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={-90} rx={92} ry={52} fill={`url(#${id})`} stroke={OUT} strokeWidth={4.5} />
      <path d={neck} stroke={c.body} strokeWidth={32} fill="none" strokeLinecap="round" />
      <path d="M80 -92 Q74 -50 14 -44" stroke={c.light} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
      {/* head */}
      <g transform={`translate(${head[0]} ${head[1]}) rotate(${give ? 26 : sad ? 22 : think ? -10 : Math.sin(t / 20 + seed) * 4})`}>
        <path d="M-30 -2 Q-58 -8 -66 -24 Q-48 -28 -34 -20 Q-54 -36 -52 -50 Q-32 -48 -14 -28 Z" fill={c.dark} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <circle r={34} fill={`url(#${id})`} stroke={OUT} strokeWidth={4.5} />
        <path d={`M26 ${-8 - m * 5} Q50 ${-12 - m * 4} 68 ${2 - m * 3} L28 7 Z`} fill="#ff922b" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={`M28 7 L58 ${8 + m * 13} L24 ${14 + m * 8} Z`} fill="#e8590c" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <g transform={`translate(9 -8) scale(${scared ? 1.2 : 1} ${(scared ? 1.2 : 1) * blink(t, 3 + seed)})`}>
          <ellipse rx={11} ry={13} fill="white" stroke={OUT} strokeWidth={3} />
          <circle cx={3} cy={think ? -4 : sad || give ? 4 : 1} r={6.5} fill="#1b1b1b" /><circle cx={5} cy={-2} r={2.2} fill="white" />
        </g>
        <path d={sad || scared ? "M-4 -21 L18 -30" : "M-3 -25 Q8 -33 20 -25"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
        <circle cx={-2} cy={14} r={7.5} fill="#ff8787" opacity={0.6} />
      </g>
      {/* near wing */}
      <g transform={`rotate(${fly ? flap - 10 : flap} 6 -108)`}>
        {fly ? (
          <g><path d="M22 -106 Q-10 -240 -146 -262 Q-140 -226 -122 -210 Q-126 -190 -98 -176 Q-98 -152 -66 -142 Q-58 -108 -26 -90 Z" fill={`url(#${id})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-22 -140 L-104 -206 M-10 -124 L-74 -172 M-94 -230 L-30 -168" stroke={c.line} strokeWidth={4.5} strokeLinecap="round" /></g>
        ) : (
          <g><path d="M40 -112 Q-10 -144 -62 -112 Q-92 -98 -112 -98 Q-98 -84 -82 -82 Q-86 -72 -98 -68 Q-70 -58 -54 -64 Q-54 -54 -60 -48 Q10 -42 40 -78 Q48 -98 40 -112 Z" fill={`url(#${id})`} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M14 -108 q-6 18 -24 18 M-14 -110 q-6 18 -24 18 M12 -84 q-8 14 -26 12 M-20 -82 q-8 12 -24 10" stroke={c.line} strokeWidth={4} fill="none" strokeLinecap="round" /></g>
        )}
      </g>
      {kind !== "white" && [[-70, -168, 0], [34, -40, 17], [scared ? -40 : 128, scared ? -210 : -286, 34], [-124, -62, 48]].map(([x, y, o], i) => <Star key={i} x={x} y={y} s={0.5 + Math.sin((t + o) / 8) * 0.55} />)}
      {scared && <path d="M128 -286 q-9 16 0 22 q9 -6 0 -22" fill="#74c0fc" stroke={OUT} strokeWidth={2} />}
    </g>
  );
};

// ---------- one feather (origin = centre, ~200 long) ----------
export const Feather: React.FC<{ t?: number; kind?: string; shine?: boolean }> = ({ t = 0, kind, shine = true }) => {
  const c = tone(kind);
  return (
    <g transform={`rotate(${30 + Math.sin(t / 12) * 6})`}>
      <path d="M-14 122 Q-6 80 0 40" stroke={OUT} strokeWidth={11} fill="none" strokeLinecap="round" />
      {/* long curved vane with notches, downy tuft at the base */}
      <path d="M-6 74 Q-30 66 -30 46 L-20 46 Q-36 30 -34 6 L-22 10 Q-38 -14 -30 -48 L-19 -40 Q-24 -92 34 -126 Q48 -84 36 -44 L25 -48 Q38 -20 28 12 L17 6 Q28 34 18 52 L9 48 Q10 68 -6 74 Z" fill={c.body} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-4 70 Q6 62 7 44 L16 46 Q24 32 15 2 L27 7 Q35 -18 23 -52 L35 -48 Q46 -84 33 -120 Q8 -60 -4 70 Z" fill={c.dark} opacity={0.45} />
      <path d="M-14 120 Q-4 20 30 -108" stroke={c.line} strokeWidth={5} fill="none" strokeLinecap="round" />
      {[[-3, 40], [0, 14], [5, -14], [11, -42], [19, -70]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q-14 -4 -21 -16 M${x} ${y} q12 -10 16 -22`} stroke={c.line} strokeWidth={3} fill="none" strokeLinecap="round" />)}
      <path d="M-10 78 q-18 2 -24 -8 M-8 80 q16 2 20 -10" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
      {kind !== "white" && shine && [[-58, -60, 0], [66, -60, 20], [44, 66, 40]].map(([x, y, o], i) => <Star key={i} x={x} y={y} s={0.7 + Math.sin((t + o) / 7) * 0.5} />)}
    </g>
  );
};

// ---------- a big round stone (origin = ground centre) ----------
export const Boulder: React.FC = () => (
  <g><ellipse cx={0} cy={2} rx={165} ry={16} fill="rgba(0,0,0,0.18)" />
    <defs><radialGradient id="bd21" cx="0.35" cy="0.2" r="0.95"><stop offset="0" stopColor="#dee2e6" /><stop offset="0.6" stopColor="#a4adb6" /><stop offset="1" stopColor="#6c757d" /></radialGradient></defs>
    <path d="M-150 -6 Q-168 -70 -118 -122 Q-92 -190 -14 -194 Q66 -204 104 -140 Q164 -92 146 -8 Q0 14 -150 -6 Z" fill="url(#bd21)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M30 -188 L10 -140 L44 -108 L30 -78 M-118 -60 l34 14 l14 -20" stroke="#5c656e" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M-96 -116 Q-78 -160 -34 -168" stroke="white" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.7} />
    {[[-40, -44], [70, -50], [96, -92], [-20, -90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5 + (i % 2) * 3} fill="#78828c" />)}
  </g>
);

// ---------- feathers drifting down over the whole scene (origin = centre) ----------
export const FeatherFall: React.FC<{ t: number; kind?: string }> = ({ t, kind }) => (
  <g>{[-620, -430, -250, 260, 440, 630].map((x, i) => {
    const y = ((t * 3.2 + i * 197) % 760) - 420;
    return <g key={i} transform={`translate(${x + Math.sin((t + i * 30) / 14) * 34} ${y}) rotate(${Math.sin((t + i * 23) / 15) * 34}) scale(0.52)`} opacity={Math.min(1, (340 - y) / 90)}><Feather t={t + i * 9} kind={kind} shine={false} /></g>;
  })}</g>
);

// ---------- a heap of feathers on the ground (origin = ground centre) ----------
export const FeatherHeap: React.FC<{ kind?: string }> = ({ kind }) => (
  <g><ellipse cx={0} cy={4} rx={190} ry={16} fill="rgba(0,0,0,0.15)" />
    {[[-110, -34, 62], [108, -34, -96], [-52, -54, 24], [56, -56, -70], [0, -78, -22], [-2, -26, 60]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(0.72)`}><Feather t={0} kind={kind} shine={i > 2} /></g>)}
  </g>
);

// ---------- thought bubble full of golden feathers (origin = centre, tail to the lower left) ----------
export const FeatherBubble: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`scale(${1 + Math.sin(t / 10) * 0.02})`}>
    <circle cx={-150} cy={196} r={14} fill="white" stroke={OUT} strokeWidth={5} /><circle cx={-122} cy={152} r={24} fill="white" stroke={OUT} strokeWidth={5} />
    <path d="M-170 70 Q-250 40 -210 -36 Q-216 -124 -116 -116 Q-50 -178 36 -134 Q140 -164 176 -84 Q252 -44 206 36 Q196 116 96 100 Q24 148 -50 108 Q-130 134 -170 70 Z" fill="white" stroke={OUT} strokeWidth={6} />
    {[-118, 0, 118].map((x, i) => <g key={x} transform={`translate(${x} ${-10 + (i % 2) * 6}) scale(0.78)`}><Feather t={t + i * 10} /></g>)}
  </g>
);

// ---------- low table with food (origin = foot centre) ----------
export const FoodTable: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <ellipse cx={0} cy={2} rx={210} ry={14} fill="rgba(0,0,0,0.18)" />
    {[-160, 130].map((x) => <rect key={x} x={x} y={-70} width={30} height={70} rx={8} fill="#8a5a2b" stroke={OUT} strokeWidth={5} />)}
    <rect x={-205} y={-94} width={410} height={32} rx={14} fill="#c98f4e" stroke={OUT} strokeWidth={5} />
    {/* stack of rotis */}
    {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={-118 + (i % 2) * 5} cy={-104 - i * 13} rx={66} ry={15} fill="#f3d19c" stroke={OUT} strokeWidth={4} />)}
    <path d="M-150 -146 q12 -6 24 0 M-112 -142 q10 -5 20 0" stroke="#b9773f" strokeWidth={5} strokeLinecap="round" fill="none" />
    {/* bowl of dal */}
    <path d="M-28 -140 H74 Q70 -94 24 -94 Q-24 -94 -28 -140 Z" fill="#ced4da" stroke={OUT} strokeWidth={5} strokeLinejoin="round" /><ellipse cx={23} cy={-140} rx={52} ry={12} fill="#fab005" stroke={OUT} strokeWidth={4.5} />
    {[0, 1].map((i) => <path key={i} d={`M${8 + i * 28} -162 q-12 -16 0 -30 q12 -14 0 -28`} stroke="white" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.55 + Math.sin(t / 8 + i * 2) * 0.3} />)}
    {/* mangoes and banana */}
    {[[108, -114], [158, -114], [134, -146]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={27} ry={22} fill={i === 2 ? "#ff922b" : "#fcc419"} stroke={OUT} strokeWidth={4.5} /><path d="M4 -20 q10 -14 22 -8 q-6 12 -22 8" fill="#40c057" stroke={OUT} strokeWidth={3} /></g>)}
  </g>
);

// ---------- mother Kamla and little Gudiya (front view; Kamla ~430 tall, Gudiya ~330; origin = feet) ----------
// actions: idle walk wave happy sad sorry surprised think point grab (both arms out to the right) hold (a golden feather) stop (palm out)
export const Woman: React.FC<{ t: number; action: string; talk: number; look: string }> = ({ t, action, talk, look }) => {
  const girl = look === "gudiya";
  const is = (...a: string[]) => a.includes(action);
  const sad = is("sad", "sorry"), sur = is("surprised"), think = is("think");
  const bob = is("happy") ? -Math.abs(Math.sin(t / 5.5)) * (girl ? 18 : 10) : is("walk") ? -Math.abs(Math.sin(t / 4.5)) * 7 : Math.sin(t / 15) * 2;
  const wv = Math.sin(t / 4) * 12, m = Math.max(talk, sur ? 0.5 : 0);
  const skin = "#d99a6c", sari = girl ? ["#ffd43b", "#f59f00"] : ["#4dabf7", "#1c6fc4"], blouse = girl ? "#ffd43b" : "#f76707", trim = girl ? "#e64980" : "#ffe066";
  const id = `wm21${girl ? "g" : "k"}`;
  let hl: P = [-66, -186], hr: P = [66, -186], el: P = [-98, -230], er: P = [98, -230];
  if (sur) { hl = [-104, -330 + wv / 3]; hr = [104, -330 - wv / 3]; el = [-116, -252]; er = [116, -252]; }
  else if (is("point")) { hr = [156, -284 + wv / 4]; er = [106, -262]; }
  else if (is("grab")) { hr = [168, -236 + wv / 2]; er = [112, -262]; hl = [120, -190 - wv / 2]; el = [20, -200]; }
  else if (is("stop")) { hr = [142, -304]; er = [112, -240]; hl = [-118, -268]; el = [-108, -216]; }
  else if (is("wave")) { hr = [110, -350 + wv]; er = [122, -268]; }
  else if (is("hold")) { hr = [112, -300]; er = [118, -236]; }
  else if (is("happy")) { hl = [-108, -334 + wv]; hr = [108, -334 - wv]; el = [-116, -262]; er = [116, -262]; }
  else if (is("sorry")) { hl = [-13, -238]; hr = [13, -238]; el = [-92, -204]; er = [92, -204]; }
  else if (think) { hr = [30, -296]; er = [96, -224]; }
  const arm = (a: P, b: P, c: P) => { const d = `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return (
    <g><path d={d} stroke={OUT} strokeWidth={31} fill="none" strokeLinecap="round" /><path d={d} stroke={skin} strokeWidth={22} fill="none" strokeLinecap="round" />
      <circle cx={c[0]} cy={c[1]} r={16} fill={skin} stroke={OUT} strokeWidth={4} />
      <path d={`M${a[0]} ${a[1]} L${mx} ${my}`} stroke={OUT} strokeWidth={39} strokeLinecap="round" /><path d={`M${a[0]} ${a[1]} L${mx} ${my}`} stroke={blouse} strokeWidth={30} strokeLinecap="round" /></g>
  ); };
  const hair = "#2b1a0e", drop = sad ? 8 : 0, step = is("walk") ? Math.sin(t / 4.5) * 12 : 0;
  return (
    <g transform={girl ? "scale(0.78)" : undefined}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sari[0]} /><stop offset="1" stopColor={sari[1]} /></linearGradient>
        <radialGradient id={`${id}f`} cx="0.45" cy="0.35" r="0.8"><stop offset="0" stopColor="#f2c39b" /><stop offset="1" stopColor={skin} /></radialGradient>
      </defs>
      <ellipse cx={0} cy={2} rx={110} ry={13} fill="rgba(0,0,0,0.15)" />
      {/* feet */}
      {[-26, 26].map((x, i) => <g key={x} transform={`translate(${i ? step : -step} 0)`}>{girl && <path d={`M${x} -80 V-12`} stroke={OUT} strokeWidth={27} />}{girl && <path d={`M${x} -80 V-12`} stroke={skin} strokeWidth={18} />}<ellipse cx={x} cy={-6} rx={25} ry={11} fill={girl ? "#e64980" : skin} stroke={OUT} strokeWidth={4} /></g>)}
      <g transform={`translate(0 ${bob})`}>
        {!girl && <path d="M34 -300 Q100 -220 88 -70 L40 -90 Z" fill={sari[1]} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />}
        {girl ? (
          <g><path d="M-46 -196 Q-90 -130 -102 -72 Q0 -50 102 -72 Q90 -130 46 -196 Z" fill={`url(#${id})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-97 -86 Q0 -64 97 -86" stroke={trim} strokeWidth={13} fill="none" />{[[-50, -122], [0, -112], [50, -122], [-24, -154], [26, -154]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="#fff" />)}</g>
        ) : (
          <g><path d="M-48 -196 Q-88 -100 -86 -16 Q0 4 86 -16 Q88 -100 48 -196 Z" fill={`url(#${id})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M-84 -34 Q0 -14 84 -34" stroke={trim} strokeWidth={13} fill="none" /><path d="M-16 -180 Q-26 -100 -20 -34 M12 -180 Q10 -100 16 -30" stroke="#174f8c" strokeWidth={4} fill="none" opacity={0.6} /></g>
        )}
        <path d="M-50 -292 Q0 -304 50 -292 L48 -186 Q0 -174 -48 -186 Z" fill={blouse} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {girl ? <path d="M-48 -192 Q0 -180 48 -192" stroke={trim} strokeWidth={13} fill="none" /> : <g><path d="M-48 -190 L-46 -226 L18 -298 L50 -292 L48 -186 Q0 -174 -48 -190 Z" fill={`url(#${id})`} stroke={OUT} strokeWidth={5} strokeLinejoin="round" /><path d="M-42 -220 L22 -292" stroke={trim} strokeWidth={9} strokeLinecap="round" /></g>}
        <rect x={-14} y={-314} width={28} height={26} fill={skin} />
        {is("hold") && <g transform="translate(122 -352) scale(0.9)"><Feather t={t} /></g>}
        {/* head */}
        <g transform={`translate(0 ${-354 + drop}) rotate(${think ? -6 : sad ? 5 : Math.sin(t / 19) * 3})`}>
          {girl ? [-1, 1].map((s) => (
            <g key={s} transform={`scale(${s} 1)`}><path d="M44 -8 Q86 10 76 74 Q66 88 56 74 Q60 30 34 18 Z" fill={hair} stroke={OUT} strokeWidth={4} /><path d="M66 66 l-22 -12 v26 Z M66 66 l22 -12 v26 Z" fill="#e64980" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" /></g>
          )) : <circle cx={0} cy={-54} r={28} fill={hair} stroke={OUT} strokeWidth={4} />}
          <circle r={57} cy={-6} fill={hair} stroke={OUT} strokeWidth={4} />
          <circle r={50} cy={4} fill={`url(#${id}f)`} stroke={OUT} strokeWidth={4} />
          <path d="M-51 0 Q-50 -56 0 -54 Q50 -56 51 0 Q36 -32 0 -42 Q-36 -32 -51 0 Z" fill={hair} />
          {!girl && <g>{[-30, -10, 10, 30].map((x) => <circle key={x} cx={x} cy={-70 + Math.abs(x) * 0.35} r={9} fill="white" stroke={OUT} strokeWidth={2.5} />)}</g>}
          <circle cx={0} cy={-22} r={girl ? 4 : 6} fill="#e03131" />
          {[-19, 19].map((x) => (
            <g key={x} transform={`translate(${x} 2) scale(${sur ? 1.25 : girl ? 1.1 : 1} ${(sur ? 1.25 : girl ? 1.1 : 1) * blink(t, 8)})`}>
              <ellipse rx={10} ry={12} fill="white" stroke={OUT} strokeWidth={3} /><circle cx={think || is("grab", "point", "hold", "stop") ? 4 : 1} cy={think ? -4 : sad ? 5 : 1} r={6.5} fill="#1b1b1b" /><circle cx={4} cy={-2} r={2.3} fill="white" />
            </g>
          ))}
          <path d={is("grab") ? "M-32 -23 L-9 -14 M9 -14 L32 -23" : sad ? "M-32 -13 L-10 -22 M10 -22 L32 -13" : sur ? "M-32 -21 L-10 -27 M10 -27 L32 -21" : "M-31 -16 Q-19 -24 -8 -16 M8 -16 Q19 -24 31 -16"} stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
          <circle cx={-31} cy={20} r={8} fill="#f08c8c" opacity={0.6} /><circle cx={31} cy={20} r={8} fill="#f08c8c" opacity={0.6} />
          {m > 0.05 ? <ellipse cx={0} cy={30} rx={11} ry={4 + m * 9} fill="#7a2626" stroke={OUT} strokeWidth={3} /> : <path d={sad ? "M-12 34 Q0 24 12 34" : "M-14 26 Q0 38 14 26"} stroke="#a51111" strokeWidth={5} fill="none" strokeLinecap="round" />}
          {sad && <path d="M-28 20 q-7 13 0 17 q7 -4 0 -17" fill="#74c0fc" stroke={OUT} strokeWidth={2} />}
          {[-51, 51].map((x) => <circle key={x} cx={x} cy={24} r={6} fill="#ffd43b" stroke={OUT} strokeWidth={3} />)}
        </g>
        {arm([-46, -274], el, hl)}{arm([46, -274], er, hr)}
      </g>
    </g>
  );
};

// ---------- soft / hard badge for the Short (origin = centre) ----------
export const SoftBadge: React.FC<{ t: number; soft?: boolean }> = ({ t, soft }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={soft ? "#fff0f6" : "#e7f5ff"} stroke={soft ? "#e64980" : "#495057"} strokeWidth={14} />
    {soft ? (
      <g><path d="M-62 40 Q-94 10 -58 -14 Q-54 -58 -8 -48 Q34 -70 48 -24 Q92 -12 68 36 Q40 58 0 44 Q-36 60 -62 40 Z" fill="white" stroke={OUT} strokeWidth={6} strokeLinejoin="round" /><path d="M-26 6 q8 -10 16 0 M16 6 q8 -10 16 0 M-8 20 q11 12 22 0" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
    ) : (
      <g><path d="M-74 44 L-56 -26 L-8 -56 L48 -36 L74 44 Z" fill="#adb5bd" stroke={OUT} strokeWidth={6} strokeLinejoin="round" /><path d="M-8 -56 L-18 -10 L-56 -26 M-18 -10 L-6 44 M-18 -10 L48 -36" stroke="#6c757d" strokeWidth={5} fill="none" strokeLinejoin="round" /></g>
    )}
  </g>
);
