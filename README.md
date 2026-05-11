# 전세계 포켓몬 도감 🔴

도윤이와 함께 만드는 포켓몬 도감. 빌드 없이 바로 실행되는 순수 바닐라 JS 프로젝트.

## 🌐 라이브 데모

👉 **[https://hataejun.github.io/pokemon-book/](https://hataejun.github.io/pokemon-book/)**

GitHub Pages로 배포되어 PC와 모바일 브라우저에서 모두 접근할 수 있습니다.

## 실행 방법

### 로컬 실행

```bash
python -m http.server 8000
```

브라우저에서 `http://localhost:8000` 접속.

> `index.html`을 직접 열어도 되지만, CORS 제한으로 HTTP 서버 사용을 권장합니다.

### 배포 (GitHub Pages)

`main` 브랜치에 푸시하면 자동으로 [https://hataejun.github.io/pokemon-book/](https://hataejun.github.io/pokemon-book/)에 반영됩니다. 별도의 빌드 단계는 없습니다.

## 주요 기능

- **검색** — 한국어/영어 이름, 포켓몬 번호, 타입으로 검색
- **필터** — 지방(관동~팔데아), 타입, 색상, 특수 분류(전설/환상/울트라비스트/메가진화/거다이맥스/베이비/**Z기술**)
- **즐겨찾기** — localStorage에 저장, 별표 버튼으로 모아보기
- **상세 모달** — 스탯, 타입 상성, 진화 트리, 전용 Z기술 카드, 나무위키/공식 링크
- **퀴즈** — 실루엣 퀴즈
- **오늘의 포켓몬** — 날짜 기반 랜덤 추천
- **무한 스크롤** — 12개씩 추가 로드
- **📱 모바일 대응** — 600px 이하 반응형 레이아웃, 터치 친화적 UI

## 기술 스택

- 순수 HTML5 / ES6+ JavaScript / CSS3
- 외부 라이브러리 없음 (npm install 불필요)
- [PokeAPI v2](https://pokeapi.co/api/v2) 사용
- **호스팅**: GitHub Pages (정적 호스팅)

## 프로젝트 구조

```
pokemon-book/
├── index.html       # 전체 레이아웃
├── app.js           # 모든 JS 로직
├── style.css        # 스타일 (다크 테마)
└── scripts/
    ├── build-korean-map.js       # 한글 이름 맵 자동 생성
    └── build-namuwiki-suffix.js  # 나무위키 URL suffix 체크
```

## 데이터 업데이트 (새 세대 출시 시)

```bash
node scripts/build-korean-map.js       # 한글 이름 맵 재생성 (~1-2분)
node scripts/build-namuwiki-suffix.js  # 나무위키 suffix 재체크 (~2-3분)
```
