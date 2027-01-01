// Nani's Story Garden: eleventh set (The Heron and the Crab). Original artwork.
// Same style as art2..art10: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";

const OUT = "#3b2414";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

// ---------- Keku the crab (front view, ~150 tall at scale 1, origin = feet) ----------
// actions: idle happy wave think scared snip (claws clacking) walk pinch (both claws reach down and hold)
export const Crab: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const happy = action === "happy", scared = action === "scared", think = action === "think", pinch = action === "pinch";
  const bob = happy ? -Math.abs(Math.sin(t / 6)) * 16 : scared ? Math.sin(t / 1.5) * 2.5 : Math.sin(t / 13) * 2;
  const snap = action === "snip" || pinch ? Math.abs(Math.sin(t / 4)) : happy ? Math.abs(Math.sin(t / 8)) * 0.7 : 0.45;
  const step = action === "walk" ? Math.sin(t / 3) * 8 : 0;
  const Claw: React.FC<{ open: number }> = ({ open }) => (
    <g>
      <path d="M-4 4 Q-44 -14 -30 -58 Q-20 -76 -4 -70 Q-16 -44 4 -26 Z" fill="url(#crab)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${-open * 20})`} />
      <path d="M0 4 Q38 -10 32 -48 Q26 -66 12 -64 Q20 -42 0 -24 Z" fill="url(#crab)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${open * 20})`} />
      <circle r={13} fill="#ff6b4a" stroke={OUT} strokeWidth={4} />
    </g>
  );
  const arms = [-1, 1].map((d) => {
    const wave = action === "wave" && d > 0 ? Math.sin(t / 5) * 18 : 0;
    const up = happy || scared || (action === "wave" && d > 0);
    const hx = pinch ? 62 : up ? 112 : think && d > 0 ? 62 : 118;
    const hy = pinch ? 6 : up ? -118 : think && d > 0 ? -44 : -84;
    const rot = pinch ? 190 : think && d > 0 ? -30 : up ? 8 + wave : 14;
    return (
      <g key={d} transform={`scale(${d} 1)`}>
        <path d={`M66 -58 Q${hx + 10} ${(hy - 58) / 2 + 12} ${hx} ${hy}`} stroke={OUT} strokeWidth={21} fill="none" strokeLinecap="round" />
        <path d={`M66 -58 Q${hx + 10} ${(hy - 58) / 2 + 12} ${hx} ${hy}`} stroke="#ff6b4a" strokeWidth={13} fill="none" strokeLinecap="round" />
        <g transform={`translate(${hx} ${hy}) rotate(${rot})`}><Claw open={snap} /></g>
      </g>
    );
  });
  return (
    <g transform={`translate(0 ${bob})`}>
      <defs>
        <radialGradient id="crab" cx="0.4" cy="0.25" r="0.9"><stop offset="0" stopColor="#ffa07a" /><stop offset="1" stopColor="#e8421c" /></radialGradient>
      </defs>
      {!pinch && <ellipse cx={0} cy={2 - bob} rx={105} ry={11} fill="rgba(0,0,0,0.15)" />}
      {[-1, 1].map((d) => [0, 1, 2].map((i) => {
        const x = 34 + i * 20, s = i % 2 ? step : -step;
        return (
          <g key={`${d}${i}`} transform={`scale(${d} 1)`}>
            <path d={`M${x} -34 Q${x + 34} -42 ${x + 26 + s} ${-2 - i * 5}`} stroke={OUT} strokeWidth={15} fill="none" strokeLinecap="round" />
            <path d={`M${x} -34 Q${x + 34} -42 ${x + 26 + s} ${-2 - i * 5}`} stroke="#f4562f" strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        );
      }))}
      {!pinch && arms}
      {/* eye stalks */}
      {[-26, 26].map((x) => (
        <g key={x}>
          <line x1={x * 0.9} y1={-92} x2={x} y2={-122} stroke={OUT} strokeWidth={17} strokeLinecap="round" />
          <line x1={x * 0.9} y1={-92} x2={x} y2={-122} stroke="#ff7a55" strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}
      <path d="M-86 -58 Q-84 -106 0 -108 Q84 -106 86 -58 Q74 -14 0 -12 Q-74 -14 -86 -58 Z" fill="url(#crab)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <ellipse cx={-32} cy={-92} rx={24} ry={7} fill="white" opacity={0.35} />
      {[-26, 26].map((x, i) => (
        <g key={x} transform={`translate(${x} -130) scale(${scared ? 1.2 : 1})`}>
          <g transform={`scale(1 ${blink(t, 2)})`}>
            <circle r={20} fill="white" stroke={OUT} strokeWidth={3.5} />
            <circle cx={think ? 5 : 0} cy={think ? -7 : pinch ? 4 : 2} r={scared ? 7 : 10.5} fill="#1b1b1b" />
            <circle cx={think ? 8 : 4} cy={think ? -11 : -3} r={3.6} fill="white" />
          </g>
          {(pinch || think || scared) && <path d={pinch ? (i ? "M-16 -20 L16 -30" : "M-16 -30 L16 -20") : scared ? (i ? "M-12 -32 L16 -24" : "M-16 -24 L12 -32") : "M-14 -28 Q0 -36 14 -28"} stroke={OUT} strokeWidth={5} strokeLinecap="round" fill="none" />}
        </g>
      ))}
      {talk > 0.05 ? <ellipse cx={0} cy={-46} rx={15 + talk * 5} ry={4 + talk * 15} fill="#7a1f14" stroke={OUT} strokeWidth={3} />
        : <path d={scared ? "M-16 -40 Q0 -54 16 -40" : think ? "M-14 -44 Q0 -42 16 -50" : "M-24 -54 Q0 -26 24 -54"} stroke="#7a1f14" strokeWidth={5} fill="none" strokeLinecap="round" />}
      <circle cx={-52} cy={-54} r={11} fill="#ffc9b5" opacity={0.6} /><circle cx={52} cy={-54} r={11} fill="#ffc9b5" opacity={0.6} />
      {pinch && arms}
    </g>
  );
};

// ---------- Bagula the heron (side view, ~350 tall at scale 1, origin = feet, faces right) ----------
// actions: idle talk happy laugh sly cry sad think fly flylaugh flyscared. `rider` = action of the crab sitting on it.
export const Heron: React.FC<{ t: number; action: string; talk: number; rider?: string; riderTalk?: number; seed?: number }> = ({ t, action, talk, rider, riderTalk = 0, seed = 0 }) => {
  const fly = action.startsWith("fly");
  const cry = action === "cry", sad = action === "sad" || cry, scared = action === "flyscared" || action === "scared";
  const laugh = action === "laugh" || action === "flylaugh", sly = action === "sly" || laugh, think = action === "think";
  const bob = fly ? Math.sin(t / 5) * 9 : laugh ? -Math.abs(Math.sin(t / 5)) * 10 : Math.sin(t / 15 + seed) * 2;
  const flap = fly ? Math.sin(t / (scared ? 2.2 : 4)) * 38 : action === "happy" ? Math.sin(t / 4) * 12 : 0;
  const [hx, hy] = fly ? [214, scared ? -246 : -226] : sad ? [92, -278] : [72, -318];
  const neck = fly ? `M50 -176 Q126 -160 ${hx} ${hy}` : sad ? `M50 -180 C118 -196 24 -262 ${hx} ${hy}` : `M50 -180 C124 -204 4 -262 ${hx} ${hy}`;
  const m = Math.max(talk, scared ? 0.7 : 0);
  return (
    <g transform={`translate(0 ${bob})`}>
      <defs>
        <radialGradient id="hbody" cx="0.4" cy="0.2" r="0.95"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9c9dc" /></radialGradient>
        <linearGradient id="hwing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9bdd6" /><stop offset="1" stopColor="#6f8bb0" /></linearGradient>
      </defs>
      {!fly && <ellipse cx={6} cy={2 - bob} rx={78} ry={10} fill="rgba(0,0,0,0.15)" />}
      {/* legs */}
      {fly ? [0, 12].map((d) => (
        <g key={d}>
          <path d={`M-40 ${-146 + d * 0.5} L-196 ${-132 + d + Math.sin(t / 6 + d) * 4}`} stroke={OUT} strokeWidth={12} strokeLinecap="round" />
          <path d={`M-40 ${-146 + d * 0.5} L-196 ${-132 + d + Math.sin(t / 6 + d) * 4}`} stroke="#f59f00" strokeWidth={6} strokeLinecap="round" />
        </g>
      )) : [-16, 20].map((x) => (
        <g key={x}>
          <path d={`M${x} -130 L${x - 8} -68 L${x} -5 M${x - 14} -4 L${x + 28} -4`} stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${x} -130 L${x - 8} -68 L${x} -5 M${x - 14} -4 L${x + 28} -4`} stroke="#f59f00" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      {fly && (
        <g transform={`rotate(${flap * 0.8 - 6} 0 -180)`}>
          <path d="M16 -184 Q-10 -310 -110 -350 Q-110 -240 -40 -172 Z" fill="#8ba3c3" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      {/* tail, body */}
      <path d="M-58 -178 L-132 -150 L-118 -134 L-54 -138 Z" fill="url(#hwing)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-84 -158 Q-64 -216 14 -212 Q78 -206 78 -166 Q66 -116 -4 -114 Q-66 -116 -84 -158 Z" fill="url(#hbody)" stroke={OUT} strokeWidth={4} />
      {/* neck */}
      <path d={neck} stroke={OUT} strokeWidth={36} fill="none" strokeLinecap="round" />
      <path d={neck} stroke="#f4f7fb" strokeWidth={28} fill="none" strokeLinecap="round" />
      {/* head */}
      <g transform={`translate(${hx} ${hy}) rotate(${sad ? 22 : scared ? -14 : think ? -10 : laugh ? -8 + Math.sin(t / 4) * 5 : Math.sin(t / 22 + seed) * 3})`}>
        <path d="M-16 -18 Q-60 -38 -92 -16 Q-58 -20 -22 -4 Z" fill="#364fc7" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={`M22 ${6 + m * 4} L${116} ${14 + m * 24} L14 ${22 + m * 8} Z`} fill="#f08c00" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <path d={`M22 ${-12 - m * 2} L${128} ${6 - m * 10} L20 ${9} Z`} fill="#ffc034" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <ellipse rx={35} ry={30} fill="url(#hbody)" stroke={OUT} strokeWidth={4} />
        <g transform={`translate(9 -6) scale(${scared ? 1.25 : 1})`}>
          {cry || laugh ? (
            <path d={cry ? "M-12 0 Q0 10 12 0" : "M-12 4 Q0 -10 12 4"} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g transform={`scale(1 ${blink(t, 3 + seed)})`}>
              <ellipse rx={12} ry={13} fill="white" stroke={OUT} strokeWidth={3} />
              <circle cx={sly ? 5 : 3} cy={think ? -5 : sad ? 4 : 1} r={scared ? 4.5 : 6.5} fill="#1b1b1b" />
              <circle cx={5} cy={-3} r={2.3} fill="white" />
              {sly && <path d="M-14 -3 L14 -3 L14 -15 L-14 -15 Z" fill="#dfe7f1" />}
              {sly && <path d="M-14 -3 L14 -3" stroke={OUT} strokeWidth={4} strokeLinecap="round" />}
            </g>
          )}
        </g>
        <path d={sly ? "M-6 -28 L22 -18" : sad || scared ? "M-4 -20 L22 -30" : "M-6 -24 Q8 -33 22 -24"} stroke="#364fc7" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={-9} cy={11} r={7} fill="#f08c8c" opacity={0.45} />
        {cry && [0, 1].map((i) => {
          const q = ((t * 1.6 + i * 24) % 48) / 48;
          return <path key={i} transform={`translate(${8 + i * 8} ${8 + q * 70})`} d="M0 -10 q-9 13 0 17 q9 -4 0 -17 Z" fill="#74c0fc" stroke="#1971c2" strokeWidth={2} opacity={1 - q * 0.6} />;
        })}
      </g>
      {/* near wing */}
      <g transform={`rotate(${fly ? flap - 12 : flap} 10 -180)`}>
        {fly ? (
          <g>
            <path d="M34 -180 Q0 -320 -140 -372 Q-128 -240 -44 -158 Q0 -146 34 -180 Z" fill="url(#hwing)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-30 -196 L-104 -322 M-4 -204 L-58 -302" stroke="#56729a" strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <path d="M34 -188 Q-20 -212 -66 -176 L-112 -134 Q-30 -118 22 -148 Q44 -164 34 -188 Z" fill="url(#hwing)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M-76 -146 Q-34 -142 -4 -156 M-50 -166 Q-20 -162 10 -174" stroke="#56729a" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        )}
      </g>
      {rider && <g transform={fly ? `translate(${rider === "pinch" ? 112 : 92} ${rider === "pinch" ? -182 : -188}) scale(0.52)` : "translate(-14 -200) scale(0.62)"}><Crab t={t} action={rider} talk={riderTalk} /></g>}
    </g>
  );
};

// ---------- little fish (side view, ~150 long at scale 1, faces right, origin = waterline / body centre) ----------
// actions: swim (whole body) | peek peekhappy peekscared peeksad (head out of the water) | jump (leaping in place)
export const FISH = ["#ff922b", "#f06595", "#ffd43b", "#4dabf7", "#9775fa"];
export const Fish: React.FC<{ t: number; action: string; talk: number; tint?: string; seed?: number }> = ({ t, action, talk, tint = FISH[0], seed = 0 }) => {
  const peek = action.startsWith("peek"), scared = action.endsWith("scared"), sad = action.endsWith("sad"), happy = action.endsWith("happy") || action === "jump" || action === "swim";
  const tail = Math.sin(t / 4 + seed) * 16;
  const body = (
    <g>
      {!peek && <path d="M-58 0 L-104 -34 Q-92 0 -104 34 Z" fill={tint} stroke={OUT} strokeWidth={4} strokeLinejoin="round" transform={`rotate(${tail} -58 0)`} />}
      <path d="M-24 -38 Q0 -76 34 -38 Z" fill={tint} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <ellipse rx={70} ry={43} fill={tint} stroke={OUT} strokeWidth={4} />
      <path d="M-58 14 Q0 54 58 14 Q30 40 0 40 Q-30 40 -58 14 Z" fill="white" opacity={0.4} />
      <path d="M-34 -18 q14 18 0 36 M-12 -22 q16 22 0 44" stroke="white" strokeWidth={5} fill="none" opacity={0.6} strokeLinecap="round" />
      <ellipse cx={-10} cy={-28} rx={28} ry={6} fill="white" opacity={0.35} />
      <path d="M2 10 Q-22 22 -20 38 Q4 34 12 16 Z" fill={tint} stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" transform={`rotate(${tail * 0.7} 2 10)`} />
      <g transform={`translate(36 -11) scale(${scared ? 1.2 : 1})`}>
        <g transform={`scale(1 ${blink(t, 4 + seed * 3)})`}>
          <circle r={14.5} fill="white" stroke={OUT} strokeWidth={3} />
          <circle cx={3} cy={sad ? 4 : 0} r={scared ? 5 : 8} fill="#1b1b1b" /><circle cx={6} cy={-4} r={2.8} fill="white" />
        </g>
        {(scared || sad) && <path d="M-12 -18 L10 -26" stroke={OUT} strokeWidth={4} strokeLinecap="round" />}
      </g>
      {talk > 0.05 || scared ? <ellipse cx={58} cy={14} rx={7} ry={4 + Math.max(talk, scared ? 0.5 : 0) * 9} fill="#7a2626" stroke={OUT} strokeWidth={2.5} />
        : <path d={happy || peek && !sad ? "M42 14 Q54 24 64 10" : "M44 20 Q54 10 64 16"} stroke="#7a2626" strokeWidth={4} fill="none" strokeLinecap="round" />}
      <circle cx={24} cy={15} r={7} fill="#ff8787" opacity={0.55} />
    </g>
  );
  const ripple = [0, 1].map((i) => {
    const q = (t / 45 + i * 0.5 + seed * 0.2) % 1;
    return <ellipse key={i} cx={0} cy={2} rx={46 + q * 46} ry={9 + q * 10} fill="none" stroke="white" strokeWidth={4} opacity={1 - q} />;
  });
  if (peek) {
    const lift = (action === "peekhappy" ? -Math.abs(Math.sin(t / 7 + seed)) * 26 : Math.sin(t / 11 + seed) * 5) + (scared ? Math.sin(t / 1.6) * 2 : 0);
    return (
      <g>
        <defs><clipPath id="fpeek"><rect x={-200} y={-300} width={400} height={304} /></clipPath></defs>
        {ripple}
        <g clipPath="url(#fpeek)"><g transform={`translate(-8 ${-26 + lift}) rotate(-38)`}>{body}</g></g>
        <path d="M-58 4 Q0 18 58 4" stroke="#d0ebff" strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (action === "jump") {
    const q = ((t + seed * 11) % 40) / 40;
    return (
      <g>
        {ripple}
        <defs><clipPath id="fjump"><rect x={-300} y={-600} width={600} height={606} /></clipPath></defs>
        <g clipPath="url(#fjump)"><g transform={`translate(${-60 + q * 120} ${60 - Math.sin(q * Math.PI) * 190}) rotate(${-60 + q * 120})`}>{body}</g></g>
      </g>
    );
  }
  return <g transform={`translate(${Math.sin(t / 18 + seed) * 8} ${Math.sin(t / 10 + seed) * 4})`}>{body}</g>;
};

// ---------- thought bubble with a pond inside: kind "dry" | "lake" | "q" (origin = bubble centre, tail lower left) ----------
export const ThinkBubble: React.FC<{ t: number; kind?: string }> = ({ t, kind = "lake" }) => (
  <g transform={`translate(0 ${Math.sin(t / 16) * 4})`}>
    <circle cx={-118} cy={118} r={13} fill="white" stroke={OUT} strokeWidth={4} /><circle cx={-92} cy={92} r={21} fill="white" stroke={OUT} strokeWidth={4} />
    <defs><clipPath id={`tb-${kind}`}><ellipse rx={150} ry={92} /></clipPath></defs>
    <ellipse rx={164} ry={106} fill="white" stroke={OUT} strokeWidth={5} />
    {kind === "q" ? (
      <g><path d="M-30 -28 Q-28 -66 4 -66 Q40 -64 38 -30 Q36 -6 6 6 L6 24" stroke="#e8590c" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={6} cy={56} r={13} fill="#e8590c" /></g>
    ) : (
      <g clipPath={`url(#tb-${kind})`}>
        <rect x={-170} y={-110} width={340} height={220} fill={kind === "dry" ? "#ffd8a8" : "#c5e8ff"} />
        <circle cx={84} cy={-52} r={24} fill={kind === "dry" ? "#ff8c1a" : "#ffd43b"} />
        <rect x={-170} y={0} width={340} height={120} fill={kind === "dry" ? "#d9a760" : "#8ce05a"} />
        {kind === "dry" ? (
          <g><ellipse cx={0} cy={38} rx={116} ry={32} fill="#b98546" stroke="#8a5a2b" strokeWidth={4} />
            <path d="M-90 34 L-50 44 L-30 26 L0 46 L34 28 L60 44 L92 34 M-30 26 L-40 12 M34 28 L44 12 M0 46 L-6 64" stroke="#6b431c" strokeWidth={4.5} fill="none" /></g>
        ) : (
          <g><path d="M-170 0 L-104 -56 L-52 -8 L-6 -44 L50 0 Z" fill="#51cf66" /><ellipse cx={0} cy={46} rx={152} ry={50} fill="#339af0" stroke="#1971c2" strokeWidth={4} />
            {[0, 1, 2].map((i) => <path key={i} d={`M${-90 + i * 60 + Math.sin(t / 14 + i) * 8} ${34 + (i % 2) * 22} q18 -8 36 0`} stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />)}</g>
        )}
      </g>
    )}
  </g>
);

// ---------- the heron's "lake": a flat stone with an empty plate, spoon and napkin (origin = ground) ----------
export const DinnerRock: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="drock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ced4da" /><stop offset="1" stopColor="#868e96" /></linearGradient></defs>
    <ellipse cx={0} cy={2} rx={215} ry={16} fill="rgba(0,0,0,0.15)" />
    <path d="M-200 0 Q-214 -84 -150 -104 Q0 -126 150 -104 Q214 -84 200 0 Z" fill="url(#drock)" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-120 -40 l34 12 l20 -16 M60 -30 l40 10" stroke="#6c757d" strokeWidth={5} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={-108} rx={104} ry={27} fill="#f1f3f5" stroke={OUT} strokeWidth={5} /><ellipse cx={0} cy={-111} rx={74} ry={16} fill="#dee2e6" stroke="#adb5bd" strokeWidth={4} />
    <path d="M-30 -116 q30 -8 56 0" stroke="white" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(t / 8)} />
    <g transform="translate(136 -108) rotate(12)"><path d="M0 8 L0 -58" stroke={OUT} strokeWidth={13} strokeLinecap="round" /><path d="M0 8 L0 -58" stroke="#ced4da" strokeWidth={7} strokeLinecap="round" /><ellipse cx={0} cy={-76} rx={15} ry={22} fill="#e9ecef" stroke={OUT} strokeWidth={4} /></g>
    <g transform="translate(-140 -106) rotate(-10)"><path d="M0 8 L0 -84 M-13 -92 L-13 -66 Q0 -50 13 -66 L13 -92" stroke={OUT} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M0 8 L0 -84 M-13 -92 L-13 -66 Q0 -50 13 -66 L13 -92" stroke="#ced4da" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
  </g>
);
