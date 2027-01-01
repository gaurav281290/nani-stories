// Nani's Story Garden: thirty-ninth set (Tit for Tat: the Jackal and the Camel). Original artwork.
// Same style as art2-38: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Jackal } from "./art5";

const OUT = "#3b2414";
const blink = (t: number, k: number) => ((t + k * 37) % 110 < 4 ? 0.12 : 1);

const Defs39: React.FC = () => (
  <defs>
    <linearGradient id="cm39" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2c48d" /><stop offset="1" stopColor="#c98a4b" /></linearGradient>
    <radialGradient id="ch39" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#f8d6a8" /><stop offset="1" stopColor="#d9a066" /></radialGradient>
    <linearGradient id="cd39" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d39a5c" /><stop offset="1" stopColor="#a86b34" /></linearGradient>
    <linearGradient id="sc39" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#82c91e" /><stop offset="0.5" stopColor="#d8f5a2" /><stop offset="1" stopColor="#66a80f" /></linearGradient>
    <linearGradient id="wt39" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" stopOpacity="0.95" /><stop offset="1" stopColor="#1971c2" stopOpacity="0.95" /></linearGradient>
  </defs>
);

// ---------- camel head, origin = middle of the head, faces right
const CamelHead: React.FC<{ t: number; action: string; m: number; chew: number }> = ({ t, action, m, chew }) => {
  const is = (...a: string[]) => a.includes(action);
  const happy = is("happy", "laugh"), sad = is("sad", "sorry"), sly = is("sly"), angry = is("angry");
  return (
    <g>
      {/* ear */}
      <g transform={`rotate(${sad ? 30 : Math.sin(t / 20) * 6} -40 -24)`}>
        <ellipse cx={-44} cy={-34} rx={11} ry={20} fill="url(#cd39)" stroke={OUT} strokeWidth={4} transform="rotate(-25 -44 -34)" />
      </g>
      {/* skull + long snout */}
      <path d="M-58 -6 Q-58 -40 -20 -42 Q30 -44 66 -22 Q92 -8 92 14 Q92 34 66 36 L-20 34 Q-58 30 -58 -6 Z" fill="url(#ch39)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
      {/* tuft of hair on top */}
      <path d="M-40 -40 Q-36 -58 -24 -46 Q-18 -62 -6 -46 Q2 -58 8 -42" fill="#b97a3c" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
      {/* nostril */}
      <path d="M78 2 Q84 -2 86 6" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* lips / mouth (droopy upper lip, chewing lower lip) */}
      {m > 0.06 ? (
        <g>
          <path d={`M40 30 Q66 ${30 + m * 30} 88 28 L88 24 Q64 24 40 26 Z`} fill="#8c2f39" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
          {m > 0.35 && <rect x={62} y={26} width={12} height={7} rx={2} fill="white" stroke={OUT} strokeWidth={1.5} />}
        </g>
      ) : (
        <path d={sad ? "M44 32 Q66 24 88 30" : happy ? "M42 26 Q66 42 88 26" : `M44 30 Q66 ${33 + chew * 5} 88 ${28 + chew * 3}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
      )}
      <path d={`M60 ${36 + chew * 4} Q76 ${44 + chew * 5} 88 ${34 + chew * 3}`} stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* eye with long lashes */}
      {happy ? (
        <path d="M2 -14 Q16 -28 30 -14" stroke={OUT} strokeWidth={5.5} fill="none" strokeLinecap="round" />
      ) : (
        <g transform={`translate(16 -14) scale(1 ${blink(t, 7)})`}>
          <ellipse rx={13} ry={sad ? 14 : 13} fill="white" stroke={OUT} strokeWidth={3.5} />
          <circle cx={is("think") ? 4 : 3} cy={is("think") ? -4 : sad ? 3 : 1} r={7} fill="#3b2414" />
          <circle cx={6} cy={-3} r={2.5} fill="white" />
          {(sly || is("sorry")) && <rect x={-15} y={-16} width={30} height={13} fill="url(#ch39)" />}
        </g>
      )}
      {[-8, 2, 12].map((dx, i) => <line key={i} x1={8 + dx} y1={-26} x2={4 + dx * 1.3} y2={-36} stroke={OUT} strokeWidth={3} strokeLinecap="round" />)}
      {/* brow */}
      <path d={angry ? "M0 -32 L32 -24" : sad ? "M2 -26 L30 -34" : sly ? "M0 -30 Q16 -34 32 -26" : "M0 -30 Q16 -38 32 -30"} stroke="#8a5a2b" strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={30} cy={8} r={8} fill="#f08c8c" opacity={0.35} />
      {sad && <ellipse cx={22} cy={4 + ((t * 1.2) % 26)} rx={4} ry={6} fill="#74c0fc" opacity={0.85} />}
    </g>
  );
};

// ---------- Lambu the camel (side view, ~480 tall at scale 1, origin = feet, faces right)
// actions: idle, walk, run, eat (head down, chewing), happy, laugh, sad, sorry, think, sly, angry,
//          wade (stands in the river: origin = WATER SURFACE, legs hidden), roll (wade + rolls over with big splashes)
export const Camel: React.FC<{ t: number; action: string; talk: number }> = ({ t, action, talk }) => {
  const is = (...a: string[]) => a.includes(action);
  const water = is("wade", "roll");
  const walk = is("walk", "run"), run = is("run");
  const step = walk ? Math.sin(t / (run ? 2.8 : 4.5)) * (run ? 22 : 12) : 0;
  const bob = water ? Math.sin(t / 9) * 4 : walk ? -Math.abs(Math.sin(t / (run ? 2.8 : 4.5))) * (run ? 12 : 5) : is("happy", "laugh") ? -Math.abs(Math.sin(t / 6)) * 10 : Math.sin(t / 15) * 2;
  const eat = is("eat");
  const chew = eat || is("idle") ? (Math.sin(t / 3) + 1) / 2 : 0;
  const m = Math.max(talk, is("laugh") ? 0.45 + 0.3 * Math.sin(t / 2.2) : 0);
  const neckRot = eat ? 62 : is("sad", "sorry") ? 16 : is("think") ? -6 : is("happy", "laugh") ? -4 : Math.sin(t / 22) * 3;
  const roll = is("roll") ? 24 + Math.sin(t / 5) * 8 : 0;
  const tail = Math.sin(t / 11) * 10;
  const WL = -170; // water line (body coordinates) when wading
  const body = (
    <g>
      {!water && <ellipse cx={10} cy={2} rx={150} ry={14} fill="rgba(0,0,0,0.15)" />}
      {/* tail */}
      <g transform={`rotate(${tail} -138 -290)`}>
        <path d="M-138 -290 Q-160 -250 -152 -214" stroke={OUT} strokeWidth={12} fill="none" strokeLinecap="round" />
        <path d="M-138 -290 Q-160 -250 -152 -214" stroke="#c98a4b" strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M-160 -220 L-150 -190 L-142 -218 Z" fill="#8a5a2b" stroke={OUT} strokeWidth={3} />
      </g>
      {/* far legs */}
      {[[-90, -step], [80, step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} -240)`}>
          <path d={`M${x - 16} -250 L${x - 10} -130 Q${x - 14} -112 ${x - 8} -96 L${x - 6} -10 L${x + 12} -10 L${x + 12} -96 Q${x + 18} -112 ${x + 12} -130 L${x + 18} -250 Z`} fill="url(#cd39)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={x + 4} cy={-8} rx={22} ry={10} fill="#8a5a2b" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {/* body + hump */}
      <path d="M-150 -270 Q-150 -330 -96 -338 Q-70 -440 4 -440 Q70 -440 84 -338 Q150 -330 150 -272 Q150 -210 70 -208 L-80 -208 Q-150 -212 -150 -270 Z" fill="url(#cm39)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
      <path d="M-40 -420 Q4 -436 44 -416" stroke="#fff4e6" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.5} />
      <ellipse cx={0} cy={-222} rx={100} ry={14} fill="#fff4e6" opacity={0.45} />
      {/* colourful saddle blanket on the hump (Indian camel) */}
      <path d="M-70 -350 Q4 -372 74 -350 L66 -300 Q4 -318 -62 -300 Z" fill="#e64980" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d="M-62 -300 Q4 -318 66 -300" stroke="#fcc419" strokeWidth={8} fill="none" />
      {[-50, -20, 10, 40].map((x) => <circle key={x} cx={x + 6} cy={-292 + Math.abs(x) * 0.05} r={6} fill="#fcc419" stroke={OUT} strokeWidth={2} />)}
      {/* near legs */}
      {[[-60, step], [110, -step]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${s} ${x} -240)`}>
          <path d={`M${x - 18} -250 L${x - 12} -130 Q${x - 16} -112 ${x - 10} -96 L${x - 8} -10 L${x + 14} -10 L${x + 14} -96 Q${x + 20} -112 ${x + 14} -130 L${x + 20} -250 Z`} fill="url(#cm39)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={x + 4} cy={-8} rx={24} ry={11} fill="#a86b34" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {/* neck + head (rotates down to eat) */}
      <g transform={`rotate(${neckRot} 120 -300)`}>
        <path d="M100 -330 C150 -330 176 -390 180 -470 L228 -470 C226 -380 196 -280 132 -250 Z" fill="url(#cm39)" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        <path d="M196 -440 C194 -380 176 -320 140 -282" stroke="#fff4e6" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.45} />
        <g transform={`translate(214 -490) rotate(${eat ? -40 : 0})`}>
          <CamelHead t={t} action={action} m={m} chew={chew} />
        </g>
        {/* tassel necklace */}
        <path d="M138 -300 Q170 -290 200 -320" stroke="#fcc419" strokeWidth={6} fill="none" />
        {[150, 168, 186].map((x, i) => <path key={x} d={`M${x} ${-296 - i * 6} l-5 16 l10 0 Z`} fill="#f03e3e" stroke={OUT} strokeWidth={2} />)}
      </g>
      {is("think") && [0, 1, 2].map((i) => <circle key={i} cx={300 + i * 22} cy={-560 - i * 26} r={6 + i * 4} fill="white" stroke={OUT} strokeWidth={3} opacity={0.9} />)}
    </g>
  );
  if (!water) return <g transform={`translate(0 ${bob})`}><Defs39 />{body}</g>;
  // in the river: shift so the water line sits at the origin, hide everything below it
  const sp = (t % 24) / 24;
  return (
    <g>
      <Defs39 />
      <defs><clipPath id="cw39"><rect x={-900} y={-1400} width={1800} height={1400 + 6} /></clipPath></defs>
      <g clipPath="url(#cw39)">
        <g transform={`translate(0 ${-WL + bob + roll * 2.2}) rotate(${roll} 0 -260)`}>{body}</g>
      </g>
      {/* ripples */}
      <ellipse cx={0} cy={4} rx={200 + Math.sin(t / 6) * 10} ry={18} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth={6} />
      <ellipse cx={0} cy={4} rx={260 + Math.sin(t / 7) * 12} ry={24} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={4} />
      {is("roll") && [...Array(9)].map((_, i) => {
        const a = (i / 8) * Math.PI, q = (sp + i * 0.11) % 1;
        return <ellipse key={i} cx={Math.cos(a) * (120 + q * 160)} cy={-Math.sin(a) * (40 + q * 200) + q * q * 120} rx={12} ry={16} fill="#d0ebff" stroke="#1971c2" strokeWidth={3} opacity={1 - q} />;
      })}
    </g>
  );
};

// ---------- the jackal swimming: only the head above the water (origin = water surface), paddling ripples
// action swim (bobs, paddles) | sad | sorry
export const JackalSwim: React.FC<{ t: number; action: string; talk: number; tint?: string }> = ({ t, action, talk, tint }) => {
  const bob = Math.sin(t / 4) * 5;
  return (
    <g>
      <defs><clipPath id="js39"><rect x={-500} y={-900} width={1000} height={900 + 4} /></clipPath></defs>
      <g clipPath="url(#js39)">
        <g transform={`translate(-110 ${130 + bob})`}><Jackal t={t} action={action === "swim" ? "scared" : action} talk={talk} tint={tint} /></g>
      </g>
      {[0, 1].map((i) => <ellipse key={i} cx={0} cy={4} rx={90 + i * 50 + ((t * 2 + i * 30) % 40)} ry={12 + i * 6} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={5 - i * 2} />)}
      {action === "swim" && [0, 1, 2].map((i) => <circle key={i} cx={-130 - i * 26 - ((t * 3) % 30)} cy={-6 - i * 4} r={7 - i * 2} fill="#d0ebff" stroke="#1971c2" strokeWidth={2} />)}
    </g>
  );
};

// ---------- water drips falling off a wet jackal (overlay, origin = the jackal's feet)
export const Drips: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[-80, -30, 20, 70, 120, 150].map((x, i) => {
      const q = ((t + i * 9) % 30) / 30;
      return <path key={i} d={`M${x} ${-200 + i * 10 + q * 190} q-7 12 0 16 q7 -4 0 -16 Z`} fill="#74c0fc" stroke="#1971c2" strokeWidth={2} opacity={1 - q * 0.7} />;
    })}
    <path d="M-40 -232 q10 -14 20 0 M40 -244 q10 -14 20 0" stroke="#74c0fc" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

// ---------- a clump of sugarcane (origin = bottom centre, ~380 tall). n = canes (1-6, default 5); kind "eaten" = chewed stumps
export const Sugarcane: React.FC<{ t: number; n?: number; kind?: string; seed?: number }> = ({ t, n = 5, kind, seed = 0 }) => {
  const eaten = kind === "eaten";
  const xs = [0, -46, 46, -90, 90, -22].slice(0, Math.max(1, Math.min(6, n)));
  return (
    <g>
      <Defs39 />
      <ellipse cx={0} cy={4} rx={130} ry={14} fill="rgba(0,0,0,0.15)" />
      {xs.map((x, i) => {
        const h = eaten ? 60 + (i % 2) * 18 : 330 + ((i * 37 + seed * 13) % 60);
        const sway = eaten ? 0 : Math.sin(t / 18 + i + seed) * 3;
        return (
          <g key={i} transform={`translate(${x} 0) rotate(${sway + (x / 30)})`}>
            <rect x={-11} y={-h} width={22} height={h} rx={9} fill="url(#sc39)" stroke={OUT} strokeWidth={3.5} />
            {[...Array(Math.floor(h / 55))].map((_, k) => <path key={k} d={`M-11 ${-28 - k * 55} Q0 ${-22 - k * 55} 11 ${-28 - k * 55}`} stroke="#5c940d" strokeWidth={4} fill="none" />)}
            {eaten ? <path d={`M-11 ${-h} L-6 ${-h - 10} L0 ${-h - 2} L6 ${-h - 12} L11 ${-h}`} fill="#d8f5a2" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
              : [-1, 1, -1].map((k, j) => (
                <path key={j} d={`M0 ${-h + 20 + j * 40} Q${k * 70} ${-h - 10 + j * 40} ${k * 110} ${-h + 40 + j * 46} Q${k * 60} ${-h + 10 + j * 40} 0 ${-h + 34 + j * 40} Z`} fill={j % 2 ? "#51cf66" : "#40c057"} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
              ))}
          </g>
        );
      })}
    </g>
  );
};

// ---------- one sugarcane piece lying down (for the Short counting row), origin = centre
export const CanePiece: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`rotate(${-10 + Math.sin(t / 14) * 3})`}>
    <Defs39 />
    <rect x={-110} y={-13} width={220} height={26} rx={11} fill="url(#sc39)" stroke={OUT} strokeWidth={4} />
    {[-55, 0, 55].map((x) => <path key={x} d={`M${x} -13 Q${x + 6} 0 ${x} 13`} stroke="#5c940d" strokeWidth={4} fill="none" />)}
    <path d="M110 0 Q150 -40 190 -30 Q150 -20 110 4 Z" fill="#40c057" stroke={OUT} strokeWidth={3} />
  </g>
);

// ---------- a row of sugarcane pieces (origin = centre of the row): n pieces (0-6), the first four in a 2x2 grid
export const CaneRow: React.FC<{ t: number; n: number }> = ({ t, n }) => (
  <g>
    {[...Array(Math.max(0, Math.min(6, n)))].map((_, i) => (
      <g key={i} transform={`translate(${(i % 2) * 300 - 150} ${Math.floor(i / 2) * 110 - 55}) scale(0.9)`}><CanePiece t={t + i * 9} /></g>
    ))}
  </g>
);
