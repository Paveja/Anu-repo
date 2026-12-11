import test from "node:test";
import assert from "node:assert/strict";
import { filterProducts } from "../catalog.js";

const products = [
  { name: "Fieldnote Air", description: "Light everyday workhorse", specs: ["13 inch"], category: "work" },
  { name: "Daybreak Pro", description: "Creative power", specs: ["14 inch"], category: "creative" },
  { name: "Afterhours X", description: "Gaming laptop", specs: ["16 inch"], category: "gaming" },
];

test("filters by category and keeps all products by default", () => {
  assert.equal(filterProducts(products).length, 3);
  assert.deepEqual(filterProducts(products, { category: "work" }).map(({ name }) => name), ["Fieldnote Air"]);
});

test("search is case-insensitive, trimmed, and searches specs", () => {
  assert.deepEqual(filterProducts(products, { query: "  FIELDNOTE " }).map(({ name }) => name), ["Fieldnote Air"]);
  assert.deepEqual(filterProducts(products, { query: "16 INCH" }).map(({ name }) => name), ["Afterhours X"]);
});

test("category and search filters combine and no matches return an empty list", () => {
  assert.deepEqual(filterProducts(products, { category: "creative", query: "gaming" }), []);
  assert.deepEqual(filterProducts(products, { category: "missing" }), []);
});
