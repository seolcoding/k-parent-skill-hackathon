import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type TenSecondDemoProps = {
  audioSrc: string;
};

const signals = ["축제", "맛집", "관광지", "교통", "대기질"];

export const TenSecondDemo = ({ audioSrc }: TenSecondDemoProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame, fps, config: { damping: 16, stiffness: 110 } });
  const second = frame / fps;
  const progress = interpolate(frame, [0, fps * 10 - 1], [0, 100]);
  const activeSignal = signals[Math.min(signals.length - 1, Math.floor(second / 2))];

  return (
    <AbsoluteFill
      style={{
        background: "#f8fafc",
        color: "#111827",
        fontFamily: "Arial, sans-serif",
        padding: 64,
      }}
    >
      <Audio src={staticFile(audioSrc)} volume={1.15} />
      <div style={{ color: "#ff3366", fontSize: 26, fontWeight: 900 }}>10 SECOND TEST</div>
      <h1
        style={{
          fontSize: 78,
          lineHeight: 1.05,
          margin: "42px 0 0",
          transform: `translateY(${(1 - intro) * 48}px)`,
        }}
      >
        Remotion + SuperTonic
        <br />
        영상 합성 환경
      </h1>
      <p style={{ color: "#475569", fontSize: 34, lineHeight: 1.35, marginTop: 34, width: 1050 }}>
        로컬 TTS 음성을 10초에 맞게 생성하고, Remotion 타임라인에 오디오를 결합해 16:9 가로 MP4로 렌더합니다.
      </p>
      <div
        style={{
          border: "2px solid #111827",
          borderRadius: 6,
          bottom: 148,
          boxShadow: "14px 14px 0 #111827",
          left: 64,
          padding: 34,
          position: "absolute",
          right: 64,
        }}
      >
        <div style={{ color: "#64748b", fontSize: 24, fontWeight: 800 }}>ACTIVE DATA BEAT</div>
        <div style={{ color: "#ff3366", fontSize: 64, fontWeight: 900, marginTop: 12 }}>
          {activeSignal}
        </div>
      </div>
      <div
        style={{
          background: "#e2e8f0",
          bottom: 64,
          height: 12,
          left: 64,
          position: "absolute",
          right: 64,
        }}
      >
        <div style={{ background: "#ff3366", height: "100%", width: `${progress}%` }} />
      </div>
    </AbsoluteFill>
  );
};
