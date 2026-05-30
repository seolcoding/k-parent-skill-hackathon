# Goal A: Data Module

## Goal Mode Prompt

```text
Goal: 부산축제 API와 mock fixture를 동일한 AppDataSet 타입으로 제공하는 데이터 모듈을 완성한다.

Before editing, read:
- docs/schema/app-data-schema.md
- docs/plans/2026-05-30-01-data-module.md
- docs/workflows/goal-mode-ralph-loop.md
- workspaces/01-data-module/README.md

Allowed files:
- workspaces/01-data-module/**
- docs/schema/app-data-schema.md
- docs/plans/2026-05-30-01-data-module.md

Do not edit:
- workspaces/02-home-page/**
- workspaces/03-detail-page/**
- .env
- secret.txt
- .omx/**

Required outcome:
- Export getAppData(): Promise<AppDataSet>.
- API success returns source "live".
- Missing key or API failure returns source "mock".
- Mock data provides at least 6 festivals and relatedContents for restaurant, attraction, experience, stay.
- Raw API fields are handled only inside this workspace.

Ralph loop:
1. Confirm the schema contract.
2. Implement one small unit: types, mock, API client, normalizer, or facade.
3. Run the smallest relevant verification.
4. Check git status and confirm changes are only allowed files.
5. Commit only explicit files when the unit is complete.

Verification:
- node workspaces/01-data-module/scripts/check-festival-api.mjs
- Confirm getAppData returns an AppDataSet shape with mock fallback.

Merge gate:
- getAppData(): Promise<AppDataSet> exists.
- `.env`, `secret.txt`, and API key values are not staged.
- No frontend workspace files changed.
```

## Source Plan

- `docs/plans/2026-05-30-01-data-module.md`
