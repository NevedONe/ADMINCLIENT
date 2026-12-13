## Summary
- **Mod-Menü im NoRisk-Stil**: Titel oben (ADMINCLIENT · MOD-MENÜ), darunter Modul-Liste mit echten Schaltern (FPS, Koordinaten, Blickrichtung, Biom, Server-Info, Session-Zeit, Fullbright), Icon-Leiste unten (MODS · OPTIONEN · STORE · SCHLIESSEN)
- **STORE öffnet jetzt im Spiel** statt auf der Website: neuer `CosmeticShopScreen` mit Kategorien-Tabs (Capes, Wings, Auren, Partikel, Emotes, Titel), 14 Cosmetics mit Seltenheit + Preis, Kaufen/Aktivieren per Klick — alles im Rot/Schwarz-Design
- **Coins-System im Spiel**: 250 Coins Tagesbonus pro Store-Opening (ohne echtes Geld), Kauf & aktivierte Cosmetics werden in config/adminclient.json gespeichert
- **Minimal-Design**: Titelbildschirm-Branding jetzt schlicht (weißer Text wie Referenz, kein roter Block), HUD ohne Glas-Panel — saubere Textzeilen mit rotem ADMINCLIENT-Akzent
- Launcher 1.2.1 (liefert Mod 1.2.0 aus), Changelog-Eintrag auf der Website

## Verification
- Client kompiliert für alle 4 Versionen lokal grün (26.1, 26.1.2, 26.2, 26.3)
- jsdom: launchtest2.js 27/27 grün, modalcss.js 6/6 grün
- `node --check` für Launcher-Dateien OK
- Ehrlichkeit: Cosmetics sind kaufbar/aktivierbar; das Rendern am Charakter (Cape am Rücken) kommt als nächster Schritt
