import { createTaskStore } from './task-store.mjs';
import { createThemeController } from './theme.mjs';

const store = createTaskStore(window.localStorage);
const themeToggle = document.querySelector('#theme-toggle');
const theme = createThemeController(document.documentElement, themeToggle, window.localStorage);
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-input');
const list = document.querySelector('#task-list');
const summary = document.querySelector('#task-summary');
const statusMessage = document.querySelector('#status-message');
const clearButton = document.querySelector('#clear-completed');
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const counts = {
  all: document.querySelector('#all-count'),
  open: document.querySelector('#open-count'),
  done: document.querySelector('#done-count'),
};
let activeFilter = 'all';

document.querySelector('#today-date').textContent = new Intl.DateTimeFormat(undefined, {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
}).format(new Date());

themeToggle.addEventListener('click', theme.toggle);

function createEmptyState(filter) {
  const messages = {
    all: ['A fresh page', 'Add one small thing you would like to move forward today.'],
    open: ['All caught up', 'There is nothing left on your to-do list. Take a breath.'],
    done: ['Your first win is waiting', 'Completed tasks will gather here as you go.'],
  };
  const [title, copy] = messages[filter];
  const item = document.createElement('li');
  item.className = 'empty-state';

  const mark = document.createElement('span');
  mark.className = 'empty-mark';
  mark.setAttribute('aria-hidden', 'true');
  mark.textContent = '✳';
  item.append(mark);

  const heading = document.createElement('p');
  heading.className = 'empty-title';
  heading.textContent = title;
  item.append(heading);

  const description = document.createElement('p');
  description.className = 'empty-copy';
  description.textContent = copy;
  item.append(description);
  return item;
}

function createTaskRow(task) {
  const item = document.createElement('li');
  item.className = `task-item${task.completed ? ' is-done' : ''}`;

  const label = document.createElement('label');
  label.className = 'task-label';

  const checkbox = document.createElement('input');
  checkbox.className = 'task-checkbox';
  checkbox.type = 'checkbox';
  checkbox.checked = task.completed;
  checkbox.id = `task-${task.id}`;
  checkbox.dataset.taskId = task.id;
  label.append(checkbox);

  const text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.title;
  label.append(text);
  item.append(label);

  const removeButton = document.createElement('button');
  removeButton.className = 'remove-button';
  removeButton.type = 'button';
  removeButton.dataset.removeId = task.id;
  removeButton.setAttribute('aria-label', `Remove task: ${task.title}`);
  removeButton.textContent = '×';
  item.append(removeButton);
  return item;
}

function render() {
  const tasks = store.getAll();
  const openTasks = tasks.filter((task) => !task.completed);
  const doneTasks = tasks.filter((task) => task.completed);
  const visibleTasks = tasks.filter((task) => {
    if (activeFilter === 'open') return !task.completed;
    if (activeFilter === 'done') return task.completed;
    return true;
  });

  counts.all.textContent = tasks.length;
  counts.open.textContent = openTasks.length;
  counts.done.textContent = doneTasks.length;
  summary.textContent = openTasks.length === 1 ? 'One thing at a time.' : `${openTasks.length} things left, at your pace.`;
  clearButton.hidden = doneTasks.length === 0;
  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === activeFilter;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  list.replaceChildren(...(visibleTasks.length
    ? visibleTasks.map(createTaskRow)
    : [createEmptyState(activeFilter)]));
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const task = store.add(input.value);
  if (!task) {
    statusMessage.textContent = 'Enter a task before adding it.';
    input.focus();
    return;
  }

  input.value = '';
  activeFilter = 'all';
  render();
  statusMessage.textContent = `Added ${task.title}.`;
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    render();
  });
});

list.addEventListener('change', (event) => {
  const checkbox = event.target.closest('[data-task-id]');
  if (!checkbox) return;
  const task = store.getAll().find((item) => item.id === checkbox.dataset.taskId);
  store.toggle(checkbox.dataset.taskId);
  render();
  document.querySelector(`#task-${CSS.escape(checkbox.dataset.taskId)}`)?.focus();
  if (task) statusMessage.textContent = `${task.title} ${task.completed ? 'marked to do' : 'completed'}.`;
});

list.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove-id]');
  if (!button) return;
  const task = store.getAll().find((item) => item.id === button.dataset.removeId);
  store.remove(button.dataset.removeId);
  render();
  input.focus();
  if (task) statusMessage.textContent = `Removed ${task.title}.`;
});

clearButton.addEventListener('click', () => {
  const removedCount = store.clearCompleted();
  render();
  input.focus();
  statusMessage.textContent = `Cleared ${removedCount} completed ${removedCount === 1 ? 'task' : 'tasks'}.`;
});

render();
