export type Beat = {
  id: string;
  startSec: number;
  durationSec: number;
  headline: string;
  narration: string;
  dataSignal: string;
};

export const BEAT_DEMO = {
  title: "부모님 부산 여행 에이전트",
  fps: 30,
  durationSec: 180,
  durationInFrames: 5400,
  beats: [
    {
      id: "hook",
      startSec: 0,
      durationSec: 15,
      headline: "어디로 모실지 10초 안에 좁히기",
      narration: "부모님과 떠나는 부산 여행, 축제와 주변 정보를 한 번에 묶어 보여줍니다.",
      dataSignal: "실시간 축제 데이터",
    },
    {
      id: "festival-search",
      startSec: 15,
      durationSec: 15,
      headline: "축제 후보를 검색으로 필터링",
      narration: "바다, 불꽃, 산책 같은 키워드로 가족에게 맞는 여행지를 빠르게 고릅니다.",
      dataSignal: "40개 여행지",
    },
    {
      id: "festival-detail",
      startSec: 30,
      durationSec: 15,
      headline: "상세 화면에서 핵심 정보 확인",
      narration: "장소, 시간, 요금, 교통, 연락처를 한 화면에 정리합니다.",
      dataSignal: "정규화 AppDataSet",
    },
    {
      id: "restaurant",
      startSec: 45,
      durationSec: 15,
      headline: "근처 식사 후보 연결",
      narration: "부모님 동선에 맞춰 축제 전후로 갈 수 있는 식사 후보를 붙입니다.",
      dataSignal: "맛집 API 승인 대기",
    },
    {
      id: "attraction",
      startSec: 60,
      durationSec: 15,
      headline: "주변 관광지로 일정 확장",
      narration: "축제만 보고 끝나지 않도록 가까운 관광지를 함께 제안합니다.",
      dataSignal: "명소 API 승인 대기",
    },
    {
      id: "walking",
      startSec: 75,
      durationSec: 15,
      headline: "무리 없는 산책 코스",
      narration: "이동 부담을 줄이는 도보 코스를 일정에 붙일 수 있습니다.",
      dataSignal: "도보여행 API 승인 대기",
    },
    {
      id: "transport",
      startSec: 90,
      durationSec: 15,
      headline: "교통과 정류장 정보",
      narration: "대중교통 접근성과 정류장 정보를 확인해 이동 리스크를 줄입니다.",
      dataSignal: "BIMS API 승인 대기",
    },
    {
      id: "air-quality",
      startSec: 105,
      durationSec: 15,
      headline: "대기질로 야외 일정 판단",
      narration: "날씨뿐 아니라 대기질도 함께 보고 야외 활동 여부를 정합니다.",
      dataSignal: "대기질 API 승인 대기",
    },
    {
      id: "shopping",
      startSec: 120,
      durationSec: 15,
      headline: "가벼운 쇼핑 코스",
      narration: "여행지 주변에서 부담 없이 들를 수 있는 쇼핑 정보를 연결합니다.",
      dataSignal: "쇼핑 API 승인 대기",
    },
    {
      id: "story",
      startSec: 135,
      durationSec: 15,
      headline: "스토리텔링으로 설명력 강화",
      narration: "장소에 얽힌 이야기를 더해 여행 설명을 자연스럽게 만듭니다.",
      dataSignal: "스토리텔링 API 승인 대기",
    },
    {
      id: "voiceover",
      startSec: 150,
      durationSec: 15,
      headline: "SuperTonic 로컬 내레이션",
      narration: "개인정보를 외부로 보내지 않는 로컬 TTS로 안내 음성을 붙입니다.",
      dataSignal: "SuperTonic 3 통합",
    },
    {
      id: "closing",
      startSec: 165,
      durationSec: 15,
      headline: "조회에서 활용까지 하나의 흐름",
      narration: "사용자는 검색하고, 비교하고, 가족 여행 자료로 바로 활용합니다.",
      dataSignal: "3분 데모 완성",
    },
  ] satisfies Beat[],
} as const;
