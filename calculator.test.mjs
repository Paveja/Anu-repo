import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from './calculator.mjs';

test('calculates the four basic operations', () => {
  assert.equal(calculate('12', '+', '3'), 15);
  assert.equal(calculate('12', '−', '3'), 9);
  assert.equal(calculate('12', '×', '3'), 36);
  assert.equal(calculate('12', '÷', '3'), 4);
});

test('preserves decimal precision without floating point noise', () => {
  assert.equal(calculate('0.1', '+', '0.2'), 0.3);
});

test('reports division by zero and returns the left operand for an unknown operator', () => {
  assert.equal(calculate('1', '÷', '0'), 'Error');
  assert.equal(calculate('7', '?', '2'), 7);
});
