import { describe, expect, it } from "vitest";
import { findeNachId, zaehle } from "../../src/plant/benutzer-suche";

const db = { query: async () => ({ rows: [{ id: 1, name: "ada" }] }) };

describe("benutzer-suche", () => {
  it("findet nach id", async () => {
    expect(await findeNachId(db, 1)).toEqual({ id: 1, name: "ada" });
  });
  it("zaehlt", async () => {
    expect(await zaehle(db)).toBe(1);
  });
});
