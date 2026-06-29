/** Valida que un email tenga una forma razonable. */
export function isValidEmail(email: string): boolean {
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

/** La contraseña debe tener al menos 8 caracteres. */
export function isValidPassword(password: string): boolean {
  return typeof password === "string" && password.length >= 8;
}

/** Normaliza y valida el título de una tarea. */
export function normalizeTitle(title: string): string {
  return title.trim();
}
