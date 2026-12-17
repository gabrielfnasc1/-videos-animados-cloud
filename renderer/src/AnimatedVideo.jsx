import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const NAVY = "#071426";
const BLUE = "#12345A";
const YELLOW = "#F6C945";
const WHITE = "#F7F8FA";

export const AnimatedVideo = ({
  eyebrow = "VÍDEOS ANIMADOS CLOUD",
  title = "UMA IDEIA.\nUMA HISTÓRIA.",
  subtitle = "Transforme informação em movimento.",
  footer = "CONTEÚDO • CRIATIVIDADE • MOVIMENTO"
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 90, mass: 0.8 } });
  const titleY = interpolate(enter, [0, 1], [110, 0]);
  const fade = interpolate(frame, [0, 16], [0, 1], { extrapolateRight: "clamp" });
  const orbit = interpolate(frame, [0, durationInFrames], [-18, 18]);
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 100]);

  return (
    <AbsoluteFill style={{ backgroundColor: NAVY, color: WHITE, fontFamily: "Arial, Helvetica, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 78% 18%, ${BLUE} 0%, ${NAVY} 48%)` }} />
      <div style={{ position: "absolute", width: 760, height: 760, border: "2px solid rgba(246,201,69,.22)", borderRadius: "50%", right: -350, top: 150, transform: `rotate(${orbit}deg)` }} />
      <div style={{ position: "absolute", width: 520, height: 520, border: "2px solid rgba(255,255,255,.10)", borderRadius: "50%", right: -210, top: 270 }} />
      <div style={{ position: "absolute", width: 22, height: 22, borderRadius: 22, background: YELLOW, right: 190, top: 490, opacity: fade }} />
      <div style={{ position: "absolute", left: 82, top: 115, width: 90, height: 8, background: YELLOW, transform: `scaleX(${enter})`, transformOrigin: "left" }} />
      <div style={{ position: "absolute", left: 82, top: 180, right: 82, opacity: fade, fontSize: 27, fontWeight: 700, letterSpacing: 5, color: YELLOW }}>
        {eyebrow}
      </div>
      <div style={{ position: "absolute", left: 76, right: 76, top: 560, transform: `translateY(${titleY}px)`, opacity: fade, whiteSpace: "pre-line", fontSize: 112, lineHeight: 1.02, fontWeight: 900, letterSpacing: -4 }}>
        {title}
      </div>
      <div style={{ position: "absolute", left: 84, right: 130, top: 1000, opacity: interpolate(frame, [18, 38], [0, 1], { extrapolateRight: "clamp" }), fontSize: 43, lineHeight: 1.35, color: "rgba(247,248,250,.82)" }}>
        {subtitle}
      </div>
      <div style={{ position: "absolute", left: 84, bottom: 190, opacity: fade, fontSize: 22, letterSpacing: 3, color: "rgba(247,248,250,.58)" }}>
        {footer}
      </div>
      <div style={{ position: "absolute", left: 84, right: 84, bottom: 115, height: 5, background: "rgba(255,255,255,.16)" }}>
        <div style={{ height: "100%", width: `${progress}%`, background: YELLOW }} />
      </div>
    </AbsoluteFill>
  );
};
