import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Baloo2";
import { Bulb, C, Crow, Flower, Hut, Nani, PebblePile, Pot, Rangoli, Tree, Well } from "./art";
import { Croc, Jamun, JamunTree, Monkey, Reeds, RiverScene, Rock } from "./art2";
import { Basket, Bush, Carrot, ForestScene, Hare, Lion, Splash, WellView } from "./art3";
import { Flight, Goose, Lotus, Lotuses, PondScene, SkyScene, Stick, Tortoise } from "./art4";
import { Jackal, Vat } from "./art5";
import { Burrow, Dove, DoveRow, Flock, Grains, Hunter, Mouse, Net } from "./art6";
import { Bubble, Dog, Goat, Man } from "./art7";
import { BigBubble, Cow, GrassHeap, Scale, Sparrow } from "./art8";
import { BigNet, BrokenBurrow, Dust, Elephant, MouseRow } from "./art9";
import { Arrow, JewelTable, Necklace, Nest, NestTree, Palace, Rani, Snake } from "./art10";
import { Crab, DinnerRock, Fish, Heron, ThinkBubble } from "./art11";
import { Bunting, Cucumber, CucumberPatch, DayNight, Donkey, Notes } from "./art13";
import { LockBadge, MangoBox, Planks, Swing, Umbrella, WoodLog } from "./art14";
import { Branches, Fly, Frog, InOutBadge, MudPit, MudSplash, Woodpecker } from "./art15";
import { Hearts, MoodBadge, Moti, RiceTub, Stable } from "./art23";
import { Sparkles, SleepBadge, StoneLion } from "./art16";
import { CoinBubble, CotPandit, DreamFrame, FlourPot, Floury, FullBadge, RoomScene } from "./art17";
import { Banyan, Deer, Pen, Snail, SpeedBadge } from "./art18";
import { FarBank, LengthBadge, Mango, MangoTree, MonkeyBridge } from "./art19";
import { CountBadge, NetBush, Quail, QuailFlock, QuailRow, Squabble } from "./art20";
import { Boulder, Feather, FeatherBubble, FeatherFall, FeatherHeap, FoodTable, SoftBadge, Swan, Woman } from "./art21";
import { ChandaMama, ColdWind, GrassBed, HareMoon, Mountain, Roti, Samosa, ShapeBadge } from "./art22";
import { CartTrain, CoinBag, HundredSign, Nandi, WordsBadge } from "./art24";
import { Bone, LionGape, ThanksBadge } from "./art25";
import { Sapling, Seed, StepBadge } from "./art26";
import { BankScene, ChopBurst, FairBadge, Melon, Otter, SlicePlate } from "./art27";
import { FinishLine, Medal } from "./art29";
import { Ant, AntHill, Grain, GrainPile, Grasshopper, SnowFall, Wheat } from "./art30";
import { FOX_ORANGE, GrapeBunch, GrapeVine, GrapeWish } from "./art31";
import { BoneBowl, BoneWish, DogReflect, LogBridge } from "./art32";
import { Sheep, SheepFold, ShoutBubble, TruthBadge, WOLF_GREY } from "./art33";
import { MiniRoti, RotiPlate } from "./art34";
import { CloudRow, FoldedShawl, Pawan, Suraj, Traveller } from "./art35";
import { EggBubble, EggNest, GoldenEgg } from "./art36";
import { Cage, Tiger } from "./art37";
import { RollDrum } from "./art38";
import { Camel, CaneRow, Drips, JackalSwim, Sugarcane } from "./art39";
import { Root as CrocRoot, CrocBite, CrocLand, DenEyes, DragMarks, CrocRow, ThinkBadge } from "./art41";
import { Antler, ClayLump, Matka, PotRow, PotterWheel, KhichdiPot, LeafPlates, MudBeak, CleanBadge } from "./art40";
import { Drum, DrumTree, NoiseBubble, SoundWaves, VolumeBadge } from "./art12";

export const { fontFamily } = loadFont("normal", { weights: ["600", "800"], subsets: ["latin", "devanagari"] });

type XY = { x: number; y: number };
export type ActorSpec = {
  who: "crocbite" | "crocland" | "kumhar" | "camel" | "jackalswim" | "dholak" | "tiger" | "suraj" | "pawan" | "musafir" | "gopal" | "wolf" | "sheep" | "fox" | "ant" | "grasshopper" | "otter" | "liongape" | "nandi" | "carttrain" | "ramu" | "moti" | "mantri" | "baba" | "chandamama" | "swan" | "kamla" | "gudiya" | "quail" | "quailflock" | "deer" | "raja" | "cotpandit" | "akku" | "bakku" | "tikku" | "sonu" | "woodpecker" | "fly" | "frog" | "carpenter" | "donkey" | "farmer" | "heron" | "crab" | "fish" | "nani" | "crow" | "monkey" | "croc" | "crocwife" | "lion" | "hare" | "tortoise" | "goose" | "flight" | "jackal" | "dove" | "mouse" | "hunter" | "flock" | "pandit" | "thug" | "goat" | "dog" | "deenu" | "seth" | "cow" | "sparrow" | "elephant" | "kajri" | "snake" | "rani" | "guard" | "guard2";
  x: number; y: number; s?: number; flip?: boolean;
  action?: string; to?: XY; talk?: boolean;
  path?: { from: XY; to: XY; loops: number };
  on?: number; dx?: number; dy?: number; // ride on another actor (index), offset in screen fractions
  jumpTo?: XY; // arc jump
  kind?: string; goat?: boolean; // dholak: lamb (Chhotu peeks out) | closed; actions roll | idle | bump · quail: king | chinu | minu | a | b | titar; deer: king | doe | fawn | herd; thug look "a" | "b" | "c"; pandit carries the goat; pandit kind "flour" = covered in flour
  roti?: boolean; // crow: holds a small roti in the beak
  necklace?: boolean; // crow: carries the necklace in the beak; rani: wears it
  royal?: boolean; // elephant: red and gold blanket (with rider "moti": Moti sits in the trunk)
  rider?: string; riderTalk?: boolean; // heron: carries Keku the crab (his action), who may be the one talking
  tail?: string; // monkey: "log" = tail hangs in the split log, "patch" = bandaged
  calf?: boolean; garland?: boolean; yoke?: boolean; // nandi the bull
  hold?: string; // otter / jackal: holds a melon piece ("end" | "middle" | "half" | "slice")
  bone?: boolean; stick?: boolean; // liongape: bone stuck in the throat, twig propping the jaws; dog: carries a bone in the mouth (tint = collar colour)
  n?: number; rope?: number; // carttrain: number of carts, rope length to the bull (action "roll" = wheels turn)
  load?: boolean; // donkey: carries baskets of cucumbers
  tint?: string; crown?: boolean; // jackal fur colour, king's crown (jackal, dove, mouse, elephant, monkey)
  appearAt?: number; // show this actor only after this fraction of the scene
  vanishAt?: number; // hide this actor after this fraction of the scene (e.g. jumped into a well)
};
export type PropSpec = {
  what: "root" | "deneyes" | "dragmarks" | "crocrow" | "thinkbadge" | "antler" | "clay" | "matka" | "potrow" | "potterwheel" | "khichdi" | "leafplates" | "cleanbadge" | "sugarcane" | "canerow" | "cage" | "goldegg" | "eggnest" | "eggbubble" | "cloudrow" | "shawl" | "rotiplate" | "miniroti" | "sheepfold" | "shoutbubble" | "truthbadge" | "logbridge" | "dogreflect" | "bonewish" | "bonebowl" | "grapevine" | "grapes" | "grapewish" | "anthill" | "grainpile" | "grain" | "wheat" | "finishline" | "medal" | "melon" | "sliceplate" | "fairbadge" | "chop" | "sapling" | "seed" | "stepbadge" | "bone" | "thanksbadge" | "hundredsign" | "coinbag" | "wordsbadge" | "stable" | "ricetub" | "hearts" | "moodbadge" | "carrot" | "haremoon" | "grassbed" | "coldwind" | "roti" | "samosa" | "mountain" | "shapebadge" | "boulder" | "feather" | "featherfall" | "featherheap" | "featherbubble" | "foodtable" | "softhard" | "netbush" | "squabble" | "onemany" | "quailrow" | "mangotree" | "mango" | "farbank" | "monkeybridge" | "lengthbadge" | "banyan" | "pen" | "snail" | "speedbadge" | "flourpot" | "coinbubble" | "dreamframe" | "fullbadge" | "stonelion" | "sparkles" | "sleepbadge" | "mudpit" | "mudsplash" | "branches" | "inout" | "woodlog" | "planks" | "swing" | "mangobox" | "umbrella" | "lock" | "cucumber" | "cucumbers" | "notes" | "bunting" | "daynight" | "drum" | "drumtree" | "noisebubble" | "soundwaves" | "volume" | "thinkbubble" | "dinnerrock" | "pot" | "pebbles" | "tree" | "hut" | "well" | "flower" | "rangoli" | "bulb" | "jamuntree" | "rock" | "reeds" | "basket" | "bush" | "splash" | "wellview" | "stick" | "lotuses" | "lotus" | "vat" | "net" | "grains" | "burrow" | "doverow" | "bubble" | "bigbubble" | "scale" | "grass" | "bignet" | "brokenburrow" | "dust" | "mouserow" | "nesttree" | "nest" | "necklace" | "jeweltable" | "palace" | "arrow";
  x: number; y: number; s?: number;
  water?: [number, number]; pebbles?: [number, number]; n?: [number, number];
  kind?: string; dry?: boolean; color?: string; at?: number;
  heavy?: "left" | "right" | "none"; // scale: the side that goes down (from `at` on)
  beats?: number[]; // drum, drumtree, soundwaves: drum hits, in seconds from the scene start (with sound)
  beatsEnd?: number[]; // hits in seconds after the spoken line ends; make_story.mjs turns them into beats
  shake?: boolean; // wobble hard (a tree the elephant rubs against)
  fallFrom?: number; // starts at this screen height and drops to y from `at` on
  top?: boolean; // draw in front of the actors (e.g. a net over the doves)
};
export type SceneSpec = {
  startFrame: number; durationInFrames: number;
  bg: "bank" | "garden" | "village" | "field" | "river" | "forest" | "pond" | "sky" | "room"; mood?: "day" | "hot" | "evening" | "night" | "cold";
  cam?: { zoom: [number, number]; x?: number; y?: number };
  actors?: ActorSpec[]; props?: PropSpec[];
  card?: string; count?: boolean;
  drops?: { n: number; from: XY; to: XY; fruit?: "jamun" | "carrot" | "lotus" | "dove" | "mouse" }; // fruit thrown from -> to, n times (counted)
};
export type Word = { text: string; startMs: number; endMs: number; end?: boolean };
export type StoryProps = {
  aspect: "16:9" | "9:16"; fps: number; durationInFrames: number;
  audio: string | null; music: string | null;
  title: string; channel: string; lang: "en" | "hi";
  scenes: SceneSpec[]; words: Word[]; mouth?: number[];
};

const FADE = 10;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// ---------- backdrop ----------
const Backdrop: React.FC<{ scene: SceneSpec; W: number; H: number; t: number }> = ({ scene, W, H, t }) => {
  const mood = scene.mood || "day";
  const sky = mood === "cold" ? ["#8fa6bd", "#e3eaf0"] : mood === "hot" ? ["#ffb347", "#ffe8a3"] : mood === "night" ? ["#182a6b", "#5c7cdb"] : mood === "evening" ? ["#f783ac", "#ffd8a8"] : ["#74c0fc", "#e7f5ff"];
  const groundY = H * 0.7;
  const night = mood === "night";
  const ownMoon = !!scene.actors?.some((a) => a.who === "chandamama") || !!scene.props?.some((p) => p.what === "haremoon"); // the story's moon replaces the backdrop's
  const ground = mood === "cold" ? "#e6edf1" : night ? "#4d8b3a" : mood === "hot" ? "#e0b26b" : scene.bg === "garden" ? C.grass : "#94d82d";
  const hill = mood === "cold" ? ["#cfdbe3", "#b7c8d4"] : mood === "hot" ? ["#d9a95b", "#c98f3f"] : night ? ["#2f6f5a", "#2a6147"] : ["#69db7c", "#40c057"];
  const ownSun = !!scene.actors?.some((a) => a.who === "suraj"); // the story's sun replaces the backdrop's
  const sunR = Math.min(W, H) * (mood === "hot" ? 0.11 : 0.08);
  const sx = W * 0.82, sy = H * 0.17;
  return (
    <g>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#sky)" />
      {night && <g>
        {[...Array(26)].map((_, i) => <circle key={i} cx={(i * 397 + 60) % W} cy={((i * 173) % 100) / 100 * H * 0.5 + 20} r={3 + (i % 3) + Math.sin(t / 9 + i) * 1.2} fill="#fff9db" />)}
        {!ownMoon && <g><circle cx={sx} cy={sy} r={sunR * 1.5} fill="#fff3bf" opacity={0.18} /><circle cx={sx} cy={sy} r={sunR * 1.1} fill="#fff3bf" />
        {[[-0.35, -0.3, 0.18], [0.3, 0.1, 0.24], [-0.2, 0.45, 0.14]].map(([x, y, q], i) => <circle key={i} cx={sx + x * sunR} cy={sy + y * sunR} r={q * sunR} fill="#ffe8a3" />)}</g>}
      </g>}
      {!night && !ownSun && <g transform={`translate(${sx} ${sy}) rotate(${t * (mood === "hot" ? 0.6 : 0.3)})`}>
        {[...Array(12)].map((_, i) => (
          <rect key={i} x={-8} y={-sunR * (1.75 + (mood === "hot" ? 0.15 * Math.sin(t / 6 + i) : 0))} width={16} height={sunR * 0.5} rx={8}
            fill={mood === "hot" ? "#ff922b" : mood === "cold" ? "#f1f3f5" : "#ffd43b"} transform={`rotate(${i * 30})`} />
        ))}
        <circle r={sunR} fill={mood === "hot" ? "#ff8c1a" : mood === "cold" ? "#f8f9fa" : "#ffd43b"} />
        <circle r={sunR * 0.78} fill={mood === "hot" ? "#ffa94d" : mood === "cold" ? "#fff9db" : "#ffe066"} />
      </g>}
      {mood === "hot" && !ownSun && (
        <g transform={`translate(${sx} ${sy})`}>
          <circle cx={-sunR * 0.32} cy={-sunR * 0.1} r={sunR * 0.09} fill="#7a2e0b" />
          <circle cx={sunR * 0.32} cy={-sunR * 0.1} r={sunR * 0.09} fill="#7a2e0b" />
          <path d={`M${-sunR * 0.3} ${sunR * 0.3} Q0 ${sunR * 0.45} ${sunR * 0.3} ${sunR * 0.3}`} stroke="#7a2e0b" strokeWidth={6} fill="none" />
        </g>
      )}
      {mood !== "hot" && [0, 1, 2].map((i) => {
        const cx = ((W * (0.15 + i * 0.35) + t * (0.6 + i * 0.2)) % (W + 400)) - 200;
        const cy = H * (0.12 + (i % 2) * 0.1);
        return (
          <g key={i} transform={`translate(${cx} ${cy})`} opacity={night ? 0.22 : 0.95}>
            <ellipse cx={0} cy={0} rx={90} ry={36} fill="white" />
            <circle cx={-40} cy={-16} r={36} fill="white" /><circle cx={25} cy={-28} r={46} fill="white" />
          </g>
        );
      })}
      <path d={`M0 ${groundY - 40} Q${W * 0.2} ${groundY - 190} ${W * 0.45} ${groundY - 60} T${W} ${groundY - 110} L${W} ${groundY} L0 ${groundY} Z`} fill={hill[0]} />
      <path d={`M0 ${groundY - 10} Q${W * 0.3} ${groundY - 120} ${W * 0.6} ${groundY - 30} T${W} ${groundY - 50} L${W} ${groundY} L0 ${groundY} Z`} fill={hill[1]} />
      {scene.bg === "bank" ? <BankScene W={W} H={H} t={t} mood={mood} /> : scene.bg === "pond" ? <PondScene W={W} H={H} t={t} mood={mood} /> : scene.bg === "river" ? <RiverScene W={W} H={H} t={t} mood={mood} /> : scene.bg === "forest" ? <ForestScene W={W} H={H} t={t} mood={mood} /> : <rect y={groundY} width={W} height={H - groundY} fill={ground} />}
      {mood === "hot" && [...Array(14)].map((_, i) => {
        const x = (i * 337) % W, y = groundY + 30 + ((i * 131) % (H - groundY - 40));
        return <path key={i} d={`M${x} ${y} l30 8 l18 -10 l26 12`} stroke="#b8894a" strokeWidth={4} fill="none" />;
      })}
      {mood === "hot" && [...Array(5)].map((_, i) => (
        <path key={i} d={`M${W * (0.1 + i * 0.2)} ${groundY - 20} q20 -20 0 -40 q-20 -20 0 -40`} stroke="rgba(255,255,255,0.35)" strokeWidth={5} fill="none"
          transform={`translate(0 ${-((t * 1.5 + i * 30) % 60)})`} />
      ))}
      {scene.bg === "garden" && (
        <g>
          {[...Array(Math.ceil(W / 70))].map((_, i) => (
            <g key={i}>
              <rect x={i * 70 + 10} y={groundY - 120} width={34} height={130} rx={6} fill="#f1e0c5" stroke="#c9a77c" strokeWidth={4} />
              <path d={`M${i * 70 + 10} ${groundY - 120} l17 -22 l17 22`} fill="#f1e0c5" stroke="#c9a77c" strokeWidth={4} />
            </g>
          ))}
          <rect x={0} y={groundY - 80} width={W} height={14} fill="#c9a77c" />
        </g>
      )}
      {scene.bg === "village" && (
        <g>
          <g transform={`translate(${W * 0.15} ${groundY + 10}) scale(0.55)`}><Hut /></g>
          <g transform={`translate(${W * 0.33} ${groundY + 5}) scale(0.45)`}><Hut color="#e8b77a" /></g>
          <g transform={`translate(${W * 0.88} ${groundY + 15}) scale(0.5)`}><Hut color="#d49556" /></g>
        </g>
      )}
      {scene.bg === "room" && <RoomScene W={W} H={H} mood={mood} />}
      {scene.bg === "sky" && <SkyScene W={W} H={H} t={t} mood={mood} />}
      {mood === "cold" && <SnowFall t={t} W={W} H={H} />}
    </g>
  );
};

// ---------- talk amount from word timings ----------
const talkAt = (words: Word[], ms: number) => {
  const w = words.find((x) => ms >= x.startMs && ms < x.endMs);
  if (!w) return 0;
  return 0.5 + 0.5 * Math.sin(((ms - w.startMs) / 1000) * 28);
};

const ease = Easing.inOut(Easing.quad);

// carry loops: fly pile -> pot (carrying), drop, fly back
function loopState(p: number, loops: number) {
  const seg = Math.min(p * loops, loops - 1e-6);
  const k = Math.floor(seg), f = seg - k;
  const drops = k + (f >= 0.5 ? 1 : 0);
  let along: number, carry: boolean;
  if (f < 0.42) { along = ease(f / 0.42); carry = true; }
  else if (f < 0.58) { along = 1; carry = f < 0.5; }
  else { along = 1 - ease((f - 0.58) / 0.42); carry = false; }
  const sinceDrop = f >= 0.5 ? f - 0.5 : 1;
  return { along, carry, drops, splash: Math.max(0, 1 - sinceDrop * loops * 4), lastLoop: k === loops - 1 && f > 0.6 };
}

// frames since the nearest drum hit (negative = the next one is closer)
const beatDt = (beats: number[] | undefined, t: number, fps: number) =>
  (beats || []).map((b) => t - Math.round(b * fps)).reduce((m, x) => (Math.abs(x) < Math.abs(m) ? x : m), 999);

const SceneView: React.FC<{ scene: SceneSpec; W: number; H: number; words: Word[]; offsetMs: number; index: number; lang: string; fadeIn: boolean; mouth?: number[] }> = ({ scene, W, H, words, offsetMs, index, fadeIn, mouth }) => {
  const t = useCurrentFrame();
  const { fps } = useVideoConfig();
  const d = scene.durationInFrames;
  const p = Math.min(1, t / d);
  const u = Math.min(W, H) / 1080;
  const ms = offsetMs + (t / fps) * 1000;
  const talk = mouth ? (mouth[scene.startFrame + t] ?? 0) : talkAt(words, ms);
  const fade = !fadeIn ? 1 : interpolate(t, [0, FADE], [0, 1], clamp);

  const looper = scene.actors?.find((a) => a.path);
  const loops = looper?.path?.loops || scene.drops?.n || 1;
  const ls = looper?.path || scene.drops ? loopState(p, loops) : null;

  const cam = scene.cam;
  const z = cam ? interpolate(p, [0, 1], cam.zoom, { easing: ease }) : 1;
  const fx = (cam?.x ?? 0.5) * W, fy = (cam?.y ?? 0.6) * H;

  const props = (scene.props || []).map((pr, i) => {
    const s = (pr.s ?? 1) * u;
    const fq = pr.fallFrom == null ? 1 : interpolate(p, [pr.at ?? 0.2, (pr.at ?? 0.2) + 0.16], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    const py = pr.fallFrom == null ? pr.y : pr.fallFrom + (pr.y - pr.fallFrom) * fq;
    const tr = `translate(${pr.x * W} ${py * H}) scale(${s})${pr.shake ? ` rotate(${Math.sin(t / 2.2) * 1.7})` : ""}`;
    let el: React.ReactNode = null;
    if (pr.what === "pot") {
      const [a, b] = pr.water || [0.2, 0.2];
      const [pa, pb] = pr.pebbles || [0, 0];
      const frac = ls ? ls.drops / loops : p;
      el = <Pot t={t} water={a + (b - a) * frac} pebbles={pa + (pb - pa) * frac} splash={ls ? ls.splash : 0} />;
    } else if (pr.what === "pebbles") {
      const [a, b] = pr.n || [8, 8];
      el = <PebblePile n={ls ? a + (b - a) * (ls.drops / loops) : a} />;
    } else if (pr.what === "tree") el = <Tree t={t} kind={pr.kind as "neem" | "dry"} />;
    else if (pr.what === "hut") el = <Hut color={pr.color} />;
    else if (pr.what === "well") el = <Well dry={pr.dry} />;
    else if (pr.what === "flower") el = <Flower t={t + i * 13} color={pr.color} />;
    else if (pr.what === "rangoli") el = <Rangoli t={t} />;
    else if (pr.what === "jamuntree") el = <JamunTree t={t} />;
    else if (pr.what === "rock") el = <Rock />;
    else if (pr.what === "reeds") el = <Reeds t={t + i * 9} />;
    else if (pr.what === "bush") el = <Bush t={t + i * 11} />;
    else if (pr.what === "stick") el = <Stick />;
    else if (pr.what === "lotus") el = <Lotus />;
    else if (pr.what === "vat") el = <Vat t={t} color={pr.color} />;
    else if (pr.what === "net") el = <Net t={t} kind={pr.kind === "over" && pr.at != null && p > pr.at ? "torn" : pr.kind || "spread"} />;
    else if (pr.what === "grains") el = <Grains n={pr.n ? pr.n[0] + (pr.n[1] - pr.n[0]) * p : 40} />;
    else if (pr.what === "bubble") el = pr.at != null && p < pr.at ? null : <Bubble t={t} kind={pr.kind} />;
    else if (pr.what === "bigbubble") el = pr.at != null && p < pr.at ? null : <BigBubble t={t} kind={pr.kind} />;
    else if (pr.what === "grass") el = <GrassHeap />;
    else if (pr.what === "scale") el = <Scale t={t + i * 7} kind={pr.kind} heavy={pr.heavy} tip={spring({ frame: t - (pr.at ?? 0) * d, fps, config: { damping: 8, stiffness: 60 } })} />;
    else if (pr.what === "burrow") el = <Burrow />;
    else if (pr.what === "brokenburrow") el = <BrokenBurrow />;
    else if (pr.what === "nesttree") el = <NestTree t={t} kind={pr.kind} n={pr.n?.[0]} />;
    else if (pr.what === "nest") el = <Nest t={t} kind={pr.kind} n={pr.n?.[0]} />;
    else if (pr.what === "necklace") {
      const q = pr.at == null ? 1 : interpolate(p, [pr.at, pr.at + 0.18], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) }); // falls ~480 units into place
      el = pr.at != null && p < pr.at ? null : <g transform={`translate(0 ${-480 * (1 - q)})`}><Necklace t={t} /></g>;
    }
    else if (pr.what === "jeweltable") el = <JewelTable t={t} kind={pr.kind} />;
    else if (pr.what === "palace") el = <Palace t={t} />;
    else if (pr.what === "arrow") el = pr.at != null && p < pr.at ? null : <Arrow t={t} kind={pr.kind} />;
    else if (pr.what === "thinkbubble") el = pr.at != null && p < pr.at ? null : <ThinkBubble t={t} kind={pr.kind} />;
    else if (pr.what === "drum") el = <Drum dt={beatDt(pr.beats, t, fps)} />;
    else if (pr.what === "drumtree") el = <DrumTree t={t} dt={beatDt(pr.beats, t, fps)} wind={pr.kind === "wind"} />;
    else if (pr.what === "noisebubble") el = pr.at != null && p < pr.at ? null : <NoiseBubble t={t} />;
    else if (pr.what === "soundwaves") el = <SoundWaves t={t} small={pr.kind === "small"} />;
    else if (pr.what === "volume") el = pr.at != null && p < pr.at ? null : <VolumeBadge t={t} loud={pr.kind === "loud"} />;
    else if (pr.what === "woodlog") {
      // kind: whole | wedge (open, wedge in) | shut | snap (wedge in until `at`, then shut) | fix (shut until `at`, then wedge in)
      const k = pr.kind === "snap" ? (p < (pr.at ?? 0.3) ? "wedge" : "shut") : pr.kind === "fix" ? (p < (pr.at ?? 0.4) ? "shut" : "wedge") : pr.kind || "wedge";
      el = <WoodLog whole={k === "whole"} open={k === "wedge"} wedge={k === "wedge"} snap={pr.kind === "snap" && k === "shut" ? t - (pr.at ?? 0.3) * d : 99} />;
    }
    else if (pr.what === "stonelion") { const [k0, k1] = (pr.kind || "stone").split(">"); el = <StoneLion kind={k1 && p >= (pr.at ?? 0.6) ? k1 : k0} />; } // "broken>stone" changes at `at`
    else if (pr.what === "flourpot") el = <FlourPot t={t} kind={pr.kind} q={pr.kind === "fall" ? Math.max(0, (t - (pr.at ?? 0.4) * d) / (fps * 0.45)) : 0} />;
    else if (pr.what === "banyan") el = <Banyan t={t} />;
    else if (pr.what === "mangotree") el = <MangoTree t={t} />;
    else if (pr.what === "mango") el = pr.at != null && pr.fallFrom == null && p < pr.at ? null : <Mango t={t} float={pr.kind === "float"} />;
    else if (pr.what === "farbank") el = <FarBank />;
    else if (pr.what === "monkeybridge") el = <MonkeyBridge t={t} p={p} n={pr.n?.[0]} len={pr.n?.[1]} tired={pr.kind === "tired"} />;
    else if (pr.what === "lengthbadge") el = pr.at != null && p < pr.at ? null : <LengthBadge t={t} long={pr.kind === "long"} />;
    else if (pr.what === "feather") el = pr.at != null && pr.fallFrom == null && p < pr.at ? null : <Feather t={t} kind={pr.kind} />; // kind gold | white
    else if (pr.what === "featherfall") el = pr.at != null && p < pr.at ? null : <FeatherFall t={t} kind={pr.kind} />;
    else if (pr.what === "featherheap") { const [k0, k1] = (pr.kind || "gold").split(">"); el = <FeatherHeap kind={k1 && p >= (pr.at ?? 0.5) ? k1 : k0} />; } // "gold>white" changes at `at`
    else if (pr.what === "featherbubble") el = pr.at != null && p < pr.at ? null : <FeatherBubble t={t} />;
    else if (pr.what === "carrot") el = pr.at != null && p < pr.at ? null : <Carrot />;
    else if (pr.what === "haremoon") el = <HareMoon t={t} q={pr.kind === "plain" ? 0 : pr.at == null ? 1 : interpolate(p, [pr.at, pr.at + 0.2], [0, 1], clamp)} />; // the picture fades in from `at`
    else if (pr.what === "grassbed") el = <GrassBed />;
    else if (pr.what === "coldwind") el = <ColdWind t={t} />;
    else if (pr.what === "roti") el = <Roti t={t} />;
    else if (pr.what === "samosa") el = <Samosa t={t} />;
    else if (pr.what === "mountain") el = <Mountain />;
    else if (pr.what === "shapebadge") el = pr.at != null && p < pr.at ? null : <ShapeBadge t={t} round={pr.kind === "round"} />;
    else if (pr.what === "melon") el = pr.at != null && pr.fallFrom == null && pr.kind !== "cut" && p < pr.at ? null : <Melon t={t + i * 7} kind={pr.kind} gap={pr.kind === "cut" ? interpolate(p, [pr.at ?? 0.2, (pr.at ?? 0.2) + 0.15], [0, 1], clamp) : 1} />;
    else if (pr.what === "sliceplate") el = <SlicePlate t={t + i * 5} n={pr.n?.[0]} />;
    else if (pr.what === "fairbadge") el = pr.at != null && p < pr.at ? null : <FairBadge t={t} fair={pr.kind !== "unfair"} />;
    else if (pr.what === "chop") { const q = interpolate(t, [(pr.at ?? 0.2) * d, (pr.at ?? 0.2) * d + fps * 0.7], [0, 1], clamp); el = q <= 0 || q >= 1 ? null : <ChopBurst q={q} />; }
    else if (pr.what === "sapling") el = <Sapling t={t + i * 9} kind={pr.kind} />;
    else if (pr.what === "seed") el = pr.at != null && pr.fallFrom == null && p < pr.at ? null : <Seed t={t} />;
    else if (pr.what === "grapevine") { const [a0, b0] = pr.n || [4, 4]; el = <GrapeVine t={t} n={pr.at != null && p >= pr.at ? b0 : a0} />; } // n: [before, after `at`]
    else if (pr.what === "grapes") el = pr.at != null && p < pr.at ? null : <GrapeBunch t={t} seed={i} />;
    else if (pr.what === "sheepfold") { const [a0, b0] = pr.n || [0, 0]; el = <SheepFold t={t} n={pr.at != null && p >= pr.at ? b0 : a0} open={pr.kind === "open"} />; } // n: [before, after `at`] sheep inside
    else if (pr.what === "shoutbubble") el = pr.at != null && p < pr.at ? null : <ShoutBubble t={t} kind={pr.kind} />; // kind "wolf" = wolf face, else "!!!"
    else if (pr.what === "truthbadge") el = pr.at != null && p < pr.at ? null : <TruthBadge t={t} />;
    else if (pr.what === "logbridge") el = <LogBridge t={t} len={pr.n?.[0]} />; // n: [length at scale 1]
    else if (pr.what === "dogreflect") { const after = pr.at != null && p >= pr.at; const k = after && pr.kind === "drop" ? "none" : (pr.kind === "none" ? "none" : "bone");
      el = <DogReflect t={t} bone={k === "bone"} action={pr.color || "idle"} wobble={after && pr.kind === "drop" ? interpolate(p, [pr.at!, pr.at! + 0.12, 1], [1, 0.8, 0.1], clamp) : 0} />; } // kind bone | none | drop (bone gone + water shakes from `at`); color = dog action
    else if (pr.what === "bonewish") el = pr.at != null && p < pr.at ? null : <BoneWish t={t} n={pr.n?.[0] ?? 2} />;
    else if (pr.what === "root") el = <CrocRoot />;
    else if (pr.what === "deneyes") el = <DenEyes t={t} kind={pr.at != null && p < pr.at ? undefined : pr.kind} />; // kind "croc" = eyes in the doorway (from `at`)
    else if (pr.what === "dragmarks") el = <DragMarks />;
    else if (pr.what === "crocrow") { const [a0, b0] = pr.n || [0, 0]; const after = pr.at != null && p >= pr.at; el = <CrocRow t={t} n={after ? b0 : a0} pop={after && b0 > a0 ? spring({ frame: t - (pr.at ?? 0) * d, fps, config: { damping: 9, stiffness: 140 } }) : 1} />; } // n: [before, after `at`]
    else if (pr.what === "thinkbadge") el = pr.at != null && p < pr.at ? null : <ThinkBadge t={t} />;
    else if (pr.what === "antler") el = pr.at != null && pr.fallFrom == null && p < pr.at ? null : <Antler />;
    else if (pr.what === "clay") el = pr.at != null && p < pr.at ? null : <ClayLump />;
    else if (pr.what === "matka") el = pr.at != null && p < pr.at ? null : <g transform={`scale(${pr.at != null ? spring({ frame: t - pr.at * d, fps, config: { damping: 9, stiffness: 140 } }) : 1})`}><Matka t={t} water={pr.kind === "water"} /></g>;
    else if (pr.what === "potrow") { const [a0, b0] = pr.n || [0, 0]; const after = pr.at != null && p >= pr.at; el = <PotRow t={t} n={after ? b0 : a0} pop={after && b0 > a0 ? spring({ frame: t - (pr.at ?? 0) * d, fps, config: { damping: 9, stiffness: 140 } }) : 1} />; } // n: [before, after `at`]
    else if (pr.what === "potterwheel") { const [k0, k1] = (pr.kind || "empty").split(">"); el = <PotterWheel t={t} kind={k1 && p >= (pr.at ?? 0.5) ? k1 : k0} />; } // kind "clay>pot" changes at `at`
    else if (pr.what === "khichdi") el = <KhichdiPot t={t} kind={pr.kind} />;
    else if (pr.what === "leafplates") el = <LeafPlates t={t} kind={pr.kind} />;
    else if (pr.what === "cleanbadge") el = pr.at != null && p < pr.at ? null : <CleanBadge t={t} />;
    else if (pr.what === "sugarcane") el = <Sugarcane t={t} n={pr.n?.[0]} kind={pr.at != null && p >= pr.at ? "eaten" : pr.kind} seed={i} />; // kind eaten = stumps; with `at`: eaten from `at` on
    else if (pr.what === "canerow") { const [a0, b0] = pr.n || [0, 0]; el = <CaneRow t={t} n={pr.at != null && p >= pr.at ? b0 : a0} />; } // n: [before, after `at`]
    else if (pr.what === "cage") el = <Cage t={t} kind={pr.kind} p={p} at={pr.at ?? 0.5} />; // kind: open | closed | closing | opening (switches at `at`); use top: true
    else if (pr.what === "goldegg") el = pr.at != null && p < pr.at ? null : <g transform={`scale(${pr.at != null ? spring({ frame: t - pr.at * d, fps, config: { damping: 9, stiffness: 140 } }) : 1})`}><GoldenEgg t={t} /></g>;
    else if (pr.what === "eggbubble") el = pr.at != null && p < pr.at ? null : <EggBubble t={t} />;
    else if (pr.what === "eggnest") { const [a0, b0] = pr.n || [0, 0]; const after = pr.at != null && p >= pr.at; el = <EggNest t={t} n={after ? b0 : a0} empty={pr.kind === "empty"} pop={after && b0 > a0 ? spring({ frame: t - (pr.at ?? 0) * d, fps, config: { damping: 9, stiffness: 140 } }) : 1} />; } // n: [before, after `at`]
    else if (pr.what === "cloudrow") { const [a0, b0] = pr.n || [0, 0]; const after = pr.at != null && p >= pr.at; el = <CloudRow t={t} n={after ? b0 : a0} pop={after && b0 > a0 ? spring({ frame: t - (pr.at ?? 0) * d, fps, config: { damping: 9, stiffness: 140 } }) : 1} />; } // n: [before, after `at`]
    else if (pr.what === "shawl") el = pr.at != null && p < pr.at ? null : <FoldedShawl />;
    else if (pr.what === "rotiplate") { const [a0, b0] = pr.n || [0, 0]; el = <RotiPlate t={t} n={pr.at != null && p >= pr.at ? b0 : a0} />; } // n: [before, after `at`]
    else if (pr.what === "miniroti") el = pr.at != null && pr.fallFrom == null && p < pr.at ? null : <MiniRoti t={t} />;
    else if (pr.what === "bonebowl") { const [a0, b0] = pr.n || [0, 0]; el = <BoneBowl t={t} n={pr.at != null && p >= pr.at ? b0 : a0} />; } // n: [before, after `at`]
    else if (pr.what === "grapewish") el = pr.at != null && p < pr.at ? null : <GrapeWish t={t} />;
    else if (pr.what === "anthill") el = <AntHill open={pr.kind !== "closed"} snow={pr.dry} />;
    else if (pr.what === "grainpile") { const [a0, b0] = pr.n || [10, 10]; el = <GrainPile n={pr.at != null && p >= pr.at ? b0 : a0} />; } // n: [before, after `at`]
    else if (pr.what === "grain") el = pr.at != null && p < pr.at ? null : <Grain r={Math.sin(t / 9) * 6} />;
    else if (pr.what === "wheat") el = <Wheat t={t} bare={pr.kind === "bare"} seed={i} />;
    else if (pr.what === "finishline") el = <FinishLine t={t} q={pr.at == null ? (pr.kind === "broken" ? 1 : 0) : interpolate(p, [pr.at, pr.at + 0.12], [0, 1], clamp)} />; // the ribbon breaks at `at`
    else if (pr.what === "medal") el = pr.at != null && p < pr.at ? null : <Medal t={t} />;
    else if (pr.what === "stepbadge") el = pr.at != null && p < pr.at ? null : <StepBadge t={t} n={pr.n?.[0]} />;
    else if (pr.what === "bone") el = pr.at != null && pr.fallFrom == null && p < pr.at ? null : <Bone t={t} />;
    else if (pr.what === "thanksbadge") el = pr.at != null && p < pr.at ? null : <ThanksBadge t={t} />;
    else if (pr.what === "hundredsign") el = <HundredSign t={t} />;
    else if (pr.what === "coinbag") el = pr.at != null && p < pr.at ? null : <CoinBag t={t} />;
    else if (pr.what === "wordsbadge") el = pr.at != null && p < pr.at ? null : <WordsBadge t={t} sweet={pr.kind === "sweet"} />;
    else if (pr.what === "stable") el = <Stable />;
    else if (pr.what === "ricetub") el = <RiceTub spill={pr.kind === "spill"} />;
    else if (pr.what === "hearts") el = pr.at != null && p < pr.at ? null : <Hearts t={t} />;
    else if (pr.what === "moodbadge") el = pr.at != null && p < pr.at ? null : <MoodBadge t={t} happy={pr.kind === "happy"} />;
    else if (pr.what === "boulder") el = <Boulder />;
    else if (pr.what === "foodtable") el = <FoodTable t={t} />;
    else if (pr.what === "softhard") el = pr.at != null && p < pr.at ? null : <SoftBadge t={t} soft={pr.kind === "soft"} />;
    else if (pr.what === "netbush") el = <NetBush t={t} bare={pr.at != null && p < pr.at} />;
    else if (pr.what === "squabble") el = pr.at != null && p < pr.at ? null : <Squabble t={t} />;
    else if (pr.what === "onemany") el = pr.at != null && p < pr.at ? null : <CountBadge t={t} many={pr.kind === "many"} />;
    else if (pr.what === "quailrow") el = <QuailRow t={t} />;
    else if (pr.what === "pen") el = <Pen open={pr.kind === "open"} />;
    else if (pr.what === "snail") el = <Snail t={t} />;
    else if (pr.what === "speedbadge") el = pr.at != null && p < pr.at ? null : <SpeedBadge t={t} fast={pr.kind === "fast"} />;
    else if (pr.what === "coinbubble") el = pr.at != null && p < pr.at ? null : <CoinBubble t={t} />;
    else if (pr.what === "dreamframe") el = <DreamFrame t={t} />;
    else if (pr.what === "fullbadge") el = pr.at != null && p < pr.at ? null : <FullBadge t={t} full={pr.kind === "full"} />;
    else if (pr.what === "sparkles") el = pr.at != null && p < pr.at ? null : <Sparkles t={t} />;
    else if (pr.what === "sleepbadge") el = pr.at != null && p < pr.at ? null : <SleepBadge t={t} awake={pr.kind === "awake"} />;
    else if (pr.what === "mudpit") el = <MudPit t={t} kind={pr.kind} />;
    else if (pr.what === "mudsplash") el = <MudSplash p={interpolate(t, [(pr.at ?? 0.1) * d, (pr.at ?? 0.1) * d + fps * 0.9], [0, 1], clamp)} />;
    else if (pr.what === "branches") el = <Branches />;
    else if (pr.what === "inout") el = pr.at != null && p < pr.at ? null : <InOutBadge t={t} out={pr.kind === "out"} />;
    else if (pr.what === "planks") el = <Planks />;
    else if (pr.what === "swing") el = <Swing t={t} rider={pr.kind === "chiku"} talk={0} />;
    else if (pr.what === "mangobox") el = <MangoBox t={t} open={pr.kind === "open"} />;
    else if (pr.what === "umbrella") el = <Umbrella t={t} open={pr.kind === "open"} />;
    else if (pr.what === "lock") el = pr.at != null && p < pr.at ? null : <LockBadge t={t} open={pr.kind === "open"} />;
    else if (pr.what === "cucumbers") el = <CucumberPatch t={t} seed={i} />;
    else if (pr.what === "cucumber") el = <Cucumber />;
    else if (pr.what === "notes") el = pr.at != null && p < pr.at ? null : <Notes t={t} />;
    else if (pr.what === "bunting") el = <Bunting t={t} />;
    else if (pr.what === "daynight") el = pr.at != null && p < pr.at ? null : <DayNight t={t} night={pr.kind === "night"} />;
    else if (pr.what === "dinnerrock") el = <DinnerRock t={t} />;
    else if (pr.what === "dust") el = <Dust t={t} />;
    else if (pr.what === "bignet") el = pr.at != null && p > pr.at ? <Net t={t} kind="torn" /> : <BigNet t={t} shake={pr.kind === "shake"} />;
    else if (pr.what === "mouserow") {
      const [a, b] = pr.n || [0, 0];
      el = <MouseRow t={t} n={ls ? a + (b - a) * (ls.drops / loops) : a} />;
    }
    else if (pr.what === "doverow") {
      const [a, b] = pr.n || [0, 0];
      el = <DoveRow t={t} n={ls ? a + (b - a) * (ls.drops / loops) : a} />;
    }
    else if (pr.what === "lotuses") {
      const [a, b] = pr.n || [0, 0];
      el = <Lotuses n={ls ? a + (b - a) * (ls.drops / loops) : a} />;
    }
    else if (pr.what === "wellview") el = <WellView t={t} kind={pr.kind || "reflect"} />;
    else if (pr.what === "basket") {
      const [a, b] = pr.n || [0, 0];
      el = <Basket n={ls ? a + (b - a) * (ls.drops / loops) : a} />;
    } else if (pr.what === "splash") {
      const at = (pr.at ?? 0.3) * d;
      el = <Splash p={interpolate(t, [at, at + fps * 0.9], [0, 1], clamp)} />;
    }
    else if (pr.what === "bulb") {
      const at = (pr.at ?? 0.15) * d;
      el = <Bulb p={spring({ frame: t - at, fps, config: { damping: 9, stiffness: 140 } })} />;
    }
    return { top: !!pr.top, el: <g key={`p${i}`} transform={tr}>{el}</g> };
  });
  const propsBack = props.filter((x) => !x.top).map((x) => x.el);
  const propsTop = props.filter((x) => x.top).map((x) => x.el);

  const placed = (scene.actors || []).map((a) => {
    let x = a.x, y = a.y, flip = !!a.flip, action = a.action || "idle", carry = false;
    if (a.to) {
      const q = interpolate(p, [0, 0.85], [0, 1], { ...clamp, easing: ease });
      x = a.x + (a.to.x - a.x) * q; y = a.y + (a.to.y - a.y) * q;
    }
    if (a.jumpTo) {
      const q = interpolate(p, [0.15, 0.55], [0, 1], { ...clamp, easing: ease });
      x = a.x + (a.jumpTo.x - a.x) * q; y = a.y + (a.jumpTo.y - a.y) * q - Math.sin(q * Math.PI) * 0.22;
      if (q > 0 && q < 1 && a.who !== "tortoise" && action !== "fall") action = "jump";
    }
    if (a.path && ls) {
      const { from, to } = a.path;
      const arc = Math.sin(ls.along * Math.PI) * 0.12;
      x = from.x + (to.x - from.x) * ls.along;
      y = from.y + (to.y - from.y) * ls.along - arc;
      const goingOut = ls.carry || ls.along === 1;
      flip = goingOut ? to.x < from.x : to.x > from.x;
      action = ls.along > 0.05 && ls.along < 0.95 ? "fly" : "idle";
      carry = ls.carry;
    }
    return { x, y, flip, action, carry };
  });
  (scene.actors || []).forEach((a, i) => {
    if (a.on == null || !placed[a.on]) return;
    placed[i].x = placed[a.on].x + (a.dx ?? 0);
    placed[i].y = placed[a.on].y + (a.dy ?? -0.04);
    placed[i].flip = a.flip ?? placed[a.on].flip;
  });
  const actors = (scene.actors || []).map((a, i) => {
    const { x, y, flip, action, carry } = placed[i];
    const s = (a.s ?? 1) * u;
    const tk = a.talk ? talk : 0;
    const tr = `translate(${x * W} ${y * H}) scale(${flip ? -s : s} ${s})`;
    const tt = t + i * 17;
    const el = a.who === "suraj" ? <Suraj t={tt} action={action} talk={tk} />
      : a.who === "pawan" ? <Pawan t={tt} action={action} talk={tk} />
      : a.who === "musafir" ? <Traveller t={tt} action={action} talk={tk} shawl={a.kind} />
      : a.who === "nani" ? <Nani t={t} talk={tk} action={action} />
      : a.who === "sheep" ? <Sheep t={tt} action={action} talk={tk} kind={a.kind} seed={i} />
      : a.who === "wolf" ? <Jackal t={tt} action={action} talk={tk} tint={a.tint || WOLF_GREY} seed={i} />
      : a.who === "fox" ? <Jackal t={tt} action={action} talk={tk} tint={a.tint || FOX_ORANGE} seed={i} />
      : a.who === "ant" ? <Ant t={tt} action={action} talk={tk} hold={a.hold} seed={i} />
      : a.who === "grasshopper" ? <Grasshopper t={tt} action={action} talk={tk} seed={i} />
      : a.who === "otter" ? <Otter t={tt} action={action} talk={tk} kind={a.kind} seed={i} hold={a.hold} />
      : a.who === "jackal" && a.hold ? <g><Jackal t={tt} action={action} talk={tk} tint={a.tint} crown={a.crown} seed={i} /><g transform="translate(178 -30) scale(0.42)"><Melon t={tt} kind={a.hold} /></g></g>
      : a.who === "donkey" ? <Donkey t={tt} action={action} talk={tk} load={a.load} />
      : a.who === "liongape" ? <LionGape t={tt} action={action} talk={tk} bone={a.bone} stick={a.stick} />
      : a.who === "nandi" ? <Nandi t={tt} action={action} talk={tk} calf={a.calf} garland={a.garland} yoke={a.yoke} />
      : a.who === "carttrain" ? <CartTrain t={tt} n={a.n} roll={action === "roll"} rope={a.rope} />
      : a.who === "chandamama" ? <ChandaMama t={tt} action={action} talk={tk} />
      : a.who === "swan" ? <Swan t={tt} action={action} talk={tk} kind={a.kind} seed={i} />
      : a.who === "kamla" || a.who === "gudiya" ? <Woman t={tt} action={action} talk={tk} look={a.who} />
      : a.who === "quail" ? <Quail t={tt} action={action} talk={tk} kind={a.kind} seed={i} />
      : a.who === "quailflock" ? <QuailFlock t={tt} action={action} />
      : a.who === "deer" ? <Deer t={tt} action={action} talk={tk} kind={a.kind} seed={i} />
      : a.who === "woodpecker" ? <Woodpecker t={tt} action={action} talk={tk} />
      : a.who === "fly" ? <Fly t={tt} action={action} talk={tk} />
      : a.who === "frog" ? <Frog t={tt} action={action} talk={tk} />
      : a.who === "monkey" ? <Monkey t={tt} action={action} talk={tk} tail={a.tail} crown={a.crown} />
      : a.who === "croc" || a.who === "crocwife" ? <Croc t={tt} action={action} talk={tk} wife={a.who === "crocwife"} />
      : a.who === "lion" ? <Lion t={tt} action={action} talk={tk} />
      : a.who === "hare" ? <Hare t={tt} action={action} talk={tk} />
      : a.who === "tortoise" ? <Tortoise t={tt} action={action} talk={tk} />
      : a.who === "crocbite" ? <CrocBite t={tt} kind={a.kind} talk={tk} action={action} />
      : a.who === "crocland" ? <CrocLand t={tt} action={action} talk={tk} />
      : a.who === "camel" ? <Camel t={tt} action={action} talk={tk} />
      : a.who === "jackalswim" ? <JackalSwim t={tt} action={action} talk={tk} tint={a.tint} />
      : a.who === "jackal" && a.kind === "wet" ? <g><Jackal t={tt} action={action} talk={tk} tint={a.tint} seed={i} /><Drips t={tt} /></g>
      : a.who === "tiger" ? <Tiger t={tt} action={action} talk={tk} n={a.n} />
      : a.who === "dholak" ? <RollDrum t={tt} action={action} talk={tk} kind={a.kind} />
      : a.who === "goose" ? <Goose t={tt} action={action} talk={tk} seed={i} />
      : a.who === "flight" ? <Flight t={tt} action={action} />
      : a.who === "jackal" ? <Jackal t={tt} action={action} talk={tk} tint={a.tint} crown={a.crown} seed={i} beat={beatDt(scene.props?.find((q) => q.beats)?.beats, t, fps)} />
      : a.who === "dove" ? <Dove t={tt} action={action} talk={tk} seed={i} tint={a.tint} crown={a.crown} />
      : a.who === "mouse" ? <Mouse t={tt} action={action} talk={tk} tint={a.tint} crown={a.crown} />
      : a.who === "elephant" ? <Elephant t={tt} action={action} talk={tk} tint={a.tint} crown={a.crown} seed={i} royal={a.royal} rider={a.rider === "moti" ? <Moti t={tt} action="perch" talk={0} /> : undefined} />
      : a.who === "moti" ? <Moti t={tt} action={action} talk={tk} />
      : a.who === "heron" ? <Heron t={tt} action={action} talk={tk} rider={a.rider} riderTalk={a.riderTalk ? talk : 0} seed={i} />
      : a.who === "crab" ? <Crab t={tt} action={action} talk={tk} />
      : a.who === "fish" ? <Fish t={tt} action={action} talk={tk} tint={a.tint} seed={i} />
      : a.who === "snake" ? <Snake t={tt} action={action} talk={tk} />
      : a.who === "rani" ? <Rani t={tt} action={action} talk={tk} necklace={a.necklace} />
      : a.who === "guard" || a.who === "guard2" || a.who === "raja" || a.who === "baba" || a.who === "mantri" ? <Man t={tt} action={action} talk={tk} look={a.who} />
      : a.who === "hunter" ? <Hunter t={tt} action={action} talk={tk} />
      : a.who === "cotpandit" ? <CotPandit t={tt} action={action} talk={tk} />
      : a.who === "pandit" && a.kind === "flour" ? <Floury><Man t={tt} action={action} talk={tk} look="pandit" /></Floury>
      : a.who === "pandit" || a.who === "thug" ? <Man t={tt} action={action} talk={tk} look={a.who === "pandit" ? "pandit" : a.kind || "a"} goat={a.goat} />
      : a.who === "akku" || a.who === "bakku" || a.who === "tikku" || a.who === "sonu" || a.who === "deenu" || a.who === "seth" || a.who === "farmer" || a.who === "ramu" || a.who === "carpenter" || a.who === "gopal" || a.who === "kumhar" ? <Man t={tt} action={action} talk={tk} look={a.who} />
      : a.who === "cow" ? <Cow t={tt} action={action} talk={tk} />
      : a.who === "sparrow" ? <Sparrow t={tt} action={action} talk={tk} />
      : a.who === "goat" ? <Goat t={tt} action={action} talk={tk} />
      : a.who === "dog" ? <Dog t={tt} action={action} talk={tk} bone={a.bone} collar={a.tint} held={<Bone t={tt} />} />
      : a.who === "flock" ? <Flock t={tt} action={action} />
      : <Crow t={tt} action={action} talk={tk} carry={carry} bow={a.who === "kajri"} held={a.necklace ? <Necklace t={tt} hang /> : a.hold === "antler" ? <g transform="scale(0.7)"><Antler /></g> : a.hold === "clay" ? <g transform="translate(0 40) scale(0.7)"><ClayLump /></g> : a.hold === "matka" ? <g transform="translate(0 70) scale(0.6)"><Matka t={tt} water={a.kind === "water"} /></g> : undefined} bite={a.roti ? <MiniRoti t={tt} /> : a.kind === "dirty" ? <MudBeak /> : undefined} />;
    if (a.vanishAt != null && p > a.vanishAt) return null;
    if (a.appearAt != null && p < a.appearAt) return null;
    return <g key={`a${i}`} transform={tr}>{el}</g>;
  });

  // fruit thrown along an arc, one per loop, landing at the loop's midpoint
  let flying: React.ReactNode = null;
  if (scene.drops && ls) {
    const n = scene.drops.n, seg = Math.min(p * n, n - 1e-6), f = seg - Math.floor(seg);
    if (f > 0.1 && f < 0.5) {
      const q = (f - 0.1) / 0.4, { from, to } = scene.drops;
      const fx2 = (from.x + (to.x - from.x) * q) * W, fy2 = (from.y + (to.y - from.y) * q - Math.sin(q * Math.PI) * 0.05) * H;
      const k = 3.4 * u;
      flying = scene.drops.fruit === "dove"
        ? <g transform={`translate(${fx2} ${fy2}) scale(${k * 0.26})`}><Dove t={t} action="fly" talk={0} seed={Math.floor(seg)} /></g>
        : scene.drops.fruit === "mouse"
        ? <g transform={`translate(${fx2} ${fy2}) scale(${k * 0.34})`}><Mouse t={t} action="run" talk={0} /></g>
        : scene.drops.fruit === "lotus"
        ? <g transform={`translate(${fx2} ${fy2}) scale(${k * 0.5}) rotate(${q * 200})`}><Lotus /></g>
        : scene.drops.fruit === "carrot"
        ? <g transform={`translate(${fx2} ${fy2}) scale(${k * 0.8}) rotate(${q * 300})`}><Carrot /></g>
        : <g transform={`translate(${fx2} ${fy2}) scale(${k}) rotate(${q * 300}) translate(-64 58)`}><Jamun /></g>;
    }
  }

  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <g transform={`translate(${fx} ${fy}) scale(${z}) translate(${-fx} ${-fy})`}>
          <Backdrop scene={scene} W={W} H={H} t={t + index * 200} />
          {propsBack}
          {actors}
          {propsTop}
          {flying}
        </g>
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 62%, rgba(40,20,0,0.22) 100%)", pointerEvents: "none" }} />
      {scene.count && ls && <CountBadges n={ls.drops} W={W} H={H} />}
      {scene.card && <Card text={scene.card} />}
    </AbsoluteFill>
  );
};

const CountBadges: React.FC<{ n: number; W: number; H: number }> = ({ n, W }) => {
  const cols = ["#f03e3e", "#fab005", "#4c6ef5", "#40c057", "#e64980", "#7950f2"];
  const portrait = W < 1200;
  return (
    <AbsoluteFill style={{ flexDirection: "row", justifyContent: "center", alignItems: "flex-start", paddingTop: portrait ? 260 : 60, gap: 24 }}>
      {[...Array(n)].map((_, i) => (
        <div key={i} style={{ width: 130, height: 130, borderRadius: 70, background: cols[i % 6], color: "white", fontFamily, fontWeight: 800, fontSize: 100,
          display: "flex", alignItems: "center", justifyContent: "center", border: "8px solid white", boxShadow: "0 10px 30px rgba(0,0,0,0.25)", lineHeight: 1, paddingTop: 12 }}>
          {i + 1}
        </div>
      ))}
    </AbsoluteFill>
  );
};

const Card: React.FC<{ text: string }> = ({ text }) => {
  const t = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: t - 8, fps, config: { damping: 12, stiffness: 120 } });
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 50 }}>
      <div style={{ transform: `scale(${pop}) rotate(-1.5deg)`, background: "#fff4e6", border: "10px solid #e8590c", borderRadius: 36, padding: "18px 48px 10px",
        fontFamily, fontWeight: 800, fontSize: 76, color: "#a61e4d", textAlign: "center", maxWidth: "86%", boxShadow: "0 14px 40px rgba(0,0,0,0.25)", lineHeight: 1.25 }}>
        {text}
      </div>
    </AbsoluteFill>
  );
};

// ---------- captions ----------
type Chunk = { words: Word[]; startMs: number; endMs: number };
function chunkWords(words: Word[], maxWords: number): Chunk[] {
  const chunks: Chunk[] = [];
  let cur: Word[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.length >= maxWords || w.end) { chunks.push({ words: cur, startMs: cur[0].startMs, endMs: cur.at(-1)!.endMs }); cur = []; }
  }
  if (cur.length) chunks.push({ words: cur, startMs: cur[0].startMs, endMs: cur.at(-1)!.endMs });
  for (let i = 0; i < chunks.length - 1; i++) chunks[i].endMs = Math.max(chunks[i].endMs, Math.min(chunks[i + 1].startMs, chunks[i].endMs + 900));
  return chunks;
}

const Captions: React.FC<{ words: Word[]; portrait: boolean }> = ({ words, portrait }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const chunks = useMemo(() => chunkWords(words, portrait ? 4 : 6), [words, portrait]);
  const chunk = chunks.find((c) => ms >= c.startMs - 80 && ms < c.endMs + 200);
  if (!chunk) return null;
  return (
    <AbsoluteFill style={{ justifyContent: portrait ? "flex-start" : "flex-end", alignItems: "center", paddingTop: portrait ? 560 : 0, paddingBottom: portrait ? 0 : 46, paddingLeft: 60, paddingRight: 60 }}>
      <div style={{ background: "rgba(255,255,255,0.92)", borderRadius: 34, padding: portrait ? "16px 30px 8px" : "10px 36px 2px", textAlign: "center",
        fontFamily, fontWeight: 800, fontSize: portrait ? 84 : 72, lineHeight: 1.3, boxShadow: "0 10px 30px rgba(0,0,0,0.2)", border: "6px solid #ffd43b" }}>
        {chunk.words.map((w, i) => {
          const active = ms >= w.startMs && ms < w.endMs;
          return (
            <span key={i} style={{ color: active ? "#e8590c" : "#343a40", display: "inline-block", margin: "0 16px", transform: active ? "scale(1.06)" : "none" }}>
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const TitleSign: React.FC<{ title: string; channel: string; portrait: boolean }> = ({ title, channel, portrait }) => {
  const t = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inn = spring({ frame: t - 6, fps, config: { damping: 11, stiffness: 120 } });
  const out = interpolate(t, [fps * 4.2, fps * 4.8], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: portrait ? 230 : 40, opacity: out }}>
      <div style={{ transform: `translateY(${(1 - inn) * -300}px) rotate(${Math.sin(t / 12) * 1.5}deg)`, textAlign: "center" }}>
        <div style={{ fontFamily, fontWeight: 600, fontSize: portrait ? 44 : 40, color: "#fff", textShadow: "0 3px 0 #a61e4d, 0 6px 16px rgba(0,0,0,0.3)" }}>{channel}</div>
        <div style={{ background: "#8a5a2b", border: "12px solid #5c3d1e", borderRadius: 28, padding: portrait ? "14px 40px 4px" : "10px 56px 0", fontFamily, fontWeight: 800,
          fontSize: portrait ? 96 : 104, color: "#ffe066", textShadow: "0 5px 0 #5c3d1e", boxShadow: "0 18px 40px rgba(0,0,0,0.3)", lineHeight: 1.25 }}>{title}</div>
      </div>
    </AbsoluteFill>
  );
};

export const StoryVideo: React.FC<StoryProps> = (props) => {
  const { width: W, height: H, fps } = useVideoConfig();
  const portrait = props.aspect === "9:16";
  return (
    <AbsoluteFill style={{ backgroundColor: "#fff4e6" }}>
      {props.scenes.map((s, i) => {
        const next = props.scenes[i + 1];
        const nextFades = !!next && (next.bg !== s.bg || next.mood !== s.mood);
        const fadeIn = i > 0 && (props.scenes[i - 1].bg !== s.bg || props.scenes[i - 1].mood !== s.mood);
        return (
          <Sequence key={i} from={s.startFrame} durationInFrames={s.durationInFrames + (nextFades ? FADE : 0)}>
            <SceneView scene={s} W={W} H={H} words={props.words} offsetMs={(s.startFrame / fps) * 1000} index={i} lang={props.lang} fadeIn={fadeIn} mouth={props.mouth} />
          </Sequence>
        );
      })}
      {props.scenes.map((s, i) => {
        const looper = s.actors?.find((a) => a.path);
        const n = looper?.path?.loops || s.drops?.n;
        if (!n) return null;
        return [...Array(n)].map((_, k) => (
          <Sequence key={`plop${i}-${k}`} from={s.startFrame + Math.round(((k + 0.5) / n) * s.durationInFrames)} durationInFrames={20}>
            <Audio src={staticFile("plop.wav")} volume={0.55} />
          </Sequence>
        ));
      })}
      {props.scenes.map((s, i) => {
        const sp = s.props?.find((p) => p.what === "splash" || p.what === "mudsplash");
        if (!sp) return null;
        return (
          <Sequence key={`splash${i}`} from={s.startFrame + Math.round((sp.at ?? 0.3) * s.durationInFrames)} durationInFrames={20}>
            <Audio src={staticFile("plop.wav")} volume={0.9} />
          </Sequence>
        );
      })}
      {props.scenes.map((s, i) => {
        const fp = s.props?.find((p) => p.what === "flourpot" && p.kind === "fall"); // the pot hits the floor
        return fp && <Sequence key={`crash${i}`} from={s.startFrame + Math.round((fp.at ?? 0.4) * s.durationInFrames + fps * 0.45)} durationInFrames={24}><Audio src={staticFile("drum.wav")} volume={0.5} /></Sequence>;
      })}
      {props.scenes.map((s, i) => (s.props?.find((p) => p.beats)?.beats || []).map((b, k) => (
        <Sequence key={`drum${i}-${k}`} from={s.startFrame + Math.round(b * fps)} durationInFrames={24}>
          <Audio src={staticFile("drum.wav")} volume={0.45} />
        </Sequence>
      )))}
      {props.scenes.map((s, i) => {
        const bulb = s.props?.find((p) => p.what === "bulb");
        if (!bulb) return null;
        return (
          <Sequence key={`ting${i}`} from={s.startFrame + Math.round((bulb.at ?? 0.15) * s.durationInFrames)} durationInFrames={45}>
            <Audio src={staticFile("ting.wav")} volume={0.5} />
          </Sequence>
        );
      })}
      <Sequence durationInFrames={fps * 5}><TitleSign title={props.title} channel={props.channel} portrait={portrait} /></Sequence>
      <Captions words={props.words} portrait={portrait} />
      {props.audio && <Audio src={staticFile(props.audio)} />}
      {props.music && <Audio src={staticFile(props.music)} volume={0.12} loop />}
    </AbsoluteFill>
  );
};
