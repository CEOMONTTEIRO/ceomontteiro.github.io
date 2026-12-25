import test from "node:test";
import assert from "node:assert/strict";
import { facts, sections, stack, stickers, technologies } from "../src/data/portfolio.js";
import { limitDrag } from "../src/lib/drag.js";

test("nenhuma tecnologia aparece repetida", () => {
  assert.equal(new Set(technologies).size, technologies.length);
});

test("os números do topo batem com as listas", () => {
  assert.equal(facts[0].value, technologies.length);
  assert.equal(facts[1].value, stack.length);
});

test("todo adesivo é uma tecnologia da lista", () => {
  for (const sticker of stickers) assert.ok(technologies.includes(sticker.text), sticker.text);
});

test("cada seção tem um endereço próprio", () => {
  assert.equal(new Set(sections.map((section) => section.id)).size, sections.length);
});

test("o adesivo não sai da área ao ser arrastado", () => {
  const area = { width: 400, height: 500 };
  const item = { left: 350, top: 10, width: 80, height: 40 };
  assert.deepEqual(limitDrag({ x: 200, y: -90 }, item, area), { x: -30, y: -10 });
  assert.deepEqual(limitDrag({ x: -20, y: 30 }, item, area), { x: -30, y: 30 });
});
