const durations = { focus: 25 * 60_000, break: 5 * 60_000 };

export function newTimer(mode = 'focus') {
  return { mode, remaining: durations[mode], endsAt: null };
}

export function timeLeft(timer, now) {
  return timer.endsAt === null
    ? timer.remaining
    : Math.max(0, timer.endsAt - now);
}

export function toggleTimer(timer, now) {
  if (timer.endsAt !== null) {
    return { ...timer, remaining: timeLeft(timer, now), endsAt: null };
  }
  const remaining = timer.remaining || durations[timer.mode];
  return { ...timer, remaining, endsAt: now + remaining };
}

export function settleTimer(timer, now) {
  return timer.endsAt !== null && timeLeft(timer, now) === 0
    ? { ...timer, remaining: 0, endsAt: null }
    : timer;
}

export function formatTime(milliseconds) {
  const seconds = Math.ceil(milliseconds / 1000);
  return [Math.floor(seconds / 60), seconds % 60]
    .map((part) => String(part).padStart(2, '0'))
    .join(':');
}

export function addTask(tasks, id, title) {
  const text = title.trim();
  return text ? [...tasks, { id, text, done: false }] : tasks;
}

export function setTaskDone(tasks, id, done) {
  return tasks.map((task) => (task.id === id ? { ...task, done } : task));
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

export function readTasks(value) {
  const tasks = JSON.parse(value ?? '[]');
  if (!Array.isArray(tasks)) return [];
  return tasks.filter(
    (task) =>
      typeof task?.id === 'string' &&
      typeof task.text === 'string' &&
      typeof task.done === 'boolean',
  );
}

export function readTheme(value) {
  return value === 'light' || value === 'dark' ? value : 'system';
}
