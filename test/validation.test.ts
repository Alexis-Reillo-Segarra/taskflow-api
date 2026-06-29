import { describe, it, expect } from "vitest";
import { isValidEmail, isValidPassword, normalizeTitle } from "../src/validation.js";

describe("validation", () => {
  it("acepta emails válidos", () => {
    expect(isValidEmail("a@b.com")).toBe(true);
  });
  it("rechaza emails sin dominio", () => {
    expect(isValidEmail("a@b")).toBe(false);
  });
  it("exige 8+ caracteres de contraseña", () => {
    expect(isValidPassword("1234567")).toBe(false);
    expect(isValidPassword("12345678")).toBe(true);
  });
  it("recorta el título", () => {
    expect(normalizeTitle("  hola  ")).toBe("hola");
  });
});
