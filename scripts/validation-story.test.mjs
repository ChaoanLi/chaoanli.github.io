import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const snapshot = () => JSON.parse(readFileSync(new URL('../data/validation-story.json', import.meta.url), 'utf8'));
test('real-case export preserves observations, residuals and all regional tests', () => {
  const d = snapshot();
  assert.equal(d.observations.length, 32);
  assert.equal(d.simulator.length, 11);
  assert.deepEqual(d.domains.slice(1).map(r => r.count), [2,5,12,9,2,2]);
  assert.deepEqual(d.domains.slice(1).map(r => r.reject), [false,true,true,true,true,false]);
  for (const p of d.observations) assert.ok(Math.abs(p.y - p.model - p.residual) < 1e-10);
  for (const p of d.curve) for (const key of ['x','model','discrepancy','density']) assert.ok(Number.isFinite(p[key]));
});
test('displayed Fourier scores reproduce the actual statistic and corrected decisions', () => {
  const d = snapshot();
  assert.ok(Math.abs(d.domains[0].p - 0.0028001787150239155) < 1e-7);
  for (const r of d.domains) {
    assert.equal(r.coefficients.length, 11);
    assert.ok(Math.abs(Math.max(...r.coefficients.map(c => c.score)) - r.statistic) < 1e-10);
    for (const c of r.coefficients) {
      assert.ok(Math.abs(c.score - c.rho * Math.abs(c.value) / c.sd) < 1e-10);
      assert.ok(c.basis.length > 100);
    }
    assert.equal(r.reject, (r.adjustedP ?? r.p) <= .05);
  }
});
test('downloaded intermediates match the displayed data and every saved test', () => {
  const d = snapshot();
  assert.equal(readFileSync(new URL('../public/research/data/validation-story.json', import.meta.url), 'utf8'), readFileSync(new URL('../data/validation-story.json', import.meta.url), 'utf8'));
  const rows = readFileSync(new URL('../data/validation-pvalues.csv', import.meta.url), 'utf8').trim().split('\n').slice(1,8).map(r => r.split(','));
  d.domains.forEach((r,i) => {
    assert.ok(Math.abs(r.statistic - Number(rows[i][3])) < 1e-6);
    assert.ok(Math.abs(r.p - Number(rows[i][4])) < 1e-7);
    if (i > 0) assert.ok(Math.abs(r.adjustedP - Number(rows[i][5])) < 1e-7);
  });
});
