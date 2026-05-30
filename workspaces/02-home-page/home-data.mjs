const DATA_URLS = [
  "../01-data-module/dist/app-data.json",
  "../01-data-module/mock/app-data.json",
];

export function filterFestivals(festivals, query) {
  const term = query.trim().toLowerCase();
  if (!term) {
    return festivals;
  }

  return festivals.filter((festival) => {
    const target = [
      festival.title,
      festival.subtitle,
      festival.district,
      festival.place,
      festival.address,
      festival.description,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return target.includes(term);
  });
}

function compactText(value, maxLength = 86) {
  const text = String(value ?? "").trim();
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1)}…`;
}

function joinLabel(parts, fallback) {
  const label = parts.filter(Boolean).join(" · ");
  return label || fallback;
}

export function createCardViewModel(festival, source) {
  return {
    id: festival.id,
    title: festival.title,
    locationLabel: joinLabel(
      [festival.district, festival.place ?? festival.mainPlace],
      "부산",
    ),
    summary: compactText(festival.subtitle ?? festival.description),
    metaLabel: joinLabel([festival.usageDay, festival.usageAmount], "일정 확인 필요"),
    imageUrl: festival.thumbnailUrl ?? festival.imageUrl,
    detailHref: `../03-detail-page/detail.html?id=${encodeURIComponent(festival.id)}`,
    sourceLabel: source === "live" ? "실시간 데이터" : "데모 데이터",
  };
}

export function createHomeViewModel(data, query = "") {
  const filtered = filterFestivals(data.festivals ?? [], query);

  return {
    source: data.source,
    sourceLabel: data.source === "live" ? "실시간 데이터" : "데모 데이터",
    fetchedAt: data.fetchedAt,
    resultCount: filtered.length,
    cards: filtered.map((festival) => createCardViewModel(festival, data.source)),
  };
}

async function fetchJson(fetchImpl, url) {
  const response = await fetchImpl(url);
  if (!response.ok) {
    throw new Error(`Failed to load ${url}: ${response.status}`);
  }

  return response.json();
}

export async function loadAppData({
  fetchImpl = globalThis.fetch,
  urls = DATA_URLS,
  fallbackData = null,
} = {}) {
  if (typeof fetchImpl !== "function") {
    if (fallbackData) {
      return fallbackData;
    }
    throw new Error("fetch is not available");
  }

  for (const url of urls) {
    try {
      return await fetchJson(fetchImpl, url);
    } catch {
      // Try the next data source.
    }
  }

  if (fallbackData) {
    return fallbackData;
  }

  throw new Error("No AppDataSet source is available");
}

