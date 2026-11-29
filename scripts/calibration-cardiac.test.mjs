import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  SODIUM_OBSERVATIONS,
  CALIBRATION_METHODS,
  evalCardiacMarkov,
} from "../data/calibration-cardiac.mjs";
import { parseValidationResults } from "../data/validation-results.mjs";

test("cardiac sodium observations match saved CSV byte values", () => {
  const raw = readFileSync(
    new URL("../public/research/data/sodium-observations.csv", import.meta.url),
    "utf8",
  )
    .replace(/^\uFEFF/, "")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((line) => line.split(",").map(Number));
  assert.equal(raw.length, 19);
  assert.equal(SODIUM_OBSERVATIONS.length, 19);
  raw.forEach(([x, y], idx) => {
    assert.ok(Math.abs(SODIUM_OBSERVATIONS[idx].x - x) < 1e-12);
    assert.ok(Math.abs(SODIUM_OBSERVATIONS[idx].y - y) < 1e-12);
  });
});

test("4-state Markov simulator reproduces saved RMSEs and exact derivatives", () => {
  const csvRows = readFileSync(
    new URL("../public/research/data/calibration-estimates.csv", import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  const headers = csvRows[0].split(",");
  const byMethod = Object.fromEntries(
    csvRows.slice(1).map((line) => {
      const cols = line.split(",");
      const rec = Object.fromEntries(headers.map((h, i) => [h, cols[i]]));
      return [rec.method, rec];
    }),
  );

  for (const m of CALIBRATION_METHODS) {
    const saved = byMethod[m.id];
    assert.ok(saved, `Missing ${m.id} in calibration-estimates.csv`);
    assert.ok(Math.abs(m.theta[0] - Number(saved.theta_1)) < 1e-12);
    assert.ok(Math.abs(m.theta[1] - Number(saved.theta_2)) < 1e-12);
    assert.ok(Math.abs(m.theta[2] - Number(saved.theta_3)) < 1e-12);

    const sqErr = SODIUM_OBSERVATIONS.map(
      (obs) => (evalCardiacMarkov(obs.x, m.theta).y - obs.y) ** 2,
    );
    const rmse = Math.sqrt(
      sqErr.reduce((a, b) => a + b, 0) / SODIUM_OBSERVATIONS.length,
    );
    assert.ok(Math.abs(rmse - Number(saved.rmse_obs)) < 1e-12);
    assert.ok(Math.abs(m.rmse - Number(saved.rmse_obs)) < 1e-12);

    // Analytic derivative matches central finite differences
    const eps = 1e-6;
    const atPeak = evalCardiacMarkov(-0.2, m.theta);
    const fd =
      (evalCardiacMarkov(-0.2 + eps, m.theta).y -
        evalCardiacMarkov(-0.2 - eps, m.theta).y) /
      (2 * eps);
    assert.ok(Math.abs(atPeak.dy - fd) < 1e-9);
  }
});

test("validation baseline ND2003 rows are preserved in saved CSV", () => {
  const csv = readFileSync(
    new URL("../data/validation-pvalues.csv", import.meta.url),
    "utf8",
  );
  const rows = parseValidationResults(csv);
  const nd1 = rows.find((r) => r.test === "ND2003 K1");
  const nd2 = rows.find((r) => r.test === "ND2003 K2");
  assert.ok(nd1 && nd2);
  assert.equal(nd1.reject, false);
  assert.equal(nd2.reject, false);
  assert.ok(Math.abs(nd1.p_value - 0.165) < 1e-12);
  assert.ok(Math.abs(nd2.p_value - 0.29) < 1e-12);
});
