import { store } from "./store.js";
import { newId } from "./auth.js";
import { normalizeTitle } from "./validation.js";
import type { Task, TaskStatus } from "./types.js";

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
  return store.listTasksByOwner(ownerId);
}
