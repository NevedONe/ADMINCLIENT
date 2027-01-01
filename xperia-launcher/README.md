# Xperia Client Launcher

Eigenständiger Windows-Launcher für Minecraft mit Fabric-Profil und Java-Runtime-Download.

Die Oberfläche enthält eine lokale Skin-Vorschau mit PNG-Upload, Promo-Bereiche und einen Link zur Xperia Website. Der hochgeladene Skin wird nur in der Launcher-Vorschau verwendet; der Ingame-Skin folgt dem Minecraft-Konto.

Build:

```bash
npm install
npx electron-builder --win -c.win.signAndEditExecutable=false
```

Die fertige EXE liegt in `dist/XperiaClient-Launcher-1.0.0.exe`. Für den Website-Download wird sie als `downloads/XperiaClient-Launcher.zip` paketiert.
