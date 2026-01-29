import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from "remotion";
import { SlideData, VideoConfig } from "../types";

interface SlideProps {
  slide: SlideData;
  transitionType: VideoConfig["transitionType"];
  transitionDuration: number;
  slideDuration: number;
}

const Slide: React.FC<SlideProps> = ({
  slide,
  transitionType,
  transitionDuration,
  slideDuration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const transitionFrames = transitionDuration * fps;

  const getTransitionStyle = () => {
    const enterProgress = interpolate(
      frame,
      [0, transitionFrames],
      [0, 1],
      { extrapolateRight: "clamp" }
    );

    const exitProgress = interpolate(
      frame,
      [slideDuration - transitionFrames, slideDuration],
      [1, 0],
      { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    const progress = Math.min(enterProgress, exitProgress);

    switch (transitionType) {
      case "fade":
        return { opacity: progress };
      case "slide":
        const translateX = interpolate(progress, [0, 1], [100, 0]);
        return { transform: `translateX(${translateX}%)`, opacity: 1 };
      case "zoom":
        const scale = interpolate(progress, [0, 1], [0.8, 1]);
        return { transform: `scale(${scale})`, opacity: progress };
      case "none":
      default:
        return { opacity: 1 };
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
        justifyContent: "center",
        alignItems: "center",
        ...getTransitionStyle(),
      }}
    >
      <Img
        src={slide.imageUrl}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          color: "white",
          fontSize: 32,
          fontWeight: "bold",
          textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
          padding: "0 20px",
        }}
      >
        {slide.title}
      </div>
    </AbsoluteFill>
  );
};

interface SlideVideoProps {
  slides: SlideData[];
  config: VideoConfig;
}

export const SlideVideo: React.FC<SlideVideoProps> = ({ slides, config }) => {
  const { fps } = useVideoConfig();
  const slideDurationFrames = config.durationPerSlide * fps;

  return (
    <AbsoluteFill style={{ backgroundColor: config.backgroundColor }}>
      {slides.map((slide, index) => (
        <Sequence
          key={slide.id}
          from={index * slideDurationFrames}
          durationInFrames={slideDurationFrames}
        >
          <Slide
            slide={slide}
            transitionType={config.transitionType}
            transitionDuration={config.transitionDuration}
            slideDuration={slideDurationFrames}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export default SlideVideo;
