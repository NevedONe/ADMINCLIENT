## Summary
- **Capes sind da (kostenlos)**: 4 eigene ADMINCLIENT-Capes als 64x32-Texturen (Admin Classic, Play Different, Festtags, Glow — alle Schwarz/Rot mit "A"-Logo), gebuendelt in `launcher/resources/capes/`. CAPES-Ansicht ist jetzt eine echte Cape-Bibliothek: Kacheln mit Vorschau, Klick = aktivieren, grosses Vorschau-Panel rechts, "Cape zuruecksetzen"-Knopf.
- **Cape im Spiel**: Aktives Cape wird beim Start nach `CustomSkinLoader/LocalSkin/capes/<Name>.png` (plus Legacy-Varianten) kopiert — CustomSkinLoader rendert es am Ruecken. Skin-Uebernahme schreibt jetzt ebenfalls alle Pfad-Varianten (`LocalSkin/`, `LocalSkin/skins/`, `LocalSkin/skin/`).
- **Kein Fremd-Skin mehr offline**: Der Launcher zeigt offline ohne eigenen Skin jetzt **Steve** statt dem Skin echter Accounts mit gleichem Namen (das erklaert den "random schwarzen Skin mit Clown-Maske und Cape": mc-heads-by-name lieferte den Look eines Fremden). Mit Microsoft-Anmeldung kommt weiterhin der echte Mojang-Skin; eigener Skin aus der Bibliothek gewinnt immer.
- **ESC-Fix im Store**: Alle 3 Menue-Screens (Hub, Mods, Shop) ueberschreiben zusaetzlich `shouldCloseOnEsc()` (Vanilla-ESC-Pfad, verifiziert in 26.2) — ESC schliesst den Store jetzt garantiert. Mod 1.2.6.
- **Delivery**: Launcher 1.3.9 + Mod 1.2.6, Changelog auf der Updates-Seite.

## Verification
- Alle 4 Mod-Builds gruen: 26.2, 26.3 (`0.169.4+26.3`), 26.1.2 / 26.1 (`0.155.5+26.1.2`) — Output `adminclient-1.2.6.jar`
- `node --check` launcher/main.js, preload.js, renderer/ui.js — OK
- jsdom-Tests: logostar 30/30, launchbig 23/23 (Cape-API-Mocks ergaenzt), skin3d 13/13
- ID-Crosscheck: alle Cape-Elemente vorhanden, tote `open-capes-updates`-Referenz entfernt
- CustomSkinLoader-Cape-Pfade verifiziert (Modrinth/GitHub-Wiki: `LocalSkin/(skin|cape|elytra)s/<NAME>.png`)
