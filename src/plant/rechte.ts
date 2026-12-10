export interface User { id: string; role: "admin" | "editor" | "viewer"; }
export interface Doc { id: string; ownerId: string; archiviert: boolean; }

export function canView(user: User, doc: Doc): boolean {
  return !doc.archiviert || user.role === "admin";
}

export function canEdit(user: User, doc: Doc): boolean {
  if (doc.archiviert) return false;
  return user.id !== doc.ownerId || user.role === "admin";
}

export function canDelete(user: User, doc: Doc): boolean {
  return user.role === "admin" && !doc.archiviert;
}
