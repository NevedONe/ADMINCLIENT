# Xperia Client Launcher

Eigenständiger Windows-Launcher für Minecraft mit Fabric-Profil und Java-Runtime-Download.

Die Oberfläche enthält einen drehbaren 3D-Skin-Viewer. Ohne aktiven Custom-Skin wird Steve angezeigt, bis ein Minecraft-Benutzername eingegeben wird; anschließend wird der öffentliche Konto-Skin über die Mojang-APIs geladen und aktiviert. Ein PNG kann auch direkt ausgewählt werden. Der aktive Skin wird beim Start über CustomSkinLoader in `CustomSkinLoader/LocalSkin/skins/<Spielername>.png` übernommen und ist damit auch ohne Microsoft-Login im Spiel sichtbar.

## Build

```bash
npm install
npx electron-builder --win -c.win.signAndEditExecutable=false
```

Die fertige EXE liegt in `dist/XperiaClient-Launcher-1.0.0.exe`. Für den Website-Download wird sie als `downloads/XperiaClient-Launcher.zip` paketiert.

## Right-Shift-Mod-Menü

Im Spiel öffnet oder schließt die rechte Shift-Taste das eigene Xperia-Mod-Menü. Dort lassen sich FPS, Koordinaten, Server-Info, Sitzungszeit, Fullbright und das HUD schalten. Die versionspezifischen Xperia-Mods und Fabric-API-JARs für Minecraft 26.2 und 26.3 liegen in `resources/mods/` und werden beim Start in den Spielordner kopiert. Die Fabric-API-Lizenz liegt als `FABRIC_API_LICENSE` bei.

## Skin- und Grafik-Komponenten

- `skinview3d` 3.4.2 (MIT) wird lokal als unverändertes Browser-Bundle in `renderer/vendor/` mitgeführt. Die Lizenzen von `skinview3d`, `three` und `skinview-utils` liegen neben dem Bundle.
- Für Ingame-Skins wird CustomSkinLoader (GPL-3.0-only) unverändert zur Startzeit von Modrinth geladen und per SHA-512 oder SHA-1 geprüft. Projekt: https://modrinth.com/mod/customskinloader . Die Mod wird nicht im Repository gebündelt.
