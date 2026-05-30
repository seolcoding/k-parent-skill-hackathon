import { existsSync } from "node:fs";
import { mkdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const workspace = resolve(import.meta.dirname, "..");
const manifestPath = resolve(workspace, "public/final-scenario/manifest.json");
const videoPath = resolve(workspace, "out/playwright-scenario-final-3min.mp4");
const compareDir = resolve(workspace, "out/final-compare");

function run(command, args) {
  const result = spawnSync(command, args, {
    cwd: workspace,
    encoding: "utf8",
  });
  if (result.status !== 0) {
    throw new Error(`${command} failed: ${result.stderr || result.stdout}`);
  }
  return result;
}

function parseSsim(stderr) {
  const match = stderr.match(/All:([0-9.]+)/);
  if (!match) {
    throw new Error(`Unable to parse SSIM output: ${stderr}`);
  }
  return Number(match[1]);
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
if (!existsSync(videoPath)) {
  throw new Error(`missing video: ${videoPath}`);
}

await mkdir(compareDir, { recursive: true });
const results = [];

for (const step of manifest.steps) {
  const sourcePath = resolve(workspace, "public/final-scenario", step.fileName);
  const framePath = resolve(compareDir, `${step.fileName.replace(".png", "")}-video.png`);
  run("ffmpeg", [
    "-y",
    "-ss",
    String(step.timestampSec),
    "-i",
    videoPath,
    "-frames:v",
    "1",
    framePath,
  ]);
  const result = run("ffmpeg", [
    "-i",
    sourcePath,
    "-i",
    framePath,
    "-lavfi",
    "ssim",
    "-f",
    "null",
    "-",
  ]);
  const ssim = parseSsim(result.stderr);
  results.push({
    id: step.fileName,
    timestampSec: step.timestampSec,
    ssim,
  });
  if (ssim < 0.985) {
    throw new Error(`SSIM below threshold for ${step.fileName}: ${ssim}`);
  }
}

console.log(JSON.stringify({ compared: results.length, results }, null, 2));
