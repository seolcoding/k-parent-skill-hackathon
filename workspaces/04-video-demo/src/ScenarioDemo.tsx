import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { SCENARIO_FPS, SCENARIO_STEPS, type ScenarioStep } from "./scenarioPlan";

type ScenarioDemoProps = {
  audioSrc: string;
  enhanced?: boolean;
};

const accent = "#0f766e";
const ink = "#102033";

export type EnhancedScenarioStep = ScenarioStep;

const Cursor = ({ step }: { step: EnhancedScenarioStep }) => {
  const frame = useCurrentFrame();
  if (!step.cursor) {
    return null;
  }

  const progress = interpolate(frame, [0, 46, 90], [0, 0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const click = interpolate(frame, [78, 86, 96], [1, 0.78, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const x =
    step.cursor.from.x + (step.cursor.to.x - step.cursor.from.x) * progress;
  const y =
    step.cursor.from.y + (step.cursor.to.y - step.cursor.from.y) * progress;

  return (
    <div
      style={{
        filter: "drop-shadow(0 16px 22px rgba(15, 23, 42, 0.28))",
        left: x,
        position: "absolute",
        top: y,
        transform: `translate(-7px, -5px) scale(${click})`,
      }}
    >
      <svg width="54" height="70" viewBox="0 0 54 70" fill="none">
        <path
          d="M8 5L45 40L27 43L18 64L8 5Z"
          fill="#ffffff"
          stroke="#102033"
          strokeLinejoin="round"
          strokeWidth="4"
        />
        <path
          d="M26 43L36 63"
          stroke="#102033"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </svg>
    </div>
  );
};

const Highlight = ({ step }: { step: EnhancedScenarioStep }) => {
  const frame = useCurrentFrame();
  if (!step.highlight) {
    return null;
  }

  const pulse = interpolate(frame % 42, [0, 21, 42], [0.18, 0.34, 0.18]);

  return (
    <div
      style={{
        border: `5px solid ${accent}`,
        borderRadius: 18,
        boxShadow: `0 0 0 9999px rgba(15, 23, 42, ${pulse}), 0 0 0 12px rgba(20, 184, 166, 0.16)`,
        height: step.highlight.height,
        left: step.highlight.x,
        position: "absolute",
        top: step.highlight.y,
        width: step.highlight.width,
      }}
    />
  );
};

const Insertions = ({ step }: { step: EnhancedScenarioStep }) => {
  const frame = useCurrentFrame();

  return (
    <>
      {(step.insertions ?? []).map((insertion, index) => {
        const opacity = interpolate(
          frame,
          [22 + index * 18, 38 + index * 18],
          [0, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );
        const translateY = interpolate(
          frame,
          [22 + index * 18, 38 + index * 18],
          [18, 0],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );

        return (
          <div
            key={`${step.id}-${insertion.title}`}
            style={{
              background: "rgba(255, 255, 255, 0.94)",
              border: "1px solid rgba(15, 118, 110, 0.3)",
              borderLeft: `8px solid ${accent}`,
              borderRadius: 8,
              boxShadow: "0 22px 50px rgba(15, 23, 42, 0.22)",
              color: ink,
              left: insertion.x,
              opacity,
              padding: "20px 22px 22px",
              position: "absolute",
              top: insertion.y,
              transform: `translateY(${translateY}px)`,
              width: 430,
            }}
          >
            <div
              style={{
                color: accent,
                fontSize: 26,
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: 10,
              }}
            >
              {insertion.title}
            </div>
            <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.38 }}>
              {insertion.body}
            </div>
          </div>
        );
      })}
    </>
  );
};

const Caption = ({
  durationFrames,
  step,
}: {
  durationFrames: number;
  step: EnhancedScenarioStep;
}) => {
  const frame = useCurrentFrame();
  const fadeOutStart = Math.max(36, durationFrames - 18);
  const opacity = interpolate(
    frame,
    [0, 18, fadeOutStart, durationFrames],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  return (
    <div
      style={{
        alignItems: "center",
        bottom: 44,
        display: "flex",
        justifyContent: "center",
        left: 0,
        opacity,
        padding: "0 90px",
        position: "absolute",
        right: 0,
      }}
    >
      <div
        style={{
          background: "rgba(15, 23, 42, 0.86)",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          borderRadius: 8,
          color: "#ffffff",
          fontSize: 34,
          fontWeight: 800,
          lineHeight: 1.32,
          maxWidth: 1320,
          padding: "18px 28px",
          textAlign: "center",
        }}
      >
        {step.caption}
      </div>
    </div>
  );
};

export const EnhancedOverlay = ({
  durationFrames,
  step,
}: {
  durationFrames: number;
  step: EnhancedScenarioStep;
}) => (
  <AbsoluteFill>
    <Highlight step={step} />
    <Insertions step={step} />
    <Caption durationFrames={durationFrames} step={step} />
    <Cursor step={step} />
  </AbsoluteFill>
);

export const ScenarioDemo = ({ audioSrc, enhanced = false }: ScenarioDemoProps) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#f8fafc" }}>
      <Audio src={staticFile(audioSrc)} volume={1.1} />
      {SCENARIO_STEPS.map((step) => (
        <Sequence
          key={step.id}
          from={step.startSec * SCENARIO_FPS}
          durationInFrames={step.durationSec * SCENARIO_FPS}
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
                durationFrames={step.durationSec * SCENARIO_FPS}
                step={step}
              />
            ) : null}
          </AbsoluteFill>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
