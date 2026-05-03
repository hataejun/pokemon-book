#!/usr/bin/env node
// 나무위키에서 '(포켓몬스터)' suffix가 필요한 포켓몬 이름을 체크해 app.js에 정적 데이터로 저장
// 실행: node scripts/build-namuwiki-suffix.js

const fs = require('fs');
const path = require('path');

const APP_JS_PATH = path.join(__dirname, '..', 'app.js');
const BATCH_SIZE = 5;
const BATCH_DELAY_MS = 700;

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function extractKoreanNames(appJs) {
  const match = appJs.match(/const KOREAN_TO_ENGLISH = \{([\s\S]*?)\};/);
  if (!match) throw new Error('KOREAN_TO_ENGLISH를 찾을 수 없습니다');
  return [...match[1].matchAll(/'([^']+)':\s*'[^']+'/g)].map(m => m[1]);
}

async function checkNeedsSuffix(koreanName) {
  const url = `https://namu.wiki/w/${encodeURIComponent(koreanName + '(포켓몬스터)')}`;
  try {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(6000),
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function buildSuffixList(koreanNames) {
  const needsSuffix = [];

  for (let i = 0; i < koreanNames.length; i += BATCH_SIZE) {
    const batch = koreanNames.slice(i, i + BATCH_SIZE);
    const results = await Promise.all(
      batch.map(async name => ({ name, needs: await checkNeedsSuffix(name) }))
    );

    for (const { name, needs } of results) {
      if (needs) needsSuffix.push(name);
    }

    const processed = Math.min(i + BATCH_SIZE, koreanNames.length);
    process.stdout.write(`\r진행: ${processed}/${koreanNames.length}  (suffix 필요: ${needsSuffix.length})`);

    if (i + BATCH_SIZE < koreanNames.length) {
      await sleep(BATCH_DELAY_MS);
    }
  }

  console.log(`\n완료! suffix 필요: ${needsSuffix.length}/${koreanNames.length}개`);
  return needsSuffix;
}

function updateAppJs(appJs, suffixList) {
  const entries = suffixList.map(n => `  '${n}'`).join(',\n');
  const newConst = `// 자동 생성 (scripts/build-namuwiki-suffix.js) — 나무위키 '(포켓몬스터)' suffix 필요 목록
const NAMUWIKI_SUFFIX_SET = new Set([\n${entries},\n]);`;

  if (appJs.includes('const NAMUWIKI_SUFFIX_SET')) {
    const replaced = appJs.replace(
      /\/\/ 자동 생성 \(scripts\/build-namuwiki-suffix\.js\)[\s\S]*?const NAMUWIKI_SUFFIX_SET = new Set\(\[[\s\S]*?\]\);/,
      newConst
    );
    if (replaced === appJs) throw new Error('NAMUWIKI_SUFFIX_SET 교체 실패');
    return replaced;
  }

  // 첫 실행: REGIONAL_FORM_LABELS 블록 뒤에 삽입
  const inserted = appJs.replace(
    /(function getRegionLabel[\s\S]*?\n\})/,
    `$1\n\n${newConst}`
  );
  if (inserted === appJs) throw new Error('삽입 위치를 찾을 수 없습니다');
  return inserted;
}

(async () => {
  try {
    const appJs = fs.readFileSync(APP_JS_PATH, 'utf-8');
    const koreanNames = extractKoreanNames(appJs);
    console.log(`한글 이름 ${koreanNames.length}개 추출 완료`);
    console.log('나무위키 suffix 체크 시작... (약 2~3분 소요)');

    const suffixList = await buildSuffixList(koreanNames);

    const updated = updateAppJs(appJs, suffixList);
    fs.writeFileSync(APP_JS_PATH, updated, 'utf-8');
    console.log(`app.js 업데이트 완료 (NAMUWIKI_SUFFIX_SET: ${suffixList.length}개)`);
  } catch (err) {
    console.error('오류:', err.message);
    process.exit(1);
  }
})();
