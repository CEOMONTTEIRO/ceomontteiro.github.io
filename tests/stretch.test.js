import test from "node:test";
import assert from "node:assert/strict";
import { MAX, MIN, clamp, stretchFromDrag, stretchFromKey } from "../src/lib/stretch.js";
import { stack } from "../src/data/portfolio.js";

test("a largura nunca sai dos limites da fonte", () => {
  assert.equal(clamp(10), MIN);
  assert.equal(clamp(500), MAX);
  assert.equal(stretchFromDrag(100, 99999, 200), MAX);
  assert.equal(stretchFromDrag(100, -99999, 200), MIN);
});

test("arrastar para a direita alarga e para a esquerda estreita", () => {
  assert.ok(stretchFromDrag(90, 60, 200) > 90);
  assert.ok(stretchFromDrag(90, -60, 200) < 90);
  assert.equal(stretchFromDrag(90, 60, 0), 90);
});

test("o teclado controla a largura", () => {
  assert.equal(stretchFromKey(90, "ArrowRight"), 93);
  assert.equal(stretchFromKey(90, "ArrowLeft"), 87);
  assert.equal(stretchFromKey(90, "Home"), MIN);
  assert.equal(stretchFromKey(90, "End"), MAX);
  assert.equal(stretchFromKey(90, "a"), null);
});

test("nenhuma tecnologia aparece repetida", () => {
  const all = stack.flatMap((group) => group.items);
  assert.equal(new Set(all).size, all.length);
});
