# Parallel Goal Prompt: API Data Module + Home Frontend

이 문서는 1시간 동안 goal mode 에이전트를 병렬로 돌리기 위한 최종 실행 프롬프트다. 현재 요구사항은 두 흐름이다.

- 데이터 수집 모듈: API credential, API spec, API 문서를 기반으로 부산축제 데이터를 풍부하게 수집하고 앱용 계약으로 정규화한다.
- 홈 프론트엔드: `workspaces/02-home-page/handsoff.txt`의 UI 의도를 기반으로 정규화 데이터를 검색, 탐색, 조회할 수 있게 보여준다.

## 결정된 기획

### 1. Secret 처리

프론트엔드는 `.env`, `secret.txt` 또는 API key를 직접 읽거나 노출하지 않는다.

데이터 모듈만 `.env`의 `PUBLIC_DATA_API_KEY`, `api_spec.md`, `openapi.json`, `docs/schema/app-data-schema.md`를 참고한다. API 호출 결과는 `AppDataSet` 계약으로 정규화한 뒤 브라우저가 읽을 수 있는 JSON 산출물로 제공한다.

### 2. 데이터 통합 방식

API raw field는 데이터 모듈 내부에서만 다룬다.

프론트엔드는 아래 앱 계약만 사용한다.

- `AppDataSet`
- `Festival`
- `RelatedContent`
- `OntologyCategory`

축제 API가 제공하는 상세 정보는 가능한 한 버리지 않고 `Festival` 필드로 정규화한다. API에 없는 맛집, 관광지, 체험, 숙소 정보는 `relatedContents` fixture로 보강한다.

### 3. 프론트 구현 방향

`handsoff.txt`의 React/Tailwind UI는 최종 화면 기준으로 사용한다. 다만 1시간 goal mode에서는 저장소 상태에 맞춰 구현한다.

- 기존 React/Vite 프로젝트가 있으면 React로 구현한다.
- 프로젝트 구성이 없으면 `workspaces/02-home-page` 안에서 static HTML/CSS/JS로 구현한다.
- 어떤 방식이든 화면은 `getAppData` 또는 정규화 JSON 계약에서만 데이터를 읽는다.

### 4. 테스트 전략

구현은 TDD로 진행한다.

- 데이터 모듈: normalizer, API response parser, mock fallback, JSON export를 단위 테스트한다.
- 홈 프론트: 검색 필터, 카드 view model 변환, 데이터 로딩 fallback을 단위 테스트한다.
- 통합 테스트: 데이터 모듈 산출물을 홈 프론트 로더가 읽고 최소 6개 카드를 만들 수 있는지 검증한다.

새 테스트 도구가 필요하면 기존 프로젝트 도구를 우선한다. 없으면 Node 내장 test runner(`node --test`)를 사용한다.

### 5. 완료 조건

완료 상태는 다음을 모두 만족해야 한다.

- API 또는 mock에서 온 데이터가 동일한 `AppDataSet` 구조로 제공된다.
- API가 성공하면 실제 부산축제 정보가 프론트에 표시될 수 있다.
- API 실패 또는 secret 누락 시 mock fallback으로 화면이 동작한다.
- 홈 화면에서 사용자는 검색어로 여행지를 좁히고, 카드에서 주요 정보를 확인하고, 상세 이동 링크를 누를 수 있다.
- raw API field가 프론트 코드에 등장하지 않는다.
- 단위 테스트와 최소 통합 테스트가 존재하고 통과한다.

## 아직 더 결정하면 좋은 내용

아래는 1시간 goal mode 실행을 막지는 않지만, 이후 품질을 높이려면 결정하면 좋다.

- 실제 상세페이지까지 이번 1시간 범위에 포함할지 여부. 이 문서는 홈 프론트까지만 고정한다.
- React/Vite를 반드시 쓸지, static HTML/CSS/JS를 허용할지 여부. 이 문서는 저장소 상태에 맞춘 자동 선택으로 둔다.
- `RelatedContent`를 실제 외부 API로 확장할지, 이번 데모에서는 fixture 보강으로 둘지 여부. 이 문서는 fixture 보강으로 둔다.

## 공통 시작 프롬프트

두 에이전트 모두 먼저 아래를 따른다.

```text
You are working in /Users/sdh/k-parent-skill-hackathon.

Read these files before editing:
- AGENTS.md instructions from the session context
- docs/schema/app-data-schema.md
- docs/workflows/goal-mode-ralph-loop.md
- docs/goals/goal-parallel-api-home.md

Rules:
- Use TDD. Write a failing unit or integration test before production code.
- Do not edit secret.txt, .env, .omx/**, or unrelated workspaces.
- Do not expose API credentials to frontend code.
- Do not use raw API fields in frontend code.
- Keep commits or checkpoints scoped to explicit files.
- Run focused tests after each small unit.
```

## Agent A Goal Prompt: Data Collection Module

Copy this block into the data-module agent's goal mode.

```text
Goal: Build the data collection module that calls the 부산축제 API with the provided credential, preserves rich API information, normalizes it into AppDataSet, and provides a mock fallback plus browser-readable data output for the home frontend.

Workspace:
- Primary: workspaces/01-data-module/**

You may read:
- .env
- secret.txt
- api_spec.md
- openapi.json
- docs/schema/app-data-schema.md
- docs/workflows/goal-mode-ralph-loop.md
- docs/goals/goal-parallel-api-home.md
- workspaces/01-data-module/README.md

Allowed edits:
- workspaces/01-data-module/**
- docs/schema/app-data-schema.md only if the API requires a contract clarification

Forbidden edits:
- workspaces/02-home-page/**
- workspaces/03-detail-page/**
- secret.txt
- .env
- .omx/**

Implementation requirements:
1. Keep raw API fields inside the data module only.
2. Implement or complete the exported app contract:
   - RawFestivalItem
   - Festival
   - RelatedContent
   - AppDataSet
   - getAppData(): Promise<AppDataSet>
3. Fetch live API data using the already URL-encoded key from `.env` variable `PUBLIC_DATA_API_KEY` without double encoding.
4. Normalize rich fields:
   - id, title, subtitle, district, place, mainPlace
   - address, contactTel, homepageUrl
   - trafficInfo, usageDay, usageTime, usageAmount
   - description, accessibility
   - imageUrl, thumbnailUrl
   - location.lat, location.lng
5. Provide mock fallback when:
   - `.env` or `PUBLIC_DATA_API_KEY` is missing
   - HTTP fails
   - JSON parsing fails
   - API code is not normal
6. Preserve at least 6 festivals in mock data.
7. Provide relatedContents for restaurant, attraction, experience, stay for each mock festival.
8. Provide a browser-readable normalized JSON output that the home frontend can load without reading `.env` or `secret.txt`.

TDD requirements:
1. Add a failing normalizer unit test before normalizer implementation.
2. Add a failing API parser or error-handling test before API client implementation.
3. Add a failing getAppData fallback test before facade implementation.
4. Add a failing JSON output/integration test before export script implementation.

Suggested test command:
- If no package tool exists, use node --test with .mjs tests.

Verification:
- node workspaces/01-data-module/scripts/check-festival-api.mjs
- node --test workspaces/01-data-module/**/*.test.mjs
- Run the JSON export or facade smoke test and confirm AppDataSet has festivals.length >= 6.

Completion gate:
- getAppData(): Promise<AppDataSet> works for live or mock.
- Browser-readable normalized JSON exists or is generated by a documented script.
- No frontend files changed.
- `.env`, `secret.txt`, and API key values are not staged or copied.
```

## Agent B Goal Prompt: Home Frontend

Copy this block into the home-frontend agent's goal mode.

```text
Goal: Build the home frontend based on workspaces/02-home-page/handsoff.txt so users can flexibly search and browse normalized festival data produced by the data module.

Workspace:
- Primary: workspaces/02-home-page/**

You may read:
- workspaces/02-home-page/handsoff.txt
- docs/schema/app-data-schema.md
- docs/workflows/goal-mode-ralph-loop.md
- docs/goals/goal-parallel-api-home.md
- workspaces/02-home-page/README.md
- workspaces/01-data-module/src/types.ts
- data module mock or normalized JSON output, read-only

Allowed edits:
- workspaces/02-home-page/**

Forbidden edits:
- workspaces/01-data-module/**
- workspaces/03-detail-page/**
- docs/schema/app-data-schema.md
- .env
- secret.txt
- .omx/**

Implementation requirements:
1. Use handsoff.txt as the visual and interaction reference:
   - family travel service header
   - search input
   - large destination/festival cards
   - ontology section for 맛집, 관광지, 체험, 숙소
   - selected item preview or direct detail link
2. Replace hardcoded destinations with normalized AppDataSet data.
3. Load data only through one frontend data loader:
   - preferred: fetch the data module's browser-readable normalized JSON
   - fallback: read compatible mock JSON if the normalized output does not exist yet
4. Do not use raw API fields such as UC_SEQ, MAIN_TITLE, ITEMCNTNTS in frontend code.
5. Search should match at least title, subtitle, district, place, address, and description.
6. Card should show:
   - image
   - title
   - district or place
   - subtitle or short description
   - usage day or usage amount when available
7. Card/detail link should use:
   - ../03-detail-page/detail.html?id=<Festival.id>
8. Show a small source badge:
   - live data
   - demo data

TDD requirements:
1. Add a failing test for search filtering before implementing filter logic.
2. Add a failing test for Festival to card view model mapping before implementation.
3. Add a failing test for data loader fallback before implementation.
4. Add an integration-style test that loads sample AppDataSet and produces at least 6 card models.

Suggested test command:
- If no package tool exists, use node --test with .mjs tests for pure frontend functions.

Verification:
- node --test workspaces/02-home-page/**/*.test.mjs
- Open workspaces/02-home-page/index.html or run a minimal static server.
- Confirm cards render from normalized data.
- Confirm search narrows results.
- Confirm no raw API field names exist in workspaces/02-home-page.

Completion gate:
- Home frontend renders data-driven cards.
- Users can search and inspect core festival information.
- Frontend works with data-module output and mock fallback.
- No data module files changed.
```

## Integration Goal Prompt

Run this after Agent A and Agent B complete their own goals.

```text
Goal: Integrate the data module and home frontend so the browser can display normalized 부산축제 API data or mock fallback data through the home page.

Read:
- docs/goals/goal-parallel-api-home.md
- docs/schema/app-data-schema.md
- workspaces/01-data-module/README.md
- workspaces/02-home-page/README.md

Allowed edits:
- workspaces/01-data-module/** only for data output path or script documentation fixes
- workspaces/02-home-page/** only for loader path compatibility fixes

Tasks:
1. Run data module tests.
2. Generate or smoke-test the normalized AppDataSet output.
3. Run home frontend tests.
4. Serve the repository locally if needed.
5. Open the home page and verify:
   - at least 6 cards render
   - search works
   - source badge displays
   - card links point to ../03-detail-page/detail.html?id=<Festival.id>
6. Search the home workspace for raw API field names and remove any frontend dependency on them.

Verification commands:
- node --test workspaces/01-data-module/**/*.test.mjs
- node --test workspaces/02-home-page/**/*.test.mjs
- rg "UC_SEQ|MAIN_TITLE|ITEMCNTNTS|GUGUN_NM|MAIN_IMG" workspaces/02-home-page

Completion gate:
- Tests pass.
- Home page renders normalized data.
- API secrets are not exposed.
- Only expected files changed.
```
