import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const workspaceRoot = resolve(import.meta.dirname, "..");
const manifestPath = resolve(workspaceRoot, "public/scenario/manifest.json");
const videoPath = resolve(workspaceRoot, "out/playwright-scenario-demo.mp4");
const compareDir = resolve(workspaceRoot, "out/compare");

function run(command, args, options = {}) {
  return execFileSync(command, args, {
    cwd: workspaceRoot,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  });
}

function parseSsim(output) {
  const match = output.match(/All:([0-9.]+)/);
  if (!match) {
    throw new Error(`Could not parse SSIM output:\n${output}`);
  }
  return Number(match[1]);
}

if (!existsSync(manifestPath)) {
  throw new Error(`missing manifest: ${manifestPath}`);
}
if (!existsSync(videoPath)) {
  throw new Error(`missing video: ${videoPath}`);
}

mkdirSync(compareDir, { recursive: true });
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const results = [];

for (const step of manifest.steps) {
  const source = resolve(workspaceRoot, "public/scenario", step.fileName);
  const frame = resolve(compareDir, `${step.fileName.replace(".png", "")}-video.png`);
  run("ffmpeg", [
    "-y",
    "-ss",
    String(step.timestampSec),
    "-i",
    videoPath,
    "-frames:v",
    "1",
    frame,
  ]);
  const ssimProcess = spawnSync(
    "ffmpeg",
    ["-i", source, "-i", frame, "-lavfi", "ssim", "-f", "null", "-"],
    { cwd: workspaceRoot, encoding: "utf8" },
  );
  if (ssimProcess.status !== 0) {
    throw new Error(ssimProcess.stderr || ssimProcess.stdout);
  }
  const ssimOutput = `${ssimProcess.stdout}\n${ssimProcess.stderr}`;
  const ssim = parseSsim(ssimOutput);
  results.push({ id: step.fileName, timestampSec: step.timestampSec, ssim });
  if (ssim < 0.985) {
    throw new Error(`SSIM too low at ${step.fileName}: ${ssim}`);
  }
}

console.log(JSON.stringify({ compared: results.length, results }, null, 2));
