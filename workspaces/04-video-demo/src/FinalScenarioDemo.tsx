import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile } from "remotion";
import { FINAL_SCENARIO_FPS, FINAL_SCENARIO_STEPS } from "./finalScenarioPlan";
import { EnhancedOverlay } from "./ScenarioDemo";

type FinalScenarioDemoProps = {
  audioSrc: string;
  enhanced?: boolean;
};

export const FinalScenarioDemo = ({
  audioSrc,
  enhanced = false,
}: FinalScenarioDemoProps) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#f8fafc" }}>
      <Audio src={staticFile(audioSrc)} volume={1.1} />
      {FINAL_SCENARIO_STEPS.map((step) => (
        <Sequence
          key={step.id}
          from={step.startSec * FINAL_SCENARIO_FPS}
          durationInFrames={step.durationSec * FINAL_SCENARIO_FPS}
        >
          <AbsoluteFill>
            <Img
              src={staticFile(step.image)}
              style={{
                height: "100%",
                objectFit: "cover",
                width: "100%",
              }}
            />
            {enhanced ? (
              <EnhancedOverlay
                durationFrames={step.durationSec * FINAL_SCENARIO_FPS}
                step={step}
              />
            ) : null}
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
