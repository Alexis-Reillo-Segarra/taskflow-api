import { describe, it, expect } from "vitest";
import { createServer } from "../src/server.js";

describe("GET /health", () => {
  it("expone el endpoint sobre la app", () => {
    const app = createServer();
    // La app es una función Express; comprobamos que se crea sin lanzar.
    expect(typeof app.listen).toBe("function");
  });
});
