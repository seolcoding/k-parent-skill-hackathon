import assert from "node:assert/strict";
import { test } from "node:test";

import { normalizeFestivalItems } from "./normalizeFestival.mjs";

test("normalizes rich raw festival fields into the Festival read model", () => {
  const [festival] = normalizeFestivalItems([
    {
      UC_SEQ: 123,
      MAIN_TITLE: " 부산바다축제 ",
      GUGUN_NM: "수영구",
      LAT: "35.151604",
      LNG: "129.11713",
      PLACE: "광안리 해수욕장",
      SUBTITLE: "가족 여름 축제",
      MAIN_PLACE: "광안리 일대",
      ADDR1: "부산광역시 수영구",
      ADDR2: "광안해변로 219",
      CNTCT_TEL: "051-000-0001",
      HOMEPAGE_URL: "https://www.visitbusan.net",
      TRFC_INFO: "도시철도 이용",
      USAGE_DAY: "매년 여름",
      USAGE_DAY_WEEK_AND_TIME: "행사별 상이",
      USAGE_AMOUNT: "무료",
      MAIN_IMG_NORMAL: "/uploadImgs/files/cntnts/main.jpg",
      MAIN_IMG_THUMB: "",
      ITEMCNTNTS: "부모님과 걷기 좋은 바다 축제입니다.",
      MIDDLE_SIZE_RM1: "해변 산책로",
    },
  ]);

  assert.equal(festival.id, "123");
  assert.equal(festival.title, "부산바다축제");
  assert.equal(festival.address, "부산광역시 수영구 광안해변로 219");
  assert.equal(festival.thumbnailUrl, null);
  assert.equal(
    festival.imageUrl,
    "https://www.visitbusan.net/uploadImgs/files/cntnts/main.jpg",
  );
  assert.deepEqual(festival.location, { lat: 35.151604, lng: 129.11713 });
});

