#!/usr/bin/env node
// PokeAPI에서 전체 포켓몬 한글 이름을 가져와 app.js의 KOREAN_TO_ENGLISH를 업데이트하는 스크립트
// 실행: node scripts/build-korean-map.js

const fs = require('fs');
const path = require('path');

const API_BASE = 'https://pokeapi.co/api/v2';
const BATCH_SIZE = 30;
const BATCH_DELAY_MS = 200;
const APP_JS_PATH = path.join(__dirname, '..', 'app.js');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${url}`);
  return res.json();
}

async function buildKoreanMap() {
  console.log('포켓몬 전체 목록 가져오는 중...');

  const listData = await fetchJson(`${API_BASE}/pokemon-species?limit=10000`);
  const species = listData.results;
  console.log(`총 ${species.length}마리 발견`);

  const koreanMap = {};
  let failed = 0;

  for (let i = 0; i < species.length; i += BATCH_SIZE) {
    const batch = species.slice(i, i + BATCH_SIZE);
    const results = await Promise.allSettled(batch.map(s => fetchJson(s.url)));

    for (const result of results) {
      if (result.status === 'rejected') {
        failed++;
        continue;
      }
      const detail = result.value;
      const korName = detail.names.find(n => n.language.name === 'ko');
      if (korName?.name) {
        koreanMap[korName.name] = detail.name;
      }
    }

    const processed = Math.min(i + BATCH_SIZE, species.length);
    process.stdout.write(`\r진행: ${processed}/${species.length}`);

    if (i + BATCH_SIZE < species.length) {
      await sleep(BATCH_DELAY_MS);
    }
  }

  console.log(`\n완료! 매핑 ${Object.keys(koreanMap).length}개, 실패 ${failed}개`);
  return koreanMap;
}

function updateAppJs(koreanMap) {
  const appJs = fs.readFileSync(APP_JS_PATH, 'utf-8');

  const entries = Object.entries(koreanMap)
    .map(([kor, eng]) => `  '${kor}': '${eng}'`)
    .join(',\n');

  const newConst = `// 자동 생성 (scripts/build-korean-map.js) — 새 세대 추가 시 스크립트 재실행\nconst KOREAN_TO_ENGLISH = {\n${entries},\n};`;

  const updated = appJs.replace(
    /\/\/ 한국어 이름[\s\S]*?const KOREAN_TO_ENGLISH = \{[\s\S]*?\};/,
    newConst
  );

  if (updated === appJs) {
    throw new Error('KOREAN_TO_ENGLISH 교체 실패 — 패턴을 찾지 못했습니다');
  }

  fs.writeFileSync(APP_JS_PATH, updated, 'utf-8');
  console.log(`app.js 업데이트 완료 (KOREAN_TO_ENGLISH: ${Object.keys(koreanMap).length}개)`);
}

(async () => {
  try {
    const map = await buildKoreanMap();
    updateAppJs(map);
  } catch (err) {
    console.error('오류:', err.message);
    process.exit(1);
  }
})();
