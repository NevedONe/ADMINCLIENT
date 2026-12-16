## Summary
- **Mod-Menü neu designt (Mod 1.2.3)**: neues UiFx-Zeichen-Kit (Verläufe, weiche Schatten, abgerundete Ecken, Hover-Glow, Öffnungs-Animation) — Hub, Modul-Liste mit Sidebar/Suche/Schaltern und Cosmetic-Shop sehen jetzt premium statt Minecraft-flach aus. Alles in Schwarz/Rot, keine Blautöne.
- **Launcher 1.3.6**:
  - Deutsch/English umstellbar (Button oben rechts, Auswahl wird gemerkt)
  - Favoriten-Version: zuletzt gewählte Minecraft-Version bleibt eingestellt
  - Lokale Statistik in der Fußzeile (Starts + letzter Start, nur auf dem eigenen PC)
  - **Simple Voice Chat**: wird beim ersten Start automatisch passend zur Minecraft-Version von Modrinth geladen (26.1/26.1.2 → 2.6.22, 26.2 → 2.6.22, 26.3 → 2.6.28). Die Mod wird wegen der Lizenz (All Rights Reserved) nicht gebündelt, sondern bei Bedarf geladen. Offline wird der Start ohne Voice Chat fortgesetzt.
- **Website**: FAQ um 6 Einträge erweitert (Launcher startet nicht, Skin hochladen, 3D drehen, Update hängt, Offline-Name, Mod-Menü-Taste) + neuer Eintrag zu Voice Chat; Changelog-Eintrag für 1.3.6/1.2.3.

## Verification
- Alle 4 Client-Builds lokal grün (26.2 Default, 26.3 `-Pminecraft_version=26.3 -Pfabric_version=0.169.4+26.3`, 26.1.2/26.1 mit `-Pfabric_version=0.155.5+26.1.2`) → `adminclient-1.2.3.jar`
- `node --check` auf `launcher/main.js`, `preload.js`, `renderer/ui.js` — ok
- Modrinth-API live geprüft: passende Simple-Voice-Chat-Releases für alle 4 unterstützten MC-Versionen vorhanden
- jsdom-Testsuiten grün: launchbig.js 23/23 (DE/EN-Toggle, Statistik via echtem Launch-Pfad, Favoriten-Version, Skin-Buttons, SVC-Checks), logostar.js 30/30, skin3d.js 13/13
