import React from "react";
import { Composition } from "remotion";
import { LanguageEvolutionVideo } from "./LanguageEvolution";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LanguageEvolution"
      component={LanguageEvolutionVideo}
      durationInFrames={974} // 40.57 detik @ 24fps
      fps={24}
      width={1080}
      height={1920}
      defaultProps={{
        audioSrc: "generated-audio.wav",
        enableAudio: true,
      }}
    />
  );
};
