import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { immigrationRate, stockingProbability } from "../src/models.js";
const data = JSON.parse(
  fs.readFileSync(new URL("../public/data/studies.json", import.meta.url)),
);
test("Every H/O/C/E claim and interpretation resolves to a source record", () => {
  const ids = new Set();
  for (const s of data.studies) {
    assert.deepEqual([...new Set(s.claims.map((c) => c.dimension))].sort(), [
      "C",
      "E",
      "H",
      "O",
    ]);
    const refs = new Map(s.references.map((r) => [r.id, r]));
    for (const c of s.claims) {
      assert(!ids.has(c.id));
      ids.add(c.id);
      assert(c.refs.length > 0);
      for (const id of c.refs) {
        assert(refs.has(id), `${c.id} has broken reference ${id}`);
        assert(new URL(refs.get(id).url).protocol === "https:");
      }
      if (c.dimension === "E")
        assert(["support", "neutral", "contradict"].includes(c.status));
    }
  }
  for (const i of data.interpretations)
    for (const id of i.claims) assert(ids.has(id));
  assert.equal(data.studies.length, 3);
});
test("Immigration uses frequency, not the interval itself, and preserves equal rates", () => {
  assert.equal(immigrationRate(2, 8), 0.25);
  assert.equal(immigrationRate(8, 2), 4);
  assert.equal(immigrationRate(2, 2), immigrationRate(8, 8));
  assert.throws(() => immigrationRate(2, 0));
  const d = data.studies.find((s) => s.id === "drake").numbers;
  assert.equal(
    d.sizes.length * d.intervals.length * d.replicates,
    d.populations,
  );
});
test("Published logistic coefficients imply about 48% at 8,000, not certainty", () => {
  const n = data.studies.find((s) => s.id === "korsu").numbers;
  assert.equal(n.coefficient, 0.493);
  assert.equal(n.intercept, -4.493);
  assert(Math.abs(stockingProbability(8000, n) - 0.48447) < 0.001);
  assert(stockingProbability(100, n) < stockingProbability(8000, n));
  assert.throws(() => stockingProbability(0, n));
});
test("Algal experiment distinguishes total design duration from post-inoculation observation", () => {
  const n = data.studies.find((s) => s.id === "acosta").numbers;
  assert.equal(n.finalDay - n.inoculationDay, n.durationAfterInoculation);
  assert.equal(
    n.initialDensity.length * n.nutrientLevels * n.replicates,
    n.factorialMicrocosms,
  );
  assert.equal(n.factorialMicrocosms + n.controls, 21);
  assert.equal(n.salinityPpt, 2.3);
});
test("Expert records are not inflated into additional independent publications", () => {
  const x = JSON.parse(
    fs.readFileSync(
      new URL("../public/data/hi-knowledge-crosswalk.json", import.meta.url),
    ),
  );
  assert.deepEqual(
    x.records.map((r) => r.row),
    [32, 33],
  );
  assert.equal(new Set(x.records.map((r) => r.values.Title)).size, 1);
  assert.deepEqual(
    data.studies.filter((s) => s.crosswalk.present).map((s) => s.id),
    ["drake"],
  );
});
