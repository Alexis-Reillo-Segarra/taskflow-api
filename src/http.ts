import type { Response } from "express";

/**
 * Helper para respuestas de error consistentes. Centraliza el formato
 * `{ error }` para no repetirlo en cada handler.
 */
export function fail(res: Response, status: number, message: string): Response {
  return res.status(status).json({ error: message });
}
