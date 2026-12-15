## Summary
- Das A im Schild-Logo trägt jetzt eine kleine Weihnachts-Mütze (rote Kappe, weißes Fellband, weiße Bommel) — Logo bleibt, nur verziert
- Überall: Website-Header/Footer, Favicon, Launcher-Topbar, App-Icon (PNG + ICO neu gezeichnet)
- Schnee + Weihnachtsbanner bleiben
- Launcher 1.3.4: Version bump + Banner, damit alle Launcher das Update automatisch ziehen
- updates.html: neuer Changelog-Eintrag

## Verification
- App-Icon visuell geprüft: Mütze sitzt sauber auf dem A
- `node --check` OK; jsdom-Checks 29/29 (Logo-Refs, Schnee, Banner, Version 1.3.4)
