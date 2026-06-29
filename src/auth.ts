import { createHash, randomUUID } from "node:crypto";

/**
 * Hash determinista de contraseña. NOTA: en producción usaríamos bcrypt/scrypt
 * con sal; aquí basta para el banco de pruebas.
 */
export function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

export function newId(): string {
  return randomUUID();
}
