# Workspace 01: Data Module

담당 범위는 API 호출, mock fallback, 타입 정의, 정규화다.

- 작업 지시서: `../../docs/plans/2026-05-30-01-data-module.md`
- goal workflow: `../../docs/workflows/goal-mode-ralph-loop.md`
- 공용 스키마: `../../docs/schema/app-data-schema.md`
- 수정 허용 폴더: `workspaces/01-data-module/`
- 다른 담당자에게 제공할 public API: `getAppData(): Promise<AppDataSet>`

API 호출 확인:

```bash
node workspaces/01-data-module/scripts/check-festival-api.mjs
```

브라우저용 정규화 데이터 생성:

```bash
node workspaces/01-data-module/scripts/export-app-data.mjs
```

생성 결과:

- live 또는 fallback 데이터: `workspaces/01-data-module/dist/app-data.json`
- mock fallback 데이터: `workspaces/01-data-module/mock/app-data.json`

주의: `.env`의 `PUBLIC_DATA_API_KEY` 서비스키는 이미 URL 인코딩되어 있다. `URLSearchParams`나 `--data-urlencode`로 다시 인코딩하지 않는다.

금지 사항:

- `.env`, `secret.txt` 커밋 금지
- 프론트 페이지 HTML/CSS 직접 수정 금지
- Raw API 필드명을 프론트 폴더로 전파 금지
