const STORAGE_KEY = 'daymark.theme';

export function createThemeController(root, button, storage) {
  let isDark = storage.getItem(STORAGE_KEY) === 'dark';

  function render() {
    root.dataset.theme = isDark ? 'dark' : 'light';
    button.setAttribute('aria-pressed', String(isDark));
    button.textContent = isDark ? 'Light theme' : 'Dark theme';
  }

  render();
  return {
    toggle() {
      isDark = !isDark;
      storage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
      render();
    },
  };
}
