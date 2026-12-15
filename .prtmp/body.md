## Summary
- **Logo statt Bild-Klebung neu nachgebaut**: Der Weihnachts-Baum ist jetzt eine handgezeichnete SVG-Vektor-Grafik im Marken-Look (rote Wireframe-Tiers mit weißen Kanten, warmweiße Lichter mit Glow, Schnee-Punkte, weißer Spitzenpunkt) — knackscharf in jeder Größe
- Eingebaut auf der ganzen Website (Header/Footer/Mobile über main.js, Hero-Mockups), im Launcher-Topbar und als **Browser-Favicon** auf allen 8 Seiten
- **App-Icon komplett neu gerendert** (nicht mehr das Original-Bild): dunkles Rounded-Tile mit rotem Glow + Baum, als icon.png 512px und icon.ico (16–256px)
- Alte Weihnachts-PNGs entfernt (keine Bild-Kopie mehr im Repo)
- Launcher **1.3.1**, Changelog aktualisiert

## Verification
- Icon-Rendering visuell geprüft: saubere Tiers, keine Artefakte
- jsdom: Launcher 3/3 grün (SVG-Logo, Footer v1.3.1, Schnee aktiv)
- `node --check` für alle JS-Dateien OK
