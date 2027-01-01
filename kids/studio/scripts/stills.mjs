// Render one still per scene (60% in) and tile them: node scripts/stills.mjs <props.json> <publicDir> <outDir>
import path from "node:path"; import fs from "node:fs"; import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler"; import { selectComposition, renderStill } from "@remotion/renderer";
const [propsFile, pub, out, fracArg, scaleArg, onlyArg] = process.argv.slice(2); // optional: frac (0.6), scale (0.25), only="3,16"
const frac = Number(fracArg || 0.6), scale = Number(scaleArg || 0.25), only = onlyArg ? onlyArg.split(",").map(Number) : null;
const props = JSON.parse(fs.readFileSync(propsFile, "utf8"));
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve(pub) });
const composition = await selectComposition({ serveUrl, id: "NaniStory", inputProps: props });
const files = [];
for (const [i, s] of props.scenes.entries()) {
  if (only && !only.includes(i)) continue;
  const f = path.join(out, `s${String(i).padStart(2, "0")}.jpg`);
  await renderStill({ serveUrl, composition, inputProps: props, frame: Math.round(s.startFrame + s.durationInFrames * frac), output: f, imageFormat: "jpeg", scale });
  files.push(f);
}
if (only) { console.log("stills", files.join(" ")); process.exit(0); }
const portrait = composition.height > composition.width, cols = portrait ? 6 : 4, W = composition.width / 4, H = composition.height / 4;
execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...files.flatMap((f) => ["-i", f]), "-filter_complex",
  `${files.map((_, i) => `[${i}:v]`).join("")}xstack=inputs=${files.length}:layout=${files.map((_, i) => `${(i % cols) * W}_${Math.floor(i / cols) * H}`).join("|")}:fill=black`, path.join(out, "sheet.jpg")]);
console.log("sheet", path.join(out, "sheet.jpg"));
