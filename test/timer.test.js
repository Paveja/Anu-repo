import assert from "node:assert/strict";
import test from "node:test";
import { formatTime, getRemainingSeconds, MODES } from "../timer.js";

test("session modes use the expected durations", () => {
  assert.equal(MODES.focus.durationSeconds, 1500);
  assert.equal(MODES.short.durationSeconds, 300);
  assert.equal(MODES.long.durationSeconds, 900);
});

test("formatTime displays padded minutes and seconds", () => {
  assert.equal(formatTime(0), "00:00");
  assert.equal(formatTime(5), "00:05");
  assert.equal(formatTime(60), "01:00");
  assert.equal(formatTime(1500), "25:00");
});

test("getRemainingSeconds accounts for elapsed time and rounds up", () => {
  assert.equal(getRemainingSeconds(60, 1000, 1000), 60);
  assert.equal(getRemainingSeconds(60, 1000, 1501), 60);
  assert.equal(getRemainingSeconds(60, 1000, 2001), 59);
  assert.equal(getRemainingSeconds(60, 1000, 61000), 0);
});

test("getRemainingSeconds preserves paused time and never goes below zero", () => {
  assert.equal(getRemainingSeconds(12.4, null, 5000), 13);
  assert.equal(getRemainingSeconds(-2, null, 5000), 0);
  assert.equal(getRemainingSeconds(10, 5000, 20000), 0);
});
