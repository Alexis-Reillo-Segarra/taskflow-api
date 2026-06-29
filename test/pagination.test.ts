import { describe, it, expect, beforeEach } from "vitest";
import { createTask, listTasks } from "../src/tasks.js";

describe("listTasks paginación", () => {
  const owner = "owner-pag";
  beforeEach(() => {
    for (let i = 0; i < 5; i++) createTask(owner, `t${i}`, "");
  });

  it("acota el limit a un rango seguro", () => {
    const page = listTasks(owner, 0, 1000);
    expect(page.limit).toBe(100);
    expect(page.offset).toBe(0);
  });

  it("nunca usa offset negativo", () => {
    const page = listTasks(owner, -10, 2);
    expect(page.offset).toBe(0);
    expect(page.items.length).toBeLessThanOrEqual(2);
  });
});
