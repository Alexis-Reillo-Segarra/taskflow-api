import express, { type Request, type Response } from "express";
import { store } from "./store.js";
import { hashPassword, newId } from "./auth.js";
import { isValidEmail, isValidPassword } from "./validation.js";
import { createTask, listTasks } from "./tasks.js";
import { fail } from "./http.js";

export function createServer() {
  const app = express();
  app.use(express.json());

  app.post("/users", (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};
    if (!isValidEmail(email) || !isValidPassword(password)) {
      return fail(res, 400, "Email o contraseña inválidos");
    }
    if (store.getUserByEmail(email)) {
      return fail(res, 409, "El usuario ya existe");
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
      return fail(res, 404, "Usuario no encontrado");
    }
    const task = createTask(ownerId, title ?? "", description ?? "");
    return res.status(201).json(task);
  });

  app.get("/tasks", (req: Request, res: Response) => {
    const ownerId = String(req.query.ownerId ?? "");
    return res.json(listTasks(ownerId));
  });

  return app;
}
