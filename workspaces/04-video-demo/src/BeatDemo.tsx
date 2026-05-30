import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BEAT_DEMO, type Beat } from "./beatPlan";

type BeatDemoProps = {
  title: string;
};

const palette = ["#ff3366", "#0f172a", "#0ea5e9", "#16a34a", "#f59e0b", "#7c3aed"];

function getActiveBeat(frame: number, fps: number): Beat {
  const currentSecond = frame / fps;
  return (
    BEAT_DEMO.beats.find(
      (beat) =>
        currentSecond >= beat.startSec &&
        currentSecond < beat.startSec + beat.durationSec,
    ) ?? BEAT_DEMO.beats[BEAT_DEMO.beats.length - 1]
  );
}

function BeatCard({ beat, index }: { beat: Beat; index: number }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = frame - beat.startSec * fps;
  const enter = spring({
    frame: Math.max(0, localFrame),
    fps,
    config: {
      damping: 18,
      mass: 0.7,
      stiffness: 120,
    },
  });
  const opacity = interpolate(localFrame, [0, 12, beat.durationSec * fps - 12, beat.durationSec * fps], [0, 1, 1, 0]);
  const accent = palette[index % palette.length];

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        background: "#f8fafc",
        color: "#111827",
        display: "flex",
        justifyContent: "center",
        opacity,
        padding: 84,
      }}
    >
      <div
        style={{
          border: "2px solid #111827",
          borderRadius: 6,
          boxShadow: "18px 18px 0 #111827",
          display: "flex",
          flexDirection: "column",
          gap: 34,
          minHeight: 1180,
          padding: 58,
          transform: `translateY(${(1 - enter) * 70}px)`,
          width: "100%",
        }}
      >
        <div style={{ color: accent, fontSize: 34, fontWeight: 800 }}>
          BEAT {String(index + 1).padStart(2, "0")} / {beat.startSec}s
        </div>
        <h1 style={{ fontSize: 92, lineHeight: 1.02, margin: 0 }}>{beat.headline}</h1>
        <p style={{ color: "#374151", fontSize: 44, lineHeight: 1.35, margin: 0 }}>
          {beat.narration}
        </p>
        <div
          style={{
            alignItems: "center",
            borderTop: "1px solid #cbd5e1",
            display: "flex",
            justifyContent: "space-between",
            marginTop: "auto",
            paddingTop: 34,
          }}
        >
          <span style={{ fontSize: 30, fontWeight: 700 }}>DATA SIGNAL</span>
          <span style={{ color: accent, fontSize: 34, fontWeight: 900 }}>{beat.dataSignal}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}

export const BeatDemo = ({ title }: BeatDemoProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const activeBeat = getActiveBeat(frame, fps);
  const progress = frame / (BEAT_DEMO.durationInFrames - 1);

  return (
    <AbsoluteFill style={{ backgroundColor: "#f8fafc", fontFamily: "Arial, sans-serif" }}>
      {BEAT_DEMO.beats.map((beat, index) => (
        <Sequence
          key={beat.id}
          from={beat.startSec * fps}
          durationInFrames={beat.durationSec * fps}
        >
          <BeatCard beat={beat} index={index} />
        </Sequence>
      ))}
      <div
        style={{
          alignItems: "center",
          display: "flex",
          justifyContent: "space-between",
          left: 84,
          position: "absolute",
          right: 84,
          top: 54,
        }}
      >
        <strong style={{ fontSize: 30 }}>{title}</strong>
        <span style={{ color: "#64748b", fontSize: 26 }}>{activeBeat.id}</span>
      </div>
      <div
        style={{
          background: "#e2e8f0",
          bottom: 54,
          height: 10,
          left: 84,
          position: "absolute",
          right: 84,
        }}
      >
        <div
          style={{
            background: "#ff3366",
            height: "100%",
            width: `${progress * 100}%`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
