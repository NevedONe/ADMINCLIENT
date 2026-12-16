## Summary
- **Skin-Bibliothek im Launcher (SKINS-Ansicht, NoRisk-Style)**: Skin-PNGs hinzufuegen -> erscheinen als Kacheln mit 2D-Vorschau + Name, aktiver Skin rot markiert ("AKTIV"), Klick = aktivieren, X = loeschen. IPC: `skins-list` (mit Base64-Thumb), `skins-add`, `skins-select`, `skins-delete`; Skins liegen lokal in `%appdata%\.adminclient\skins\`.
- **3D-Buehne in der SKINS-Ansicht**: grosser drehbarer Charakter rechts (ziehen = drehen, scrollen = zoomen, Hinweis-Chips wie im Vorbild) — alles in Schwarz/Rot.
- **Keine Auto-Drehung mehr**: IdleAnimation, autoRotate, Spin-Animation und 15s-Wave-Intervall entfernt — Charakter steht ruhig und dreht sich nur noch per Ziehen (Launcher-Play-Ansicht + Skins-Buehne).
- **Skin im Spiel sichtbar — auch offline**: Launcher laedt **CustomSkinLoader** (Universal, passend via Modrinth, offline-tolerant wie Voice-Chat) in den mods-Ordner und kopiert den aktiven Skin beim Start nach `CustomSkinLoader/LocalSkin/<Spielername>.png`. Ohne aktiven Skin passiert nichts.
- **Delivery**: Launcher 1.3.8 (Auto-Update liefert das Update selbststaendig aus), Changelog-Eintrag auf der Website.

## Verification
- `node --check` launcher/main.js, preload.js, renderer/ui.js — OK
- jsdom-Tests: logostar 30/30, launchbig 23/23 (Skin-API-Mocks ergaenzt), skin3d 13/13 (Assertions jetzt: KEINE Idle-Animation/KEINE Auto-Drehung)
- ID-Crosscheck: alle neuen Element-IDs vorhanden, keine toten skin-pick-btn-Referenzen
- Modrinth verifiziert: CustomSkinLoader 15.1-Universal fuer 26.2/26.3 verfuegbar (Universal-Jar deckt alle Versionen ab)
