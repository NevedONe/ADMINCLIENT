## Summary
- **Der Bug**: electron-builder packte nur `resources/mods/*` in die EXE — die neuen `resources/capes/*.png` fehlten in Launcher 1.3.9. Ergebnis: Cape-Auswahl im CAPES-Tab blieb leer.
- **Fix**: `"resources/mods/*"` → `"resources/**/*"` in der electron-builder-Config — jetzt kommen Mod-Jars UND Capes mit ins Paket.
- **Zusätzlich**: Leere-Liste-Hinweis im CAPES-Tab ("Capes konnten nicht geladen werden — starte den Launcher neu / aktualisiere"), damit die Auswahl nie stumm leer aussieht.
- **Delivery**: Launcher 1.3.10 (Auto-Update verteilt den Fix selbststaendig), Banner-Text aktualisiert.

## Verification
- 4 Cape-PNGs sind im Repo gebuendelt (`git ls-files launcher/resources`): admin-classic, festtags, glow, play-different
- `node --check` launcher/main.js + renderer/ui.js — OK
- jsdom: logostar 30/30, launchbig 23/23, skin3d 13/13 (auf 1.3.10 aktualisiert)
