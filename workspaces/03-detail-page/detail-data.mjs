export const CATEGORY_ORDER = ["restaurant", "attraction", "experience", "stay"];

export const CATEGORY_LABELS = {
  restaurant: "맛집",
  attraction: "관광지",
  experience: "체험",
  stay: "숙소",
};

const DATA_URLS = ["../01-data-module/dist/app-data.json"];

export function compactText(value, maxLength = 240) {
  const text = String(value ?? "").trim();
  if (text.length <= maxLength) {
    return text;
  }

  return `${text.slice(0, maxLength - 1)}…`;
}

export function getActiveTab(tab) {
  return CATEGORY_ORDER.includes(tab) ? tab : "restaurant";
}

export function getRelatedByTab(relatedContents, festivalId, activeTab) {
  return (relatedContents ?? []).filter(
    (item) => item.festivalId === festivalId && item.category === activeTab,
  );
}

export function createDetailViewModel(data, { festivalId, tab }) {
  const festival = (data.festivals ?? []).find((item) => item.id === festivalId);
  const activeTab = getActiveTab(tab);

  if (!festival) {
    return {
      status: "not-found",
      activeTab,
      festival: null,
      relatedItems: [],
      sourceLabel: data.source === "live" ? "실시간 데이터" : "데모 데이터",
    };
  }

  return {
    status: "ready",
    activeTab,
    festival: {
      ...festival,
      compactDescription: compactText(festival.description),
    },
    relatedItems: getRelatedByTab(data.relatedContents, festival.id, activeTab),
    sourceLabel: data.source === "live" ? "실시간 데이터" : "데모 데이터",
  };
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
      const response = await fetchImpl(url);
      if (response.ok) {
        return await response.json();
      }
    } catch {
      // Try next source.
    }
  }

  if (fallbackData) {
    return fallbackData;
  }

  throw new Error("No AppDataSet source is available");
}
