import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

export function readPublicDataApiKey({ cwd = process.cwd() } = {}) {
  if (process.env.PUBLIC_DATA_API_KEY) {
    return process.env.PUBLIC_DATA_API_KEY.trim();
  }

  const envPath = resolve(cwd, ".env");
  if (!existsSync(envPath)) {
    return null;
  }

  const envText = readFileSync(envPath, "utf8");
  const line = envText
    .split(/\r?\n/)
    .find((item) => item.trim().startsWith("PUBLIC_DATA_API_KEY="));

  if (!line) {
    return null;
  }

  const value = line.slice(line.indexOf("=") + 1).trim();
  return value.replace(/^['"]|['"]$/g, "") || null;
}

