# 포켓몬 도감 (Pokemon Book)

도윤이와 함께 만드는 포켓몬 도감 사이트. 바닐라 JS로 제작되며 빌드 과정 없이 바로 실행 가능.

## 실행 방법

```bash
# 빌드 없이 바로 실행
python -m http.server 8000
# 또는
npx serve .
```

`index.html`을 브라우저에서 직접 열어도 동작하지만, CORS 제한으로 HTTP 서버를 쓰는 것을 권장.

## 프로젝트 구조

```
pokemon-book/
├── index.html                    # 전체 HTML 레이아웃 및 구조
├── app.js                        # 모든 JS 로직 (1,100+ 줄)
├── style.css                     # 모든 스타일 (960+ 줄)
└── scripts/
    ├── build-korean-map.js       # 한글 이름 맵 자동 생성 스크립트
    └── build-namuwiki-suffix.js  # 나무위키 URL suffix 체크 스크립트
```

## 기술 스택

- **언어**: 순수 HTML5 / ES6+ JavaScript / CSS3
- **외부 의존성**: 없음 (npm install 불필요)
- **API**: [PokeAPI v2](https://pokeapi.co/api/v2) — 실시간 fetch, 캐시 없음
- **데이터 저장**: localStorage (즐겨찾기 목록)

## app.js 핵심 구조

### 상단 데이터 맵 (4~150줄)

| 변수 | 설명 |
|------|------|
| `KOREAN_TO_ENGLISH` | 한국어 포켓몬 이름 → 영어 이름 매핑 (~100종) |
| `TYPE_KOREAN` | 타입 영어 → 한국어 (18가지) |
| `REGIONS` | 지역/세대별 포켓몬 ID 범위 (칸토~팔데아) |
| `LEGENDARY_POKEMON` | 전설 포켓몬 ID Set |
| `MYTHICAL_POKEMON` | 환상 포켓몬 ID Set |
| `ULTRA_BEAST_POKEMON` | 울트라비스트 ID Set |
| `EVOLUTION_TRIGGERS` | 진화 조건 한국어 번역 |
| `EVOLUTION_ITEMS` | 진화 아이템 한국어 번역 |

### 전역 상태

```javascript
let scrollPool = { names, cursor, loading, done }; // 무한 스크롤 상태
let activeFilter = { region, type, special };       // 현재 필터 상태
let showingFavorites = false;                       // 즐겨찾기 뷰 여부
```

### 주요 함수

| 함수 | 역할 |
|------|------|
| `fetchPokemon(nameOrId)` | PokeAPI에서 포켓몬 데이터 조회 + 한국어 정보 병합 |
| `handleSearch()` | 검색 처리 (한국어 → 영어 변환, 부분 매칭 포함) |
| `applyFilters()` | 지역/타입/특수 필터 적용 후 카드 렌더링 |
| `loadNextBatch()` | 무한 스크롤 - 12개씩 추가 로드 |
| `createPokemonCard(pokemon)` | 포켓몬 카드 DOM 생성 |
| `showModal(pokemon)` | 상세 정보 모달 표시 |
| `fetchEvolutionChain(url)` | 진화 트리 조회 및 렌더링 |
| `toggleFavorite(id)` | localStorage 즐겨찾기 추가/제거 |

## 핵심 기능 설명

### 검색 전략 (handleSearch)
1. 한국어 이름 → `KOREAN_TO_ENGLISH` 완전 매칭
2. 영어 이름/ID 직접 검색
3. 타입 이름으로 검색 (한국어/영어 모두)
4. 한국어 이름 부분 매칭 (포함 여부)
5. 위 전략 중 첫 성공한 결과 사용

### 필터 시스템
- **지역**, **타입**, **특수(전설/환상/울트라비스트)** 중 **하나만** 동시에 활성화 가능
- 필터 변경 시 `scrollPool` 초기화 후 새로 렌더링
- 지역 포켓몬 목록은 첫 조회 후 캐싱

### 무한 스크롤
- 스크롤이 하단 400px 이내에 도달하면 `loadNextBatch()` 호출
- 1회 배치 크기: 12개
- `scrollPool.loading` 플래그로 중복 호출 방지

### 포켓몬 카드 CSS 패턴
- 타입에 따라 `.bg-fire`, `.bg-water` 등의 클래스로 배경색 결정
- 즐겨찾기 시 `.is-fav` 클래스 추가
- 이미지: `loading="lazy"` 적용

## 개발 시 주의사항

### 한글 이름 맵 / 나무위키 suffix 업데이트 (새 세대 출시 시)
아래 두 데이터는 자동 생성된다. **직접 수정하지 말고** 스크립트를 재실행할 것.

```bash
# 1) 한글 이름 맵 재생성 (KOREAN_TO_ENGLISH) — 약 1~2분
node scripts/build-korean-map.js

# 2) 나무위키 suffix 재체크 (NAMUWIKI_SUFFIX_SET) — 약 2~3분
node scripts/build-namuwiki-suffix.js
```

- `build-korean-map.js`: PokeAPI에서 전체 포켓몬 한글 이름을 가져와 `KOREAN_TO_ENGLISH` 교체
- `build-namuwiki-suffix.js`: 나무위키에서 `{이름}(포켓몬스터)` 페이지 존재 여부를 체크해 `NAMUWIKI_SUFFIX_SET` 교체. 이 Set에 있는 포켓몬은 `getNamuwikiUrl()`이 자동으로 suffix를 붙인 URL을 반환한다.

### 새 타입/필터 추가
1. `TYPE_KOREAN`에 타입 매핑 추가
2. `index.html`의 필터 버튼 섹션에 버튼 추가
3. `applyFilters()` 내 분기 처리

### API 호출 패턴
```javascript
// 에러 핸들링 포함한 표준 패턴
try {
  const res = await fetch(`${API_BASE}/pokemon/${nameOrId}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  // ...
} catch (e) {
  showError('포켓몬을 불러올 수 없습니다.');
}
```

### 알려진 특이사항
- 필터 적용 후 스크롤 시 추가 로드가 안 되는 버그 존재 (`applyFilters` 후 `scrollPool` 재설정 필요)
- Speed 스탯에 CSS 클래스 중복 (`stat-spd`, `stat-spd2`)
- 진화 체인은 모달 오픈 후 비동기로 추가 로드됨

## 스타일 규칙 (style.css)

- **다크 테마**: 배경 진한 남색, 텍스트 흰색
- **반응형**: 600px 이하 모바일 레이아웃
- **타입 색상**: `.bg-{type}` 클래스로 타입별 배경 그라디언트
- **모달**: 페이드인 애니메이션, 포켓볼 스피너 로딩

## 이 프로젝트에 대하여

도윤이(어린이)와 함께 즐기기 위한 포켓몬 도감. 한국어 UI, 귀여운 디자인, 단순한 인터랙션이 중요. 기능 추가 시 어린이도 직관적으로 사용할 수 있는지 고려할 것.
