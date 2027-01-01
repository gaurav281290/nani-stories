import React from "react";
import { Composition, Still } from "remotion";
import { StoryVideo, StoryProps } from "./Story";
import { Banner, Logo, Thumb, ThumbProps } from "./Brand";
import { FrameThumb, FrameThumbProps } from "./FrameThumb";

const sample: StoryProps = {
  aspect: "16:9", fps: 30, durationInFrames: 300, audio: null, music: null,
  title: "The Thirsty Crow", channel: "Nani's Story Garden", lang: "en", words: [],
  scenes: [{ startFrame: 0, durationInFrames: 300, bg: "field", mood: "hot",
    actors: [{ who: "crow", x: 0.55, y: 0.86, action: "idle" }],
    props: [{ what: "tree", x: 0.2, y: 0.78 }, { what: "pot", x: 0.7, y: 0.9, water: [0.2, 0.2] }] }],
};
const frameThumb: FrameThumbProps = { title: "The Thirsty Crow", lang: "en", image: "thumbsrc.png" };
const thumb: ThumbProps = { title: "The Thirsty Crow", lang: "en", scene: "crow" };

export const Root: React.FC = () => (
  <>
    <Composition id="NaniStory" component={StoryVideo} defaultProps={sample} fps={30} width={1920} height={1080} durationInFrames={300}
      calculateMetadata={({ props }) => ({ durationInFrames: props.durationInFrames, fps: props.fps,
        width: props.aspect === "9:16" ? 1080 : 1920, height: props.aspect === "9:16" ? 1920 : 1080 })} />
    <Still id="Logo" component={Logo} width={800} height={800} />
    <Still id="Banner" component={Banner} width={2560} height={1440} />
    <Still id="FrameThumb" component={FrameThumb} defaultProps={frameThumb} width={1280} height={720} />
    <Still id="Thumb" component={Thumb} defaultProps={thumb} width={1280} height={720} />
  </>
);
