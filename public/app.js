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
} from './state.js';

const byId = (id) => document.getElementById(id);
const themeSelect = byId('theme');
const time = byId('time');
const heading = byId('timer-heading');
const status = byId('timer-status');
const toggle = byId('toggle');
const modeButtons = document.querySelectorAll('[data-mode]');
const taskList = byId('tasks');
const taskInput = byId('task-input');
const taskError = byId('task-error');
const storageWarning = byId('storage-warning');
const taskKey = 'stillpoint.tasks';
const themeKey = 'stillpoint.theme';

function readStored(key, read, fallback) {
  try {
    return read(localStorage.getItem(key));
  } catch {
    storageWarning.hidden = false;
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    storageWarning.hidden = false;
  }
}

function applyTheme(theme) {
  if (theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
}

themeSelect.value = readStored(themeKey, readTheme, 'system');
applyTheme(themeSelect.value);
themeSelect.addEventListener('change', () => {
  applyTheme(themeSelect.value);
  store(themeKey, themeSelect.value);
});

let timer = newTimer();
let tick;

function updateText(element, value) {
  if (element.textContent !== value) element.textContent = value;
}

function renderTimer() {
  const now = Date.now();
  timer = settleTimer(timer, now);
  const remaining = timeLeft(timer, now);
  const running = timer.endsAt !== null;
  const mode = timer.mode;
  const isFresh = remaining === newTimer(mode).remaining;
  if (!running && tick !== undefined) {
    clearInterval(tick);
    tick = undefined;
  }

  updateText(time, formatTime(remaining));
  updateText(heading, mode === 'focus' ? 'Focus session' : 'Break session');
  updateText(
    toggle,
    running ? 'Pause' : isFresh || !remaining ? `Start ${mode}` : 'Resume',
  );
  updateText(
    status,
    running
      ? mode === 'focus'
        ? 'Focus in progress'
        : 'Break in progress'
      : !remaining
        ? 'Session complete'
        : isFresh
          ? 'Ready when you are'
          : 'Paused',
  );
}

for (const button of modeButtons) {
  button.addEventListener('click', () => {
    if (timer.mode === button.dataset.mode) return;
    timer = newTimer(button.dataset.mode);
    for (const option of modeButtons) {
      option.setAttribute('aria-pressed', String(option === button));
    }
    renderTimer();
  });
}

toggle.addEventListener('click', () => {
  const now = Date.now();
  timer = toggleTimer(settleTimer(timer, now), now);
  if (timer.endsAt !== null && tick === undefined)
    tick = setInterval(renderTimer, 200);
  renderTimer();
});

byId('reset').addEventListener('click', () => {
  timer = newTimer(timer.mode);
  renderTimer();
});

let tasks = readStored(taskKey, readTasks, []);

function updateTasks(next) {
  tasks = next;
  store(taskKey, JSON.stringify(tasks));
}

function renderTasks() {
  byId('empty').hidden = tasks.length !== 0;
  taskList.replaceChildren(
    ...tasks.map((task) => {
      const item = document.createElement('li');
      const label = document.createElement('label');
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.done;
      checkbox.addEventListener('change', () => {
        updateTasks(setTaskDone(tasks, task.id, checkbox.checked));
      });
      const text = document.createElement('span');
      text.textContent = task.text;
      label.append(checkbox, text);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'secondary';
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', `Remove ${task.text}`);
      remove.addEventListener('click', () => {
        const next = item.nextElementSibling || item.previousElementSibling;
        updateTasks(removeTask(tasks, task.id));
        item.remove();
        byId('empty').hidden = tasks.length !== 0;
        (next?.querySelector('button') ?? taskInput).focus();
      });
      item.append(label, remove);
      return item;
    }),
  );
}

byId('task-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const next = addTask(tasks, crypto.randomUUID(), taskInput.value);
  if (next === tasks) {
    taskError.textContent = 'Enter a task before adding it.';
    taskError.hidden = false;
    taskInput.setAttribute('aria-invalid', 'true');
    taskInput.setAttribute('aria-describedby', 'task-error');
  } else {
    updateTasks(next);
    taskInput.value = '';
    renderTasks();
  }
  taskInput.focus();
});

taskInput.addEventListener('input', () => {
  taskError.hidden = true;
  taskInput.removeAttribute('aria-invalid');
  taskInput.removeAttribute('aria-describedby');
});

renderTimer();
renderTasks();
