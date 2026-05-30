import assert from "node:assert/strict";
import { test } from "node:test";

import { getAppData } from "./getAppData.mjs";

test("returns mock AppDataSet when no service key is provided", async () => {
  const data = await getAppData({ serviceKey: null });

  assert.equal(data.source, "mock");
  assert.ok(data.festivals.length >= 6);
  assert.ok(data.relatedContents.length >= data.festivals.length * 4);
  assert.equal(typeof data.fetchedAt, "string");
});

test("returns related contents connected to live festival ids", async () => {
  const data = await getAppData({
    serviceKey: "encoded-key",
    fetchImpl: async () =>
      new Response(
        JSON.stringify({
          getFestivalKr: {
            header: { code: "00", message: "NORMAL_CODE" },
            item: [
              {
                UC_SEQ: "live-1",
                MAIN_TITLE: "라이브 바다축제",
                GUGUN_NM: "수영구",
                PLACE: "광안리",
                ITEMCNTNTS: "실제 API 축제",
              },
            ],
            numOfRows: 1,
            pageNo: 1,
            totalCount: 1,
          },
        }),
        { status: 200 },
      ),
  });

  assert.equal(data.source, "live");
  assert.deepEqual(
    data.relatedContents
      .filter((item) => item.festivalId === "live-1")
      .map((item) => item.category)
      .sort(),
    ["attraction", "experience", "restaurant", "stay"],
  );
});
