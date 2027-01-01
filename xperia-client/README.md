# Xperia Client Fabric Mod

Eigenes Client-Mod für das Xperia-Launcher-Setup. Die rechte Shift-Taste öffnet im Spiel und auf dem Titelbildschirm das grüne Mod-Menü. Das Menü schaltet FPS, Koordinaten, Server-Info, Sitzungszeit, Fullbright und das Xperia-HUD.

Build mit Java 25 und Gradle 9.8 oder neuer:

```bash
gradle clean jar
gradle clean jar -Pminecraft_version=26.3 -Pfabric_version=0.170.0+26.3
```

Die gebauten JARs liegen in `../xperia-launcher/resources/mods/` und werden vom Launcher versionsabhängig installiert.
