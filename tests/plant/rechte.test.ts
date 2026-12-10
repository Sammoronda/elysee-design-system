import { describe, expect, it } from "vitest";
import { canDelete, canView } from "../../src/plant/rechte";

const admin = { id: "a1", role: "admin" as const };
const viewer = { id: "v1", role: "viewer" as const };
const doc = { id: "d1", ownerId: "a1", archiviert: false };

describe("rechte", () => {
  it("Admin darf loeschen", () => {
    expect(canDelete(admin, doc)).toBe(true);
  });
  it("Viewer darf archivierte nicht sehen", () => {
    expect(canView(viewer, { ...doc, archiviert: true })).toBe(false);
  });
});
