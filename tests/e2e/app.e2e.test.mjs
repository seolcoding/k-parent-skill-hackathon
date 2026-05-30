import assert from "node:assert/strict";
import { createReadStream, readFileSync } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { after, before, test } from "node:test";

import { createDetailViewModel } from "../../workspaces/03-detail-page/detail-data.mjs";
import {
  createHomeViewModel,
  loadAppData,
} from "../../workspaces/02-home-page/home-data.mjs";

const rootDir = resolve(import.meta.dirname, "../..");
let server;
let baseUrl;
let appData;

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
};

function createStaticServer() {
  return createServer(async (request, response) => {
    const url = new URL(request.url, "http://localhost");
    const requestedPath = normalize(decodeURIComponent(url.pathname));
    const filePath = join(rootDir, requestedPath);

    if (!filePath.startsWith(rootDir)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    try {
      const fileStat = await stat(filePath);
      if (!fileStat.isFile()) {
        response.writeHead(404);
        response.end("Not found");
        return;
      }

      response.writeHead(200, {
        "content-type": contentTypes[extname(filePath)] ?? "text/plain",
      });
      createReadStream(filePath).pipe(response);
    } catch {
      response.writeHead(404);
      response.end("Not found");
    }
  });
}

async function fetchText(pathname) {
  const response = await fetch(`${baseUrl}${pathname}`);
  assert.equal(response.status, 200, `${pathname} should return 200`);
  return response.text();
}

async function fetchJson(pathname) {
  const response = await fetch(`${baseUrl}${pathname}`);
  assert.equal(response.status, 200, `${pathname} should return 200`);
  return response.json();
}

before(async () => {
  appData = JSON.parse(
    readFileSync(
      resolve(rootDir, "workspaces/01-data-module/dist/app-data.json"),
      "utf8",
    ),
  );

  server = createStaticServer();
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise((resolveClose) => server.close(resolveClose));
});

test("01 home page shell and required assets load over HTTP", async () => {
  const html = await fetchText("/workspaces/02-home-page/index.html");
  await fetchText("/workspaces/02-home-page/home.css");
  await fetchText("/workspaces/02-home-page/home.js");

  assert.match(html, /우리 가족 여행, 어디가지\?/);
  assert.match(html, /festival-list/);
});

test("02 normalized live AppDataSet is browser-readable and rich enough", async () => {
  const data = await fetchJson("/workspaces/01-data-module/dist/app-data.json");
  const first = data.festivals[0];

  assert.equal(data.source, "live");
  assert.ok(data.festivals.length >= 6);
  assert.ok(first.title);
  assert.ok(first.description);
  assert.ok("location" in first);
});

test("03 mock fallback AppDataSet is available for offline frontend loading", async () => {
  const data = await fetchJson("/workspaces/01-data-module/mock/app-data.json");

  assert.equal(data.source, "mock");
  assert.ok(data.festivals.length >= 6);
  assert.ok(data.relatedContents.length >= data.festivals.length * 4);
});

test("04 frontend loader reads normalized data through HTTP", async () => {
  const data = await loadAppData({
    fetchImpl: fetch,
    urls: [`${baseUrl}/workspaces/01-data-module/dist/app-data.json`],
  });

  assert.equal(data.source, "live");
  assert.equal(data.festivals.length, appData.festivals.length);
});

test("05 home search narrows results for a user query", () => {
  const all = createHomeViewModel(appData, "");
  const filtered = createHomeViewModel(appData, "바다");

  assert.ok(all.cards.length >= filtered.cards.length);
  assert.ok(filtered.cards.length > 0);
  assert.ok(filtered.cards.some((card) => card.title.includes("바다")));
});

test("06 home card models expose concise info and valid detail links", () => {
  const viewModel = createHomeViewModel(appData, "");
  const card = viewModel.cards[0];

  assert.ok(card.title);
  assert.ok(card.locationLabel);
  assert.ok(card.summary.length <= 86);
  assert.match(card.detailHref, /^\.\.\/03-detail-page\/detail\.html\?id=/);
});

test("07 detail page shell has required target regions", async () => {
  const html = await fetchText("/workspaces/03-detail-page/detail.html?id=71");

  assert.match(html, /festival-hero/);
  assert.match(html, /festival-summary/);
  assert.match(html, /related-tabs/);
  assert.match(html, /related-list/);
});

test("08 detail view resolves selected festival and restaurant tab", () => {
  const festivalId = appData.festivals[0].id;
  const viewModel = createDetailViewModel(appData, {
    festivalId,
    tab: "restaurant",
  });

  assert.equal(viewModel.status, "ready");
  assert.equal(viewModel.activeTab, "restaurant");
  assert.equal(viewModel.relatedItems.length, 1);
});

test("09 detail tabs each expose related content for live festival ids", () => {
  const festivalId = appData.festivals[0].id;
  const categories = ["restaurant", "attraction", "experience", "stay"];

  for (const tab of categories) {
    const viewModel = createDetailViewModel(appData, { festivalId, tab });
    assert.equal(viewModel.activeTab, tab);
    assert.equal(viewModel.relatedItems.length, 1);
  }
});

test("10 frontend code does not expose API raw fields or API key names", () => {
  const homeCode = readFileSync(
    resolve(rootDir, "workspaces/02-home-page/home.js"),
    "utf8",
  );
  const homeDataCode = readFileSync(
    resolve(rootDir, "workspaces/02-home-page/home-data.mjs"),
    "utf8",
  );
  const detailCode = readFileSync(
    resolve(rootDir, "workspaces/03-detail-page/detail.js"),
    "utf8",
  );
  const detailDataCode = readFileSync(
    resolve(rootDir, "workspaces/03-detail-page/detail-data.mjs"),
    "utf8",
  );

  const frontendCode = [homeCode, homeDataCode, detailCode, detailDataCode].join("\n");
  assert.doesNotMatch(
    frontendCode,
    /UC_SEQ|MAIN_TITLE|ITEMCNTNTS|GUGUN_NM|MAIN_IMG|PUBLIC_DATA_API_KEY/,
  );
});

