# Goal Mode Activation Index

이 폴더는 현재까지 정리된 스키마, 작업 계획, Ralph loop를 goal mode에서 바로 실행할 수 있는 입력 단위로 묶는다.

## 최종 병렬 실행 문서

현재 우선순위는 데이터 수집 모듈과 홈 프론트엔드를 병렬로 완성하는 것이다.

- 최종 goal prompt: `docs/goals/goal-parallel-api-home.md`

이 문서는 API credential/spec 기반 데이터 모듈과 `workspaces/02-home-page/handsoff.txt` 기반 홈 프론트엔드를 동시에 실행하기 위한 Agent A, Agent B, Integration prompt를 포함한다.

## 사용 순서

1. 공통 컨텍스트를 먼저 읽는다.
   - `docs/schema/app-data-schema.md`
   - `docs/workflows/goal-mode-ralph-loop.md`
2. 병렬 실행이면 `docs/goals/goal-parallel-api-home.md`의 Agent A, Agent B prompt를 각각 사용한다.
3. 기존 3분 발표 구조까지 나누어 실행해야 하면 담당자별 goal prompt 하나를 선택한다.
   - 데이터 모듈: `docs/goals/goal-a-data-module.md`
   - 대표페이지: `docs/goals/goal-b-home-page.md`
   - 상세페이지: `docs/goals/goal-c-detail-page.md`
4. 선택한 goal prompt의 prompt 블록을 agent goal mode에 그대로 붙여넣는다.
5. 작업 중에는 해당 goal prompt의 allowed files 밖을 수정하지 않는다.
6. 완료 전 `Verification`과 `Merge Gate`를 반드시 확인한다.

## 병렬 작업 규칙

- 세 담당자는 각자 다른 `workspaces/*` 폴더만 수정한다.
- `docs/schema/app-data-schema.md`는 데이터 모듈 담당자만 바꿀 수 있다.
- 대표페이지와 상세페이지는 데이터 모듈의 public API 계약만 사용한다.
- merge는 `data-module -> home-page -> detail-page` 순서로 한다.

## Goal 목록

| Goal | 담당 범위 | Branch | Prompt |
| --- | --- | --- | --- |
| A | 부산축제 API, mock, 정규화, `getAppData()` | `feature/data-module` | `goal-a-data-module.md` |
| B | 대표페이지, 여행지 카드 목록 | `feature/home-page` | `goal-b-home-page.md` |
| C | 상세페이지, 파생 콘텐츠 탭 | `feature/detail-page` | `goal-c-detail-page.md` |

| Parallel Goal | 담당 범위 | Prompt |
| --- | --- | --- |
| A | API 데이터 수집/정규화/JSON output | `goal-parallel-api-home.md` |
| B | `handsoff.txt` 기반 홈 프론트 | `goal-parallel-api-home.md` |
| Integration | 데이터 output과 홈 loader 연결 검증 | `goal-parallel-api-home.md` |
