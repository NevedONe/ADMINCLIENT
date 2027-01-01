# Xperia Client Launcher

Eigenständiger Windows-Launcher für Minecraft mit Fabric-Profil und Java-Runtime-Download.

Build:

```bash
npm install
npx electron-builder --win -c.win.signAndEditExecutable=false
```

Die fertige EXE liegt in `dist/XperiaClient-Launcher-1.0.0.exe` und wird nach `downloads/XperiaClient-Launcher.exe` kopiert.
