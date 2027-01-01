// Nani's Story Garden: twenty-third character set (The Elephant and the Dog). Original artwork.
// Same style as art2-22: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { DogDefs, DogHead, Legs, legs } from "./art7";

const OUT = "#3b2414";

// ---------- Moti the little dog (side view, ~200 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk run happy sad eat (nose down) sleep (curled up, zzz) led (sad, on a red leash to the right) perch (happy, no shadow, no hopping)
export const Moti: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const is = (...a: string[]) => a.includes(action);
  const happy = is("happy", "run", "perch"), sad = is("sad", "led"), eat = is("eat");
  const mood = sad ? "sad" : is("sleep") ? "sleep" : happy ? "happy" : "idle";
  const tail = (r: number, up: boolean) => (
    <g transform={`rotate(${r} -76 -98)`}>
      {[[22, OUT], [14, "#d99a55"]].map(([w, c]) => <path key={c} d={up ? "M-70 -98 Q-116 -110 -112 -152" : "M-70 -92 Q-108 -84 -106 -36"} stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" />)}
    </g>
  );
  const bell = <g><path d="M46 -112 Q66 -94 88 -104" stroke="#e03131" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={70} cy={-90} r={10} fill="#ffd43b" stroke={OUT} strokeWidth={3} /><circle cx={70} cy={-86} r={2.5} fill={OUT} /></g>;
  if (is("sleep")) {
    const br = Math.sin(t / 16) * 3;
    return (
      <g>
        <DogDefs />
        <ellipse cx={10} cy={2} rx={122} ry={11} fill="rgba(0,0,0,0.16)" />
        <path d="M-84 -22 Q-128 -14 -108 -4 Q-60 6 0 -4" stroke={OUT} strokeWidth={22} fill="none" strokeLinecap="round" /><path d="M-84 -22 Q-128 -14 -108 -4 Q-60 6 0 -4" stroke="#d99a55" strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d={`M-96 -6 Q-104 ${-76 - br} -16 ${-80 - br} Q62 ${-78 - br} 72 -6 Q-10 6 -96 -6 Z`} fill="url(#dg7)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <rect x={34} y={-20} width={90} height={20} rx={10} fill="#e0a760" stroke={OUT} strokeWidth={4} />
        <g transform="translate(76 -34) rotate(6)"><DogHead t={t} m={0} mood="sleep" /></g>
        {[0, 1, 2].map((i) => { const q = ((t + i * 26) % 78) / 78; return <path key={i} d="M-13 -13 H13 L-13 13 H13" transform={`translate(${120 + q * 60} ${-90 - q * 120}) scale(${0.7 + q * 0.8})`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(q * Math.PI)} />; })}
      </g>
    );
  }
  const bob = is("happy") ? -Math.abs(Math.sin(t / 5)) * 16 : is("run") ? -Math.abs(Math.sin(t / 2.2)) * 14 : Math.sin(t / 13) * 2;
  const step = legs(action === "led" ? "walk" : action, t);
  return (
    <g>
      <DogDefs />
      {!is("perch") && <ellipse cx={4} cy={2} rx={84} ry={10} fill="rgba(0,0,0,0.15)" />}
      <g transform={`translate(0 ${bob})`}>
        {tail(Math.sin(t / (happy || eat ? 2.2 : 7)) * (happy || eat ? 22 : 6), !sad)}
        <Legs s={step} fill="#e0a760" hoof="#fff4e6" h={54} />
        <ellipse cx={0} cy={-86} rx={82} ry={40} fill="url(#dg7)" stroke={OUT} strokeWidth={4} />
        <path d="M-46 -116 Q-16 -132 10 -118 Q8 -92 -20 -92 Q-48 -96 -46 -116 Z" fill="#8a5a2b" opacity={0.55} />
        {eat ? <>
          <path d="M40 -112 L74 -108 L108 -70 L66 -58 Z" fill="#e8b26d" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M70 -104 Q74 -84 66 -66" stroke="#e03131" strokeWidth={10} fill="none" strokeLinecap="round" />
          <g transform={`translate(104 ${-62 + Math.sin(t / 3.5) * 5}) rotate(28)`}><DogHead t={t} m={0.25 + 0.25 * Math.sin(t / 3.5)} mood="happy" /></g>
        </> : <>
          <path d="M40 -106 L58 -140 L96 -120 L74 -74 Z" fill="#e8b26d" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <g transform={`translate(72 ${sad ? -136 : -146}) rotate(${sad ? 14 : happy ? -8 + Math.sin(t / 9) * 4 : Math.sin(t / 16) * 5})`}><DogHead t={t} m={talk} mood={mood} /></g>
          {bell}
        </>}
        {is("led") && <g fill="none" strokeLinecap="round"><path d="M86 -102 Q190 -60 290 -170" stroke={OUT} strokeWidth={11} /><path d="M86 -102 Q190 -60 290 -170" stroke="#ff6b6b" strokeWidth={5} /></g>}
      </g>
    </g>
  );
};

// ---------- the royal elephant shed (origin = bottom centre, ~800 wide, 600 tall) ----------
export const Stable: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="st23" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffd98a" /><stop offset="1" stopColor="#d49a3a" /></linearGradient>
      <linearGradient id="sw23" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9855a" /><stop offset="1" stopColor="#efc09a" /></linearGradient>
    </defs>
    <rect x={-340} y={-430} width={680} height={430} fill="url(#sw23)" stroke={OUT} strokeWidth={6} />
    <path d="M-340 -70 H340" stroke="#a61e4d" strokeWidth={16} />
    {[-290, -210, -130, -50, 30, 110, 190, 270].map((x) => <path key={x} d={`M${x} -70 l14 -20 l14 20 Z`} fill="#fff4e6" />)}
    {[-150, 150].map((x) => <g key={x}><path d={`M${x - 48} -210 V-290 Q${x} -350 ${x + 48} -290 V-210 Z`} fill="#7a4a3a" stroke={OUT} strokeWidth={6} strokeLinejoin="round" /><path d={`M${x} -318 V-210 M${x - 48} -258 H${x + 48}`} stroke="#e8b77a" strokeWidth={7} /></g>)}
    {[-372, 372].map((x) => <g key={x}><rect x={x - 20} y={-440} width={40} height={440} rx={8} fill="#e8590c" stroke={OUT} strokeWidth={6} />{[-340, -220, -100].map((y) => <rect key={y} x={x - 20} y={y} width={40} height={16} fill="#ffd43b" stroke={OUT} strokeWidth={3} />)}</g>)}
    <path d="M-460 -410 Q-330 -560 -240 -600 H240 Q330 -560 460 -410 Q230 -436 0 -426 Q-230 -436 -460 -410 Z" fill="url(#st23)" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    {[...Array(17)].map((_, i) => { const x = -384 + i * 48; return <path key={i} d={`M${x * 0.6} -584 L${x} -436`} stroke="#a8742a" strokeWidth={5} strokeLinecap="round" opacity={0.6} />; })}
  </g>
);

// ---------- the elephant's big brass tub of rice (origin = bottom centre, ~300 wide) ----------
export const RiceTub: React.FC<{ spill?: boolean }> = ({ spill }) => (
  <g>
    <defs><linearGradient id="rb23" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffe066" /><stop offset="0.5" stopColor="#fab005" /><stop offset="1" stopColor="#c9780a" /></linearGradient></defs>
    <ellipse cy={2} rx={135} ry={12} fill="rgba(0,0,0,0.16)" />
    <path d="M-128 -92 Q-110 -168 -40 -172 Q0 -200 46 -172 Q112 -166 128 -92 Z" fill="#fffdf5" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[[-70, -120], [-34, -146], [4, -168], [40, -140], [78, -118], [0, -122], [-100, -104], [104, -104], [-14, -106], [56, -106]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={9} ry={4.5} transform={`rotate(${i * 47} ${x} ${y})`} fill="#e6dcc0" />)}
    <path d="M-146 -96 H146 L112 -8 Q0 8 -112 -8 Z" fill="url(#rb23)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-154} y={-108} width={308} height={24} rx={12} fill="#ffe066" stroke={OUT} strokeWidth={5} />
    {[-76, -26, 26, 76].map((x) => <circle key={x} cx={x} cy={-46} r={10} fill="#e8590c" stroke={OUT} strokeWidth={3} />)}
    {spill && [...Array(26)].map((_, i) => <ellipse key={i} cx={-292 + (i * 53) % 140} cy={-6 + (i * 17) % 26} rx={10} ry={5} transform={`rotate(${i * 40} ${-292 + (i * 53) % 140} ${-6 + (i * 17) % 26})`} fill="#fffdf5" stroke={OUT} strokeWidth={1.5} />)}
  </g>
);

// ---------- floating hearts (origin = centre, ~260 wide) ----------
export const Hearts: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[-110, -40, 36, 104].map((x, i) => { const q = ((t + i * 22) % 88) / 88;
      return <path key={x} d="M0 26 Q-40 -4 -28 -26 Q-12 -42 0 -18 Q12 -42 28 -26 Q40 -4 0 26 Z" transform={`translate(${x + Math.sin(t / 11 + i) * 9} ${70 - q * 160}) scale(${0.7 + (i % 2) * 0.35})`} fill={["#ff6b6b", "#f783ac"][i % 2]} stroke={OUT} strokeWidth={4} strokeLinejoin="round" opacity={Math.min(1, Math.sin(q * Math.PI) * 1.8)} />; })}
  </g>
);

// ---------- happy or sad? badge for the Short (origin = centre) ----------
export const MoodBadge: React.FC<{ t: number; happy?: boolean }> = ({ t, happy }) => (
  <g transform={`scale(${1 + Math.sin(t / 7) * 0.04})`}>
    <circle r={118} fill={happy ? "#fff9db" : "#e7f5ff"} stroke={happy ? "#f08c00" : "#1c7ed6"} strokeWidth={14} />
    <circle r={82} fill={happy ? "#ffd43b" : "#74c0fc"} stroke={OUT} strokeWidth={7} />
    <circle cx={-28} cy={-16} r={11} fill={OUT} /><circle cx={28} cy={-16} r={11} fill={OUT} />
    {happy ? <path d="M-42 14 Q0 74 42 14 Z" fill="#7a2626" stroke={OUT} strokeWidth={7} strokeLinejoin="round" /> : <><path d="M-34 46 Q0 8 34 46" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M34 2 q-14 24 0 34 q14 -10 0 -34" fill="#e7f5ff" stroke={OUT} strokeWidth={4} /></>}
  </g>
);
