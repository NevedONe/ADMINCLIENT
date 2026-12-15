## Summary
- Das originale Schild-Logo (rot, A) ist zurück — Website-Header/Footer, Hero-Mockups, Favicon auf allen 8 Seiten, Launcher-Topbar
- App-Icon wieder das Original (512px PNG + ICO aus der Historie wiederhergestellt)
- Weihnachtliches bleibt komplett: Schnee auf Website + in der App, festive Banner
- Launcher 1.3.3: Version bump + Banner-Text, damit alle installierten Launcher das Update automatisch ziehen und wieder das Schild-Icon bekommen
- updates.html Changelog ehrlich angepasst ("Das klassische Schild-Logo ist zurück"); alte Logo-Bilder (logo.png) entfernt

## Verification
- `node --check` auf alle JS-Dateien: OK
- jsdom-Checks (29/29): Favicon = app-icon.svg auf allen 8 Seiten, main.js 3× logo-mark.svg, Launcher brand-mark = logo-mark.svg, snow-canvas/festive-banner/festive-bar bleiben, package.json = 1.3.3
- App-Icon visuell geprüft: Schild-Logo mit A
