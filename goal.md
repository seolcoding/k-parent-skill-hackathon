# Goal: FamilyTrip Compass — 우리 가족 여행, 어디가지?

부모님(가족 단위)을 위한 **온톨로지 기반 여행 탐색 서비스**를 Codex Ralph loop로 완성한다.
여행지 하나를 고르면 그 지역의 맛집·관광지·체험·숙소까지 한눈에 연결해 보여준다.

## One-line concept

Pick one destination → instantly explore its connected restaurants, attractions,
experiences, and stays. Built with Codex on a Ralph loop by a 3-person team.

## Demo flow (3분 발표)

1. **Home** — 여행지 카드 목록 (`workspaces/02-home-page/index.html`)
2. **Detail** — 제주도/부산 상세 + 파생 콘텐츠 탭 (`workspaces/03-detail-page/detail.html`)
3. **Derived tabs** — 맛집 / 관광지 / 체험 / 숙소 탭 전환
4. (옵션) **Video demo** — `workspaces/04-video-demo`로 시연 영상 렌더

---

## Goal Mode Prompt

```text
Goal: 부산축제 API 기반 데이터 모듈과 홈/상세 프론트엔드를 병렬로 완성해,
여행지 카드 → 상세 → 파생 콘텐츠 탭으로 이어지는 데모를 동작시킨다.

Before editing, read:
- docs/schema/app-data-schema.md
- docs/workflows/goal-mode-ralph-loop.md
- docs/goals/README.md
- 작업할 워크스페이스의 README.md

Workspace ownership (각자 자기 폴더만 수정):
- Agent A (data):   workspaces/01-data-module/**   branch: feature/data-module
- Agent B (home):   workspaces/02-home-page/**      branch: feature/home-page
- Agent C (detail): workspaces/03-detail-page/**    branch: feature/detail-page

Do not edit (공통 계약/시크릿):
- docs/schema/app-data-schema.md  (data module 담당자만 변경)
- secret.txt
- .env
- .omx/**

Shared contract:
- 프론트엔드는 data module의 public API 계약(getAppData())만 사용한다.
- raw API 필드명(MAIN_TITLE, UC_SEQ, ITEMCNTNTS 등)을 프론트에 노출하지 않는다.
- 카드 링크 규칙: ../03-detail-page/detail.html?id=<Festival.id>
- source가 "mock"이면 "데모 데이터" badge를 노출한다.

Ralph loop (각 에이전트 공통):
1. 자기 read model / API 계약을 먼저 확인한다.
2. 작은 단위 하나만 구현한다 (shell, render, style, 또는 fetch/normalize 한 조각).
3. 로컬에서 결과를 직접 연다/실행한다.
4. git status로 변경이 allowed files 안에 있는지 확인한다.
5. 단위가 끝나면 명시한 파일만 commit 한다.

Merge order:
  data-module -> home-page -> detail-page
```

---

## Verification

- `workspaces/02-home-page/index.html` 에서 mock 데이터로 카드 6개 이상 렌더된다.
- 카드 클릭 시 `../03-detail-page/detail.html?id=<Festival.id>` 로 이동한다.
- 상세페이지에서 맛집/관광지/체험/숙소 탭이 전환된다.
- 프론트 코드에 raw API 필드명이 없다.
- 각 워크스페이스의 `*.test.mjs` 가 통과한다.

## Merge gate

- 각 에이전트는 자기 `workspaces/*` 폴더 밖을 수정하지 않았다.
- `docs/schema/app-data-schema.md` 는 data module 담당자만 변경했다.
- 시크릿 파일(`secret.txt`, `.env`, `.omx/**`)은 커밋되지 않았다.

## Sub-goals (담당자별 상세)

| Goal | 담당 범위 | Prompt |
| --- | --- | --- |
| A | 부산축제 API · mock · 정규화 · `getAppData()` | `docs/goals/goal-a-data-module.md` |
| B | 대표페이지 · 여행지 카드 목록 | `docs/goals/goal-b-home-page.md` |
| C | 상세페이지 · 파생 콘텐츠 탭 | `docs/goals/goal-c-detail-page.md` |
| Parallel | API 데이터 + 홈 동시 실행 | `docs/goals/goal-parallel-api-home.md` |
