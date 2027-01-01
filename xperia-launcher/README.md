# Xperia Client Launcher

Eigenständiger Windows-Launcher für Minecraft mit Fabric-Profil und Java-Runtime-Download.

Build:

```bash
npm install
npx electron-builder --win -c.win.signAndEditExecutable=false
```

Die fertige EXE liegt in `dist/XperiaClient-Launcher-1.0.0.exe`. Für den Website-Download wird sie als `downloads/XperiaClient-Launcher.zip` paketiert.
