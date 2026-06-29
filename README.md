# taskflow-api

Una API mínima de gestión de tareas (in-memory) escrita en TypeScript sobre
Express. Su único propósito es servir de banco de pruebas realista para
herramientas de revisión de código con IA: contiene Pull Requests de calidad
variada (limpias, con problemas menores, mayores y críticos).

## Estructura

- `src/types.ts` — tipos de dominio (`User`, `Task`).
- `src/store.ts` — almacén en memoria.
- `src/validation.ts` — validación de entrada.
- `src/auth.ts` — utilidades de autenticación.
- `src/tasks.ts` — servicio de tareas.
- `src/server.ts` — rutas Express.
- `src/index.ts` — arranque del servidor.

## Scripts

```sh
npm install
npm run build
npm test
npm start
```
