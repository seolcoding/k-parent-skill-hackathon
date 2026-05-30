import { readFileSync } from "node:fs";

function readPublicDataApiKey() {
  if (process.env.PUBLIC_DATA_API_KEY) {
    return process.env.PUBLIC_DATA_API_KEY.trim();
  }

  const envText = readFileSync(".env", "utf8");
  const line = envText
    .split(/\r?\n/)
    .find((item) => item.trim().startsWith("PUBLIC_DATA_API_KEY="));

  return line?.slice(line.indexOf("=") + 1).trim().replace(/^['"]|['"]$/g, "");
}

const key = readPublicDataApiKey();
if (!key) {
  throw new Error("Missing PUBLIC_DATA_API_KEY");
}

const catalog = JSON.parse(readFileSync("docs/data-catalog.json", "utf8"));

for (const target of catalog.additionalApplicationTargets) {
  const keyParam = target.requestUrl.includes("/BusanBIMS/")
    ? "serviceKey"
    : "ServiceKey";
  const url =
    `${target.requestUrl}?${keyParam}=${key}` +
    "&pageNo=1&numOfRows=1&resultType=json";
  const response = await fetch(url);
  const body = await response.text();
  const preview = body.slice(0, 60).replace(/\s+/g, " ");

  console.log(
    `${target.id}\t${target.name}\tHTTP ${response.status}\t${preview}`,
  );
}

