# Workspace 03: Detail Page

담당 범위는 선택한 여행지 상세와 맛집/관광지/체험/숙소 파생 콘텐츠 탭이다.

- 작업 지시서: `../../docs/plans/2026-05-30-03-detail-page.md`
- goal workflow: `../../docs/workflows/goal-mode-ralph-loop.md`
- 공용 스키마: `../../docs/schema/app-data-schema.md`
- 수정 허용 폴더: `workspaces/03-detail-page/`
- 데이터 의존성: `AppDataSet.festivals`, `AppDataSet.relatedContents`

실행:

```bash
node workspaces/01-data-module/scripts/export-app-data.mjs
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173/workspaces/03-detail-page/detail.html?id=<Festival.id>&tab=restaurant`를 연다.

금지 사항:

- API Raw 필드명 직접 사용 금지
- 대표페이지 파일 수정 금지
- 파생 콘텐츠를 상세 화면 파일 안에서 임의 생성 금지
