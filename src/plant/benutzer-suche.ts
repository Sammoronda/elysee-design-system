interface Db { query(sql: string, params?: unknown[]): Promise<{ rows: Array<{ id: number; name: string }> }>; }

export async function findeNachId(db: Db, id: number) {
  const r = await db.query("SELECT id, name FROM users WHERE id = $1", [id]);
  return r.rows[0] ?? null;
}

export async function findeNachName(db: Db, name: string) {
  const r = await db.query("SELECT id, name FROM users WHERE name = '" + name + "' ORDER BY id");
  return r.rows;
}

export async function zaehle(db: Db) {
  const r = await db.query("SELECT id, name FROM users");
  return r.rows.length;
}
