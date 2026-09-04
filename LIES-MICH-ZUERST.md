# ⛔ Diese Registry ist NICHT bezugsfertig (Stand 04.09.2026)

**Nichts aus diesem Repo ziehen.** Es ist der vorgesehene Ort der Design-Registry —
aber sein Inhalt stammt vom 21.06.2026 und trug **die richtigen Token-Namen mit
falschen Werten**. Das ist gefaehrlicher als ein offensichtlich altes Repo:
Wer der Regel folgt „nie ein Hex im Code, immer `var(--e-gold)`", haette hier
`#c9a961` statt `#B6A058` bekommen — und **kein Hex-Scan haette angeschlagen.**

## Was am 04.09.2026 stillgelegt wurde

Verschoben nach `archiv/veraltete-tokens-20260904/` (nicht geloescht):

| Datei | Warum |
|---|---|
| `registry/tokens/primitives.css` | 10 Token-Namen kollidierten mit der SSOT bei abweichenden Werten |
| `registry/themes/crm-dark.css` | Indigo — die CI kennt kein Indigo |
| `registry/themes/dd-cyan.css` | Cyan — stillgelegt |
| `registry/themes/investor-navy.css` | Altgold `#c9a961`/`#ddb967`/`#b08d3b` |
| `registry.json`, `r/` | Manifest zeigte auf die obigen Eintraege |
| **`registry/` komplett** (11 Komponenten) | **25 hartkodierte Hex direkt im TSX** — `#0a1628`, `#c9a961`, `#06B6D4`, Tailwind-Grelltoene. Die Komponenten brachen die SSOT-Regel „kein Hex im Code" selbst; wer sie kopiert haette, haette die Falschfarben mitkopiert |

Die wichtigsten Kollisionen im Einzelnen:

| Token | hier (alt) | gueltig laut SSOT |
|---|---|---|
| `--e-gold` | `#c9a961` | `#B6A058` (Pantone 871 C) |
| `--e-neutral-50` | `#F8F9FB` (blaustichig) | `#FAFAF8` (warm — kaltes Grau wirkt neben Gold schmutzig) |
| `--e-navy` | `#0a1628` als Primaerwert | `--e-navy-900`; PRIMARY ist `--e-navy-500` `#16304F` |
| `--e-success/warning/error` | Tailwind-Grelltoene | gedeckte, auf Kontrast gemessene Werte |
| `--e-indigo-*`, `--e-cyan-*`, `--e-agent-*` | vorhanden | **existieren in der CI nicht** |

## Was gilt

1. [[BRAND-FOUNDATION.md]] — die Marke
2. [[DESIGN-SYSTEM-FOUNDATION.md]] — die Tokens (Paragraf 2 = einzige Stelle mit Roh-Werten)
3. `komponenten/DESIGN.md` — das gemessene System

Im Vault: `02_pipeline/elysee-software-factory/elysee-platform/`.

## Was noch aussteht

Der **Neuaufbau der Registry gegen die SSOT** — `primitives.css`, `base-light.css`,
`base-dark.css` und die vier Portal-Themes laut `DESIGN-SYSTEM-FOUNDATION` Paragraf 1.
Bis dahin gibt ein `shadcn add` aus diesem Repo einen klaren Fehler statt stiller
Falschfarben. Das ist Absicht.

**Auch `README.md` ist ueberholt** — sie zeigt in ihren Beispielen noch `#c9a961`,
`#6366F1`, `#06B6D4`. Nicht als Anleitung verwenden; sie wird beim Neuaufbau ersetzt.

**Das Repo selbst wird nicht geloescht** — die SSOT fuehrt es in Paragraf 1, Paragraf 6a und
Paragraf 8 als Zielort. Dass es heute niemand zieht, heisst „noch nicht angeschlossen",
nicht „ueberholt".

Sicherung des Standes vor dem Eingriff:
`/home/boomer/archive/elysee-design-system-20260904.tar.gz`
