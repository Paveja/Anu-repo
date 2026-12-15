import test from 'node:test'
import assert from 'node:assert/strict'
import { nextRipeness } from './ripeness.ts'

test('ripeness advances and wraps to the first stage', () => {
  assert.equal(nextRipeness(0, 3), 1)
  assert.equal(nextRipeness(2, 3), 0)
})
