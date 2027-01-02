import ts from "typescript";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../src/utils/shopifyCalculator.ts", import.meta.url), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
});
const { calculate, exampleInput, breakEvenText } = await import(
  "data:text/javascript;base64," + Buffer.from(outputText).toString("base64")
);

let count = 0;
function check(name, fn) {
  fn();
  count++;
  console.log("ok - " + name);
}
const ok = (input) => {
  const c = calculate(input);
  assert.equal(c.ok, true, JSON.stringify(c));
  return c.result;
};
const input = (costs, buildCost = "100", maintenance = "", horizon = 12) => ({
  apps: costs.map((cost, i) => ({ id: i + 1, name: "", cost })),
  buildCost, maintenance, horizon,
});

check("example values and cumulative costs", () => {
  const r = ok(exampleInput());
  assert.equal(r.monthlyApps, 400);
  assert.equal(r.annualApps, 4800);
  assert.equal(r.monthlySavings, 325);
  assert.equal(r.breakEvenMonth, 19);
  assert.equal(r.cumulative.length, 37);
  assert.deepEqual(r.cumulative[0], { month: 0, apps: 0, custom: 6000, difference: -6000 });
  assert.deepEqual(r.cumulative[18], { month: 18, apps: 7200, custom: 7350, difference: -150 });
  assert.deepEqual(r.cumulative[19], { month: 19, apps: 7600, custom: 7425, difference: 175 });
  assert.deepEqual(r.totals, { month: 36, apps: 14400, custom: 8700, difference: 5700 });
});
check("break-even rounds up to the first whole month", () => {
  const r = ok(input(["30"], "100"));
  assert.equal(r.breakEvenMonth, 4);
  assert.ok(r.cumulative[3].custom > r.cumulative[3].apps);
  assert.ok(r.cumulative[4].custom <= r.cumulative[4].apps);
});
check("zero savings means no break-even", () => {
  const r = ok(input(["50"], "100", "50"));
  assert.equal(r.monthlySavings, 0);
  assert.equal(r.breakEvenMonth, null);
  assert.equal(breakEvenText(r), "No break-even");
});
check("maintenance above app spend means no break-even", () => {
  const r = ok(input(["50"], "100", "80"));
  assert.equal(r.monthlySavings, -30);
  assert.equal(r.breakEvenMonth, null);
  assert.equal(breakEvenText(r), "No break-even");
});
check("empty and completely blank rows", () => {
  for (const i of [
    input([]),
    { ...input([]), apps: [{ id: 1, name: " ", cost: "" }, { id: 2, name: "", cost: "20" }] },
  ]) {
    const r = ok(i);
    assert.equal(r.monthlyApps, i.apps.length ? 20 : 0);
    if (!i.apps.length) {
      assert.equal(r.annualApps, 0);
      assert.equal(r.breakEvenMonth, null);
    }
  }
});
check("decimal amounts use exact cents", () => {
  const r = ok(input(["0.10", "0.20"], "0.90", "0"));
  assert.equal(r.monthlyApps, 0.3);
  assert.equal(r.breakEvenMonth, 3);
});
check("zero build cost", () => {
  assert.equal(ok(input(["10"], "0")).breakEvenMonth, 0);
  assert.equal(ok(input(["10"], "0", "10")).breakEvenMonth, null);
});
check("break-even beyond selected horizon", () => {
  const r = ok(input(["10"], "1000", "", 24));
  assert.equal(r.breakEvenMonth, 100);
  assert.equal(r.cumulative.length, 25);
});
check("invalid values are rejected", () => {
  for (const bad of ["-1", "abc", "Infinity", "1.234", "1e3", "100000001"]) {
    assert.equal(calculate(input([bad])).ok, false, bad);
    assert.equal(calculate(input(["10"], bad)).ok, false, bad);
    assert.equal(calculate(input(["10"], "10", bad)).ok, false, bad);
  }
  assert.equal(calculate(input(["10"], "")).ok, false);
  assert.equal(calculate({ ...input([]), apps: [{ id: 1, name: "Named app", cost: "" }] }).ok, false);
});

console.log(count + " calculator tests passed");
