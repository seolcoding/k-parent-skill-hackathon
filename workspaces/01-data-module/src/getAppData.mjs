import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { readPublicDataApiKey } from "./env.mjs";
import { fetchFestivalPage } from "./festivalApi.mjs";
import { normalizeFestivalItems } from "./normalizeFestival.mjs";

const moduleDir = dirname(fileURLToPath(import.meta.url));
const workspaceDir = resolve(moduleDir, "..");

function readJson(relativePath) {
  return JSON.parse(readFileSync(resolve(workspaceDir, relativePath), "utf8"));
}

function readMockData() {
  const rawFestivals = readJson("mock/festivals.raw.json");
  const relatedContents = readJson("mock/related-contents.json");
  return {
    rawFestivals,
    relatedContents,
  };
}

function buildAppDataSet({ source, rawFestivals, relatedContents }) {
  const festivals = normalizeFestivalItems(rawFestivals);

  return {
    source,
    fetchedAt: new Date().toISOString(),
    festivals,
    relatedContents:
      source === "live"
        ? buildRelatedContentsForFestivals(festivals)
        : relatedContents,
  };
}

function buildRelatedContentsForFestivals(festivals) {
  return festivals.flatMap((festival) => {
    const area = festival.district ?? festival.place ?? "부산";
    const place = festival.place ?? festival.mainPlace ?? festival.title;

    return [
      {
        id: `${festival.id}-restaurant`,
        festivalId: festival.id,
        category: "restaurant",
        title: `${area} 가족 식사 후보`,
        description: `${festival.title} 방문 전후로 부모님과 편하게 식사할 수 있는 지역 맛집 후보를 확인하세요.`,
        areaLabel: area,
        priceLabel: "현장 확인",
        imageUrl: null,
        tags: ["가족식사", "지역맛집"],
      },
      {
        id: `${festival.id}-attraction`,
        festivalId: festival.id,
        category: "attraction",
        title: `${place} 주변 산책 코스`,
        description: "축제 일정과 함께 짧게 둘러보기 좋은 주변 관광지를 연결합니다.",
        areaLabel: area,
        priceLabel: "무료 또는 현장 확인",
        imageUrl: null,
        tags: ["산책", "주변명소"],
      },
      {
        id: `${festival.id}-experience`,
        festivalId: festival.id,
        category: "experience",
        title: `${festival.title} 가족 체험`,
        description: "공연, 전시, 사진 촬영처럼 가족이 함께하기 쉬운 활동을 우선으로 봅니다.",
        areaLabel: place,
        priceLabel: festival.usageAmount ?? "일정별 확인",
        imageUrl: null,
        tags: ["가족체험", "저강도"],
      },
      {
        id: `${festival.id}-stay`,
        festivalId: festival.id,
        category: "stay",
        title: `${area} 동선 좋은 숙소`,
        description: "축제 장소까지 이동이 단순한 숙소 후보를 고르는 데 필요한 기준을 제공합니다.",
        areaLabel: area,
        priceLabel: "예약가 확인",
        imageUrl: null,
        tags: ["접근성", "숙소"],
      },
    ];
  });
}

export async function getAppData({
  serviceKey = readPublicDataApiKey(),
  fetchImpl = globalThis.fetch,
  pageNo = 1,
  numOfRows = 40,
} = {}) {
  const mockData = readMockData();

  if (!serviceKey) {
    return buildAppDataSet({ source: "mock", ...mockData });
  }

  try {
    const data = await fetchFestivalPage({
      serviceKey,
      fetchImpl,
      pageNo,
      numOfRows,
    });

    return buildAppDataSet({
      source: "live",
      rawFestivals: data.getFestivalKr.item,
      relatedContents: mockData.relatedContents,
    });
  } catch {
    return buildAppDataSet({ source: "mock", ...mockData });
  }
}
