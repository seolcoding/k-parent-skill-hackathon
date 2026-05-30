import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../../..");
const repo = resolve(root, "vendor/supertone-inc-supertonic");
const readme = resolve(repo, "README.md");
const pythonExample = resolve(repo, "py/example_pypi.py");
const nodeExample = resolve(repo, "nodejs/example_onnx.js");

assert.ok(existsSync(readme), "SuperTonic README must exist");
assert.ok(existsSync(pythonExample), "SuperTonic Python example must exist");
assert.ok(existsSync(nodeExample), "SuperTonic Node example must exist");

const text = readFileSync(readme, "utf8");
assert.match(text, /Supertonic 3/);
assert.match(text, /supertonic serve/);
assert.match(text, /POST \/v1\/tts/);

const localProbe = `
from pathlib import Path
print("supertonic_vendor_ok", Path("${repo}").exists())
from supertonic import TTS
print("supertonic_python_import_ok", TTS)
`;

const output = execFileSync("uv", ["run", "--with", "supertonic", "python", "-c", localProbe], {
  cwd: root,
  encoding: "utf8",
});

console.log(output.trim());
console.log("supertone integration ok");
