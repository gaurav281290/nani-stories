// Nani's Story Garden: thirty-third character set (The Boy Who Cried Wolf). Original artwork.
// Same style as art2-32: dark outline, soft gradient shading, rounded friendly shapes.
import React from "react";
import { Legs, legs } from "./art7";

const OUT = "#3b2414";
export const WOLF_GREY = "#868e96";
const blink = (t: number, seed = 0) => ((t + seed * 41) % 120 < 4 ? 0.12 : 1);

const Defs33: React.FC = () => (
  <defs>
    <radialGradient id="wl33" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#dee2e6" /></radialGradient>
    <radialGradient id="fc33" cx="0.4" cy="0.3" r="0.9"><stop offset="0" stopColor="#6b5a4c" /><stop offset="1" stopColor="#3f322a" /></radialGradient>
    <linearGradient id="fn33" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9a066" /><stop offset="1" stopColor="#8a5a2b" /></linearGradient>
  </defs>
);

// woolly cloud outline around (0,0): bumps of radius r on an ellipse rx x ry
const wool = (rx: number, ry: number, n: number, r: number) => {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
    if (i === 0) d += `M${x.toFixed(1)} ${y.toFixed(1)} `;
    else d += `A${r} ${r} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d + "Z";
};

// ---------- a woolly sheep (side view, ~190 tall at scale 1, origin = feet, faces right) ----------
// actions: idle walk run happy eat (head down to the grass) scared (shakes, eyes wide) sleep  · kind "lamb" = small with a pink bow · kind "granny" = spectacles + purple shawl
export const Sheep: React.FC<{ t: number; action: string; talk: number; kind?: string; seed?: number }> = ({ t, action, talk, kind, seed = 0 }) => {
  const is = (...a: string[]) => a.includes(action);
  const tt = t + seed * 23;
  const bob = is("happy") ? -Math.abs(Math.sin(tt / 5)) * 16 : is("run") ? -Math.abs(Math.sin(tt / 2.2)) * 12 : is("walk") ? -Math.abs(Math.sin(tt / 4)) * 4 : Math.sin(tt / 13) * 2;
  const shake = is("scared") ? Math.sin(tt * 1.7) * 3 : 0;
  const m = talk;
  const headRot = is("eat") ? 38 : is("scared") ? -8 : is("sleep") ? 16 : Math.sin(tt / 18) * 4;
  const lamb = kind === "lamb";
  return (
    <g transform={`translate(${shake} 0) scale(${lamb ? 0.72 : 1})`}>
      <Defs33 />
      <ellipse cx={4} cy={2} rx={86} ry={10} fill="rgba(0,0,0,0.15)" />
      <g transform={`translate(0 ${bob})`}>
        {!is("sleep") && <Legs s={is("scared") ? 0 : legs(action === "happy" ? "idle" : action, tt)} fill="#4a3c32" hoof="#2b1a0e" h={52} />}
        {/* tail puff */}
        <circle cx={-86} cy={-104 + Math.sin(tt / 5) * 3} r={16} fill="url(#wl33)" stroke={OUT} strokeWidth={4} />
        {/* woolly body */}
        <g transform={`translate(0 ${is("sleep") ? -48 : -92})`}>
          <path d={wool(84, 46, 14, 22)} fill="url(#wl33)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-40 -18 q10 -10 20 0 M0 -26 q10 -10 20 0 M-20 10 q10 -10 20 0 M24 4 q10 -10 20 0" stroke="#ced4da" strokeWidth={4} fill="none" strokeLinecap="round" />
          {kind === "granny" && <g><path d="M-62 -34 Q-10 -62 52 -36 L58 6 Q30 -6 0 14 Q-30 -4 -58 8 Z" fill="#9775fa" stroke={OUT} strokeWidth={4} strokeLinejoin="round" /><path d="M-50 -10 Q0 -26 50 -12" stroke="#ffd43b" strokeWidth={5} fill="none" strokeDasharray="4 10" strokeLinecap="round" /></g>}
        </g>
        {/* head */}
        <g transform={`translate(78 ${is("sleep") ? -64 : -112}) rotate(${headRot})`}>
          {/* ear */}
          <path d={`M-6 -14 Q-36 ${-4 + Math.sin(tt / 9) * 4} -42 ${14 + Math.sin(tt / 9) * 6} Q-18 16 -2 2 Z`} fill="#4a3c32" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <path d="M-14 -12 Q-10 -46 22 -44 Q56 -40 62 -6 Q66 26 34 34 Q-2 38 -14 10 Z" fill="url(#fc33)" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          {/* woolly top-knot */}
          <path d={wool(26, 14, 8, 9)} transform="translate(16 -42)" fill="url(#wl33)" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
          {lamb && <g transform="translate(-2 -46)"><path d="M0 0 L-18 -12 L-18 12 Z M0 0 L18 -12 L18 12 Z" fill="#f783ac" stroke={OUT} strokeWidth={3} strokeLinejoin="round" /><circle r={6} fill="#e64980" stroke={OUT} strokeWidth={3} /></g>}
          {is("sleep")
            ? <path d="M18 -10 Q28 -2 38 -10" stroke="#f8f9fa" strokeWidth={4} fill="none" strokeLinecap="round" />
            : <g transform={`translate(30 -10) scale(${is("scared") ? 1.25 : 1} ${(is("scared") ? 1.25 : 1) * blink(tt, 3 + seed)})`}>
              <ellipse rx={10} ry={12} fill="white" stroke={OUT} strokeWidth={2.5} />
              <circle cx={3} cy={is("eat") ? 4 : 1} r={6} fill="#1b1b1b" /><circle cx={5} cy={-2} r={2.2} fill="white" />
            </g>}
          {kind === "granny" && !is("sleep") && <g><circle cx={30} cy={-10} r={16} fill="rgba(255,255,255,0.22)" stroke="#5f3dc4" strokeWidth={4} /><path d="M14 -12 L-4 -16" stroke="#5f3dc4" strokeWidth={4} strokeLinecap="round" /></g>}
          <circle cx={48} cy={14} r={6} fill="#f08c8c" opacity={0.55} />
          {m > 0.05 || is("scared")
            ? <ellipse cx={46} cy={24} rx={8} ry={3 + Math.max(m, 0.4) * 7} fill="#7a2626" stroke="#f1e3d3" strokeWidth={2} />
            : <path d="M38 22 Q46 28 54 22" stroke="#f1e3d3" strokeWidth={3} fill="none" strokeLinecap="round" />}
        </g>
        {is("eat") && <path d="M120 -6 l6 -22 M132 -4 l10 -20 M110 -4 l-2 -20" stroke="#2f9e44" strokeWidth={6} strokeLinecap="round" />}
        {is("sleep") && <text x={130} y={-130 + Math.sin(tt / 10) * 6} fontSize={40} fontWeight={800} fill="#4263eb" stroke="#fff" strokeWidth={3} paintOrder="stroke">z z</text>}
      </g>
    </g>
  );
};

// ---------- a wooden sheep pen with n sheep inside (origin = bottom middle; ~620 wide at scale 1) ----------
// The fence is drawn in front of the sheep so they peek over it; a gate on the right, open (kind "open") or shut.
export const SheepFold: React.FC<{ t: number; n: number; open?: boolean }> = ({ t, n, open }) => {
  const xs = [-225, -95, 35, 165, -160, 100];
  return (
    <g>
      <Defs33 />
      <ellipse cx={0} cy={6} rx={330} ry={18} fill="rgba(0,0,0,0.14)" />
      {[...Array(Math.min(n, 6))].map((_, i) => (
        <g key={i} transform={`translate(${xs[i]} ${i >= 4 ? -70 : -40}) scale(${i >= 4 ? 0.58 : 0.7})`}>
          <Sheep t={t} action={i % 2 ? "happy" : "idle"} talk={0} seed={i} />
        </g>
      ))}
      {/* fence: posts + two rails */}
      {[-300, -180, -60, 60, 180].map((x) => <rect key={x} x={x - 12} y={-96} width={24} height={96} rx={6} fill="url(#fn33)" stroke={OUT} strokeWidth={4} />)}
      {[-74, -34].map((y) => <rect key={y} x={-312} y={y} width={504} height={20} rx={8} fill="url(#fn33)" stroke={OUT} strokeWidth={4} />)}
      {/* gate */}
      <g transform={`translate(196 0) ${open ? "skewY(-18) scale(0.55 1)" : ""}`}>
        <rect x={0} y={-96} width={24} height={96} rx={6} fill="url(#fn33)" stroke={OUT} strokeWidth={4} />
        <rect x={96} y={-96} width={24} height={96} rx={6} fill="url(#fn33)" stroke={OUT} strokeWidth={4} />
        {[-74, -34].map((y) => <rect key={y} x={0} y={y} width={120} height={18} rx={8} fill="url(#fn33)" stroke={OUT} strokeWidth={4} />)}
        <path d="M12 -24 L108 -82" stroke={OUT} strokeWidth={14} strokeLinecap="round" /><path d="M12 -24 L108 -82" stroke="#c98a4b" strokeWidth={8} strokeLinecap="round" />
      </g>
      <rect x={312} y={-96} width={24} height={96} rx={6} fill="url(#fn33)" stroke={OUT} strokeWidth={4} />
    </g>
  );
};

// ---------- a big "help!" shout bubble (origin = centre; tail points down-left). kind "wolf" shows a wolf face. ----------
export const ShoutBubble: React.FC<{ t: number; kind?: string }> = ({ t, kind }) => {
  const s = 1 + Math.sin(t / 3) * 0.04;
  let d = "";
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, r = i % 2 ? 110 : 150;
    d += `${i ? "L" : "M"}${(Math.cos(a) * r * 1.3).toFixed(1)} ${(Math.sin(a) * r * 0.8).toFixed(1)} `;
  }
  return (
    <g transform={`scale(${s})`}>
      <path d={d + "Z"} fill="#fff3bf" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      {kind === "wolf" ? (
        <g transform="translate(0 6)">
          <path d="M-62 -30 L-44 -86 L-14 -44 Z M62 -30 L44 -86 L14 -44 Z" fill={WOLF_GREY} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-70 -20 Q-70 -60 0 -62 Q70 -60 70 -20 Q66 30 0 60 Q-66 30 -70 -20 Z" fill={WOLF_GREY} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d="M-30 20 Q0 4 30 20 Q20 52 0 60 Q-20 52 -30 20 Z" fill="#dee2e6" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <ellipse cx={0} cy={22} rx={12} ry={9} fill="#1b1b1b" />
          {[-28, 28].map((x) => <g key={x}><ellipse cx={x} cy={-14} rx={11} ry={13} fill="#fff" stroke={OUT} strokeWidth={3} /><circle cx={x + 2} cy={-12} r={6} fill="#1b1b1b" /></g>)}
          <path d="M-44 -36 L-14 -26 M44 -36 L14 -26" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
        </g>
      ) : (
        <text x={0} y={34} textAnchor="middle" fontSize={120} fontWeight={800} fill="#e03131" stroke={OUT} strokeWidth={5} paintOrder="stroke">!!!</text>
      )}
    </g>
  );
};

// ---------- the "true or not?" badge for the moral (origin = centre) ----------
export const TruthBadge: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(0 ${Math.sin(t / 10) * 5})`}>
    <circle r={84} fill="#d3f9d8" stroke={OUT} strokeWidth={6} />
    <path d="M-38 2 L-10 30 L42 -30" stroke="#2b8a3e" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

// Gopal the shepherd boy is a Man look "gopal" (art7), carrying a crook unless his hands are busy.
