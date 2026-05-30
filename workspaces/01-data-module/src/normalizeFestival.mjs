const VISIT_BUSAN_BASE_URL = "https://www.visitbusan.net";

function cleanText(value) {
  if (value === null || value === undefined) {
    return null;
  }

  const text = String(value).trim();
  return text.length > 0 ? text : null;
}

function cleanRequiredText(value, fallback) {
  return cleanText(value) ?? fallback;
}

function normalizeImageUrl(value) {
  const text = cleanText(value);
  if (!text) {
    return null;
  }

  if (text.startsWith("http://") || text.startsWith("https://")) {
    return text;
  }

  if (text.startsWith("/")) {
    return `${VISIT_BUSAN_BASE_URL}${text}`;
  }

  return text;
}

function normalizeNumber(value) {
  const text = cleanText(value);
  if (!text) {
    return null;
  }

  const number = Number(text);
  return Number.isFinite(number) ? number : null;
}

function normalizeAddress(addr1, addr2) {
  const parts = [cleanText(addr1), cleanText(addr2)].filter(Boolean);
  return parts.length > 0 ? parts.join(" ") : null;
}

export function normalizeFestivalItems(items) {
  return (items ?? []).map((item) => {
    const subtitle = cleanText(item.SUBTITLE ?? item.TITLE);

    return {
      id: String(item.UC_SEQ),
      title: cleanRequiredText(item.MAIN_TITLE, "이름 없는 축제"),
      subtitle,
      district: cleanText(item.GUGUN_NM),
      place: cleanText(item.PLACE),
      mainPlace: cleanText(item.MAIN_PLACE),
      address: normalizeAddress(item.ADDR1, item.ADDR2),
      contactTel: cleanText(item.CNTCT_TEL),
      homepageUrl: cleanText(item.HOMEPAGE_URL),
      trafficInfo: cleanText(item.TRFC_INFO),
      usageDay: cleanText(item.USAGE_DAY),
      usageTime: cleanText(item.USAGE_DAY_WEEK_AND_TIME),
      usageAmount: cleanText(item.USAGE_AMOUNT),
      description:
        cleanText(item.ITEMCNTNTS) ??
        subtitle ??
        "가족 여행 후보로 검토할 수 있는 부산 축제입니다.",
      accessibility: cleanText(item.MIDDLE_SIZE_RM1),
      imageUrl: normalizeImageUrl(item.MAIN_IMG_NORMAL),
      thumbnailUrl: normalizeImageUrl(item.MAIN_IMG_THUMB),
      location: {
        lat: normalizeNumber(item.LAT),
        lng: normalizeNumber(item.LNG),
      },
    };
  });
}

