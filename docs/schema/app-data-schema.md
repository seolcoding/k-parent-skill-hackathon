# Parent Travel App Data Schema

이 문서는 `기획.md`의 온톨로지형 여행 탐색 흐름과 `api_spec.md`의 부산축제 API 계약을 기준으로 전체 앱이 공유하는 데이터 구조를 고정한다. API 호출이 실패하는 경우에도 동일한 Raw 필드명을 가진 mock fixture를 사용한다.

## Source

- API: `GET https://apis.data.go.kr/6260000/FestivalService/getFestivalKr`
- 필수 query: `ServiceKey`, `pageNo`, `numOfRows`
- 선택 query: `resultType=json`, `UC_SEQ`
- 키 위치: `.env`의 `PUBLIC_DATA_API_KEY`
- 현재 확인 결과: `PUBLIC_DATA_API_KEY` 값은 이미 URL 인코딩된 서비스키다. `URLSearchParams`, `curl --data-urlencode`처럼 한 번 더 인코딩하면 `401 Unauthorized`가 난다. `https` 엔드포인트에 `ServiceKey=${rawKey}`를 직접 붙이면 `200 OK`와 JSON이 반환된다.

## Merge Contract

- 데이터 모듈만 API Raw 필드명을 직접 다룬다.
- 프론트 대표페이지와 상세페이지는 `Festival`, `RelatedContent`, `OntologyCategory`만 import한다.
- `RawFestivalItem` 필드는 API 스펙의 대문자 키를 그대로 유지한다.
- 앱 내부 id는 항상 문자열이다. 숫자 비교나 정렬이 필요해도 화면에서는 `id: string`만 사용한다.
- API 누락값과 빈 문자열은 데이터 모듈에서 `null` 또는 기본값으로 정규화한다.
- 날짜/가격은 API 원문을 보존한다. 1시간 데모 범위에서는 파싱하지 않는다.

## TypeScript Contract

```ts
export type ApiStatus = "live" | "mock";

export interface FestivalApiResponse {
  getFestivalKr: {
    header: {
      code: string;
      message: string;
    };
    item: RawFestivalItem[];
    numOfRows: number;
    pageNo: number;
    totalCount: number;
  };
}

export interface RawFestivalItem {
  UC_SEQ: number | string;
  MAIN_TITLE?: string;
  GUGUN_NM?: string;
  LAT?: number | string;
  LNG?: number | string;
  PLACE?: string;
  TITLE?: string;
  SUBTITLE?: string;
  MAIN_PLACE?: string;
  ADDR1?: string;
  ADDR2?: string;
  CNTCT_TEL?: string;
  HOMEPAGE_URL?: string;
  TRFC_INFO?: string;
  USAGE_DAY?: string;
  USAGE_DAY_WEEK_AND_TIME?: string;
  USAGE_AMOUNT?: string;
  MAIN_IMG_NORMAL?: string;
  MAIN_IMG_THUMB?: string;
  ITEMCNTNTS?: string;
  MIDDLE_SIZE_RM1?: string;
}

export interface Festival {
  id: string;
  title: string;
  subtitle: string | null;
  district: string | null;
  place: string | null;
  mainPlace: string | null;
  address: string | null;
  contactTel: string | null;
  homepageUrl: string | null;
  trafficInfo: string | null;
  usageDay: string | null;
  usageTime: string | null;
  usageAmount: string | null;
  description: string;
  accessibility: string | null;
  imageUrl: string | null;
  thumbnailUrl: string | null;
  location: {
    lat: number | null;
    lng: number | null;
  };
}

export type OntologyCategory =
  | "festival"
  | "restaurant"
  | "attraction"
  | "experience"
  | "stay";

export interface RelatedContent {
  id: string;
  festivalId: string;
  category: Exclude<OntologyCategory, "festival">;
  title: string;
  description: string;
  areaLabel: string;
  priceLabel: string | null;
  imageUrl: string | null;
  tags: string[];
}

export interface AppDataSet {
  source: ApiStatus;
  fetchedAt: string;
  festivals: Festival[];
  relatedContents: RelatedContent[];
}
```

## Normalization Rules

| Raw field | App field | Rule |
| --- | --- | --- |
| `UC_SEQ` | `Festival.id` | `String(value)` |
| `MAIN_TITLE` | `Festival.title` | empty이면 `"이름 없는 축제"` |
| `SUBTITLE` | `Festival.subtitle` | empty이면 `null` |
| `GUGUN_NM` | `Festival.district` | empty이면 `null` |
| `PLACE` | `Festival.place` | empty이면 `null` |
| `MAIN_PLACE` | `Festival.mainPlace` | empty이면 `null` |
| `ADDR1`, `ADDR2` | `Festival.address` | 공백으로 join, empty이면 `null` |
| `LAT`, `LNG` | `Festival.location` | `Number(value)`, NaN이면 `null` |
| `ITEMCNTNTS` | `Festival.description` | empty이면 `SUBTITLE` 또는 기본 안내문 |
| `MAIN_IMG_NORMAL` | `Festival.imageUrl` | `/`로 시작하면 이미지 base URL prefix 적용 |
| `MAIN_IMG_THUMB` | `Festival.thumbnailUrl` | `/`로 시작하면 이미지 base URL prefix 적용 |

## API Call Rule

`.env`의 `PUBLIC_DATA_API_KEY` 값은 이미 URL-safe query string 형태다. 호출 코드는 이 값을 다시 encode하지 않는다.

Good:

```ts
const rawKey = readEnv("PUBLIC_DATA_API_KEY").trim();
const url =
  `https://apis.data.go.kr/6260000/FestivalService/getFestivalKr` +
  `?ServiceKey=${rawKey}&pageNo=1&numOfRows=10&resultType=json`;
```

Bad:

```ts
const url = new URL("https://apis.data.go.kr/6260000/FestivalService/getFestivalKr");
url.searchParams.set("ServiceKey", rawKey); // double-encodes the already encoded key
```

## Mock Policy

- mock 파일은 `workspaces/01-data-module/mock/festivals.raw.json`에 둔다.
- mock item은 반드시 `RawFestivalItem` 필드명을 사용한다.
- 최소 6개 축제, 각 축제당 파생 콘텐츠 4개 카테고리별 1개 이상을 제공한다.
- mock 생성 데이터는 `relatedContents`로 분리한다. 화면 파일에서 임의로 맛집/관광지 데이터를 만들지 않는다.
- API 성공 시에도 mock 구조와 동일한 정규화 결과가 나와야 한다.

## UI Read Model

- 대표페이지: `festivals[]`만 사용한다.
- 상세페이지: `festivals.find(id)`와 `relatedContents.filter(festivalId)`만 사용한다.
- 상세페이지 URL 규칙: `detail.html?id=<Festival.id>`
- 파생 콘텐츠 탭 규칙: `detail.html?id=<Festival.id>&tab=restaurant`

## Ralph Loop And Merge Order

각 담당자는 자기 workspace만 대상으로 다음 loop를 반복한다.

1. 자기 작업 지시서와 이 스키마를 읽는다.
2. 자기 폴더 안에서만 구현한다.
3. 가장 작은 단위로 동작 확인한다.
4. 자기 폴더 파일만 명시적으로 stage/commit 한다.
5. 아래 순서로 merge 한다.

Merge 순서:

1. `feature/data-module`
2. `feature/home-page`
3. `feature/detail-page`

데이터 모듈이 `AppDataSet`, `Festival`, `RelatedContent` 계약을 먼저 고정한다. 대표페이지와 상세페이지는 API raw 필드명에 직접 의존하지 않고 `getAppData()` 결과만 사용해야 한다.
