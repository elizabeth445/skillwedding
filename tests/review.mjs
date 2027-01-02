import { mkdtempSync, writeFileSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const dir = mkdtempSync(join(tmpdir(), 'studio-'));
try {
  const files = ['lace', 'fresco', 'navy', 'lake'].map((k) =>
    join(process.cwd(), 'assets/weddings', k + '.png'),
  );
  const [closed, peak, hero, hardest] = files;
  const plan = {
    concepts: files.slice(0, 3),
    selected: hero,
    decision: 'test only',
    boards: { closed, peak, hero, hardest },
    assets: [
      {
        file: hero,
        role: 'card',
        width: 300,
        height: 400,
        zoom: 1,
        dpr: 1,
        inspection: 'fixture',
      },
    ],
    effects: ['opening', 'scroll', 'interaction', 'close'].map((type) => ({
      type,
      trigger: 'click',
      start: 'closed',
      trajectory: 'hinge',
      peak: 'vertical',
      end: 'flat',
      range: '1s',
      interrupt: 'skip',
      reduced: 'instant',
      source: join(process.cwd(), 'assets/motion/opening.js'),
      marker: 'mountOpening',
      observed: 'test',
      before: closed,
      middle: peak,
      after: hero,
    })),
    review: 'review.json',
  };
  const review = {
    reviewer: 'fixture',
    critique: 'testing only',
    blockers: [],
    frames: files.map((f) =>
      createHash('sha256').update(readFileSync(f)).digest('hex'),
    ),
  };
  function run(phase, pass) {
    const file = join(dir, 'plan.json');
    writeFileSync(file, JSON.stringify(plan));
    writeFileSync(join(dir, 'review.json'), JSON.stringify(review));
    const r = spawnSync(process.execPath, ['scripts/review.mjs', file, phase]);
    assert.equal(r.status === 0, pass, r.stderr.toString());
  }
  run('design', true);
  run('release', true);
  review.blockers.push('collision');
  run('release', false);
  review.blockers = [];
  review.frames = [];
  run('release', false);
  plan.assets[0].width = 9999;
  run('design', false);
  plan.assets[0].width = 300;
  plan.concepts = [closed, closed, hero];
  run('design', false);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
