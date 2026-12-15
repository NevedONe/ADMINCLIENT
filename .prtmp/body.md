## Summary
- Das Logo-Bild wird 1:1 verwendet und passend angepasst: sauber quadratisch geschnitten, Logo komplett sichtbar, Original-Hintergrund bleibt
- Überall eingebaut: Website-Header/Footer (main.js), Hero-Mockups, Favicon (PNG) auf allen 8 Seiten, Launcher-Topbar, App-Icon (512px PNG + ICO)
- Weihnachtliches bleibt: Schnee auf Website + in der App, festive Banner — unverändert
- Launcher 1.3.2: Version bump, Footer, Banner-Text; Bugfix: kaputte verschachtelte Banner-Zeile in der App repariert
- updates.html Changelog angepasst; alte Weihnachts-Logo-Dateien entfernt

## Verification
- `node --check` auf alle berührten JS-Dateien: OK
- jsdom-Checks (29/29): Favicon = logo.png auf allen 8 Seiten, main.js 3× logo.png, Launcher brand-mark, snow.js/snow-canvas/festive-banner/festive-bar bleiben, keine logo-christmas-Referenzen mehr, package.json = 1.3.2
- App-Icon visuell geprüft: Logo 1:1, nichts abgeschnitten
