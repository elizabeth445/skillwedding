import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const [, , file, phase] = process.argv;
assert(['design', 'release'].includes(phase), 'Expected design or release');
const read = (f) => readFileSync(resolve(dirname(file), f));
const plan = JSON.parse(readFileSync(file));
const hash = (f) => createHash('sha256').update(read(f)).digest('hex');
const fields = (item, names) =>
  names
    .split(' ')
    .forEach((k) => assert(typeof item[k] === 'string' && item[k].trim(), k));
fields(plan, 'decision selected');
assert(plan.concepts.includes(plan.selected));
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  async function size(f) {
    return page.evaluate(
      async (src) => {
        const im = new Image();
        im.src = src;
        await im.decode();
        return [im.naturalWidth, im.naturalHeight];
      },
      'data:image/png;base64,' + read(f).toString('base64'),
    );
  }
  async function distinct(files, min) {
    assert(new Set(files.map(hash)).size >= min, 'Missing distinct frames');
    for (const f of files) {
      const [w, h] = await size(f);
      assert(w >= 600 && h >= 320, f);
    }
  }
  await distinct(plan.concepts, 3);
  await distinct(
    ['closed', 'peak', 'hero', 'hardest'].map((k) => plan.boards[k]),
    4,
  );
  assert(plan.assets.length);
  for (const a of plan.assets) {
    fields(a, 'file role inspection');
    const [w, h] = await size(a.file);
    assert(
      [a.width, a.height, a.zoom, a.dpr].every(
        (n) => Number.isFinite(n) && n > 0,
      ) && a.zoom >= 1,
      a.file,
    );
    assert(
      w >= a.width * a.zoom * a.dpr && h >= a.height * a.zoom * a.dpr,
      'Insufficient pixels: ' + a.file,
    );
  }
  const hashes = new Set();
  for (const type of ['opening', 'scroll', 'interaction', 'close'])
    assert(
      plan.effects.some((e) => e.type === type),
      type,
    );
  for (const e of plan.effects) {
    fields(e, 'type trigger start trajectory peak end range interrupt reduced');
    if (phase === 'design') continue;
    fields(e, 'source marker observed');
    assert(read(e.source).toString().includes(e.marker), e.marker);
    const frames = [e.before, e.middle, e.after];
    await distinct(frames, 3);
    frames.forEach((f) => hashes.add(hash(f)));
  }
  if (phase === 'release') {
    const r = JSON.parse(read(plan.review));
    fields(r, 'reviewer critique');
    assert(Array.isArray(r.blockers) && !r.blockers.length, 'Open blockers');
    for (const h of hashes)
      assert(r.frames.includes(h), 'Unreviewed frame ' + h);
  }
  console.log(phase, 'evidence verified');
} finally {
  await browser.close();
}
