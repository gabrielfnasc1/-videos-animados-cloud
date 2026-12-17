import React from "react";
import { Composition } from "remotion";
import { AnimatedVideo } from "./AnimatedVideo.jsx";

export const RemotionRoot = () => (
  <Composition
    id="AnimatedVideo"
    component={AnimatedVideo}
    durationInFrames={180}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      eyebrow: "VÍDEOS ANIMADOS CLOUD",
      title: "UMA IDEIA.\nUMA HISTÓRIA.",
      subtitle: "Transforme informação em movimento.",
      footer: "CONTEÚDO • CRIATIVIDADE • MOVIMENTO"
    }}
  />
);
