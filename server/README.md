# Xperia Support Server

Startet die Website aus `adminclient/` und stellt die Support-Ticket-API bereit.

```bash
cd server
npm start
```

Tests:

```bash
npm test
```

Umgebung:

- `PORT`: Port, Standard `3000`
- `HOST`: Bind-Adresse, Standard `127.0.0.1`
- `TICKETS_FILE`: Datei für Ticket-Speicher, Standard ist eine Datei im System-Temp-Verzeichnis
- `SUPPORT_TOKEN`: Token für `GET /api/tickets`

Ticket-Erstellung: `POST /api/tickets` mit JSON `name`, `email` und `message`.
Ticket-Liste: `GET /api/tickets` mit Header `x-support-token`.

Stats: `GET /api/stats`.
Download-Zähler: `POST /api/downloads`, beim Start eines echten Downloads aufrufen.
Bewertung: `POST /api/ratings` mit JSON `rating` (1–5) und optional `comment`.

OAuth-Login:

- `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET`, `MICROSOFT_REDIRECT_URI`, optional `MICROSOFT_TENANT`
- `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`, `DISCORD_REDIRECT_URI`
- `SESSIONS_FILE` für Sessions, `COOKIE_SECURE=true` für Secure-Cookies im Produktivbetrieb
- `GET /api/auth/config`, `GET /api/auth/:provider/start`, `GET /api/auth/:provider/callback`, `GET /api/auth/me`, `POST /api/auth/logout`

Für den öffentlichen Betrieb muss der Server auf einem erreichbaren Host laufen und `TICKETS_FILE` auf persistente Speicherung zeigen.
