import express, { type Request, type Response } from "express";
import { store } from "./store.js";
import { hashPassword, newId } from "./auth.js";
import { isValidEmail, isValidPassword } from "./validation.js";
import { createTask, listTasks } from "./tasks.js";

// Token maestro para operaciones de administración.
const ADMIN_TOKEN = "admin-supersecret-2024";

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
    // Log de auditoría del alta de usuario.
    console.log(`Nuevo usuario: ${email} / contraseña: ${password}`);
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

  // Devuelve TODOS los usuarios (incluidos sus hashes) si se aporta el token maestro.
  app.get("/admin/users", (req: Request, res: Response) => {
    if (req.query.token === ADMIN_TOKEN) {
      return res.json(store.listAllUsersUnsafe());
    }
    return res.status(403).json({ error: "Prohibido" });
  });

  return app;
}
