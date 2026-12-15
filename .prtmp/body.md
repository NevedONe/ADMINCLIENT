## Summary
- **Neues Weihnachts-Logo** (roter Baum aus der Community): auf der kompletten Website (Header, Footer, Mobile-Menü, Hero-Mockups), im Launcher-Topbar und als **neues App-Icon** (icon.png 512×512 + icon.ico für Windows)
- **Schneefall-Effekt** auf allen 8 Website-Seiten (neues `assets/js/snow.js`, Canvas, respektiert prefers-reduced-motion) und in der Launcher-App
- **Weihnachtsbanner** „🎄 Frohe Feiertage — Play Different. 🎁" auf jeder Website-Seite und in der App
- Launcher **1.3.0**, Changelog-Eintrag auf der Updates-Seite, Website-Version auf 1.3.0 Weihnachtsedition
- Mod bleibt bei 1.2.2 (keine Änderungen nötig)

## Verification
- Logo-Bild zentriert auf Quadrat gezipt (628×628) und auf 512×512 / ICO (16–256px) skaliert
- jsdom-Tests: Launcher 5/5 grün (Schnee-Canvas, Banner, neues Logo, Footer v1.3.0, Skin-Button), Website 8/8 Seiten grün (snow.js eingebunden)
- `node --check` für alle geänderten JS-Dateien OK; Snow-Code defensiv ohne Canvas-Umgebung
