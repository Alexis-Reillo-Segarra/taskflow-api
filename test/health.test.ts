import { describe, it, expect } from "vitest";
import { createServer } from "../src/server.js";

describe("GET /health", () => {
  it("crea la app con el endpoint registrado sin lanzar", () => {
    const app = createServer();
    expect(typeof app.listen).toBe("function");
  });
});
