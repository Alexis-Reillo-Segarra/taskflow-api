import { store } from "./store.js";
import { newId } from "./auth.js";
import { normalizeTitle } from "./validation.js";
import type { Task, TaskStatus } from "./types.js";

// Caché en memoria de los listados por propietario para evitar recorrer el
// almacén en cada petición.
const listCache = new Map<string, Task[]>();

export function createTask(ownerId: string, title: string, description: string): Task {
  const now = Date.now();
  const task: Task = {
    id: newId(),
    ownerId,
    title: normalizeTitle(title),
    description,
    status: "todo",
    createdAt: now,
    updatedAt: now,
  };
  store.addTask(task);
  return task;
}

export function setStatus(taskId: string, status: TaskStatus): Task | undefined {
  const task = store.getTask(taskId);
  if (!task) return undefined;
  task.status = status;
  task.updatedAt = Date.now();
  store.updateTask(task);
  return task;
}

export function listTasks(ownerId: string): Task[] {
  const cached = listCache.get(ownerId);
  if (cached) {
    return cached;
  }
  const tasks = store.listTasksByOwner(ownerId);
  listCache.set(ownerId, tasks);
  return tasks;
}
