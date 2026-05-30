import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { test } from "node:test";

const workspace = resolve(import.meta.dirname, "..");
const beatPlanSource = readFileSync(resolve(workspace, "src/beatPlan.ts"), "utf8");

test("beat plan covers exactly 3 minutes", () => {
  const startMatches = [...beatPlanSource.matchAll(/startSec: (\d+)/g)].map((match) =>
    Number(match[1]),
  );
  const durationMatches = [...beatPlanSource.matchAll(/durationSec: 15/g)];

  assert.equal(startMatches.length, 12);
  assert.equal(durationMatches.length, 12);
  assert.equal(startMatches[0], 0);
  assert.equal(startMatches[startMatches.length - 1], 165);
  assert.match(beatPlanSource, /durationSec: 180/);
  assert.match(beatPlanSource, /durationInFrames: 5400/);
});

test("vendor integrations are present", () => {
  const root = resolve(workspace, "../..");
  const remotionSkill = readFileSync(
    resolve(root, "vendor/remotion-dev-skills/skills/remotion/SKILL.md"),
    "utf8",
  );
  const supertonicReadme = readFileSync(
    resolve(root, "vendor/supertone-inc-supertonic/README.md"),
    "utf8",
  );

  assert.match(remotionSkill, /remotion/i);
  assert.match(supertonicReadme, /Supertonic/i);
  assert.match(supertonicReadme, /Local HTTP Server/);
});

test("remotion composition reports 180 second demo", () => {
  const output = execFileSync(
    resolve(workspace, "node_modules/.bin/remotion"),
    ["compositions", "src/index.ts"],
    {
      cwd: workspace,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  assert.match(output, /ParentTravelBeatDemo/);
  assert.match(output, /5400 \(180\.00 sec\)/);
});

test("remotion composition reports 10 second SuperTonic demo", () => {
  const output = execFileSync(
    resolve(workspace, "node_modules/.bin/remotion"),
    ["compositions", "src/index.ts"],
    {
      cwd: workspace,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  assert.match(output, /SupertoneRemotionTenSecondDemo/);
  assert.match(output, /1920x1080\s+300 \(10\.00 sec\)/);
  assert.ok(
    existsSync(resolve(workspace, "scripts/generate-supertone-narration.py")),
    "SuperTonic generation script must exist",
  );
});

test("remotion composition reports localhost Playwright scenario demo", () => {
  const output = execFileSync(
    resolve(workspace, "node_modules/.bin/remotion"),
    ["compositions", "src/index.ts"],
    {
      cwd: workspace,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  assert.match(output, /LocalhostPlaywrightScenario/);
  assert.match(output, /1920x1080\s+720 \(24\.00 sec\)/);
});

test("remotion composition reports final 3 minute Playwright scenario demo", () => {
  const output = execFileSync(
    resolve(workspace, "node_modules/.bin/remotion"),
    ["compositions", "src/index.ts"],
    {
      cwd: workspace,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  assert.match(output, /FinalPlaywrightScenario/);
  assert.match(output, /1920x1080\s+5400 \(180\.00 sec\)/);
  assert.ok(
    existsSync(resolve(workspace, "scripts/capture-final-scenario.mjs")),
    "final Playwright capture script must exist",
  );
  assert.ok(
    existsSync(resolve(workspace, "scripts/generate-final-scenario-narration.py")),
    "final SuperTonic narration script must exist",
  );
});

test("enhanced final Playwright scenario has overlays and enhanced output script", () => {
  const packageJson = JSON.parse(
    readFileSync(resolve(workspace, "package.json"), "utf8"),
  );
  const finalScenarioPlanSource = readFileSync(
    resolve(workspace, "src/finalScenarioPlan.ts"),
    "utf8",
  );
  const output = execFileSync(
    resolve(workspace, "node_modules/.bin/remotion"),
    ["compositions", "src/index.ts"],
    {
      cwd: workspace,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  assert.match(output, /FinalPlaywrightScenarioEnhanced/);
  assert.match(output, /1920x1080\s+5400 \(180\.00 sec\)/);
  assert.match(
    packageJson.scripts["render:scenario:enhanced"],
    /out\/playwright-scenario-demo_enhanced\.mp4/,
  );
  assert.match(
    packageJson.scripts["render:scenario:enhanced"],
    /FinalPlaywrightScenarioEnhanced/,
  );
  assert.equal((finalScenarioPlanSource.match(/cursor:/g) ?? []).length, 12);
  assert.equal((finalScenarioPlanSource.match(/highlight:/g) ?? []).length, 12);
  assert.equal((finalScenarioPlanSource.match(/caption:/g) ?? []).length, 12);
  assert.match(finalScenarioPlanSource, /insertions:/);
});
