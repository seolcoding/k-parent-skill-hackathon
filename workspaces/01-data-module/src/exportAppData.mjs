import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { getAppData } from "./getAppData.mjs";

export async function exportAppData({
  outputPath = resolve("workspaces/01-data-module/dist/app-data.json"),
  ...getAppDataOptions
} = {}) {
  const data = await getAppData(getAppDataOptions);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${JSON.stringify(data, null, 2)}\n`);
  return data;
}

