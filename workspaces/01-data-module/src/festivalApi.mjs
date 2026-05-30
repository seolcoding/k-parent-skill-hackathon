const FESTIVAL_ENDPOINT =
  "https://apis.data.go.kr/6260000/FestivalService/getFestivalKr";

export async function parseFestivalApiResponse(response) {
  const body = await response.text();

  if (!response.ok) {
    throw new Error(`Festival API HTTP ${response.status}: ${body.slice(0, 200)}`);
  }

  let data;
  try {
    data = JSON.parse(body);
  } catch (error) {
    throw new Error(`Festival API JSON parse failed: ${error.message}`);
  }

  const payload = data.getFestivalKr;
  if (!payload || !payload.header || !Array.isArray(payload.item)) {
    throw new Error("Festival API response shape is invalid");
  }

  const code = payload.header.code;
  if (code !== "00") {
    throw new Error(payload.header.message || `Festival API code ${code}`);
  }

  return data;
}

export async function fetchFestivalPage({
  serviceKey,
  pageNo = 1,
  numOfRows = 40,
  ucSeq = null,
  fetchImpl = globalThis.fetch,
} = {}) {
  if (!serviceKey) {
    throw new Error("Missing PUBLIC_DATA_API_KEY");
  }

  if (typeof fetchImpl !== "function") {
    throw new Error("fetch is not available");
  }

  let url =
    `${FESTIVAL_ENDPOINT}?ServiceKey=${serviceKey}` +
    `&pageNo=${pageNo}&numOfRows=${numOfRows}&resultType=json`;

  if (ucSeq) {
    url += `&UC_SEQ=${encodeURIComponent(ucSeq)}`;
  }

  const response = await fetchImpl(url);
  return parseFestivalApiResponse(response);
}

