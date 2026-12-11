import assert from 'node:assert/strict';
import test from 'node:test';
import { createThemeController } from '../theme.mjs';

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

function createControls() {
  const attributes = new Map();
  return {
    root: { dataset: {} },
    button: {
      textContent: '',
      setAttribute(name, value) {
        attributes.set(name, value);
      },
      getAttribute(name) {
        return attributes.get(name);
      },
    },
  };
}

test('starts in light mode when there is no saved preference', () => {
  const storage = createMemoryStorage();
  const { root, button } = createControls();

  createThemeController(root, button, storage);

  assert.equal(root.dataset.theme, 'light');
  assert.equal(button.textContent, 'Dark theme');
  assert.equal(button.getAttribute('aria-pressed'), 'false');
});

test('toggles and persists the selected theme', () => {
  const storage = createMemoryStorage();
  const { root, button } = createControls();
  const theme = createThemeController(root, button, storage);

  theme.toggle();

  assert.equal(root.dataset.theme, 'dark');
  assert.equal(button.textContent, 'Light theme');
  assert.equal(button.getAttribute('aria-pressed'), 'true');

  const reloaded = createControls();
  createThemeController(reloaded.root, reloaded.button, storage);
  assert.equal(reloaded.root.dataset.theme, 'dark');
  assert.equal(reloaded.button.textContent, 'Light theme');
});
