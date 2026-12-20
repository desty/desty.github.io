export type Task = { id: string; title: string; done: boolean; createdAt: string };

const tasks: Task[] = [];

export function listTasks(): Task[] {
  return tasks;
}

export function addTask(title: string): Task {
  const task = { id: crypto.randomUUID(), title, done: false, createdAt: new Date().toISOString() };
  tasks.push(task);
  return task;
}

export function toggleTask(id: string): void {
  const t = tasks.find((x) => x.id === id);
  if (t) t.done = !t.done;
}
