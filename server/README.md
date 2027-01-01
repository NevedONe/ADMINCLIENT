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

Für den öffentlichen Betrieb muss der Server auf einem erreichbaren Host laufen und `TICKETS_FILE` auf persistente Speicherung zeigen.
