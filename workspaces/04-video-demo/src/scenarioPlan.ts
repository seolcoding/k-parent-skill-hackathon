export type ScenarioStep = {
  id: string;
  label: string;
  image: string;
  startSec: number;
  durationSec: number;
  cursor?: {
    from: { x: number; y: number };
    to: { x: number; y: number };
  };
  highlight?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  caption?: string;
  insertions?: Array<{
    title: string;
    body: string;
    x: number;
    y: number;
  }>;
};

export const SCENARIO_FPS = 30;
export const SCENARIO_STEPS: ScenarioStep[] = [
  {
    id: "home-loaded",
    label: "실시간 여행지 목록",
    image: "scenario/01-home-loaded.png",
    startSec: 0,
    durationSec: 4,
    cursor: { from: { x: 1560, y: 920 }, to: { x: 650, y: 245 } },
    highlight: { x: 520, y: 185, width: 880, height: 150 },
    caption: "Playwright가 로컬 홈 화면을 열고 실시간 여행지 데이터를 확인합니다.",
    insertions: [
      {
        title: "데이터 로드",
        body: "축제 카드와 지역 필터가 화면 단위가 아닌 요소 단위로 확인됩니다.",
        x: 92,
        y: 132,
      },
    ],
  },
  {
    id: "search-bada",
    label: "검색어 바다로 후보 좁히기",
    image: "scenario/02-search-bada.png",
    startSec: 4,
    durationSec: 4,
    cursor: { from: { x: 650, y: 245 }, to: { x: 760, y: 304 } },
    highlight: { x: 612, y: 258, width: 700, height: 92 },
    caption: "검색 입력 요소를 선택하고 '바다' 키워드로 후보를 좁힙니다.",
    insertions: [
      {
        title: "검색 입력",
        body: "입력창, 결과 개수, 카드 목록을 순서대로 삽입해 조작 흐름을 분리합니다.",
        x: 96,
        y: 150,
      },
      {
        title: "필터 결과",
        body: "검색 이후 화면에서 남은 추천 후보를 강조합니다.",
        x: 1386,
        y: 194,
      },
    ],
  },
  {
    id: "card-preview",
    label: "카드 선택과 미리보기",
    image: "scenario/03-card-preview.png",
    startSec: 8,
    durationSec: 4,
    cursor: { from: { x: 760, y: 304 }, to: { x: 1104, y: 676 } },
    highlight: { x: 980, y: 520, width: 480, height: 280 },
    caption: "추천 카드 하나를 선택해 상세 이동 전 미리보기 상태를 보여줍니다.",
    insertions: [
      {
        title: "카드 선택",
        body: "선택 카드만 별도 레이어로 표시해 클릭 대상이 분명해집니다.",
        x: 110,
        y: 176,
      },
    ],
  },
  {
    id: "detail-summary",
    label: "상세 정보 확인",
    image: "scenario/04-detail-summary.png",
    startSec: 12,
    durationSec: 4,
    cursor: { from: { x: 1104, y: 676 }, to: { x: 420, y: 366 } },
    highlight: { x: 310, y: 248, width: 720, height: 270 },
    caption: "상세 페이지에서 핵심 일정, 위치, 설명 요소를 먼저 확인합니다.",
    insertions: [
      {
        title: "상세 요약",
        body: "타이틀, 일정, 주소, 요약 설명을 묶지 않고 개별 블록으로 삽입합니다.",
        x: 1190,
        y: 160,
      },
    ],
  },
  {
    id: "detail-attraction",
    label: "관광지 탭 전환",
    image: "scenario/05-detail-attraction.png",
    startSec: 16,
    durationSec: 4,
    cursor: { from: { x: 420, y: 366 }, to: { x: 850, y: 455 } },
    highlight: { x: 650, y: 405, width: 360, height: 86 },
    caption: "관광지 탭을 선택하는 순간 탭 버튼과 전환 결과를 함께 강조합니다.",
    insertions: [
      {
        title: "탭 선택",
        body: "활성 탭, 주변 명소 목록, 관련 콘텐츠가 순서대로 나타납니다.",
        x: 106,
        y: 178,
      },
      {
        title: "전환 결과",
        body: "선택 후 표시되는 관광지 요소를 별도 주석으로 고정합니다.",
        x: 1244,
        y: 548,
      },
    ],
  },
  {
    id: "detail-stay",
    label: "숙소 탭 전환",
    image: "scenario/06-detail-stay.png",
    startSec: 20,
    durationSec: 4,
    cursor: { from: { x: 850, y: 455 }, to: { x: 1032, y: 455 } },
    highlight: { x: 980, y: 405, width: 300, height: 86 },
    caption: "숙소 탭 선택으로 이어지는 마지막 흐름까지 같은 방식으로 검증합니다.",
    insertions: [
      {
        title: "숙소 탭",
        body: "선택 강조와 커서 위치를 맞춰 마지막 액션을 명확히 마무리합니다.",
        x: 110,
        y: 176,
      },
    ],
  },
];

export const SCENARIO_DURATION_SEC = SCENARIO_STEPS.reduce(
  (duration, step) => Math.max(duration, step.startSec + step.durationSec),
  0,
);

export const SCENARIO_DURATION_FRAMES = SCENARIO_DURATION_SEC * SCENARIO_FPS;
