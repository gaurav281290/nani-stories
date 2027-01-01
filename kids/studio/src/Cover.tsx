// Channel cover (YouTube banner, 2560x1440). Own entry point (cover-index.ts), so the daily story render is unaffected.
// YouTube crops: phones show only x 507-2053, y 508-932; desktop shows the full width of y 508-932; TV shows everything.
import React from "react";
import { AbsoluteFill, Still } from "remotion";
import { C, Crow, Flower, Nani, Tree } from "./art";
import { Monkey } from "./art2";
import { Hare, Lion } from "./art3";
import { Tortoise } from "./art4";
import { Dove, Mouse } from "./art6";
import { Sparrow } from "./art8";
import { Elephant } from "./art9";
import { Suraj } from "./art35";
import { fontFamily } from "./Story";

const cols = [C.marigold, "#f06595", "#fcc419", "#ff6b6b", "#cc5de8"];
const at = (x: number, y: number, s: number, flip = false) => `translate(${x} ${y}) scale(${flip ? -s : s} ${s})`;

export const Cover: React.FC = () => {
  const W = 2560, H = 1440, gy = 830;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="cs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4dabf7" /><stop offset="0.6" stopColor="#ffe8cc" /></linearGradient>
          <linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ce05a" /><stop offset="1" stopColor="#4c9a2a" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#cs)" />
        <g transform={at(2100, 250, 0.9)}><Suraj t={30} action="happy" talk={0} /></g>
        {[[330, 230, 1.3], [1150, 170, 1.5], [1700, 330, 1], [760, 400, 0.9]].map(([x, y, s], i) => (
          <g key={i} transform={at(x, y, s)}><ellipse rx={130} ry={50} fill="white" /><circle cx={-60} cy={-24} r={52} fill="white" /><circle cx={40} cy={-40} r={64} fill="white" /></g>
        ))}
        <path d={`M0 ${gy - 60} Q500 ${gy - 260} 1200 ${gy - 90} T${W} ${gy - 140} L${W} ${gy + 20} L0 ${gy + 20} Z`} fill="#69db7c" />
        <rect y={gy} width={W} height={H - gy} fill="url(#cg)" />
        <g transform={at(60, 880, 1.15)}><Tree t={0} /></g>
        <g transform={at(2510, 880, 1.15)}><Tree t={10} /></g>
        <g transform={at(255, 915, 0.95)}><Elephant t={30} action="happy" talk={0} /></g>
        <g transform={at(650, 925, 0.92)}><Nani t={0} talk={0} action="wave" /></g>
        <g transform={at(1870, 918, 1.0, true)}><Monkey t={30} action="happy" talk={0} /></g>
        <g transform={at(2345, 915, 0.95, true)}><Lion t={30} action="happy" talk={0} /></g>
        <g transform={at(2000, 922, 0.9, true)}><Hare t={30} action="happy" talk={0} /></g>
        <g transform={at(1500, 1210, 1.3, true)}><Tortoise t={30} action="happy" talk={0} /></g>
        <g transform={at(1000, 1210, 1.4)}><Mouse t={30} action="wave" talk={0} /></g>
        <g transform={at(620, 1210, 1.2)}><Crow t={30} action="idle" talk={0} /></g>
        <g transform={at(1950, 1210, 1.6, true)}><Sparrow t={30} action="happy" talk={0} /></g>
        <g transform={at(560, 420, 1.1)}><Dove t={30} action="fly" talk={0} /></g>
        {[...Array(18)].map((_, i) => (
          <g key={i} transform={at(60 + i * 145, H - 25 - (i % 2) * 40, 1.5)}><Flower t={i * 7} color={cols[i % 5]} /></g>
        ))}
      </svg>
      <div style={{ position: "absolute", left: 790, width: 1000, top: 545, textAlign: "center", fontFamily, lineHeight: 1.2 }}>
        <div style={{ fontWeight: 800, fontSize: 128, color: "#a61e4d", whiteSpace: "nowrap", WebkitTextStroke: "18px #fff", paintOrder: "stroke fill", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.22))" }}>नानी की कहानियाँ</div>
        <div style={{ fontWeight: 800, fontSize: 78, color: "#e8590c", marginTop: -6, WebkitTextStroke: "12px #fff", paintOrder: "stroke fill" }}>Nani's Story Garden</div>
        <div style={{ display: "inline-block", marginTop: 14, background: "#a61e4d", color: "#fff", borderRadius: 40, padding: "8px 36px 2px", fontWeight: 600, fontSize: 42 }}>पंचतंत्र · जातक · लोक कथाएँ</div>
      </div>
    </AbsoluteFill>
  );
};
export const CoverRoot: React.FC = () => <Still id="Cover" component={Cover} width={2560} height={1440} />;
