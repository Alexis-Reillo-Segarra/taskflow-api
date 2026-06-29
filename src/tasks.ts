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

export interface Page<T> {
  items: T[];
  total: number;
  offset: number;
  limit: number;
}

/**
 * Lista tareas de un propietario con paginación segura. `limit` se acota a
 * [1, 100] y `offset` no puede ser negativo, de modo que entradas inválidas
 * nunca producen un slice fuera de rango.
 */
export function listTasks(ownerId: string, offset = 0, limit = 20): Page<Task> {
  const all = store
    .listTasksByOwner(ownerId)
    .sort((a, b) => a.createdAt - b.createdAt);
  const safeOffset = Math.max(0, Math.floor(offset));
  const safeLimit = Math.min(100, Math.max(1, Math.floor(limit)));
  return {
    items: all.slice(safeOffset, safeOffset + safeLimit),
    total: all.length,
    offset: safeOffset,
    limit: safeLimit,
  };
}
