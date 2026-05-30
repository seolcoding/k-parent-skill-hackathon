import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createCardViewModel,
  createHomeViewModel,
  filterFestivals,
  loadAppData,
} from "./home-data.mjs";

const sampleData = {
  source: "mock",
  fetchedAt: "2026-05-30T00:00:00.000Z",
  festivals: [
    {
      id: "mock-1",
      title: "부산바다축제",
      subtitle: "해변 공연",
      district: "수영구",
      place: "광안리 해수욕장",
      address: "부산광역시 수영구 광안해변로",
      usageDay: "매년 여름",
      usageAmount: "무료",
      description: "부모님과 바다 산책을 하기 좋은 축제",
      thumbnailUrl: null,
      imageUrl: "https://example.com/sea.jpg",
    },
    {
      id: "mock-2",
      title: "동래읍성역사축제",
      subtitle: "역사 체험",
      district: "동래구",
      place: "동래읍성",
      address: "부산광역시 동래구",
      usageDay: "매년 가을",
      usageAmount: "일부 유료",
      description: "전통 공연과 해설이 있는 축제",
      thumbnailUrl: "https://example.com/history-thumb.jpg",
      imageUrl: "https://example.com/history.jpg",
    },
  ],
  relatedContents: [],
};

test("filters festivals by title, district, place, address, and description", () => {
  assert.deepEqual(
    filterFestivals(sampleData.festivals, "광안리").map((item) => item.id),
    ["mock-1"],
  );
  assert.deepEqual(
    filterFestivals(sampleData.festivals, "전통 공연").map((item) => item.id),
    ["mock-2"],
  );
});

test("maps Festival to a concise card view model", () => {
  const card = createCardViewModel(sampleData.festivals[0], "mock");

  assert.equal(card.title, "부산바다축제");
  assert.equal(card.locationLabel, "수영구 · 광안리 해수욕장");
  assert.equal(card.detailHref, "../03-detail-page/detail.html?id=mock-1");
  assert.equal(card.sourceLabel, "데모 데이터");
});

test("creates at least 6 card models from normalized AppDataSet", () => {
  const data = {
    ...sampleData,
    festivals: Array.from({ length: 6 }, (_, index) => ({
      ...sampleData.festivals[index % sampleData.festivals.length],
      id: `festival-${index + 1}`,
      title: `가족 축제 ${index + 1}`,
    })),
  };
  const viewModel = createHomeViewModel(data, "");

  assert.equal(viewModel.cards.length, 6);
});

test("loads AppDataSet through fetch and falls back to provided data", async () => {
  const loaded = await loadAppData({
    fetchImpl: async () => new Response(JSON.stringify(sampleData), { status: 200 }),
    fallbackData: null,
  });

  assert.equal(loaded.festivals.length, 2);

  const fallback = await loadAppData({
    fetchImpl: async () => new Response("missing", { status: 404 }),
    fallbackData: sampleData,
  });

  assert.equal(fallback.source, "mock");
});

test("builds a home view model with card list and source label", () => {
  const viewModel = createHomeViewModel(sampleData, "바다");

  assert.equal(viewModel.sourceLabel, "데모 데이터");
  assert.equal(viewModel.cards.length, 1);
  assert.equal(viewModel.cards[0].title, "부산바다축제");
});
