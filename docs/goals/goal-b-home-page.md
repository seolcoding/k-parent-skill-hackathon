# Goal B: Home Page

## Goal Mode Prompt

```text
Goal: 부모님이 여행지를 카드로 보고 상세페이지로 이동할 수 있는 대표페이지를 완성한다.

Before editing, read:
- docs/schema/app-data-schema.md
- docs/plans/2026-05-30-02-home-page.md
- docs/workflows/goal-mode-ralph-loop.md
- workspaces/02-home-page/README.md

Allowed files:
- workspaces/02-home-page/**
- docs/plans/2026-05-30-02-home-page.md

Do not edit:
- workspaces/01-data-module/**
- workspaces/03-detail-page/**
- docs/schema/app-data-schema.md
- secret.txt
- .env
- .omx/**

Required outcome:
- Create a static home page for "우리 가족 여행, 어디가지?"
- Render cards from data.festivals returned by getAppData().
- Every card links to ../03-detail-page/detail.html?id=<Festival.id>.
- If source is "mock", show a small "데모 데이터" badge.
- Do not use raw API fields such as MAIN_TITLE, UC_SEQ, ITEMCNTNTS.

Ralph loop:
1. Confirm the Festival read model.
2. Implement one small unit: shell, render logic, or style.
3. Open the page locally and check cards render.
4. Check git status and confirm changes are only allowed files.
5. Commit only explicit files when the unit is complete.

Verification:
- Open workspaces/02-home-page/index.html in a browser or local static server.
- Confirm at least 6 cards render with mock data.
- Confirm card links follow ../03-detail-page/detail.html?id=<Festival.id>.

Merge gate:
- No raw API field names in workspaces/02-home-page.
- No data module or detail page files changed.
```

## Source Plan

- `docs/plans/2026-05-30-02-home-page.md`

