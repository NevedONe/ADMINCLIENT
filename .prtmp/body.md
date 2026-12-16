## Summary
- **Modul-Liste / Verlassen-Knopf**: `panelH()` wird jetzt auf die Bildschirmhoehe begrenzt — ZURUECK/SCHLIESSEN sind immer sichtbar. Bei mehr Modulen als auf den Screen passen, kann man in der Liste scrollen (Mausrad, Scissor-Clipping, rote Scrollbar-Anzeige). Scroll springt bei Kategorien-/Suchwechsel zurueck auf 0.
- **Durchsichtig + roetlich**: Alle 3 Menue-Screens (Hub, Modul-Liste, Shop) haben jetzt halbtransparente Glas-Panels (Alpha ~70%), Spiel bleibt sichtbar dahinter — weiter ausschliesslich Schwarz/Rot, kein Blau.
- **Shop-Crash gesichert**: `init`, `extractRenderState` und `mouseClicked` aller 3 Screens sind jetzt gegen jede Exception abgesichert (`try/catch(Throwable)` + `LOGGER.error`, sichtbar in `launcher-log.txt`). Falls der Store krankt, erscheint eine Notfall-Anzeige mit Vanilla-Schrift statt eines Spiels-Absturzes.
- **Delivery**: Mod 1.2.5 + Launcher 1.3.7 — der Nutzer bekommt die Fixes per Auto-Update (bisher laeuft bei ihm noch Mod 1.2.3 mit dem alten Shop).

## Verification
- Alle 4 Mod-Builds lokal gruen: 26.2 (default), 26.3 (`0.169.4+26.3`), 26.1.2 / 26.1 (`0.155.5+26.1.2`)
- `node --check` launcher/main.js, preload.js, renderer/ui.js — OK
- jsdom-Tests: logostar 30/30, launchbig 23/23, skin3d 13/13 (Assertions auf v1.3.7 aktualisiert)
- Scroll-API verifiziert: `mouseScrolled(double,double,double,double)` auf GuiEventListener; `enableScissor/disableScissor` auf GuiGraphicsExtractor 26.2
