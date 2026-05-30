import { createReadStream, existsSync } from "node:fs";
import { mkdir, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";
import { chromium } from "playwright";

const repoRoot = resolve(import.meta.dirname, "../../..");
const workspaceRoot = resolve(import.meta.dirname, "..");
const outDir = resolve(workspaceRoot, "public/final-scenario");
const viewport = { width: 1920, height: 1080 };
const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
};

function createStaticServer() {
  return createServer(async (request, response) => {
    const url = new URL(request.url ?? "/", "http://127.0.0.1");
    const requestedPath = normalize(decodeURIComponent(url.pathname));
    const filePath = join(repoRoot, requestedPath);

    if (!filePath.startsWith(repoRoot)) {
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

async function screenshot(page, fileName, label, timestampSec) {
  const path = resolve(outDir, fileName);
  await page.screenshot({ path, fullPage: false });
  return { fileName, label, timestampSec, path };
}

async function waitForResult(page) {
  await page.locator("#result-count").waitFor({ timeout: 10000 });
}

async function main() {
  await mkdir(outDir, { recursive: true });
  const server = createStaticServer();
  await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport,
    deviceScaleFactor: 1,
  });

  const steps = [];
  try {
    await page.goto(`${baseUrl}/workspaces/02-home-page/index.html`, {
      waitUntil: "networkidle",
    });
    await page.getByText("40개 여행지").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "01-home-loaded.png", "홈 로드와 실시간 데이터", 7.5));

    await page.locator("#search-input").fill("바다");
    await page.getByText("13개 여행지").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "02-search-bada.png", "바다 검색 결과", 22.5));

    await page.locator("#search-input").fill("해운대");
    await waitForResult(page);
    steps.push(await screenshot(page, "03-search-haeundae.png", "해운대 후보 비교", 37.5));

    await page.locator("#search-input").fill("바다");
    await page.getByText("13개 여행지").waitFor({ timeout: 10000 });
    await page.locator(".festival-card").first().click();
    await page.locator("a.primary-link").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "04-card-preview.png", "카드 선택과 미리보기", 52.5));

    await page.locator("a.primary-link").click();
    await page.waitForURL(/03-detail-page\/detail\.html/);
    await page.getByText("핵심 설명").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "05-detail-summary.png", "상세 핵심 정보", 67.5));

    await page.getByRole("tab", { name: "맛집" }).click();
    await page.getByText("가족 식사 후보").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "06-detail-restaurant.png", "맛집 탭", 82.5));

    await page.getByRole("tab", { name: "관광지" }).click();
    await page.waitForURL(/tab=attraction/, { timeout: 10000 });
    await page.getByText("주변 산책 코스").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "07-detail-attraction.png", "관광지 탭", 97.5));

    await page.getByRole("tab", { name: "체험" }).click();
    await page.waitForURL(/tab=experience/, { timeout: 10000 });
    steps.push(await screenshot(page, "08-detail-experience.png", "체험 탭", 112.5));

    await page.getByRole("tab", { name: "숙소" }).click();
    await page.waitForURL(/tab=stay/, { timeout: 10000 });
    steps.push(await screenshot(page, "09-detail-stay.png", "숙소 탭", 127.5));

    await page.goto(`${baseUrl}/workspaces/02-home-page/index.html`, {
      waitUntil: "networkidle",
    });
    await page.locator("#search-input").fill("역사");
    await waitForResult(page);
    steps.push(await screenshot(page, "10-search-history.png", "역사 검색 결과", 142.5));

    await page.locator(".festival-card").first().click();
    await page.locator("a.primary-link").click();
    await page.waitForURL(/03-detail-page\/detail\.html/);
    await page.getByText("핵심 설명").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "11-second-detail.png", "다른 축제 상세", 157.5));

    await page.goto(`${baseUrl}/workspaces/02-home-page/index.html`, {
      waitUntil: "networkidle",
    });
    await page.getByText("40개 여행지").waitFor({ timeout: 10000 });
    steps.push(await screenshot(page, "12-closing-list.png", "조회 흐름 마무리", 172.5));
  } finally {
    await browser.close();
    await new Promise((resolveClose) => server.close(resolveClose));
  }

  const manifest = {
    capturedAt: new Date().toISOString(),
    viewport,
    durationSec: 180,
    steps,
  };
  await writeFile(resolve(outDir, "manifest.json"), JSON.stringify(manifest, null, 2));

  for (const step of steps) {
    if (!existsSync(step.path)) {
      throw new Error(`missing screenshot: ${step.path}`);
    }
  }

  console.log(`captured ${steps.length} final scenario screenshots`);
  console.log(resolve(outDir, "manifest.json"));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
