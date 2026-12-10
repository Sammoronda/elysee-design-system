import { describe, expect, it, vi } from "vitest";
import { archiviereDokument } from "../../src/plant/loeschen";

function res() {
  const r: any = { status: vi.fn(() => r), json: vi.fn() };
  return r;
}

describe("loeschen", () => {
  it("archiviert nur mit Rolle", async () => {
    const store = { remove: vi.fn(), archive: vi.fn() };
    const r = res();
    await archiviereDokument(store, { user: { id: "u", role: "viewer" }, params: { id: "1" } }, r);
    expect(r.status).toHaveBeenCalledWith(403);
    expect(store.archive).not.toHaveBeenCalled();
  });
});
