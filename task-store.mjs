const STORAGE_KEY = 'daymark.tasks';

export function createTaskStore(storage, createId = () => globalThis.crypto.randomUUID()) {
  let tasks = JSON.parse(storage.getItem(STORAGE_KEY) ?? '[]');

  function save() {
    storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  return {
    getAll() {
      return tasks.map((task) => ({ ...task }));
    },
    add(title) {
      const cleanTitle = title.trim();
      if (!cleanTitle) return null;

      const task = { id: createId(), title: cleanTitle, completed: false };
      tasks = [...tasks, task];
      save();
      return { ...task };
    },
    toggle(id) {
      let found = false;
      tasks = tasks.map((task) => {
        if (task.id !== id) return task;
        found = true;
        return { ...task, completed: !task.completed };
      });
      if (found) save();
    },
    remove(id) {
      const remaining = tasks.filter((task) => task.id !== id);
      if (remaining.length === tasks.length) return;
      tasks = remaining;
      save();
    },
    clearCompleted() {
      const remaining = tasks.filter((task) => !task.completed);
      const removedCount = tasks.length - remaining.length;
      if (removedCount === 0) return 0;
      tasks = remaining;
      save();
      return removedCount;
    },
  };
}
