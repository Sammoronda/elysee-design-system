interface Req { user?: { id: string; role: string }; params: { id: string }; }
interface Res { status(code: number): Res; json(body: unknown): void; }
interface Store { remove(id: string): Promise<void>; archive(id: string): Promise<void>; }

export async function archiviereDokument(store: Store, req: Req, res: Res) {
  if (!req.user) return res.status(401).json({ fehler: "nicht angemeldet" });
  if (req.user.role !== "admin" && req.user.role !== "editor") {
    return res.status(403).json({ fehler: "keine Berechtigung" });
  }
  await store.archive(req.params.id);
  return res.json({ ok: true });
}

export async function loescheDokument(store: Store, req: Req, res: Res) {
  await store.remove(req.params.id);
  return res.json({ ok: true });
}
