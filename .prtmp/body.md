## Summary
- Neues Logo 1:1 nach User-Vorlage: das geschickte Stern-Bild (roter Facetten-Stern, weiße Highlights, dunkler Verlaufs-Hintergrund mit Partikeln) wird jetzt direkt verwendet — sauber quadratisch geschnitten, Stern komplett sichtbar
- Überall ausgetauscht: Website-Header/Footer (main.js), Hero-Mockups, Favicon (PNG) auf allen 8 Seiten, Launcher-Topbar, App-Icon (512px PNG + ICO neu erzeugt)
- Alles andere Weihnachtliche bleibt: Schnee auf der Website + in der App, festive Banner — unverändert
- Launcher 1.3.2: Version bump, Footer, Banner-Text; Bugfix: kaputte verschachtelte Banner-Zeile in der App repariert
- updates.html Changelog angepasst

## Verification
- `node --check` auf alle berührten JS-Dateien: OK
- jsdom-Checks (29/29): Favicon = logo-star.png auf allen 8 Seiten, main.js 3× logo-star.png, Launcher brand-mark, snow.js/snow-canvas/festive-banner/festive-bar bleiben, keine christmas-Logo-Referenzen mehr, package.json = 1.3.2
- App-Icon visuell geprüft: Stern 1:1, nichts abgeschnitten
