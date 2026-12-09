import assert from "node:assert/strict";
import test from "node:test";
import { add } from "../src/addition.mjs";

test("adds positive numbers", () => {
  assert.equal(add(12, 8), 20);
});

test("adds decimal and negative numbers", () => {
  assert.equal(add(2.25, -0.5), 1.75);
});
