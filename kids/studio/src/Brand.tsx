import React from "react";
import { AbsoluteFill } from "remotion";
import { C, Crow, Flower, Nani, Pot, Rangoli, Tree, PebblePile } from "./art";
import { fontFamily } from "./Story";
import { Croc, JamunTree, Monkey } from "./art2";
import { Bush, Hare, Lion } from "./art3";
import { Flight, Goose, Tortoise } from "./art4";
import { Jackal, JACKAL_BLUE } from "./art5";
import { Flock, Hunter, Mouse } from "./art6";
import { Bubble, Man } from "./art7";
import { Scale, Sparrow } from "./art8";
import { Fly, Frog, InOutBadge } from "./art15";
import { BigNet, Elephant, MICE, MouseRow } from "./art9";
import { Arrow, Necklace, Nest, NestTree, Snake } from "./art10";
import { Crab, FISH, Fish, Heron } from "./art11";
import { CucumberPatch, DayNight, Donkey, Notes } from "./art13";
import { LockBadge, MangoBox, WoodLog } from "./art14";
import { SleepBadge, Sparkles } from "./art16";
import { CoinBubble, FlourPot, Floury, FullBadge } from "./art17";
import { Banyan, Deer, Snail, SpeedBadge } from "./art18";
import { FarBank, LengthBadge, MangoTree, MonkeyBridge } from "./art19";
import { CountBadge, Quail, QuailFlock, QuailRow, Squabble } from "./art20";
import { Feather, SoftBadge, Swan, Woman } from "./art21";
import { Hearts, MoodBadge, Moti } from "./art23";
import { CartTrain, HundredSign, Nandi, WordsBadge } from "./art24";
import { Bone, LionGape, ThanksBadge } from "./art25";
import { Sapling, StepBadge } from "./art26";
import { FinishLine, Medal } from "./art29";
import { Ant, AntHill, GrainPile, Grasshopper, Wheat } from "./art30";
import { FOX_ORANGE, GrapeBunch, GrapeVine } from "./art31";
import { FairBadge, Melon, Otter, SlicePlate } from "./art27";
import { Woodpecker as Thakthak } from "./art15";
import { HareMoon, Roti, Samosa, ShapeBadge } from "./art22";
import { Drum, VolumeBadge } from "./art12";
import { Dog as Dog32 } from "./art7";
import { Bone as Bone32 } from "./art25";
import { BHOLU_COLLAR, BoneBowl, DogReflect, LogBridge } from "./art32";
import { Sheep, SheepFold, ShoutBubble, WOLF_GREY } from "./art33";
import { MiniRoti, RotiPlate } from "./art34";
import { CloudRow, Pawan, Suraj, Traveller } from "./art35";
import { EggNest, GoldenEgg } from "./art36";
import { Cage, Tiger } from "./art37";
import { RollDrum } from "./art38";
import { Camel, CaneRow, JackalSwim, Sugarcane } from "./art39";
import { KhichdiPot, PotRow, PotterWheel } from "./art40";
import { CrocBite, CrocRow } from "./art41";

const flowerCols = [C.marigold, "#f06595", "#fcc419", "#ff6b6b", "#cc5de8"];

export const Logo: React.FC = () => (
  <AbsoluteFill>
    <svg viewBox="0 0 800 800" width={800} height={800}>
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#d0ebff" /></linearGradient>
        <clipPath id="circ"><circle cx={400} cy={400} r={400} /></clipPath>
      </defs>
      <g clipPath="url(#circ)">
        <rect width={800} height={800} fill="url(#lg)" />
        <circle cx={640} cy={170} r={70} fill="#ffd43b" />
        <path d="M0 560 Q200 470 400 540 T800 520 L800 800 L0 800 Z" fill={C.grass} />
        <g transform="translate(400 860) scale(1.45)"><Nani t={0} talk={0} /></g>
        <g transform="translate(610 470) scale(0.62)"><Crow t={30} action="idle" talk={0} /></g>
        {[90, 170, 640, 720].map((x, i) => (
          <g key={i} transform={`translate(${x} ${790}) scale(1.3)`}><Flower t={0} color={flowerCols[i]} /></g>
        ))}
      </g>
      <circle cx={400} cy={400} r={388} fill="none" stroke="#e8590c" strokeWidth={24} />
    </svg>
  </AbsoluteFill>
);

export const Banner: React.FC = () => {
  const W = 2560, H = 1440, gy = 1000;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
        <defs><linearGradient id="bs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#fff4e6" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bs)" />
        <circle cx={2250} cy={260} r={110} fill="#ffd43b" />
        {[[300, 220], [1500, 180], [2000, 330]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}><ellipse rx={130} ry={50} fill="white" /><circle cx={-60} cy={-24} r={52} fill="white" /><circle cx={40} cy={-40} r={64} fill="white" /></g>
        ))}
        <path d={`M0 ${gy - 60} Q600 ${gy - 260} 1200 ${gy - 80} T${W} ${gy - 120} L${W} ${gy} L0 ${gy} Z`} fill="#69db7c" />
        <rect y={gy} width={W} height={H - gy} fill={C.grass} />
        <g transform={`translate(150 ${gy + 40}) scale(1.0)`}><Tree t={0} /></g>
        <g transform={`translate(2420 ${gy + 40}) scale(0.95)`}><Tree t={10} /></g>
        <g transform={`translate(${W / 2} ${gy + 150}) scale(1.3)`}><Rangoli t={0} /></g>
        <g transform={`translate(440 ${1010}) scale(1.05)`}><Nani t={0} talk={0} action="wave" /></g>
        <g transform={`translate(2180 ${990}) scale(0.75)`}><Pot t={0} water={0.6} pebbles={5} splash={0} /></g>
        <g transform={`translate(2000 ${995}) scale(-0.8 0.8)`}><Crow t={0} action="happy" talk={0} /></g>
        {[...Array(16)].map((_, i) => (
          <g key={i} transform={`translate(${80 + i * 165} ${H - 30}) scale(1.4)`}><Flower t={i * 7} color={flowerCols[i % 5]} /></g>
        ))}
      </svg>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingBottom: 40 }}>
        <div style={{ textAlign: "center", fontFamily, lineHeight: 1.05 }}>
          <div style={{ fontWeight: 800, fontSize: 150, color: "#a61e4d", textShadow: "0 6px 0 #fff, 0 10px 24px rgba(0,0,0,0.2)" }}>Nani's Story Garden</div>
          <div style={{ fontWeight: 800, fontSize: 84, color: "#e8590c", textShadow: "0 4px 0 #fff", marginTop: 6 }}>नानी की कहानियाँ</div>
          <div style={{ fontWeight: 600, fontSize: 52, color: "#343a40", marginTop: 14 }}>हिंदी कहानियाँ · English subtitles · हर गुरुवार नई कहानी</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export type ThumbProps = { title: string; lang: "en" | "hi"; scene: "jackalcroc" | "croccount" | "sparrowcrow" | "potcount" | "camelroll" | "canecount" | "lambdrum" | "drumcount" | "tigercage" | "stripecount" | "goldeggs" | "eggcount" | "windsun" | "cloudcount" | "crowfox" | "roticount" | "criedwolf" | "sheepcount" | "greedydog" | "bonecount" | "foxgrapes" | "grapecount" | "antgrasshopper" | "graincount" | "haretortoise" | "tortoisecount" | "lionmouse" | "mousecount" | "crow" | "monkey" | "lion" | "tortoise" | "jackal" | "doves" | "goat" | "iron" | "weigh" | "elephant" | "elephantmice" | "crowsnake" | "updown" | "heroncrab" | "bigsmall" | "drum" | "loudsoft" | "donkey" | "daynight" | "wedge" | "openclosed" | "sparrowelephant" | "inout" | "lionalive" | "sleepawake" | "brahmindream" | "fullempty" | "banyandeer" | "fastslow" | "monkeybridge" | "longshort" | "quailsnet" | "onemany" | "goldengoose" | "softhard" | "haremoon" | "roundtriangle" | "elephantdog" | "happysad" | "bullbet" | "sweetbitter" | "woodpeckerlion" | "thankyou" | "partridge" | "seedtree" | "otters" | "fairshare" };
export const Thumb: React.FC<ThumbProps> = ({ title, lang, scene }) => (
  <AbsoluteFill>
    {scene === "jackalcroc" ? <JackalCrocThumbArt /> : scene === "croccount" ? <CrocCountThumbArt /> : scene === "sparrowcrow" ? <SparrowCrowThumbArt /> : scene === "potcount" ? <PotCountThumbArt /> : scene === "camelroll" ? <CamelRollThumbArt /> : scene === "canecount" ? <CaneCountThumbArt /> : scene === "lambdrum" ? <LambDrumThumbArt /> : scene === "drumcount" ? <DrumCountThumbArt /> : scene === "tigercage" ? <TigerCageThumbArt /> : scene === "stripecount" ? <StripeCountThumbArt /> : scene === "goldeggs" ? <GoldEggsThumbArt /> : scene === "eggcount" ? <EggCountThumbArt /> : scene === "windsun" ? <WindSunThumbArt /> : scene === "cloudcount" ? <CloudCountThumbArt /> : scene === "crowfox" ? <CrowFoxThumbArt /> : scene === "roticount" ? <RotiCountThumbArt /> : scene === "criedwolf" ? <CriedWolfThumbArt /> : scene === "sheepcount" ? <SheepCountThumbArt /> : scene === "greedydog" ? <GreedyDogThumbArt /> : scene === "bonecount" ? <BoneCountThumbArt /> : scene === "foxgrapes" ? <FoxGrapesThumbArt /> : scene === "grapecount" ? <GrapeCountThumbArt /> : scene === "antgrasshopper" ? <AntGrasshopperThumbArt /> : scene === "graincount" ? <GrainCountThumbArt /> : scene === "haretortoise" ? <HareTortoiseThumbArt /> : scene === "tortoisecount" ? <TortoiseCountThumbArt /> : scene === "lionmouse" ? <LionMouseThumbArt /> : scene === "mousecount" ? <MouseCountThumbArt /> : scene === "otters" ? <OttersThumbArt /> : scene === "fairshare" ? <FairShareThumbArt /> : scene === "partridge" ? <PartridgeThumbArt /> : scene === "seedtree" ? <SeedTreeThumbArt /> : scene === "woodpeckerlion" ? <WoodpeckerLionThumbArt /> : scene === "thankyou" ? <ThankYouThumbArt /> : scene === "bullbet" ? <BullBetThumbArt /> : scene === "sweetbitter" ? <SweetBitterThumbArt /> : scene === "elephantdog" ? <ElephantDogThumbArt /> : scene === "happysad" ? <HappySadThumbArt /> : scene === "haremoon" ? <HareMoonThumbArt /> : scene === "roundtriangle" ? <RoundTriangleThumbArt /> : scene === "goldengoose" ? <GoldenGooseThumbArt /> : scene === "softhard" ? <SoftHardThumbArt /> : scene === "quailsnet" ? <QuailsNetThumbArt /> : scene === "onemany" ? <OneManyThumbArt /> : scene === "monkeybridge" ? <MonkeyBridgeThumbArt /> : scene === "longshort" ? <LongShortThumbArt /> : scene === "banyandeer" ? <BanyanDeerThumbArt /> : scene === "fastslow" ? <FastSlowThumbArt /> : scene === "brahmindream" ? <DreamThumbArt /> : scene === "fullempty" ? <FullEmptyThumbArt /> : scene === "lionalive" ? <LionAliveThumbArt /> : scene === "sleepawake" ? <SleepAwakeThumbArt /> : scene === "sparrowelephant" ? <SparrowElephantThumbArt /> : scene === "inout" ? <InOutThumbArt /> : scene === "wedge" ? <WedgeThumbArt /> : scene === "openclosed" ? <OpenClosedThumbArt /> : scene === "donkey" ? <DonkeyThumbArt /> : scene === "daynight" ? <DayNightThumbArt /> : scene === "drum" ? <DrumThumbArt /> : scene === "loudsoft" ? <LoudSoftThumbArt /> : scene === "heroncrab" ? <HeronCrabThumbArt /> : scene === "bigsmall" ? <BigSmallThumbArt /> : scene === "crowsnake" ? <CrowSnakeThumbArt /> : scene === "updown" ? <UpDownThumbArt /> : scene === "elephant" ? <ElephantThumbArt /> : scene === "elephantmice" ? <ElephantMiceThumbArt /> : scene === "iron" ? <IronThumbArt /> : scene === "weigh" ? <WeighThumbArt /> : scene === "goat" ? <GoatThumbArt /> : scene === "doves" ? <DovesThumbArt /> : scene === "jackal" ? <JackalThumbArt /> : scene === "tortoise" ? <TortoiseThumbArt /> : scene === "lion" ? <LionThumbArt /> : scene === "monkey" ? <MonkeyThumbArt /> : <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
      <defs><linearGradient id="ts" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb347" /><stop offset="1" stopColor="#ffe8a3" /></linearGradient></defs>
      <rect width={1280} height={720} fill="url(#ts)" />
      <circle cx={1130} cy={110} r={80} fill="#ff8c1a" />
      <rect y={540} width={1280} height={180} fill="#e0b26b" />
      <g transform="translate(150 600) scale(0.75)"><Tree t={0} /></g>
      <g transform="translate(900 690) scale(1.25)"><Pot t={0} water={0.7} pebbles={6} splash={0.8} /></g>
      <g transform="translate(560 690) scale(1.4)"><Crow t={0} action="happy" talk={0} carry /></g>
      <g transform="translate(300 700) scale(0.9)"><PebblePile n={7} /></g>
    </svg>}
    <AbsoluteFill style={{ alignItems: "flex-start", padding: "30px 40px" }}>
      <div style={{ fontFamily, fontWeight: 800, fontSize: lang === "hi" ? 120 : 112, color: "#fff", lineHeight: 1.15,
        textShadow: "0 0 0 #000, -6px -6px 0 #a61e4d, 6px -6px 0 #a61e4d, -6px 6px 0 #a61e4d, 6px 6px 0 #a61e4d, 0 12px 20px rgba(0,0,0,0.35)", maxWidth: 760 }}>
        {title}
      </div>
    </AbsoluteFill>
  </AbsoluteFill>
);

// big expressive faces: frightened Chiku riding a grinning Magru on a bright river
const MonkeyThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs>
      <linearGradient id="tm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4dabf7" /><stop offset="1" stopColor="#d0ebff" /></linearGradient>
      <linearGradient id="tw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#1864ab" /></linearGradient>
    </defs>
    <rect width={1280} height={720} fill="url(#tm)" />
    <rect y={470} width={1280} height={250} fill="url(#tw)" />
    <g transform="translate(1290 780) scale(1.0)"><JamunTree t={30} /></g>
    <g transform="translate(640 600) scale(2.0)"><Croc t={30} action="laugh" talk={0.7} inWater={false} /></g>
    <g transform="translate(800 525) scale(1.45)"><Monkey t={30} action="scared" talk={0} /></g>
  </svg>
);

// big faces: a roaring Sheru at the well, clever Golu grinning beside it
const LionThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tl)" />
    <rect y={560} width={1280} height={160} fill="#94d82d" />
    <g transform="translate(120 600) scale(0.9)"><Bush t={0} /></g>
    <g transform="translate(1210 620) scale(0.8)"><Bush t={10} /></g>
    <g transform="translate(860 700) scale(1.4)"><Lion t={30} action="roar" talk={0} /></g>
    <g transform="translate(330 705) scale(1.4)"><Hare t={30} action="laugh" talk={0} /></g>
  </svg>
);

// the famous moment: Kambu opens his mouth high in the sky, the geese look back in alarm
const TortoiseThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#339af0" /><stop offset="1" stopColor="#d0ebff" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tt)" />
    {[[180, 560, 1.2], [1150, 150, 0.9], [980, 620, 1.0]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={110} ry={40} fill="white" /><circle cx={-50} cy={-18} r={42} fill="white" /><circle cx={30} cy={-32} r={54} fill="white" /></g>
    ))}
    <rect y={660} width={1280} height={60} fill="#94d82d" />
    <g transform="translate(820 330) scale(1.15)"><Flight t={30} action="oops" /></g>
  </svg>
);

// the big reveal: crowned blue Neelu howls at the moon, Sheru and Golu stare in surprise
const JackalThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5f3dc4" /><stop offset="1" stopColor="#f783ac" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tj)" />
    <circle cx={1110} cy={120} r={78} fill="#fff3bf" />
    <circle cx={1090} cy={105} r={14} fill="#ffe8a3" /><circle cx={1130} cy={140} r={10} fill="#ffe8a3" />
    {[[90, 80], [300, 150], [520, 60], [880, 90], [980, 230]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={5} fill="#fff" />)}
    <rect y={600} width={1280} height={120} fill="#5c940d" />
    <g transform="translate(140 640) scale(0.9)"><Bush t={0} /></g>
    <g transform="translate(1180 650) scale(0.75)"><Bush t={10} /></g>
    <g transform="translate(1000 715) scale(-1.05 1.05)"><Lion t={30} action="idle" talk={0.6} /></g>
    <g transform="translate(250 710) scale(1.25)"><Hare t={30} action="scared" talk={0} /></g>
    <g transform="translate(560 690) scale(1.75)"><Jackal t={30} action="howl" talk={0} tint={JACKAL_BLUE} crown /></g>
  </svg>
);

// the doves fly off with the net; the hunter gapes, Hiru the mouse cheers
const DovesThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tdv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#339af0" /><stop offset="1" stopColor="#d0ebff" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tdv)" />
    <circle cx={1150} cy={100} r={70} fill="#ffd43b" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(1180 650) scale(0.75)"><Bush t={10} /></g>
    <g transform="translate(860 230) scale(0.78)"><Flock t={30} action="carry" /></g>
    <g transform="translate(170 760) scale(0.95)"><Hunter t={30} action="surprised" talk={0} /></g>
    <g transform="translate(1010 700) scale(1.9)"><Mouse t={30} action="wave" talk={0.6} /></g>
  </svg>
);

// goat or dog? Bhola Pandit carries Chunmun, a trickster laughs and points
const GoatThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tgt)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(90 660) scale(0.9)"><Bush t={0} /></g>
    <g transform="translate(520 960) scale(1.75)"><Man t={30} action="surprised" talk={0} look="pandit" goat /></g>
    <g transform="translate(1110 940) scale(-1.6 1.6)"><Man t={30} action="laugh" talk={0.5} look="a" /></g>
    <g transform="translate(930 170) scale(1.15)"><Bubble t={0} kind="dog" /></g>
  </svg>
);

// did mice really eat the iron scale? Seth shrugs, Deenu can't believe it, the mice nibble
const IronThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22b8cf" /><stop offset="1" stopColor="#e3fafc" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tir)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(200 950) scale(1.45)"><Man t={30} action="surprised" talk={0} look="deenu" /></g>
    <g transform="translate(1120 940) scale(-1.5 1.5)"><Man t={30} action="idle" talk={0.6} look="seth" /></g>
    <g transform="translate(650 700) scale(1.15)"><Scale t={30} /></g>
    <g transform="translate(440 705) scale(1.35)"><Mouse t={30} action="nibble" talk={0} /></g>
    <g transform="translate(850 705) scale(-1.35 1.35)"><Mouse t={44} action="nibble" talk={0} /></g>
  </svg>
);

// heavy or light? (Short)
const WeighThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(860 700) scale(1.7)"><Scale t={30} kind="cow|sparrow" heavy="left" tip={1} /></g>
  </svg>
);

// a huge elephant king stuck in a net, tiny brave mice nibbling him free
const ElephantThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tel)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(800 690) scale(1.28)"><Elephant t={30} action="scared" talk={0} crown /></g>
    <g transform="translate(850 696) scale(1.28)"><BigNet t={0} /></g>
    <g transform="translate(230 705) scale(2.1)"><Mouse t={30} action="nibble" talk={0} crown tint={MICE[0]} /></g>
  </svg>
);

// five mice ride on the elephant (Short)
const ElephantMiceThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(760 700) scale(1.3)"><Elephant t={30} action="happy" talk={0} crown /></g>
    <g transform="translate(730 268) scale(0.8)"><MouseRow t={30} n={5} /></g>
  </svg>
);

// clever Kalu flies off with the queen's shining necklace, the snake looks up in alarm
const CrowSnakeThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tcs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tcs)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(60 660) scale(0.9)"><Bush t={0} /></g>
    <g transform="translate(400 712) scale(1.25)"><Snake t={30} action="scared" talk={0.6} /></g>
    <g transform="translate(850 400) scale(1.75)"><Crow t={30} action="fly" talk={0} held={<Necklace t={12} hang />} /></g>
  </svg>
);

// up or down? (Short)
const UpDownThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(700 700) scale(0.8)"><NestTree t={0} kind="none" /></g>
    <g transform="translate(930 360) scale(1)"><Crow t={30} action="happy" talk={0} /></g>
    <g transform="translate(1010 705) scale(0.8)"><Snake t={30} action="idle" talk={0} /></g>
    <g transform="translate(250 480) scale(1)"><Arrow t={0} kind="up" /></g><g transform="translate(470 520) scale(1)"><Arrow t={0} kind="down" /></g>
  </svg>
);

// Keku the crab holds on to the startled heron's neck, high above the pond
const HeronCrabThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="thc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22b8cf" /><stop offset="1" stopColor="#e3fafc" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#thc)" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <ellipse cx={330} cy={680} rx={330} ry={72} fill="#339af0" stroke="#2b8a3e" strokeWidth={8} />
    <g transform="translate(200 670) scale(1.25)"><Fish t={30} action="peekscared" talk={0} tint={FISH[0]} /></g>
    <g transform="translate(430 675) scale(1.25)"><Fish t={44} action="peekscared" talk={0} tint={FISH[1]} /></g>
    <g transform="translate(690 775) scale(1.6)"><Heron t={30} action="flyscared" talk={0} rider="pinch" /></g>
  </svg>
);

// big or small? (Short)
const BigSmallThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(900 705) scale(1.6)"><Heron t={30} action="idle" talk={0} /></g>
    <g transform="translate(360 705) scale(1.3)"><Crab t={30} action="wave" talk={0} /></g>
  </svg>
);

// what makes that noise? Chandu and Golu stare at the booming drum
const DrumThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tdr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tdr)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(1230 660) scale(0.9)"><Bush t={0} /></g>
    <g transform="translate(900 700) scale(1.9)"><Drum dt={5} /></g>
    <g transform="translate(330 705) scale(1.6)"><Jackal t={30} action="scared" talk={0.5} /></g>
  </svg>
);

// loud or soft? (Short)
const LoudSoftThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(900 700) scale(1.5)"><Drum dt={5} /></g>
    <g transform="translate(400 705) scale(1.4)"><Jackal t={30} action="happy" talk={0.5} /></g>
    <g transform="translate(1050 160) scale(1)"><VolumeBadge t={0} loud /></g>
  </svg>
);

// Dhenchu sings at the top of his voice under the moon, Chandu begs him to stop
const NightBack: React.FC = () => (
  <g>
    <defs><linearGradient id="tdk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#182a6b" /><stop offset="1" stopColor="#748ffc" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tdk)" />
    {[...Array(22)].map((_, i) => <circle key={i} cx={(i * 397 + 60) % 1280} cy={(i * 131) % 480 + 20} r={4 + (i % 3)} fill="#fff9db" />)}
    <rect y={590} width={1280} height={130} fill="#4d8b3a" />
  </g>
);
const DonkeyThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <NightBack />
    <circle cx={1170} cy={110} r={76} fill="#fff3bf" />
    <g transform="translate(950 625) scale(1.2)"><CucumberPatch t={0} /></g>
    <g transform="translate(710 712) scale(1.75)"><Donkey t={11} action="sing" talk={0.9} /></g>
    <g transform="translate(1045 330) scale(1.05)"><Notes t={40} /></g>
    <g transform="translate(215 705) scale(1.25)"><Jackal t={30} action="scared" talk={0.5} /></g>
  </svg>
);

// day or night? (Short)
const DayNightThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <NightBack />
    <g transform="translate(560 705) scale(1.6)"><Donkey t={30} action="happy" talk={0.5} /></g>
    <g transform="translate(1010 200) scale(1)"><DayNight t={0} /></g><g transform="translate(1120 470) scale(1)"><DayNight t={0} night /></g>
  </svg>
);

// uh-oh! Chiku's tail is caught in the log
const WedgeThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="twg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22b8cf" /><stop offset="1" stopColor="#e3fafc" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#twg)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(60 660) scale(0.9)"><Bush t={0} /></g>
    <g transform="translate(800 712) scale(1.45)"><WoodLog /></g>
    <g transform="translate(900 415) scale(-1.45 1.45)"><Monkey t={30} action="stuck" talk={0} tail="log" /></g>
    <g transform="translate(250 690) scale(1.5)"><Crow t={30} action="idle" talk={0.6} /></g>
  </svg>
);

// open or closed? (Short)
const OpenClosedThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(350 705) scale(1.5)"><Monkey t={30} action="happy" talk={0.5} /></g>
    <g transform="translate(900 700) scale(1.5)"><MangoBox t={0} open /></g>
    <g transform="translate(1130 150) scale(1)"><LockBadge t={0} open /></g>
  </svg>
);

// tiny Chinky and her friends face big Bholu
const SparrowElephantThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tse" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tse)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(985 708) scale(-1.35 1.35)"><Elephant t={30} action="scared" talk={0.5} /></g>
    <g transform="translate(390 700) scale(2.7)"><Sparrow t={30} action="idle" talk={0.8} /></g>
    <g transform="translate(115 690) scale(1.15)"><Frog t={30} action="idle" talk={0} /></g>
    <g transform="translate(480 400) scale(1.1)"><Fly t={30} action="happy" talk={0} /></g>
  </svg>
);

// in or out? (Short)
const InOutThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(350 700) scale(2)"><Frog t={30} action="happy" talk={0.5} /></g>
    <g transform="translate(860 590) scale(2.2)"><Sparrow t={30} action="happy" talk={0} /></g><g transform="translate(860 700) scale(1.6)"><Nest t={0} kind="none" n={0} /></g>
    <g transform="translate(1120 150) scale(1)"><InOutBadge t={0} /></g>
  </svg>
);

// the statue wakes up with a roar, the magician gets a fright
const LionAliveThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tla" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22b8cf" /><stop offset="1" stopColor="#e3fafc" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tla)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(880 400) scale(1.3)"><Sparkles t={33} /></g>
    <g transform="translate(950 710) scale(-1.6 1.6)"><Lion t={30} action="roar" talk={0.9} /></g>
    <g transform="translate(215 715) scale(0.98)"><Man t={30} action="surprised" talk={0.6} look="tikku" /></g>
  </svg>
);

// asleep or awake? (Short)
const SleepAwakeThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(480 705) scale(1.6)"><Lion t={40} action="sleep" talk={0} /></g>
    <g transform="translate(1110 190) scale(1)"><SleepBadge t={0} /></g><g transform="translate(1110 460) scale(1)"><SleepBadge t={0} awake /></g>
  </svg>
);

// crash! the pot is broken and Bhola Pandit is white with flour
const DreamThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tbd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7950f2" /><stop offset="1" stopColor="#e599f7" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tbd)" />
    <rect y={600} width={1280} height={120} fill="#b9773f" />
    <g transform="translate(330 665) scale(1.4)"><FlourPot t={0} kind="broken" /></g>
    <g transform="translate(800 930) scale(1.75)"><Floury><Man t={30} action="surprised" talk={0.7} look="pandit" /></Floury></g>
    <g transform="translate(1120 140) scale(0.72)"><CoinBubble t={30} /></g>
  </svg>
);

// full or empty? (Short)
const FullEmptyThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(330 700) scale(1.6)"><FlourPot t={0} kind="full" /></g><g transform="translate(850 700) scale(1.6)"><FlourPot t={0} kind="empty" /></g>
    <g transform="translate(1130 170) scale(1)"><FullBadge t={0} full /></g>
  </svg>
);

// golden Sona protects the little fawn under the banyan while the king is amazed
const BanyanDeerThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tbyd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22b8cf" /><stop offset="1" stopColor="#e3fafc" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tbyd)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(1120 640) scale(0.72)"><Banyan t={0} /></g>
    <g transform="translate(660 712) scale(1.5)"><Deer t={30} action="idle" talk={0.5} kind="king" /></g>
    <g transform="translate(215 708) scale(1.05)"><Deer t={30} action="happy" talk={0} kind="fawn" /></g>
    <g transform="translate(1110 850) scale(-1.25 1.25)"><Man t={30} action="surprised" talk={0.6} look="raja" /></g>
  </svg>
);

// fast or slow? (Short)
const FastSlowThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(660 690) scale(1.4)"><Deer t={4} action="run" talk={0.5} kind="king" /></g>
    <g transform="translate(250 700) scale(1.5)"><Snail t={0} still /></g>
    <g transform="translate(1130 170) scale(1)"><SpeedBadge t={0} fast /></g>
  </svg>
);

// The Monkey King's Bridge
const MonkeyBridgeThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tmkb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22b8cf" /><stop offset="1" stopColor="#e3fafc" /></linearGradient>
      <linearGradient id="tmkw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#1971c2" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tmkb)" />
    <rect y={470} width={1280} height={250} fill="url(#tmkw)" />
    <path d="M0 460 L200 460 Q260 560 180 720 L0 720 Z" fill="#51cf66" stroke="#2b8a3e" strokeWidth={6} />
    <g transform="translate(1110 460)"><FarBank /></g>
    <g transform="translate(90 610) scale(0.62)"><MangoTree t={0} /></g>
    <g transform="translate(200 420) scale(1.02)"><MonkeyBridge t={0} p={0.38} n={3} len={940} /></g>
  </svg>
);

// long or short? (Short)
const LongShortThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(700 690) scale(1.45)"><Monkey t={30} action="happy" talk={0.5} crown /></g>
    <g transform="translate(330 690) scale(0.75)"><Monkey t={10} action="wave" talk={0} /></g>
    <g transform="translate(1130 170) scale(1)"><LengthBadge t={0} long /></g>
  </svg>
);

// The Quails and the Net: two cross friends in front, the flock lifts the net behind
const QuailsNetThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tqn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff922b" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tqn)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(985 150) scale(0.6)"><QuailFlock t={30} action="carry" /></g>
    <g transform="translate(470 705) scale(1.95)"><Quail t={30} action="angry" talk={0.6} kind="chinu" /></g>
    <g transform="translate(990 705) scale(-1.95 1.95)"><Quail t={30} action="angry" talk={0.6} kind="minu" /></g>
    <g transform="translate(730 400) scale(0.95)"><Squabble t={0} /></g>
  </svg>
);

// one or many? (Short)
const OneManyThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={450} width={1280} height={270} fill="#94d82d" />
    <g transform="translate(560 670) scale(1.45)"><QuailRow t={30} /></g>
    <g transform="translate(1130 170) scale(1)"><CountBadge t={0} many /></g>
  </svg>
);

// The Golden Goose: golden Sunehra in front, greedy Kamla reaching for the feathers
const GoldenGooseThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7048e8" /><stop offset="1" stopColor="#e5dbff" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tgg)" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(300 890) scale(1.5)"><Woman t={30} action="grab" talk={0.6} look="kamla" /></g>
    <g transform="translate(870 705) scale(1.95)"><Swan t={30} action="scared" talk={0.5} /></g>
  </svg>
);

// soft or hard? (Short)
const SoftHardThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(400 705) scale(1.55)"><Swan t={30} action="happy" talk={0.5} /></g>
    <g transform="translate(860 480) scale(1.5)"><Feather t={0} /></g>
    <g transform="translate(1130 170) scale(1)"><SoftBadge t={0} soft /></g>
  </svg>
);

// The Hare in the Moon: Golu offers his only carrot under a huge moon that carries his picture
const HareMoonThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="thm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#182a6b" /><stop offset="1" stopColor="#748ffc" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#thm)" />
    {[...Array(16)].map((_, i) => <circle key={i} cx={(i * 397 + 60) % 1280} cy={(i * 173) % 540 + 20} r={4 + (i % 3)} fill="#fff9db" />)}
    <rect y={620} width={1280} height={100} fill="#4d8b3a" />
    <g transform="translate(890 400) scale(1.4)"><HareMoon t={0} /></g>
    <g transform="translate(330 705) scale(2)"><Hare t={30} action="offer" talk={0.6} /></g>
  </svg>
);

// round or triangle? (Short)
const RoundTriangleThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(330 540) scale(1)"><Roti t={0} /></g>
    <g transform="translate(700 700) scale(1.6)"><Hare t={30} action="happy" talk={0.5} /></g>
    <g transform="translate(1050 540) scale(1)"><Samosa t={0} /></g>
    <g transform="translate(1130 170) scale(1)"><ShapeBadge t={0} round /></g>
  </svg>
);

// The Elephant and the Dog: Mangal swings Moti on his trunk
const ElephantDogThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="ted" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f76707" /><stop offset="1" stopColor="#ffec99" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#ted)" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(430 830) scale(1.55)"><Elephant t={50} action="swing" talk={0.5} royal rider={<Moti t={50} action="perch" talk={0} />} /></g>
    <g transform="translate(1110 170) scale(1.1)"><Hearts t={40} /></g>
  </svg>
);

// happy or sad? (Short)
const HappySadThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(340 690) scale(1.9)"><Moti t={50} action="happy" talk={0.5} /></g>
    <g transform="translate(850 690) scale(1.9)"><Moti t={50} action="sad" talk={0} /></g>
    <g transform="translate(1130 170) scale(1)"><MoodBadge t={0} happy /></g>
  </svg>
);

// The Bull Who Won the Bet: Nandi in front of the endless line of carts
const BullBetThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tbb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1098ad" /><stop offset="1" stopColor="#c5f6fa" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tbb)" />
    <rect y={470} width={1280} height={250} fill="#94d82d" />
    <g transform="translate(545 690) scale(1.25)"><CartTrain t={30} rope={190} /></g>
    <g transform="translate(835 712) scale(1.6)"><Nandi t={30} action="proud" talk={0.5} garland yoke /></g>
  </svg>
);

// sweet words or bitter words? (Short)
const SweetBitterThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(560 705) scale(1.5)"><Nandi t={30} action="happy" talk={0.5} garland /></g>
    <g transform="translate(1100 180) scale(1)"><WordsBadge t={0} sweet /></g>
    <g transform="translate(1100 480) scale(0.9)"><WordsBadge t={0} /></g>
  </svg>
);

// The Woodpecker and the Lion: Thakthak pecks the bone out of Sheru's propped-open mouth
const WoodpeckerLionThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="twl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffa94d" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#twl)" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(800 760) scale(1.95)"><LionGape t={30} action="ok" talk={0} bone stick /></g>
    <g transform="translate(560 360) scale(1.5) scale(-1 1)"><Thakthak t={30} action="happy" talk={0} /></g>
    <g transform="translate(250 640) scale(1.1)"><Bone t={0} /></g>
  </svg>
);

// say thank you! (Short)
const ThankYouThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#74c0fc" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(560 690) scale(2.6)"><Thakthak t={30} action="happy" talk={0.5} /></g>
    <g transform="translate(1060 260) scale(1.3)"><ThanksBadge t={0} /></g>
  </svg>
);

// Titu the partridge, Chiku and Bholu under the big banyan
const PartridgeThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tpt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#d0ebff" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tpt)" />
    <g transform="translate(1000 640) scale(0.62)"><Banyan t={0} /></g>
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(980 700) scale(1.25) scale(-1 1)"><Elephant t={30} action="happy" talk={0} /></g>
    <g transform="translate(470 700) scale(1.6)"><Monkey t={30} action="happy" talk={0} /></g>
    <g transform="translate(720 690) scale(2.1) scale(-1 1)"><Quail t={30} action="happy" talk={0.4} kind="titar" /></g>
  </svg>
);

// seed to tree, count the steps (Short)
const SeedTreeThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8a3" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(160 640) scale(1.3)"><Sapling t={0} kind="seed" /></g>
    <g transform="translate(400 640) scale(1.3)"><Sapling t={0} kind="sprout" /></g>
    <g transform="translate(680 640) scale(1.25)"><Sapling t={0} kind="small" /></g>
    <g transform="translate(1040 640) scale(1.25)"><Sapling t={0} kind="bush" /></g>
    {[160, 400, 680, 1040].map((x, i) => <g key={x} transform={`translate(${x} 300) scale(0.55)`}><StepBadge t={0} n={i + 1} /></g>)}
  </svg>
);

// the hare sleeps under a tree while the tortoise walks to the finish ribbon
const HareTortoiseThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tht" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#e7f5ff" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tht)" />
    <rect y={590} width={1280} height={130} fill="#94d82d" />
    <g transform="translate(1050 640) scale(1.1)"><FinishLine t={0} /></g>
    <g transform="translate(270 690) scale(2.1)"><Hare t={40} action="sleep" talk={0} /></g>
    <g transform="translate(780 700) scale(1.75)"><Tortoise t={30} action="happy" talk={0} /></g>
  </svg>
);

// count the tortoise's steps 1-4 (Short)
const TortoiseCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8a3" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(330 700) scale(2)"><Tortoise t={30} action="walk" talk={0.4} /></g>
    {[1, 2, 3, 4].map((n, i) => <g key={n} transform={`translate(${760 + (i % 2) * 260} ${150 + Math.floor(i / 2) * 210}) scale(0.5)`}><StepBadge t={0} n={n} /></g>)}
    <g transform="translate(150 140) scale(0.8)"><Medal t={0} /></g>
  </svg>
);

// Sheru the lion caught in the hunter's net; tiny Mini nibbles the rope
const LionMouseThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tlm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8ce99a" /><stop offset="1" stopColor="#d3f9d8" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tlm)" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(70 640) scale(1.1)"><Bush t={0} /></g>
    <g transform="translate(560 700) scale(1.75)"><Lion t={30} action="sad" talk={0} /></g>
    <g transform="translate(580 705) scale(1.1)"><BigNet t={0} /></g>
    <g transform="translate(1040 710) scale(2.6) scale(-1 1)"><Mouse t={30} action="nibble" talk={0} tint="#c9a27c" /></g>
  </svg>
);

// count the ropes 1-4 with Mini (Short)
const MouseCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8a3" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(330 700) scale(1.3)"><Lion t={30} action="sad" talk={0} /></g>
    <g transform="translate(345 705) scale(0.8)"><BigNet t={0} /></g>
    <g transform="translate(780 710) scale(2.2) scale(-1 1)"><Mouse t={30} action="happy" talk={0.4} tint="#c9a27c" /></g>
    {[1, 2, 3, 4].map((n, i) => <g key={n} transform={`translate(${760 + (i % 2) * 260} ${150 + Math.floor(i / 2) * 210}) scale(0.5)`}><StepBadge t={0} n={n} /></g>)}
  </svg>
);

// Chhapak and Dubki quarrel over the watermelon; the jackal grins with the big middle piece
const OttersThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#d0ebff" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tot)" />
    <rect y={430} width={1280} height={140} fill="#4dabf7" />
    <rect y={560} width={1280} height={160} fill="#94d82d" />
    <g transform="translate(190 705) scale(1.35)"><Otter t={30} action="angry" talk={0.5} kind="a" /></g>
    <g transform="translate(1095 705) scale(1.35) scale(-1 1)"><Otter t={30} action="angry" talk={0.5} kind="b" /></g>
    <g transform="translate(560 650) scale(1.25)"><Jackal t={30} action="laugh" talk={0} /></g>
    <g transform="translate(855 705) scale(0.62)"><Melon t={0} kind="middle" /></g>
  </svg>
);

// fair or not fair? share equally (Short)
const FairShareThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8a3" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(330 560) scale(1.15)"><SlicePlate t={0} n={2} /></g>
    <g transform="translate(950 560) scale(1.15)"><SlicePlate t={0} n={2} /></g>
    <g transform="translate(640 300) scale(1.1)"><FairBadge t={0} fair /></g>
    <g transform="translate(640 700) scale(1.2)"><Otter t={30} action="happy" talk={0.4} kind="a" /></g>
  </svg>
);

// Chinki the ant carries a grain past the wheat; Tiddu the grasshopper sings and dances
const AntGrasshopperThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="tag" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#tag)" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(1120 640) scale(0.9)"><Wheat t={0} /></g>
    <g transform="translate(160 650) scale(0.75)"><AntHill /></g>
    <g transform="translate(480 700) scale(1.6)"><Ant t={30} action="walk" talk={0} hold="grain" /></g>
    <g transform="translate(910 705) scale(1.65)"><Grasshopper t={30} action="dance" talk={0} /></g>
  </svg>
);

// count the grains 1-4 with Chinki (Short)
const GrainCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8a3" />
    <rect y={600} width={1280} height={120} fill="#94d82d" />
    <g transform="translate(330 700) scale(1.9)"><Ant t={30} action="happy" talk={0.4} hold="grain" /></g>
    <g transform="translate(330 705) scale(1.1)"><GrainPile n={4} /></g>
    {[1, 2, 3, 4].map((n, i) => <g key={n} transform={`translate(${760 + (i % 2) * 260} ${150 + Math.floor(i / 2) * 210}) scale(0.5)`}><StepBadge t={0} n={n} /></g>)}
  </svg>
);

// Lali the fox jumps up at the grapes hanging high on the vine
// The Greedy Dog: Bholu on the log bridge, his reflection with a bone below
// Gopal shouting on the hill, sheep scared, the wolf peeking from the bushes
const CriedWolfThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="cwt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#d0ebff" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#cwt)" />
    <path d="M0 560 Q320 470 700 540 Q1000 600 1280 520 L1280 720 L0 720 Z" fill="#94d82d" stroke="#3b2414" strokeWidth={5} />
    <g transform="translate(1150 560) scale(1.05) scale(-1 1)"><Jackal t={20} action="walk" talk={0} tint={WOLF_GREY} /></g>
    <g transform="translate(1110 640) scale(1.5)"><Bush t={0} /></g>
    <g transform="translate(260 690) scale(1.0)"><Sheep t={0} action="scared" talk={0} /></g>
    <g transform="translate(470 700) scale(0.9)"><Sheep t={9} action="scared" talk={0} kind="lamb" seed={2} /></g>
    <g transform="translate(700 700) scale(1.05)"><Man t={10} action="surprised" talk={0.8} look="gopal" /></g>
    <g transform="translate(940 230) scale(0.7)"><ShoutBubble t={0} kind="wolf" /></g>
  </svg>
);

// count the sheep 1-4 in Gopal's pen (Short)
const SheepCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#d3f9d8" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(300 690) scale(1.1)"><Man t={10} action="happy" talk={0} look="gopal" /></g>
    <g transform="translate(860 670) scale(1.05)"><SheepFold t={0} n={4} /></g>
  </svg>
);

// the tiger begging from inside the cage, the pandit surprised, the clever jackal (The Tiger, the Brahmin and the Jackal)
// Chhotu the lamb rolling past a surprised jackal and tiger inside his dholak (Lambikin)
// Chinki the sparrow by her steaming khichdi, Kaalu the crow with a muddy beak (The Sparrow and the Crow)
// Magru the crocodile biting the root while Chatur the jackal laughs on the bank (The Jackal and the Crocodile)
const JackalCrocThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="jct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#1971c2" /></linearGradient></defs>
    <rect width={1280} height={720} fill="#a5d8ff" />
    <rect y={470} width={1280} height={250} fill="url(#jct)" />
    <path d="M800 470 Q900 440 1280 430 L1280 720 L940 720 Q880 600 800 470 Z" fill="#69db7c" stroke="#2b8a3e" strokeWidth={6} />
    <g transform="translate(420 600) scale(1.5)"><CrocBite t={6} kind="root" talk={0} /></g>
    <g transform="translate(1110 540) scale(-1.5 1.5)"><Jackal t={8} action="laugh" talk={0.6} /></g>
  </svg>
);

// count the peeking crocodiles 1-4 (Short)
const CrocCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="cct" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#1971c2" /></linearGradient></defs>
    <rect width={1280} height={720} fill="#d0ebff" />
    <rect y={380} width={1280} height={340} fill="url(#cct)" />
    <g transform="translate(900 520) scale(1.35)"><CrocRow t={0} n={4} /></g>
  </svg>
);

const SparrowCrowThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8cc" />
    <rect y={600} width={1280} height={120} fill="#c0eb75" />
    <g transform="translate(640 650) scale(1.5)"><KhichdiPot t={12} kind="full" /></g>
    <g transform="translate(1010 640) scale(-2.6 2.6)"><Sparrow t={4} action="happy" talk={0.6} /></g>
    <g transform="translate(250 640) scale(1.7)"><Crow t={8} action="idle" talk={0.6} bite={<MudBeakT />} /></g>
  </svg>
);
const MudBeakT: React.FC = () => (
  <g transform="translate(-30 -26)"><path d="M-14 -6 Q-4 -18 12 -10 Q26 -6 20 8 Q8 18 -8 10 Q-20 4 -14 -6 Z" fill="#7a4a21" /></g>
);

// count the clay pots 1-4 with Kallu the potter (Short)
const PotCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#fff3bf" />
    <rect y={610} width={1280} height={110} fill="#e9c46a" />
    <g transform="translate(330 690) scale(1.3)"><PotterWheel t={3} kind="pot" /></g>
    <g transform="translate(980 260) scale(1.05)"><PotRow t={0} n={4} /></g>
  </svg>
);

// Lambu the camel rolling in the river, the jackal splashing beside him (Tit for Tat)
const CamelRollThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="crt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#1971c2" /></linearGradient></defs>
    <rect width={1280} height={720} fill="#a5d8ff" />
    <rect y={430} width={1280} height={290} fill="url(#crt)" />
    <g transform="translate(560 560) scale(1.05)"><Camel t={6} action="roll" talk={0.4} /></g>
    <g transform="translate(1050 600) scale(-1.45 1.45)"><JackalSwim t={10} action="swim" talk={0.5} /></g>
  </svg>
);

// count the sugarcane pieces 1-4 with Lambu the camel (Short)
const CaneCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#fff3bf" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(110 700) scale(0.7)"><Sugarcane t={0} n={4} /></g>
    <g transform="translate(400 690) scale(1.3)"><Camel t={20} action="happy" talk={0.4} /></g>
    <g transform="translate(1000 330) scale(0.85)"><CaneRow t={0} n={4} /></g>
  </svg>
);

const LambDrumThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#d3f9d8" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(140 690) scale(1.0)"><Jackal t={20} action="scared" talk={0} /></g>
    <g transform="translate(600 690) scale(1.75)"><RollDrum t={14} action="idle" talk={0.5} kind="lamb" /></g>
    <g transform="translate(1110 690) scale(-1.05 1.05)"><Tiger t={10} action="surprised" talk={0.5} /></g>
  </svg>
);

// count the drum beats 1-4 with Chhotu the lamb (Short)
const DrumCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#fff3bf" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(560 680) scale(1.6)"><Drum dt={3} /></g>
    <g transform="translate(900 690) scale(-1.6 1.6)"><Sheep t={20} action="happy" talk={0.4} kind="lamb" /></g>
  </svg>
);

const TigerCageThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#d3f9d8" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(470 690) scale(1.35)"><Tiger t={10} action="beg" talk={0.4} /></g>
    <g transform="translate(470 690) scale(1.35)"><Cage t={0} kind="closed" lockY={-80} /></g>
    <g transform="translate(1000 690) scale(1.05)"><Man t={10} action="surprised" talk={0.5} look="pandit" /></g>
    <g transform="translate(130 690) scale(1.05)"><Jackal t={20} action="think" talk={0} /></g>
  </svg>
);

// count the tiger's stripes 1-4 (Short)
const StripeCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#fff3bf" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(520 660) scale(1.8)"><Tiger t={20} action="happy" talk={0.4} n={4} /></g>
  </svg>
);

// the farmer amazed at the goose and her shining golden egg (The Goose with the Golden Eggs)
const GoldEggsThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#fff3bf" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(330 690) scale(1.15)"><Man t={10} action="surprised" talk={0.5} look="farmer" /></g>
    <g transform="translate(820 640) scale(1.6)"><Goose t={20} action="happy" talk={0} /></g>
    <g transform="translate(1060 690) scale(1.5)"><GoldenEgg t={12} /></g>
  </svg>
);

// count the golden eggs 1-4 with the goose (Short)
const EggCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8cc" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(330 650) scale(1.6)"><Goose t={20} action="happy" talk={0.4} /></g>
    <g transform="translate(900 640) scale(1.5)"><EggNest t={12} n={4} /></g>
  </svg>
);

// Pawan blowing at the traveller's flapping shawl while Suraj smiles (The Wind and the Sun)
const WindSunThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="wst" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#wst)" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(1090 170) scale(0.62)"><Suraj t={20} action="happy" talk={0} /></g>
    <g transform="translate(250 470) scale(0.72)"><Pawan t={20} action="blow" talk={0} /></g>
    <g transform="translate(760 690) scale(1.25)"><Traveller t={20} action="idle" talk={0} shawl="flap" /></g>
  </svg>
);

// count the little clouds 1-4 with Pawan (Short)
const CloudCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#a5d8ff" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(330 420) scale(0.85)"><Pawan t={20} action="happy" talk={0.4} /></g>
    <g transform="translate(940 360) scale(0.85)"><CloudRow t={0} n={4} /></g>
  </svg>
);

// Kalu on the branch with the roti, Lali looking up (The Crow and the Fox)
const CrowFoxThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="cft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#cft)" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(900 720) scale(1.25)"><Tree t={0} /></g>
    <g transform="translate(860 330) scale(1.3) scale(-1 1)"><Crow t={0} action="idle" talk={0} bite={<MiniRoti />} /></g>
    <g transform="translate(420 680) scale(1.55)"><Jackal t={30} action="happy" talk={0.5} tint={FOX_ORANGE} /></g>
  </svg>
);

// count the rotis 1-4 with Kalu (Short)
const RotiCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#ffe8cc" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(340 600) scale(1.7)"><Crow t={20} action="happy" talk={0.4} /></g>
    <g transform="translate(900 650) scale(1.5)"><RotiPlate t={0} n={4} /></g>
  </svg>
);

const GreedyDogThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="gdt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#1971c2" /></linearGradient></defs>
    <rect width={1280} height={720} fill="#a5d8ff" />
    <rect y={380} width={1280} height={340} fill="url(#gdt)" />
    <g transform="translate(820 400) scale(0.9)"><LogBridge t={0} len={1300} /></g>
    <g transform="translate(860 470) scale(1.35)"><DogReflect t={0} bone wobble={0} /></g>
    <g transform="translate(860 400) scale(1.35)"><Dog32 t={20} action="idle" talk={0} bone collar={BHOLU_COLLAR} held={<Bone32 t={0} />} /></g>
  </svg>
);

// count the bones 1-4 in Bholu's bowl (Short)
const BoneCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#fff3bf" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(360 680) scale(1.6)"><Dog32 t={20} action="happy" talk={0} collar={BHOLU_COLLAR} /></g>
    <g transform="translate(930 660) scale(1.3)"><BoneBowl t={0} n={4} /></g>
  </svg>
);

const FoxGrapesThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <defs><linearGradient id="fgt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#74c0fc" /><stop offset="1" stopColor="#fff3bf" /></linearGradient></defs>
    <rect width={1280} height={720} fill="url(#fgt)" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(960 700) scale(0.9)"><GrapeVine t={0} n={5} /></g>
    <g transform="translate(560 560) scale(1.55) rotate(-14)"><Jackal t={30} action="jump" talk={0.5} tint={FOX_ORANGE} /></g>
  </svg>
);

// count the grape bunches 1-4 with Lali (Short)
const GrapeCountThumbArt: React.FC = () => (
  <svg viewBox="0 0 1280 720" width={1280} height={720} style={{ position: "absolute" }}>
    <rect width={1280} height={720} fill="#e5dbff" />
    <rect y={610} width={1280} height={110} fill="#94d82d" />
    <g transform="translate(330 700) scale(1.6)"><Jackal t={30} action="happy" talk={0.4} tint={FOX_ORANGE} /></g>
    {[1, 2, 3, 4].map((n, i) => <g key={n} transform={`translate(${760 + (i % 2) * 260} ${110 + Math.floor(i / 2) * 250}) scale(1.1)`}><GrapeBunch t={0} seed={i} /><g transform="translate(70 150) scale(0.32)"><StepBadge t={0} n={n} /></g></g>)}
  </svg>
);
