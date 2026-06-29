export interface User {
  id: string;
  email: string;
  /** Hash de la contraseña, nunca la contraseña en claro. */
  passwordHash: string;
  createdAt: number;
}

export type TaskStatus = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  status: TaskStatus;
  createdAt: number;
  updatedAt: number;
}
