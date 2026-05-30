import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";

import { exportAppData } from "./exportAppData.mjs";

test("exports browser-readable AppDataSet JSON", async () => {
  const dir = mkdtempSync(join(tmpdir(), "app-data-"));
  const outputPath = join(dir, "app-data.json");

  const data = await exportAppData({ serviceKey: null, outputPath });
  const written = JSON.parse(readFileSync(outputPath, "utf8"));

  assert.equal(data.source, "mock");
  assert.equal(written.source, "mock");
  assert.ok(written.festivals.length >= 6);
});

