import fs from 'node:fs';

const workspace = 'c:/Users/sahma/Desktop/Slides E2T Affiliate EN';
const sourcePath = `${workspace}/assets/index-UFoGpxLQ.js`;
const targetPath = `${workspace}/assets/index-UFoGpxLQ.fix.js`;
const seedScriptPath = `${workspace}/translate-ptpt.mjs`;
const cachePath = `${workspace}/.fr-translation-cache.json`;

const sourceBundle = fs.readFileSync(sourcePath, 'utf8');
const seedScript = fs.readFileSync(seedScriptPath, 'utf8');

const replacementsStart = seedScript.indexOf('const replacements = [');
const codeStart = seedScript.indexOf('const codeReplacements = [');
if (replacementsStart === -1 || codeStart === -1) {
  throw new Error('Could not locate replacements blocks in translate-ptpt.mjs');
}

const replacementsBlock = seedScript.slice(replacementsStart, codeStart);
const pairRegex = /\[\s*'((?:\\'|[^'])*)'\s*,\s*'((?:\\'|[^'])*)'\s*\]/g;

const sourcePhrases = [];
for (const match of replacementsBlock.matchAll(pairRegex)) {
  const from = match[1].replaceAll("\\'", "'");
  sourcePhrases.push(from);
}

const deduped = [];
const seen = new Set();
for (const from of sourcePhrases) {
  if (!seen.has(from)) {
    seen.add(from);
    deduped.push(from);
  }
}

let cache = {};
if (fs.existsSync(cachePath)) {
  try {
    cache = JSON.parse(fs.readFileSync(cachePath, 'utf8'));
  } catch {
    cache = {};
  }
}

async function translateEnToFr(text) {
  const key = `en->fr::${text}`;
  if (cache[key]) return cache[key];

  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fr&dt=t&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Translation request failed (${res.status}) for: ${text}`);
  }

  const data = await res.json();
  const translated = (data?.[0] ?? []).map((part) => part?.[0] ?? '').join('');
  if (!translated) {
    throw new Error(`Empty translation for: ${text}`);
  }

  cache[key] = translated;
  return translated;
}

function patchStructuredToken(from, translatedInner) {
  if (/^children:".*"$/.test(from)) {
    return from.replace(/^children:".*"$/, `children:"${translatedInner}"`);
  }
  return null;
}

function shouldKeepLiteral(text) {
  const keep = [
    'TCP',
    'Gauntlet Mini',
    'LiveSim',
    'Helios Trading Partners',
    'Earn2Trade',
    'PayPal',
    'USDC',
    'CME',
    'CBOT',
    'NYMEX',
    'COMEX',
  ];
  return keep.some((k) => text.includes(k));
}

async function buildReplacements() {
  const out = [];
  for (const from of deduped) {
    let to;

    const childMatch = from.match(/^children:"(.*)"$/);
    if (childMatch) {
      const inner = childMatch[1];
      const translatedInner = await translateEnToFr(inner);
      to = patchStructuredToken(from, translatedInner);
    } else if (shouldKeepLiteral(from) && !/[a-zA-Z]/.test(from.replace(/TCP|Gauntlet Mini|LiveSim|Helios Trading Partners|Earn2Trade|PayPal|USDC|CME|CBOT|NYMEX|COMEX/g, ''))) {
      to = from;
    } else {
      to = await translateEnToFr(from);
    }

    out.push([from, to]);
  }
  return out;
}

function applyCodeFixes(content) {
  // Keep the robust route fallback so one active slide always renders.
  const from = 'function Ch(f){const s=f.match(/^\\/slide(\\d+)$/);if(!s)return-1;const r=parseInt(s[1],10);return Fe.findIndex(c=>c.position===r)}';
  const to = 'function Ch(f){const s=(typeof f=="string"?f:"").match(/\\/slide(\\d+)\\/?$/);if(!s)return 0;const r=parseInt(s[1],10),c=Fe.findIndex(o=>o.position===r);return c===-1?0:c}';
  return content.split(from).join(to);
}

async function main() {
  let content = sourceBundle;
  const replacements = await buildReplacements();

  for (const [from, to] of replacements) {
    content = content.split(from).join(to);
  }

  content = applyCodeFixes(content);

  fs.writeFileSync(targetPath, content, 'utf8');
  fs.writeFileSync(cachePath, JSON.stringify(cache, null, 2), 'utf8');
  console.log(`OK (${replacements.length} replacements)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
