import assert from 'node:assert/strict';
import test from 'node:test';
import { createTaskStore } from '../task-store.mjs';

function createMemoryStorage() {
  const values = new Map();
  return {
    getItem(key) {
      return values.get(key) ?? null;
    },
    setItem(key, value) {
      values.set(key, value);
    },
  };
}

test('adds trimmed tasks and reloads them from storage', () => {
  const storage = createMemoryStorage();
  const store = createTaskStore(storage, () => 'task-1');

  assert.deepEqual(store.add('  Write a note  '), {
    id: 'task-1',
    title: 'Write a note',
    completed: false,
  });
  assert.deepEqual(createTaskStore(storage).getAll(), [{
    id: 'task-1',
    title: 'Write a note',
    completed: false,
  }]);
});

test('does not add an empty task', () => {
  const store = createTaskStore(createMemoryStorage(), () => 'unused');

  assert.equal(store.add('   '), null);
  assert.deepEqual(store.getAll(), []);
});

test('toggles completion and removes only the selected task', () => {
  const store = createTaskStore(createMemoryStorage(), (() => {
    let id = 0;
    return () => `task-${++id}`;
  })());
  store.add('First');
  store.add('Second');

  store.toggle('task-1');
  store.remove('task-2');

  assert.deepEqual(store.getAll(), [{ id: 'task-1', title: 'First', completed: true }]);
});

test('clears completed tasks and leaves open tasks intact', () => {
  const store = createTaskStore(createMemoryStorage(), (() => {
    let id = 0;
    return () => `task-${++id}`;
  })());
  store.add('First');
  store.add('Second');
  store.toggle('task-1');

  assert.equal(store.clearCompleted(), 1);
  assert.deepEqual(store.getAll(), [{ id: 'task-2', title: 'Second', completed: false }]);
  assert.equal(store.clearCompleted(), 0);
});
