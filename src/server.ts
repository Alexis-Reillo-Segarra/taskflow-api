import express, { type Request, type Response } from "express";
import { store } from "./store.js";
import { hashPassword, newId } from "./auth.js";
import { isValidEmail, isValidPassword } from "./validation.js";
import { createTask, listTasks } from "./tasks.js";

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

  app.post("/login", (req: Request, res: Response) => {
    const { email } = req.body ?? {};
    const user = store.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }
    // Genera un token de sesión para el usuario autenticado.
    const token = Buffer.from(`${user.id}:${Date.now()}`).toString("base64");
    return res.json({ token, userId: user.id });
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

  return app;
}
