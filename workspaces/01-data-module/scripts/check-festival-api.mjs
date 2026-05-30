import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function readPublicDataApiKey() {
  if (process.env.PUBLIC_DATA_API_KEY) {
    return process.env.PUBLIC_DATA_API_KEY.trim();
  }

  const envPath = resolve(process.cwd(), ".env");
  if (!existsSync(envPath)) {
    throw new Error("Missing .env with PUBLIC_DATA_API_KEY");
  }

  const envText = readFileSync(envPath, "utf8");
  const line = envText
    .split(/\r?\n/)
    .find((item) => item.trim().startsWith("PUBLIC_DATA_API_KEY="));

  if (!line) {
    throw new Error("Missing PUBLIC_DATA_API_KEY in .env");
  }

  return line.slice(line.indexOf("=") + 1).trim().replace(/^['"]|['"]$/g, "");
}

const serviceKey = readPublicDataApiKey();

const endpoint = "https://apis.data.go.kr/6260000/FestivalService/getFestivalKr";
const url =
  `${endpoint}?ServiceKey=${serviceKey}` +
  "&pageNo=1&numOfRows=1&resultType=json";

const response = await fetch(url);
const body = await response.text();

console.log("status", response.status);
console.log("content-type", response.headers.get("content-type"));

if (!response.ok) {
  console.log(body.slice(0, 300));
  process.exit(1);
}

let data;
try {
  data = JSON.parse(body);
} catch {
  console.log(body.slice(0, 300));
  process.exit(1);
}

const payload = data.getFestivalKr;
if (!payload || !Array.isArray(payload.item)) {
  console.log(JSON.stringify(data).slice(0, 500));
  process.exit(1);
}

console.log("header", payload.header);
console.log("numOfRows", payload.numOfRows);
console.log("pageNo", payload.pageNo);
console.log("totalCount", payload.totalCount);
console.log("firstItemKeys", Object.keys(payload.item[0] ?? {}));
