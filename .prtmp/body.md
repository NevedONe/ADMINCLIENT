## Summary
- **Rechts-Shift-Menü gefixt**: Edge-Detection im Spiel + Roher Input-Poll auf dem Startbildschirm, Öffnen über `setScreenAndShow` — das Menü öffnet jetzt zuverlässig (Root Cause via Dekompilierung bestätigt)
- **Alle MC-Versionen laufen wieder**: 26.3 / 26.1.2 / 26.1 crashten vorher — jetzt bekommt jede Version ihren eigenen, passenden Mod-Build über eine Compat-Schicht (`PlatformCompat` in 3 Varianten, CI baut alle 4)
- **Neues Ingame-HUD**: Glas-Panel im Rot/Schwarz-Design mit FPS, Koordinaten, Blickrichtung, Biom, Server-Info und Session-Zeit — jedes Modul einzeln im Menü umschaltbar
- **Neues Titelbildschirm-Branding**: Pixel-Logo-Panel mit Glow + Hinweis-Chip „Menü: Rechts-Shift"
- **Skin-Anzeige im Launcher (1.2.0)**: eigene Skin-PNG-Datei hochladen (SKINS-Bereich), Charakter zeigt sofort den echten Look — priorisiert vor mc-heads
- **Launcher 1.2.0 / Mod 1.1.0**, CI-Workflow baut jetzt 4 Client-Jars (Fabric-API-Pins wie lokal verifiziert) und bündelt sie als `adminclient-<modver>-mc<mcver>.jar`; `downloads/ADMINCLIENT.jar` bleibt 26.2
- **Website aktualisiert**: Changelog v1.1.0 „Das große Update", Versionen auf Download-/Startseite auf den neuesten Stand

## Verification
- Client baut für alle 4 Versionen lokal grün (26.1, 26.1.2, 26.2, 26.3 mit verifizierten Fabric-API-Versionen)
- `node --check` für main.js / preload.js / ui.js — OK
- jsdom: launchtest2.js 27/27 grün, modalcss.js 6/6 grün, neuer Skin-UI-Test 6/6 grün
- Workflow-YAML validiert; Fabric-API-Pins per Modrinth abgeglichen
