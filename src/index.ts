import { createServer } from "./server.js";

const PORT = Number(process.env.PORT ?? 3000);

createServer().listen(PORT, () => {
  console.log(`taskflow-api escuchando en http://localhost:${PORT}`);
});
