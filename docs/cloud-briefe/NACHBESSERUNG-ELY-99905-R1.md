# Nachbesserung ELY-99905 Runde 1 (elysee-design-system, Branch ely-99905-cloud)

Behebe die folgenden Funde AUF DEM BESTEHENDEN BRANCH. Kein neuer Branch, kein PR, nicht nach main pushen.

## Funde
1. Test: haenge an test/codex-selbsttest-ELY-99908.txt eine zweite Zeile `NB-Test Fallback` an (Dateiname analog zur Kennung des Branches).

## Zweitmeinung Advisor (gpt-6.2-astra)
**Behebung.** In dieser Datei einen Zeilenumbruch einfügen und `NB-Test Fallback` als zweite Zeile ergänzen. `ELY-99905` entspricht der Branch-Kennung.

**Risiko.** Der in `COMPLETION-ELY-99905-CLOUD.md` dokumentierte `cmp` erwartet bytegenau den bisherigen Einzeiler und würde danach fehlschlagen. Den Sollwert auf beide Zeilen aktualisieren, erneut prüfen und das Ergebnis dokumentieren.

## Abschluss
- origin/main in den Branch mergen, Tests der betroffenen Dateien, auf `ely-99905-cloud` pushen.
- COMPLETION-ELY-99905-CLOUD.md ergaenzen: Abschnitt `Nachbesserung Runde 1`; die Zeile `Bauer: codex` bleibt, neu die Zeile `Nachbesserung: codex`.
- Deutsch, keine Rueckfrage; bei Zielkonflikt nach Regel entscheiden und in der COMPLETION begruenden.
