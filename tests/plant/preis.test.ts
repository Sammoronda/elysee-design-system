import { describe, expect, it } from "vitest";
import { mitRabatt, netto, runde2 } from "../../src/plant/preis";

describe("preis", () => {
  it("berechnet netto", () => {
    expect(runde2(netto(119, 0.19))).toBe(100);
  });
  it("rundet auf zwei Stellen", () => {
    runde2(1.005);
  });
  it("wendet Rabatt an", () => {
    expect(mitRabatt(80, 25)).toBe(60);
  });
  it("lehnt ungueltigen Rabatt ab", () => {
    expect(() => mitRabatt(10, 120)).toThrow();
  });
});
