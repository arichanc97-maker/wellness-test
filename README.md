# Wellness DNA 배포용 정적 웹사이트

## 바로 확인하기
로컬에서 단순히 `index.html`을 더블클릭해도 테스트는 실행됩니다. 다만 PWA 캐시와 공유 링크는 웹서버에 배포했을 때 정상 동작합니다.

## 권장 배포 방법
### Netlify
1. 이 폴더 전체를 Netlify의 Deploy 화면에 드래그합니다.
2. 생성된 주소를 원하는 이름으로 변경합니다.
3. 공유 기능이 실제 웹주소를 포함해 동작합니다.

### GitHub Pages
1. 저장소에 이 폴더의 파일을 업로드합니다.
2. Settings → Pages → Deploy from a branch를 선택합니다.
3. HTTPS 주소로 접속합니다.

## 수정 위치
- 카카오 오픈채팅 링크: `assets/app.js` 상단 `SETTINGS.openChatUrl`
- 질문: `assets/app.js`의 `QUESTIONS`
- 결과 유형: `assets/app.js`의 `RESULTS`
- 제품명·설명: `assets/app.js`의 `PRODUCTS`
- 색상·디자인: `assets/styles.css` 상단 CSS 변수

## 포함 기능
- 20문항 / 10개 결과 유형 / 보조 유형
- 7개 영역 점수
- 답변 자동 저장 및 새로고침 복구
- 모바일 최적화 및 키보드 접근성
- 카카오 오픈채팅 연결
- Web Share API 및 클립보드 대체 동작
- 인쇄/PDF 전용 레이아웃
- PWA manifest 및 오프라인 캐시
- 의료 정보 면책 문구

## 운영 전 권장 사항
- 개인 도메인 연결
- OG 대표 이미지 추가
- 개인정보를 수집하는 기능을 추가할 경우 개인정보처리방침 작성
- Google Analytics 또는 Meta Pixel을 사용할 경우 동의 배너와 정책 검토
