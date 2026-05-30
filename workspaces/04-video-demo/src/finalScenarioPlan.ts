export type FinalScenarioStep = {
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

export const FINAL_SCENARIO_FPS = 30;
export const FINAL_SCENARIO_STEPS: FinalScenarioStep[] = [
  {
    id: "home-loaded",
    label: "실시간 여행지 목록",
    image: "final-scenario/01-home-loaded.png",
    startSec: 0,
    durationSec: 15,
    cursor: { from: { x: 1580, y: 910 }, to: { x: 650, y: 245 } },
    highlight: { x: 520, y: 185, width: 880, height: 150 },
    caption: "Playwright가 홈 화면을 열고 실시간 데이터가 채워진 상태를 확인합니다.",
    insertions: [
      {
        title: "홈 로드",
        body: "헤더, 검색, 추천 카드가 요소 단위로 들어오는 흐름을 보여줍니다.",
        x: 92,
        y: 132,
      },
    ],
  },
  {
    id: "search-bada",
    label: "바다 검색 결과",
    image: "final-scenario/02-search-bada.png",
    startSec: 15,
    durationSec: 15,
    cursor: { from: { x: 650, y: 245 }, to: { x: 760, y: 304 } },
    highlight: { x: 612, y: 258, width: 700, height: 92 },
    caption: "검색 입력 요소를 선택하고 '바다' 키워드로 추천 후보를 좁힙니다.",
    insertions: [
      {
        title: "검색 입력",
        body: "입력창, 결과 개수, 카드 목록을 순서대로 삽입합니다.",
        x: 96,
        y: 150,
      },
      {
        title: "결과 필터",
        body: "검색 뒤 남은 후보와 미리보기 패널을 분리해 강조합니다.",
        x: 1386,
        y: 194,
      },
    ],
  },
  {
    id: "search-haeundae",
    label: "해운대 후보 비교",
    image: "final-scenario/03-search-haeundae.png",
    startSec: 30,
    durationSec: 15,
    cursor: { from: { x: 760, y: 304 }, to: { x: 745, y: 304 } },
    highlight: { x: 612, y: 258, width: 700, height: 92 },
    caption: "키워드를 바꿔 같은 검색 요소가 다른 후보군으로 갱신되는지 보여줍니다.",
    insertions: [
      {
        title: "키워드 변경",
        body: "검색어 교체와 리스트 갱신을 한 화면 안에서 단계로 나눕니다.",
        x: 106,
        y: 154,
      },
    ],
  },
  {
    id: "card-preview",
    label: "카드 선택과 미리보기",
    image: "final-scenario/04-card-preview.png",
    startSec: 45,
    durationSec: 15,
    cursor: { from: { x: 745, y: 304 }, to: { x: 1104, y: 676 } },
    highlight: { x: 980, y: 520, width: 480, height: 280 },
    caption: "추천 카드 선택 순간을 커서와 선택 강조로 분명하게 표시합니다.",
    insertions: [
      {
        title: "카드 선택",
        body: "선택 카드와 상세 이동 버튼을 별도 요소처럼 삽입합니다.",
        x: 110,
        y: 176,
      },
    ],
  },
  {
    id: "detail-summary",
    label: "상세 핵심 정보",
    image: "final-scenario/05-detail-summary.png",
    startSec: 60,
    durationSec: 15,
    cursor: { from: { x: 1104, y: 676 }, to: { x: 420, y: 366 } },
    highlight: { x: 310, y: 248, width: 720, height: 270 },
    caption: "상세 페이지에서는 제목, 일정, 장소, 요약 정보를 먼저 확인합니다.",
    insertions: [
      {
        title: "상세 요약",
        body: "핵심 정보 블록을 먼저 보여주고 관련 탭으로 이어집니다.",
        x: 1190,
        y: 160,
      },
    ],
  },
  {
    id: "detail-restaurant",
    label: "맛집 탭",
    image: "final-scenario/06-detail-restaurant.png",
    startSec: 75,
    durationSec: 15,
    cursor: { from: { x: 420, y: 366 }, to: { x: 720, y: 455 } },
    highlight: { x: 540, y: 405, width: 300, height: 86 },
    caption: "맛집 탭을 선택해 상세 화면 안의 관련 콘텐츠 전환을 보여줍니다.",
    insertions: [
      {
        title: "맛집 탭",
        body: "활성 탭과 추천 목록을 분리해서 선택 결과를 읽기 쉽게 만듭니다.",
        x: 106,
        y: 178,
      },
    ],
  },
  {
    id: "detail-attraction",
    label: "관광지 탭",
    image: "final-scenario/07-detail-attraction.png",
    startSec: 90,
    durationSec: 15,
    cursor: { from: { x: 720, y: 455 }, to: { x: 850, y: 455 } },
    highlight: { x: 650, y: 405, width: 360, height: 86 },
    caption: "관광지 탭 선택과 전환 결과를 같은 시점에 강조합니다.",
    insertions: [
      {
        title: "관광지 탭",
        body: "탭 버튼과 명소 목록을 개별 삽입 주석으로 연결합니다.",
        x: 106,
        y: 178,
      },
      {
        title: "전환 결과",
        body: "선택 후 표시되는 관광지 요소를 별도 레이어로 고정합니다.",
        x: 1244,
        y: 548,
      },
    ],
  },
  {
    id: "detail-experience",
    label: "체험 탭",
    image: "final-scenario/08-detail-experience.png",
    startSec: 105,
    durationSec: 15,
    cursor: { from: { x: 850, y: 455 }, to: { x: 930, y: 455 } },
    highlight: { x: 820, y: 405, width: 300, height: 86 },
    caption: "체험 탭에서는 가족 단위 활동 후보가 어떻게 바뀌는지 확인합니다.",
    insertions: [
      {
        title: "체험 탭",
        body: "탭 전환과 추천 체험 카드가 엘리먼트 단위로 들어옵니다.",
        x: 112,
        y: 176,
      },
    ],
  },
  {
    id: "detail-stay",
    label: "숙소 탭",
    image: "final-scenario/09-detail-stay.png",
    startSec: 120,
    durationSec: 15,
    cursor: { from: { x: 930, y: 455 }, to: { x: 1032, y: 455 } },
    highlight: { x: 980, y: 405, width: 300, height: 86 },
    caption: "숙소 탭까지 이어서 주변 편의 정보 흐름을 완성합니다.",
    insertions: [
      {
        title: "숙소 탭",
        body: "마지막 탭 선택을 커서, 테두리, 자막으로 동시에 표시합니다.",
        x: 110,
        y: 176,
      },
    ],
  },
  {
    id: "search-history",
    label: "역사 검색 결과",
    image: "final-scenario/10-search-history.png",
    startSec: 135,
    durationSec: 15,
    cursor: { from: { x: 1032, y: 455 }, to: { x: 760, y: 304 } },
    highlight: { x: 612, y: 258, width: 700, height: 92 },
    caption: "다시 목록으로 돌아와 '역사' 검색어로 두 번째 탐색을 시작합니다.",
    insertions: [
      {
        title: "두 번째 검색",
        body: "목록 복귀와 검색어 변경을 새 작업 단위로 분리합니다.",
        x: 96,
        y: 150,
      },
    ],
  },
  {
    id: "second-detail",
    label: "다른 축제 상세",
    image: "final-scenario/11-second-detail.png",
    startSec: 150,
    durationSec: 15,
    cursor: { from: { x: 760, y: 304 }, to: { x: 1170, y: 626 } },
    highlight: { x: 1010, y: 500, width: 430, height: 250 },
    caption: "두 번째 상세 페이지를 열어 다른 축제에서도 같은 패턴이 유지되는지 확인합니다.",
    insertions: [
      {
        title: "다른 상세",
        body: "새 축제의 상세 요약과 관련 정보를 동일한 방식으로 삽입합니다.",
        x: 118,
        y: 174,
      },
    ],
  },
  {
    id: "closing-list",
    label: "조회 흐름 마무리",
    image: "final-scenario/12-closing-list.png",
    startSec: 165,
    durationSec: 15,
    cursor: { from: { x: 1170, y: 626 }, to: { x: 650, y: 245 } },
    highlight: { x: 350, y: 318, width: 1120, height: 470 },
    caption: "마지막으로 목록 화면을 다시 보여주며 전체 탐색 흐름을 마무리합니다.",
    insertions: [
      {
        title: "흐름 마무리",
        body: "검색, 선택, 상세, 탭 전환이 하나의 3분 시연으로 정리됩니다.",
        x: 106,
        y: 162,
      },
    ],
  },
];

export const FINAL_SCENARIO_DURATION_SEC = FINAL_SCENARIO_STEPS.reduce(
  (duration, step) => Math.max(duration, step.startSec + step.durationSec),
  0,
);

export const FINAL_SCENARIO_DURATION_FRAMES =
  FINAL_SCENARIO_DURATION_SEC * FINAL_SCENARIO_FPS;
