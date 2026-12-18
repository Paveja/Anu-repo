import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addTask,
  formatTime,
  newTimer,
  readTasks,
  readTheme,
  removeTask,
  setTaskDone,
  settleTimer,
  timeLeft,
  toggleTimer,
} from '../public/state.js';

test('the countdown uses elapsed time and stops at zero', () => {
  const timer = toggleTimer(newTimer(), 1000);
  assert.equal(formatTime(timeLeft(timer, 61_001)), '24:00');
  const complete = settleTimer(timer, 2_000_000);
  assert.equal(complete.endsAt, null);
  assert.equal(formatTime(timeLeft(complete, 3_000_000)), '00:00');
});

test('pause freezes time and resume uses the remaining duration', () => {
  const started = toggleTimer(newTimer(), 1000);
  const paused = toggleTimer(started, 61_000);
  assert.equal(timeLeft(paused, 120_000), 24 * 60_000);
  const resumed = toggleTimer(paused, 120_000);
  assert.equal(timeLeft(resumed, 121_000), 24 * 60_000 - 1000);
});

test('modes can be switched or reset without keeping the prior countdown', () => {
  const active = toggleTimer(newTimer(), 1000);
  assert.equal(timeLeft(newTimer(active.mode), 25_000), 25 * 60_000);
  const rest = newTimer('break');
  assert.equal(rest.endsAt, null);
  assert.equal(formatTime(timeLeft(rest, 25_000)), '05:00');
});

test('tasks can be added, restored, completed, reopened, and removed', () => {
  const empty = readTasks(null);
  assert.equal(addTask(empty, 'x', '  '), empty);
  const added = addTask(empty, '1', '  Read notes  ');
  assert.deepEqual(added, [{ id: '1', text: 'Read notes', done: false }]);
  const done = setTaskDone(added, '1', true);
  assert.deepEqual(readTasks(JSON.stringify(done)), done);
  assert.deepEqual(setTaskDone(done, '1', false), added);
  assert.deepEqual(removeTask(done, '1'), []);
});

test('theme preferences round-trip and default to System', () => {
  assert.equal(readTheme(null), 'system');
  assert.equal(readTheme('unknown'), 'system');
  for (const theme of ['system', 'light', 'dark']) {
    const storage = new Map([['theme', theme]]);
    assert.equal(readTheme(storage.get('theme')), theme);
  }
});
