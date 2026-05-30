import assert from "node:assert/strict";
import { test } from "node:test";

import {
  CATEGORY_ORDER,
  compactText,
  createDetailViewModel,
  getActiveTab,
  getRelatedByTab,
} from "./detail-data.mjs";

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
      mainPlace: "광안리",
      address: "부산광역시 수영구 광안해변로",
      contactTel: "051-000-0001",
      homepageUrl: "https://www.visitbusan.net",
      trafficInfo: "도시철도 이용",
      usageDay: "매년 여름",
      usageTime: "행사별 상이",
      usageAmount: "무료",
      description: "부모님과 바다 산책을 하기 좋은 축제",
      accessibility: "해변 산책로",
      imageUrl: "https://example.com/sea.jpg",
      thumbnailUrl: null,
      location: { lat: 35.15, lng: 129.11 },
    },
  ],
  relatedContents: [
    {
      id: "r1",
      festivalId: "mock-1",
      category: "restaurant",
      title: "광안리 회센터",
      description: "해산물 식사",
      areaLabel: "광안리",
      priceLabel: "1인 25,000원대",
      imageUrl: null,
      tags: ["해산물"],
    },
    {
      id: "a1",
      festivalId: "mock-1",
      category: "attraction",
      title: "광안대교",
      description: "야경 산책",
      areaLabel: "수영구",
      priceLabel: "무료",
      imageUrl: null,
      tags: ["야경"],
    },
  ],
};

test("uses the allowed ontology tab order", () => {
  assert.deepEqual(CATEGORY_ORDER, [
    "restaurant",
    "attraction",
    "experience",
    "stay",
  ]);
});

test("falls back to restaurant for invalid tab query", () => {
  assert.equal(getActiveTab("stay"), "stay");
  assert.equal(getActiveTab("bad-tab"), "restaurant");
  assert.equal(getActiveTab(null), "restaurant");
});

test("filters related contents by festival id and active tab", () => {
  const items = getRelatedByTab(sampleData.relatedContents, "mock-1", "restaurant");

  assert.equal(items.length, 1);
  assert.equal(items[0].title, "광안리 회센터");
});

test("creates a detail view model for selected festival", () => {
  const viewModel = createDetailViewModel(sampleData, {
    festivalId: "mock-1",
    tab: "attraction",
  });

  assert.equal(viewModel.festival.title, "부산바다축제");
  assert.equal(viewModel.activeTab, "attraction");
  assert.equal(viewModel.relatedItems[0].title, "광안대교");
});

test("returns not-found view model when festival id is missing", () => {
  const viewModel = createDetailViewModel(sampleData, {
    festivalId: "missing",
    tab: "restaurant",
  });

  assert.equal(viewModel.status, "not-found");
});

test("compacts long festival descriptions for readable detail pages", () => {
  const longText = "부산 축제 설명 ".repeat(80);
  const compacted = compactText(longText, 120);

  assert.ok(compacted.length <= 120);
  assert.ok(compacted.endsWith("…"));
});
