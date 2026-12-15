## Summary
- **Weihnachts-Mütze aufs A**: das Schild-Logo bleibt, das A trägt jetzt eine kleine rote Mütze mit weißem Fellband + Bommel — Website, Favicon, Launcher-Topbar, App-Icon (PNG + ICO)
- **3D-Skin im Launcher**: der Charakter auf der SPIELEN-Seite ist jetzt echt 3D (skinview3d, lokal gebündelt — funktioniert offline)
  - **Ziehen = drehen**, **scrollen = zoomen** (mit Maus/Touchpad)
  - rotiert langsam von selbst, Idle-Animation (atmet/steht lebendig)
  - zeigt deinen Skin: hochgeladene Skin-Datei hat Vorrang, sonst mc-heads
  - Hinweistext "ziehen = drehen · scrollen = zoomen" unter der Figur
  - Falls 3D/WebGL nicht verfügbar ist: automatisch die bekannte 2D-Figur (Fallback)
- Schnee + Weihnachtsbanner bleiben; Launcher **1.3.4** (auto-Update zieht an)

## Verification
- App-Icon visuell geprüft: Mütze sitzt sauber auf dem A
- `node --check` auf main.js/preload.js/ui.js: OK
- jsdom-Test skin3d.js: 13/13 (Bundle lokal, Canvas + Fallback-DOM, Fallback greift wenn WebGL fehlt, Idle+AutoRotate+Zoom konfiguriert)
- jsdom-Regression logostar.js: 29/29
