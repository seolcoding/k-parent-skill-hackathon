# Goal C: Detail Page

## Goal Mode Prompt

```text
Goal: 선택한 여행지 상세와 맛집/관광지/체험/숙소 파생 콘텐츠 탭을 완성한다.

Before editing, read:
- docs/schema/app-data-schema.md
- docs/plans/2026-05-30-03-detail-page.md
- docs/workflows/goal-mode-ralph-loop.md
- workspaces/03-detail-page/README.md

Allowed files:
- workspaces/03-detail-page/**
- docs/plans/2026-05-30-03-detail-page.md

Do not edit:
- workspaces/01-data-module/**
- workspaces/02-home-page/**
- docs/schema/app-data-schema.md
- secret.txt
- .env
- .omx/**

Required outcome:
- Read URL query id as the selected Festival.id.
- Render selected festival title, subtitle, address, usageDay, usageAmount, trafficInfo, and description.
- Render relatedContents tabs for restaurant, attraction, experience, stay.
- Use relatedContents.filter(item => item.festivalId === festival.id && item.category === activeTab).
- Do not create related content arrays inside detail page files.

Ralph loop:
1. Confirm the Festival, RelatedContent, and tab URL contracts.
2. Implement one small unit: shell, detail render, tab behavior, or style.
3. Open detail.html?id=<Festival.id>&tab=restaurant locally.
4. Check git status and confirm changes are only allowed files.
5. Commit only explicit files when the unit is complete.

Verification:
- Open workspaces/03-detail-page/detail.html?id=<Festival.id>&tab=restaurant.
- Confirm all four tabs switch content.
- Confirm tab clicks update the tab query with history.replaceState.

Merge gate:
- Only tab values restaurant, attraction, experience, stay are used.
- No raw mock related content is created in page files.
- No data module or home page files changed.
```

## Source Plan

- `docs/plans/2026-05-30-03-detail-page.md`

