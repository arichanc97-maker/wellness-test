# Wellness DNA v4 — GitHub Pages 배포본

## 업로드
이 폴더 안의 파일을 GitHub 저장소 최상단(root)에 전부 업로드하세요.

- index.html
- styles.css
- app.js
- icon.svg
- og-cover.png
- robots.txt
- 404.html
- sw.js

서비스 워커를 사용하지 않으므로 이전 버전처럼 캐시 때문에 화면이 고정되는 문제가 없습니다.

## 배포 후 확인
GitHub 저장소 → Actions → Pages build and deployment가 초록색 체크가 된 후 접속하세요.

## GitHub 아이디를 변경한 경우
`index.html`에서 아래 두 주소를 새 주소로 바꾸세요.

- og:url
- og:image

예: `https://새아이디.github.io/wellness-test/`

기존 저장소의 `manifest.webmanifest`는 남아 있어도 무방하지만, 새 파일을 전부 덮어올리는 것을 권장합니다.
