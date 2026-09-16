# UiFeedbackBubble — geteilte Feedback-Bubble (ELY-11647)

Eine Komponente, EINMAL abgelegt (Sam-Entscheid #3, ELY-11647-Auftrag),
benutzt von allen vier Elysee-Produkten (CRM, VDR, Investor-Portal,
DD-Portal) plus dem CoS Command Center. Meldungen laufen bei allen fuenf
an DENSELBEN CRM-Endpunkt `POST /api/v1/webhooks/ui-feedback`.

## Warum diese Ablage (nicht npm-Paket, nicht Git-Submodul)

Gemessen 16.09.2026 am bestehenden Stack:

- **Kein npm-Paket:** keines der vier Frontends installiert je ein
  `@elysee/*`-Paket aus der Registry — `package.json` in keinem der vier
  Repos referenziert `elysee-design-system`. Ein Paket haette einen
  Publish-Schritt, eine Versionierung und einen Registrierungs-Workflow
  gebraucht, den dieser Stack bisher nirgends betreibt.
- **Kein Git-Submodul:** `git submodule` wird in KEINEM der fuenf Repos
  verwendet (`.gitmodules` existiert nirgends unter `/home/boomer/build`).
  Submodule haetten zusaetzlich eine feste Commit-Pin-Disziplin in vier
  unabhaengigen Bau-Staffeln erzwungen — ein Muster, das gegen die
  bestehende "jeder Bau in seinem eigenen Worktree"-Konvention
  (`reibungsfreier-bauweg`) reibt: ein Submodul-Update in einem Produkt-
  Zweig wuerde denselben Merge-Konflikt-Mechanismus treffen wie ein
  parallel bearbeitetes Shared-File, nur staendig.
- **`elysee-design-system` selbst** ist bereits die von der
  DESIGN-SYSTEM-FOUNDATION vorgesehene Ablage fuer geteilte Artefakte
  (siehe `LIES-MICH-ZUERST.md` in diesem Repo: "Paragraf 1, 6a und 8"),
  aber bisher ohne Verbraucher — genau der Zustand "noch nicht
  angeschlossen", den die Datei selbst beschreibt.

**Entscheidung:** direktes Kopieren der Quelldatei aus diesem Verzeichnis
in jedes Produkt-Repo (`frontend/components/shared/UiFeedbackBubble.tsx`),
mit einem Kommentarblock, der auf DIESE Datei als Quelle verweist. Vier
Kopien wuerden auseinanderdriften — dagegen steht EINE benannte
Quelldatei, die Aenderungen zuerst hier landen und danach in jedes Produkt
nachgezogen werden (derselbe Copy-Forward-Mechanismus, den
`DESIGN-SYSTEM-FOUNDATION` fuer Tokens bereits vorgibt: Tokens werden
"abgeleitet", nicht per Paket bezogen). Das ist kein perfekter Zustand
(eine echte Registry waere staerker), aber es ist der einzige Weg, der
ohne einen neuen Infrastruktur-Baustein (Registry-Publish-Pipeline,
Submodul-Disziplin) sofort funktioniert — und es ist STRIKT besser als
vier unabhaengig geschriebene Kopien, weil es einen benannten
Herkunftsort gibt.

## Was ein Produkt einbindet

1. `UiFeedbackBubble.tsx` nach `frontend/components/shared/` kopieren.
2. `e-feedback-bubble-pos.css` (oder ihren Inhalt) in `globals.css`
   importieren/uebernehmen.
3. Im eigenen Root-/Route-Group-Layout einhaengen:
   ```tsx
   import { UiFeedbackBubble } from "@/components/shared/UiFeedbackBubble";
   import { usePathname } from "next/navigation";

   function Bubble() {
     const pathname = usePathname();
     return <UiFeedbackBubble product="vdr" pathname={pathname} />;
   }
   ```
4. Einen eigenen Backend-Proxy-Endpunkt `POST /api/ui-feedback`
   implementieren (Next.js Route Handler ODER das eigene FastAPI-Backend),
   der serverseitig `POST {CRM_BASE_URL}/api/v1/webhooks/ui-feedback`
   aufruft — mit `X-Webhook-Secret` aus einem broker-verwalteten Secret,
   NIE im Browser (Sam-Entscheid #4). Vorlage: `elysee-investor-portal`
   `portal_backend/app/services/crm_bridge_client.py` (existierendes
   Server-zu-Server-Muster, derselbe Stack).

## Empfaenger-Vertrag (CRM-Seite)

Siehe `elysee-crm` `backend/app/api/v1/ui_feedback_webhook.py`:

```
POST /api/v1/webhooks/ui-feedback
Headers: X-Webhook-Secret: <per-Tenant-Secret aus GENERIC_WEBHOOK_SECRETS["ui-feedback"]>
         X-Tenant-ID: <CRM-Tenant, z.B. "elysee">
Body:    {"product": "vdr"|"portal"|"dd"|"cos",
          "page_path": "/admin",
          "element_path": "body > main > button",
          "viewport": "1440x900",
          "message": "..."}
-> 201 {"ok": true, "id": "...", "task_id": "...", "page_path": "vdr:/admin"}
```

Das Feld `page_path` bekommt den Produkt-Praefix SERVERSEITIG bei der CRM
angehaengt — das eigene Produkt sendet den bloßen Pfad.

## Status (16.09.2026)

- CRM-Empfaenger (`ui_feedback_webhook.py`): gebaut, getestet, Teil von
  ELY-11647.
- Diese Komponente + Positions-CSS: gebaut (ELY-11647).
- Einbindung in VDR/Investor-Portal/DD-Portal/CoS-Command-Center (Kopie +
  eigener Backend-Proxy + Layout-Einhaengung): je EIN Folgeposten pro
  Produkt, angelegt ueber `posten-anlegen` (siehe COMPLETION-STAMP-ELY-11647
  §Was aus AUFTRAG offen blieb).
