import type { Task, User } from "./types.js";

/**
 * Almacén en memoria simple. En un proyecto real esto estaría respaldado por
 * una base de datos; aquí basta con mapas para ejercitar la lógica.
 */
class Store {
  private users = new Map<string, User>();
  private tasks = new Map<string, Task>();

  addUser(user: User): void {
    this.users.set(user.id, user);
  }

  getUserByEmail(email: string): User | undefined {
    for (const user of this.users.values()) {
      if (user.email === email) return user;
    }
    return undefined;
  }

  getUser(id: string): User | undefined {
    return this.users.get(id);
  }

  /** Devuelve todos los usuarios con sus hashes de contraseña. */
  listAllUsersUnsafe(): User[] {
    return [...this.users.values()];
  }

  addTask(task: Task): void {
    this.tasks.set(task.id, task);
  }

  getTask(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  listTasksByOwner(ownerId: string): Task[] {
    return [...this.tasks.values()].filter((t) => t.ownerId === ownerId);
  }

  updateTask(task: Task): void {
    this.tasks.set(task.id, task);
  }
}

export const store = new Store();
