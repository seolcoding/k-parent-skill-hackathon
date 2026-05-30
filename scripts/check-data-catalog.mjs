import { readFileSync } from "node:fs";

const catalog = JSON.parse(readFileSync("docs/data-catalog.json", "utf8"));
const targets = catalog.additionalApplicationTargets ?? [];

if (targets.length !== 10) {
  throw new Error(`Expected 10 additional targets, got ${targets.length}`);
}

for (const target of targets) {
  const required = [
    "id",
    "name",
    "dataGoKrUrl",
    "serviceUrl",
    "requestUrl",
    "format",
    "approvalType",
    "frontendCategory",
    "applicationStatus",
  ];

  for (const key of required) {
    if (!target[key]) {
      throw new Error(`Missing ${key} for ${target.id ?? target.name}`);
    }
  }

  if (!target.dataGoKrUrl.startsWith("https://www.data.go.kr/data/")) {
    throw new Error(`Invalid data.go.kr URL for ${target.id}`);
  }

  if (!target.requestUrl.startsWith("https://apis.data.go.kr/")) {
    throw new Error(`Invalid request URL for ${target.id}`);
  }
}

const uniqueIds = new Set(targets.map((target) => target.id));
if (uniqueIds.size !== targets.length) {
  throw new Error("Duplicate target ids found");
}

console.log(`data catalog ok: ${targets.length} additional targets`);

