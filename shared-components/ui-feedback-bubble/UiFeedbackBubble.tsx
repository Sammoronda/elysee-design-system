"use client";

/**
 * UiFeedbackBubble — geteilte Feedback-Bubble fuer alle vier Elysee-Produkte
 * (ELY-11647, Sam-Entscheid 16.09.2026).
 *
 * Herkunft: Kopie der CRM-eigenen `UiFeedbackOverlay.tsx` (ELY-11491), auf
 * NUR die Tokens gekuerzt, die in ALLEN VIER `globals.css` unter demselben
 * Namen existieren (`--background --card --border --primary
 * --primary-foreground --accent --accent-foreground --muted-foreground`,
 * gemessen 16.09.2026 gegen elysee-crm/elysee-vdr/elysee-investor-portal/
 * elysee-dd-portal) — NICHT das CRM-eigene Zusatzlayer
 * `--color-surface`/`--color-gold-fg`/... aus `frontend/lib/tokens.css`,
 * das nur im CRM existiert. Position folgt derselben Regel wie ELY-11646
 * (`--e-bottom-nav-h`/`--e-chat-sidebar-w`-Aussparungen statt fest
 * `bottom-4 right-4`) — ein Produkt ohne eine der beiden Nachbarkomponenten
 * liefert die Voreinstellung 0px, die Bubble faellt auf 16px Standardabstand
 * zurueck.
 *
 * Jedes Produkt bindet diese Datei durch DIREKTES KOPIEREN ein (siehe
 * README.md in diesem Verzeichnis fuer die Begruendung: kein npm-Paket,
 * kein Git-Submodul — dieser Stack hat weder das eine noch das andere in
 * einem der vier Frontends im Einsatz). Die einzige Produkt-spezifische
 * Eingabe ist die `product`-Prop (`"vdr" | "portal" | "dd" | "cos"`), die
 * unveraendert an den eigenen Backend-Proxy weitergereicht wird — DIESE
 * Komponente ruft NIEMALS die CRM direkt auf (kein Secret im Browser,
 * Sam-Entscheid #4): sie postet an einen lokalen, produkteigenen Pfad, den
 * jedes Produkt selbst implementiert (Vorschlag: `POST /api/ui-feedback`
 * im eigenen Next.js-Backend-Proxy oder direkt im eigenen FastAPI-Backend,
 * das seinerseits `POST {CRM_BASE}/api/v1/webhooks/ui-feedback` mit einem
 * server-seitig gehaltenen `X-Webhook-Secret` aufruft — siehe
 * `elysee-crm/backend/app/api/v1/ui_feedback_webhook.py` fuer den
 * Empfaenger-Vertrag).
 */

import * as React from "react";
import { MessageSquarePlus, X } from "lucide-react";

const DISABLED_KEY = "ui-feedback-bubble-disabled";
const MESSAGE_MAX_LEN = 4096;

export type UiFeedbackProduct = "vdr" | "portal" | "dd" | "cos";

export interface UiFeedbackBubbleProps {
  /** Welches Produkt diese Instanz betreibt — geht 1:1 in den Request an den eigenen Backend-Proxy. */
  product: UiFeedbackProduct;
  /**
   * Aktueller In-App-Pfad OHNE Produkt-Praefix (z.B. "/admin", nicht
   * "vdr:/admin") — der CRM-Webhook haengt den Praefix selbst an
   * (siehe ui_feedback_webhook.py-Docstring). Produktweg: `usePathname()`.
   */
  pathname: string;
  /**
   * POST hierhin, Body `{product, page_path, element_path, viewport,
   * message}` — der eigene Backend-Proxy dieses Produkts, NICHT die CRM
   * direkt. Default `/api/ui-feedback` (jedes Produkt kann einen eigenen
   * Next.js-Route-Handler unter diesem Pfad anlegen, der serverseitig an
   * die CRM weiterreicht).
   */
  submitUrl?: string;
}

function loadDisabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const stored = localStorage.getItem(DISABLED_KEY);
    // Kein gespeicherter Wert -> Voreinstellung AUS (true): die Bubble
    // draengt sich niemandem auf, der sie nicht kennt.
    if (stored === null) return true;
    return stored === "true";
  } catch {
    return true;
  }
}

function saveDisabled(value: boolean): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(DISABLED_KEY, String(value));
  } catch {
    // Quota/Privacy-Mode — kein Absturz, der Umschalter wirkt nur fuer
    // die laufende Sitzung nicht ueber einen Reload hinaus.
  }
}

/** Baut einen stabilen, menschenlesbaren CSS-Selektorpfad zu `el`. */
function buildElementPath(el: Element): string {
  const parts: string[] = [];
  let node: Element | null = el;
  let depth = 0;
  while (node && node.nodeType === Node.ELEMENT_NODE && depth < 10) {
    let piece = node.tagName.toLowerCase();
    if (node.id) {
      piece += `#${node.id}`;
      parts.unshift(piece);
      break;
    }
    const cls = (node.getAttribute("class") || "")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .join(".");
    if (cls) piece += `.${cls}`;
    const parent = node.parentElement;
    if (parent) {
      const siblings = Array.from(parent.children).filter(
        (c) => c.tagName === node!.tagName,
      );
      if (siblings.length > 1) {
        piece += `:nth-of-type(${siblings.indexOf(node) + 1})`;
      }
    }
    parts.unshift(piece);
    node = node.parentElement;
    depth += 1;
  }
  return parts.join(" > ");
}

type Mode = "idle" | "picking" | "composing";

export function UiFeedbackBubble({
  product,
  pathname,
  submitUrl = "/api/ui-feedback",
}: UiFeedbackBubbleProps) {
  const [disabled, setDisabled] = React.useState(true);
  const [mounted, setMounted] = React.useState(false);
  const [mode, setMode] = React.useState<Mode>("idle");
  const [target, setTarget] = React.useState<Element | null>(null);
  const [message, setMessage] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [done, setDone] = React.useState(false);
  const previousOutline = React.useRef<string>("");
  const hoveredEl = React.useRef<Element | null>(null);

  React.useEffect(() => {
    setDisabled(loadDisabled());
    setMounted(true);
  }, []);

  const resetPicker = React.useCallback(() => {
    if (hoveredEl.current) {
      (hoveredEl.current as HTMLElement).style.outline = previousOutline.current;
      hoveredEl.current = null;
    }
    setMode("idle");
    setTarget(null);
    setMessage("");
    setError(null);
  }, []);

  React.useEffect(() => {
    if (mode !== "picking") return;

    function onMouseOver(e: MouseEvent) {
      const el = e.target as Element | null;
      if (!el || el === hoveredEl.current) return;
      if (hoveredEl.current) {
        (hoveredEl.current as HTMLElement).style.outline = previousOutline.current;
      }
      hoveredEl.current = el;
      previousOutline.current = (el as HTMLElement).style.outline;
      (el as HTMLElement).style.outline = "2px solid var(--accent)";
    }

    function onClick(e: MouseEvent) {
      const el = e.target as Element | null;
      if (el && el.closest("[data-ui-feedback-chrome]")) return;
      e.preventDefault();
      e.stopPropagation();
      if (el) {
        setTarget(el);
        setMode("composing");
      }
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") resetPicker();
    }

    document.addEventListener("mouseover", onMouseOver, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKeyDown, true);
    return () => {
      document.removeEventListener("mouseover", onMouseOver, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKeyDown, true);
      if (hoveredEl.current) {
        (hoveredEl.current as HTMLElement).style.outline = previousOutline.current;
        hoveredEl.current = null;
      }
    };
  }, [mode, resetPicker]);

  async function handleSubmit() {
    if (!target || message.trim().length === 0) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(submitUrl, {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          product,
          page_path: pathname || "/",
          element_path: buildElementPath(target),
          viewport: `${window.innerWidth}x${window.innerHeight}`,
          message: message.trim().slice(0, MESSAGE_MAX_LEN),
        }),
      });
      if (!res.ok) throw new Error(`submit failed: ${res.status}`);
      setDone(true);
      window.setTimeout(() => {
        setDone(false);
        resetPicker();
      }, 2000);
    } catch {
      setError("Absenden fehlgeschlagen. Bitte erneut versuchen.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!mounted) return null;

  if (disabled) {
    return (
      <button
        type="button"
        onClick={() => {
          setDisabled(false);
          saveDisabled(false);
        }}
        className="fixed e-feedback-bubble-pos z-40 flex h-11 w-11 items-center justify-center rounded-full shadow-lg"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
          color: "var(--muted-foreground)",
        }}
        aria-label="UI-Feedback-Overlay einschalten"
        data-testid="ui-feedback-toggle-on"
      >
        <MessageSquarePlus style={{ width: "18px", height: "18px" }} />
      </button>
    );
  }

  return (
    <>
      {mode === "idle" && (
        <div className="fixed e-feedback-bubble-pos z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMode("picking")}
            className="flex h-11 items-center gap-2 rounded-full px-4 shadow-lg"
            style={{
              background: "var(--primary)",
              color: "var(--primary-foreground)",
              fontWeight: 700,
              fontSize: "13px",
            }}
            aria-label="Element fuer Feedback auswaehlen"
            data-testid="ui-feedback-activate"
          >
            <MessageSquarePlus style={{ width: "18px", height: "18px" }} />
            Feedback
          </button>
          <button
            type="button"
            onClick={() => {
              setDisabled(true);
              saveDisabled(true);
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full shadow-lg"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--muted-foreground)",
            }}
            aria-label="UI-Feedback-Overlay ausschalten"
            data-testid="ui-feedback-toggle-off"
          >
            <X style={{ width: "16px", height: "16px" }} />
          </button>
        </div>
      )}

      {mode === "picking" && (
        <div
          className="fixed e-feedback-bubble-pos z-40 rounded-md px-4 py-3 shadow-lg"
          style={{
            background: "var(--card)",
            border: "1px solid var(--accent)",
            color: "var(--card-foreground)",
            fontSize: "13px",
            maxWidth: "280px",
          }}
          data-testid="ui-feedback-picking-hint"
          data-ui-feedback-chrome=""
        >
          <p style={{ marginBottom: "8px" }}>
            Auf ein Element klicken, um Feedback dazu zu schreiben.
          </p>
          <button
            type="button"
            onClick={resetPicker}
            style={{
              minHeight: "44px",
              width: "100%",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              background: "transparent",
              color: "var(--card-foreground)",
            }}
            data-testid="ui-feedback-cancel-picking"
          >
            Abbrechen (Esc)
          </button>
        </div>
      )}

      {mode === "composing" && target && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
          style={{ background: "rgba(0,0,0,0.6)" }}
          onClick={resetPicker}
        >
          <div
            className="w-full max-w-[420px] rounded-lg shadow-lg"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            onClick={(e) => e.stopPropagation()}
            data-testid="ui-feedback-compose"
          >
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <h2 style={{ fontSize: "15px", fontWeight: 700, color: "var(--card-foreground)" }}>
                Feedback zu diesem Element
              </h2>
              <button
                type="button"
                onClick={resetPicker}
                aria-label="Schliessen"
                style={{ minHeight: "44px", minWidth: "44px" }}
                className="flex items-center justify-center"
              >
                <X style={{ width: "18px", height: "18px", color: "var(--muted-foreground)" }} />
              </button>
            </div>
            <div className="px-4 py-3">
              <p
                className="mb-2"
                style={{
                  fontSize: "11px",
                  fontFamily: "monospace",
                  color: "var(--muted-foreground)",
                  wordBreak: "break-all",
                }}
                data-testid="ui-feedback-element-path"
              >
                {buildElementPath(target)}
              </p>
              <textarea
                autoFocus
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={MESSAGE_MAX_LEN}
                placeholder="Was soll hier anders sein?"
                rows={4}
                className="w-full rounded-md px-3 py-2"
                style={{
                  background: "var(--background)",
                  border: "1px solid var(--border)",
                  color: "var(--card-foreground)",
                  fontSize: "14px",
                  resize: "vertical",
                }}
                data-testid="ui-feedback-message-input"
              />
              {error && (
                <p style={{ color: "var(--destructive)", fontSize: "12px", marginTop: "6px" }}>
                  {error}
                </p>
              )}
              {done && (
                <p style={{ color: "var(--card-foreground)", fontSize: "12px", marginTop: "6px" }}>
                  Vorgang angelegt.
                </p>
              )}
            </div>
            <div
              className="flex justify-end gap-2 px-4 py-3"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <button
                type="button"
                onClick={resetPicker}
                style={{
                  minHeight: "44px",
                  padding: "0 16px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  background: "transparent",
                  color: "var(--card-foreground)",
                }}
              >
                Abbrechen
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting || message.trim().length === 0 || done}
                style={{
                  minHeight: "44px",
                  padding: "0 16px",
                  border: "none",
                  borderRadius: "6px",
                  background: "var(--primary)",
                  color: "var(--primary-foreground)",
                  opacity: submitting || message.trim().length === 0 || done ? 0.6 : 1,
                }}
                data-testid="ui-feedback-submit"
              >
                {submitting ? "Wird gesendet…" : "Vorgang anlegen"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default UiFeedbackBubble;
