# Workspace 02: Home Page

담당 범위는 서비스 대표페이지와 여행지 카드 목록이다.

- 작업 지시서: `../../docs/plans/2026-05-30-02-home-page.md`
- goal workflow: `../../docs/workflows/goal-mode-ralph-loop.md`
- 공용 스키마: `../../docs/schema/app-data-schema.md`
- 수정 허용 폴더: `workspaces/02-home-page/`
- 데이터 의존성: `AppDataSet.festivals`

실행:

```bash
node workspaces/01-data-module/scripts/export-app-data.mjs
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173/workspaces/02-home-page/index.html`을 연다.

금지 사항:

- API Raw 필드명 직접 사용 금지
- 상세페이지 파일 수정 금지
- mock 데이터를 화면 파일에서 임의 생성 금지
