## Summary
- **store.html**: Aus "Cosmetics kommen bald" wird der echte Stand — neue Sektion "Die Capes" mit den 4 kostenlosen ADMINCLIENT-Capes (Admin Classic, Play Different, Festtags ❄️, Glow) als Karten mit Cape-Rückansicht-Bildern (neu generiert aus den echten 64x32-Texturen, 120x192, `assets/img/capes/`), Beschreibung + "Kostenlos"-Badge. Anleitung: Launcher → CAPES-Tab → anklicken → im Spiel am Rücken. Hero/Status-Karte auf Launcher 1.3.9 & Mod 1.2.6 aktualisiert, "Geplante Kategorien" ehrlich angepasst (4 Capes live, animierte kommen).
- **index.html**: Cosmetics-Store-Teaser erwähnt jetzt die 4 live Capes.
- **faq.html**: Shop-Antwort (#16) auf Cape-Stand gebracht.
- **style.css**: Neues `.chip`-Badge (rot) für die Kostenlos-Markierung.

## Verification
- jsdom: logostar 30/30, skin3d 13/13
- 4 Cape-Bilder generiert (je 120x192 PNG, Rueckansicht aus der Original-Textur)
- Keine "kommen bald"-Claims mehr, wo Capes schon live sind — Ehrlichkeits-Regel eingehalten (Wings/Auren bleiben als "kommen" markiert)
