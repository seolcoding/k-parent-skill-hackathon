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

export type RelatedContentCategory = Exclude<OntologyCategory, "festival">;

export interface RelatedContent {
  id: string;
  festivalId: string;
  category: RelatedContentCategory;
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

export interface FetchFestivalPageParams {
  serviceKey: string;
  pageNo?: number;
  numOfRows?: number;
  ucSeq?: string;
}

export interface FestivalApiErrorBody {
  status: number;
  message: string;
  body: string;
}
