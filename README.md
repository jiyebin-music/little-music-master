# 리틀 뮤직 마스터 (Little Music Master) — 공식 사업 홈페이지

유치부·초등 저학년(5~8세) 음악 특강·이론 올인원 월간 교재 브랜드 **리틀 뮤직 마스터**의 공식 홈페이지입니다.
GitHub Pages 주소: <https://jiyebin-music.github.io/little-music-master/>

## 구성
- `index.html` — 7개 섹션 (히어로 · 세 가지 약속 · 요금 · 웹 게임 3종 · 워크지&합주 악보 · 월간 테마 · 문의/7일 무료체험)
- `styles.css` — 에디토리얼/매거진 스타일 반응형 디자인 (Pretendard + 나눔명조 자체 호스팅)
- `app.js` — 링크 설정(`CONFIG`) · 모바일 메뉴 · 스크롤 등장 모션 · 미리 보기 확대 · 신청 문구 복사
- `assets/lmm-2027-01-taste.pdf` — 1월호 겨울밤 무료체험 PDF (13쪽: 초급·중급·고급 워크지 + 교사용 정답 + 피아노·바이올린·첼로·트리오 합주 악보)
- `assets/img/` — 1월호 겨울밤 표지와 수준별 워크지·합주 악보 미리 보기 (webp)
- `assets/fonts/` — 사이트에 쓰인 글자만 추린 Pretendard / Nanum Myeongjo WOFF
- `assets/star.svg`, `assets/cloud.svg`, `assets/favicon.svg` — 브랜드 별이 캐릭터

## 자주 바꾸는 것 (`app.js`의 `CONFIG`)
```js
const CONFIG = {
  googleFormUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSdkjCh3WHojQBDCr8_OKJ_z9YWwNCpCH6_uJk12kMsu4lBSMg/viewform',
  kakaoOpenChatUrl: 'https://open.kakao.com/o/sfqlkf2i',
  instagramUrl: 'https://www.instagram.com/yeaaaabin/',
  youtubeUrl: 'https://www.youtube.com/@littlemusicmaster',
  email: '0514happy0@gmail.com',
  gamesUrl: 'https://little-music-master.pages.dev',
  kakaoFallbackMessage: '오픈채팅 링크 준비 중입니다 — 인스타 DM(@yeaaaabin)이나 이메일(0514happy0@gmail.com)로 바로 문의해 주세요.'
};
```
- 카카오 오픈채팅 주소가 바뀌면 `kakaoOpenChatUrl`만 바꾸면 됩니다. 빈 값이면 버튼 클릭 시 준비 중 안내가 뜹니다.
- 외부 링크가 아닌 정적 호스팅이라 서버 코드는 없습니다. 빌드 산출물이 그대로 배포됩니다.

## 문구 원칙
교육청·광고 점검을 의식해 `제일·가장·최고·최저가·1등` 같은 최상급 표현은 쓰지 않습니다.
