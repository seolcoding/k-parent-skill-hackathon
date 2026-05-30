# Data Catalog

이 문서는 부모님 가족여행 서비스에 추가로 붙일 data.go.kr OpenAPI 신청 후보를 관리한다.

## 현재 상태

- 기존 연동 API: `부산광역시_부산축제정보 서비스`
- 추가 신청 대상: 10개
- 기준일: 2026-05-30
- 키 위치: `.env`의 `PUBLIC_DATA_API_KEY`
- 프론트 노출 금지: API key, `.env`, raw API field

## 신청 상태

Chrome CDP로 로그인된 `data.go.kr` 세션을 확인한 뒤, 아래 10개 API의 개발계정 활용신청을 제출했다.

활용신청 현황에서 10개 모두 다음 상태로 확인됐다.

- 처리상태: `[승인]`
- 계정: 개발
- 신청일: `2026-05-30`
- 만료예정일: `2028-05-30`

신청 직후 `PUBLIC_DATA_API_KEY`로 아래 10개 요청주소를 스모크 체크하면 아직 모두 `HTTP 403 Forbidden`이 반환된다. 신청 완료 안내에 따르면 신청된 API는 보통 1~2시간 후 호출 가능하며, 일부 API는 24시간 후 인증 가능할 수 있다.

## 추가 신청 대상 10개

| # | API | data.go.kr | 요청주소 | 앱 카테고리 | 신청 상태 |
| --- | --- | --- | --- | --- | --- |
| 1 | 부산광역시_부산명소정보 서비스 | https://www.data.go.kr/data/15063481/openapi.do | `https://apis.data.go.kr/6260000/AttractionService/getAttractionKr` | 관광지 | 승인, 키 전파 대기 |
| 2 | 부산광역시_부산맛집정보 서비스 | https://www.data.go.kr/data/15063472/openapi.do | `https://apis.data.go.kr/6260000/FoodService/getFoodKr` | 맛집 | 승인, 키 전파 대기 |
| 3 | 부산광역시_부산도보여행정보 서비스 | https://www.data.go.kr/data/15063454/openapi.do | `https://apis.data.go.kr/6260000/WalkingService/getWalkingKr` | 체험/산책 | 승인, 키 전파 대기 |
| 4 | 부산광역시_부산관광안내소정보 서비스 | https://www.data.go.kr/data/15063445/openapi.do | `https://apis.data.go.kr/6260000/InfoOfficeService/getInfoOfficeKr` | 현장 도움 | 승인, 키 전파 대기 |
| 5 | 부산광역시_부산쇼핑정보 서비스 | https://www.data.go.kr/data/15063487/openapi.do | `https://apis.data.go.kr/6260000/ShoppingService/getShoppingKr` | 쇼핑/시장 | 승인, 키 전파 대기 |
| 6 | 부산광역시_부산푸디투어정보 서비스 | https://www.data.go.kr/data/15063507/openapi.do | `https://apis.data.go.kr/6260000/FoodieService/getFoodieKr` | 음식 코스 | 승인, 키 전파 대기 |
| 7 | 부산광역시_부산버스정보시스템 | https://www.data.go.kr/data/15092750/openapi.do | `https://apis.data.go.kr/6260000/BusanBIMS/busStopList` | 교통 | 승인, 키 전파 대기 |
| 8 | 부산광역시_스토리텔링 원형 정보 서비스 | https://www.data.go.kr/data/15080837/openapi.do | `https://apis.data.go.kr/6260000/BusanCultureStoryTellingService/getBusanCultureStoryTelling` | 역사/문화 스토리 | 승인, 키 전파 대기 |
| 9 | 부산광역시_관광실태조사 통계정보 서비스 | https://www.data.go.kr/data/15056572/openapi.do | `https://apis.data.go.kr/6260000/BusanTourStaticService2/getVisitorStatInfo2` | 추천 근거/통계 | 승인, 키 전파 대기 |
| 10 | 부산광역시_대기질 정보 조회 | https://www.data.go.kr/data/15057173/openapi.do | `https://apis.data.go.kr/6260000/AirQualityInfoService/getAirQualityInfoClassifiedByStation` | 안전/날씨 | 승인, 키 전파 대기 |

## 우선순위

1. `부산맛집정보`, `부산명소정보`, `부산도보여행정보`
   - 현재 상세페이지의 맛집/관광지/체험 탭을 바로 실제 데이터로 대체할 수 있다.
2. `부산관광안내소정보`, `부산버스정보시스템`, `대기질 정보`
   - 부모님 사용성에 중요한 현장 도움, 이동, 안전 정보를 제공한다.
3. `부산쇼핑정보`, `부산푸디투어정보`, `스토리텔링 원형 정보`, `관광실태조사 통계정보`
   - 여행 코스의 풍부함과 추천 설명을 보강한다.

## 재검증 절차

1. 신청 후 1~2시간 뒤 아래 명령을 실행한다.
2. 계속 403이면 24시간 뒤 한 번 더 확인한다.

```bash
node scripts/smoke-data-catalog-apis.mjs
```
