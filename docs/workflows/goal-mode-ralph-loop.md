# Goal Mode Ralph Loop Workflow

이 문서는 세 명이 동시에 작업해도 merge 충돌이 나지 않도록 goal 단위로 실행 순서를 고정한다.

## 0. 공통 시작 규칙

모든 담당자는 시작 전에 아래 파일을 읽는다.

```bash
sed -n '1,220p' docs/schema/app-data-schema.md
sed -n '1,160p' docs/plans/2026-05-30-01-data-module.md
sed -n '1,140p' docs/plans/2026-05-30-02-home-page.md
sed -n '1,160p' docs/plans/2026-05-30-03-detail-page.md
```

공통 금지:

- `secret.txt`, `.env` commit 금지
- 자기 workspace 밖 파일 수정 금지
- 프론트 폴더에서 API raw field 직접 사용 금지
- `AppDataSet`, `Festival`, `RelatedContent`, `OntologyCategory` 이름 변경 금지

## 1. Goal A: 데이터 모듈

Goal:

```text
부산축제 API와 mock fixture를 동일한 AppDataSet 타입으로 제공하는 데이터 모듈을 완성한다.
```

Branch:

```bash
git switch -c feature/data-module
```

Allowed files:

```text
workspaces/01-data-module/**
docs/schema/app-data-schema.md
docs/plans/2026-05-30-01-data-module.md
```

Ralph loop:

1. `workspaces/01-data-module/src/types.ts` 작성
2. `workspaces/01-data-module/scripts/check-festival-api.mjs` 실행
3. mock fixture 확인
4. normalizer 작성
5. `getAppData()` facade 작성
6. `git status --short`로 다른 workspace 변경이 없는지 확인
7. 명시 파일만 commit

Verification:

```bash
node workspaces/01-data-module/scripts/check-festival-api.mjs
```

Merge gate:

- `getAppData(): Promise<AppDataSet>` public API가 존재해야 한다.
- API 실패 시 mock fallback 경로가 있어야 한다.
- `.env`, `secret.txt`, API key 값이 staged 상태가 아니어야 한다.

## 2. Goal B: 프론트 대표페이지

Goal:

```text
부모님이 여행지를 카드로 보고 상세페이지로 이동할 수 있는 대표페이지를 완성한다.
```

Branch:

```bash
git switch main
git pull --ff-only
git switch -c feature/home-page
```

Allowed files:

```text
workspaces/02-home-page/**
docs/plans/2026-05-30-02-home-page.md
```

Ralph loop:

1. `AppDataSet.festivals` read model 확인
2. `index.html` shell 작성
3. `home.js`에서 `getAppData()` 결과로 카드 렌더링
4. `home.css` 작성
5. 카드 링크가 `../03-detail-page/detail.html?id=<Festival.id>`인지 확인
6. `git status --short`로 대표페이지 폴더 외 변경이 없는지 확인
7. 명시 파일만 commit

Merge gate:

- 화면 코드에 `MAIN_TITLE`, `UC_SEQ`, `ITEMCNTNTS` 같은 raw field가 없어야 한다.
- 상세 링크 URL 규칙이 스키마 문서와 같아야 한다.

## 3. Goal C: 프론트 상세페이지

Goal:

```text
선택한 여행지 상세와 맛집/관광지/체험/숙소 파생 콘텐츠 탭을 완성한다.
```

Branch:

```bash
git switch main
git pull --ff-only
git switch -c feature/detail-page
```

Allowed files:

```text
workspaces/03-detail-page/**
docs/plans/2026-05-30-03-detail-page.md
```

Ralph loop:

1. `Festival`, `RelatedContent`, `OntologyCategory` read model 확인
2. `detail.html` shell 작성
3. `detail.js`에서 URL query `id`, `tab` 처리
4. `relatedContents`를 `festivalId`, `category`로 filter
5. `detail.css` 작성
6. `detail.html?id=<Festival.id>&tab=restaurant` 직접 열어 확인
7. `git status --short`로 상세페이지 폴더 외 변경이 없는지 확인
8. 명시 파일만 commit

Merge gate:

- 탭 값은 `restaurant`, `attraction`, `experience`, `stay`만 사용한다.
- 파생 콘텐츠 배열을 상세페이지 파일 안에서 만들지 않는다.

## 4. Merge 순서

반드시 아래 순서로 merge한다.

```bash
git switch main
git merge --no-ff feature/data-module
git merge --no-ff feature/home-page
git merge --no-ff feature/detail-page
```

충돌이 발생하면 먼저 충돌 파일이 담당 workspace 밖인지 확인한다. 담당 workspace 밖 충돌이면 임의 해결하지 말고 데이터 계약 문서를 기준으로 조정한다.

## 5. 3분 발표 실행 순서

1. `0:00-0:40`: 문제 정의. 부모님은 여행 정보가 흩어져 있어 선택하기 어렵다.
2. `0:40-1:10`: 대표페이지에서 부산 여행지 카드 목록을 보여준다.
3. `1:10-1:50`: 카드 클릭 후 상세페이지에서 축제 핵심 정보를 보여준다.
4. `1:50-2:30`: 맛집, 관광지, 체험, 숙소 탭을 전환한다.
5. `2:30-3:00`: 향후 예약, 일정 생성, 알림 기능으로 확장 가능하다고 마무리한다.
