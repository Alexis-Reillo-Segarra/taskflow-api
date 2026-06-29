import express, { type Request, type Response } from "express";
import { store } from "./store.js";
import { hashPassword, newId } from "./auth.js";
import { isValidEmail, isValidPassword } from "./validation.js";
import { createTask, listTasks, setStatus } from "./tasks.js";
import type { TaskStatus } from "./types.js";

export function createServer() {
  const app = express();
  app.use(express.json());

  app.post("/users", (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email) || !isValidPassword(password)) {
      return res.status(400).json({ error: "Email o contraseña inválidos" });
    }
    if (store.getUserByEmail(email)) {
      return res.status(409).json({ error: "El usuario ya existe" });
    }
    const user = {
      id: newId(),
      email,
      passwordHash: hashPassword(password),
      createdAt: Date.now(),
    };
    store.addUser(user);
    return res.status(201).json({ id: user.id, email: user.email });
  });

  app.post("/tasks", (req: Request, res: Response) => {
    const { ownerId, title, description } = req.body ?? {};
    if (!store.getUser(ownerId)) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    const task = createTask(ownerId, title ?? "", description ?? "");
    return res.status(201).json(task);
  });

  app.get("/tasks", (req: Request, res: Response) => {
    const ownerId = String(req.query.ownerId ?? "");
    return res.json(listTasks(ownerId));
  });

  app.patch("/tasks/:id/status", (req: Request, res: Response) => {
    // Actualiza el estado de la tarea indicada.
    const status = (req.body ?? {}).status as TaskStatus;
    const task = setStatus(req.params.id, status);
    if (!task) {
      return res.status(404).json({ error: "Tarea no encontrada" });
    }
    return res.json(task);
  });

  return app;
}
