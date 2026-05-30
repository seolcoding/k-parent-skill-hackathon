import assert from "node:assert/strict";
import { test } from "node:test";

import { parseFestivalApiResponse } from "./festivalApi.mjs";

test("parses a normal 부산축제 API response", async () => {
  const response = new Response(
    JSON.stringify({
      getFestivalKr: {
        header: { code: "00", message: "NORMAL_CODE" },
        item: [{ UC_SEQ: "live-1", MAIN_TITLE: "라이브 축제" }],
        numOfRows: 1,
        pageNo: 1,
        totalCount: 1,
      },
    }),
    { status: 200, headers: { "content-type": "application/json" } },
  );

  const data = await parseFestivalApiResponse(response);

  assert.equal(data.getFestivalKr.item[0].MAIN_TITLE, "라이브 축제");
});

test("throws when the API returns a non-normal code", async () => {
  const response = new Response(
    JSON.stringify({
      getFestivalKr: {
        header: { code: "99", message: "ERROR" },
        item: [],
        numOfRows: 0,
        pageNo: 1,
        totalCount: 0,
      },
    }),
    { status: 200 },
  );

  await assert.rejects(() => parseFestivalApiResponse(response), /ERROR/);
});

