import { Composition } from "remotion";
import { BeatDemo } from "./BeatDemo";
import { BEAT_DEMO } from "./beatPlan";
import { FinalScenarioDemo } from "./FinalScenarioDemo";
import {
  FINAL_SCENARIO_DURATION_FRAMES,
  FINAL_SCENARIO_FPS,
} from "./finalScenarioPlan";
import { ScenarioDemo } from "./ScenarioDemo";
import { SCENARIO_DURATION_FRAMES, SCENARIO_FPS } from "./scenarioPlan";
import { TenSecondDemo } from "./TenSecondDemo";

export const Root = () => {
  return (
    <>
      <Composition
        id="ParentTravelBeatDemo"
        component={BeatDemo}
        durationInFrames={BEAT_DEMO.durationInFrames}
        fps={BEAT_DEMO.fps}
        width={1080}
        height={1920}
        defaultProps={{
          title: BEAT_DEMO.title,
        }}
      />
      <Composition
        id="SupertoneRemotionTenSecondDemo"
        component={TenSecondDemo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          audioSrc: "supertone-narration.wav",
        }}
      />
      <Composition
        id="LocalhostPlaywrightScenario"
        component={ScenarioDemo}
        durationInFrames={SCENARIO_DURATION_FRAMES}
        fps={SCENARIO_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          audioSrc: "scenario-narration.wav",
        }}
      />
      <Composition
        id="LocalhostPlaywrightScenarioEnhanced"
        component={ScenarioDemo}
        durationInFrames={SCENARIO_DURATION_FRAMES}
        fps={SCENARIO_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          audioSrc: "scenario-narration.wav",
          enhanced: true,
        }}
      />
      <Composition
        id="FinalPlaywrightScenario"
        component={FinalScenarioDemo}
        durationInFrames={FINAL_SCENARIO_DURATION_FRAMES}
        fps={FINAL_SCENARIO_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          audioSrc: "final-scenario-narration.wav",
        }}
      />
      <Composition
        id="FinalPlaywrightScenarioEnhanced"
        component={FinalScenarioDemo}
        durationInFrames={FINAL_SCENARIO_DURATION_FRAMES}
        fps={FINAL_SCENARIO_FPS}
        width={1920}
        height={1080}
        defaultProps={{
          audioSrc: "final-scenario-narration.wav",
          enhanced: true,
        }}
      />
    </>
  );
};
