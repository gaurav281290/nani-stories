import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { fontFamily } from "./Story";

// Generic thumbnail for automatically made episodes: a clean frame of the story (no captions) + the big title,
// in the same title style as the hand-made thumbnails in Brand.tsx.
export type FrameThumbProps = { title: string; lang: "en" | "hi"; image: string };
export const FrameThumb: React.FC<FrameThumbProps> = ({ title, lang, image }) => (
  <AbsoluteFill style={{ backgroundColor: "#ffe8a3" }}>
    <Img src={staticFile(image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    <AbsoluteFill style={{ alignItems: "flex-start", padding: "30px 40px" }}>
      <div style={{ fontFamily, fontWeight: 800, fontSize: lang === "hi" ? 120 : 112, color: "#fff", lineHeight: 1.15,
        textShadow: "0 0 0 #000, -6px -6px 0 #a61e4d, 6px -6px 0 #a61e4d, -6px 6px 0 #a61e4d, 6px 6px 0 #a61e4d, 0 12px 20px rgba(0,0,0,0.35)", maxWidth: 760 }}>
        {title}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);
