# EcomBot - Discord E-Commerce Bot (DACH)

Ein Discord-Bot fuer bezahlte E-Commerce-Communities im DACH-Raum. Bietet Margen-Rechner, Gewerbe-Guides, Steuer-FAQ, Trend-Analysen, Shop-Reviews und Nischen-Bewertungen.

## Features

| Command | Beschreibung |
|---------|-------------|
| `/marge` | Gewinnmarge, ROI und empfohlener VK berechnen |
| `/gewerbe` | Gewerbeanmeldung DE/AT/CH Schritt fuer Schritt |
| `/steuern` | Steuer-FAQ (Kleinunternehmer, USt, Betriebsausgaben) |
| `/trend` | 3 taeglich wechselnde Produkttrends |
| `/review` | Schneller Shop-Check mit Verbesserungsvorschlaegen |
| `/nische` | Nischen-Analyse: Wettbewerb, Marge, Content-Ideen |
| `/hilfe` | Uebersicht aller Commands |

**Weitere Features:**
- Willkommensnachricht fuer neue Mitglieder
- XP-System mit Level-Ups (1-5 XP pro Nachricht, Level-Up alle 100 XP)

---

## Setup (kein Terminal noetig)

### 1. Discord Bot erstellen

1. Gehe zu [discord.com/developers/applications](https://discord.com/developers/applications)
2. Klicke **New Application** und gib einen Namen ein (z.B. "EcomBot")
3. Gehe zu **Bot** im Seitenmenue
4. Klicke **Reset Token** und kopiere den Token (brauchst du gleich)
5. Aktiviere unter **Privileged Gateway Intents**:
   - **Server Members Intent**
   - **Message Content Intent**
6. Gehe zu **OAuth2 > URL Generator**:
   - Scopes: `bot`, `applications.commands`
   - Bot Permissions: `Send Messages`, `Embed Links`, `Read Message History`
7. Kopiere die generierte URL und oeffne sie im Browser um den Bot auf deinen Server einzuladen

### 2. IDs herausfinden

- **CLIENT_ID**: Unter "General Information" im Developer Portal (Application ID)
- **GUILD_ID**: Rechtsklick auf deinen Discord-Server > "Server-ID kopieren" (Entwicklermodus muss aktiv sein unter Einstellungen > Erweitert)
- **WELCOME_CHANNEL_ID**: Rechtsklick auf den Willkommens-Channel > "Kanal-ID kopieren"
- **RULES_CHANNEL_ID**: Rechtsklick auf den Regeln-Channel > "Kanal-ID kopieren"

---

## Deployment auf Railway

1. Lade diesen Code auf ein **GitHub-Repository** hoch (per GitHub Web-Upload: "Add file" > "Upload files")
2. Gehe zu [railway.app](https://railway.app) und logge dich mit GitHub ein
3. Klicke **New Project** > **Deploy from GitHub Repo**
4. Waehle dein Repository aus
5. Gehe zu **Variables** und fuege hinzu:

| Variable | Wert |
|----------|------|
| `DISCORD_TOKEN` | Dein Bot-Token |
| `CLIENT_ID` | Deine Application ID |
| `GUILD_ID` | Deine Server-ID |
| `WELCOME_CHANNEL_ID` | ID des Willkommens-Channels |
| `RULES_CHANNEL_ID` | ID des Regeln-Channels |

6. Railway erkennt `package.json` automatisch und deployed den Bot
7. Unter **Settings** > **Deploy**: Pruefe dass der Start Command `npm start` ist

Der Bot registriert Slash-Commands automatisch beim Start - kein manueller Schritt noetig.

---

## Deployment auf Render

1. Lade diesen Code auf ein **GitHub-Repository** hoch
2. Gehe zu [render.com](https://render.com) und logge dich mit GitHub ein
3. Klicke **New** > **Background Worker**
4. Verbinde dein GitHub-Repository
5. Einstellungen:
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node src/index.js`
6. Gehe zu **Environment** und fuege dieselben Variablen wie oben hinzu
7. Klicke **Create Background Worker**

Alternativ: Die Datei `render.yaml` im Repo konfiguriert alles automatisch via "Blueprints".

---

## Code auf GitHub hochladen (ohne Terminal)

1. Gehe zu [github.com/new](https://github.com/new) und erstelle ein neues Repository
2. Klicke **"uploading an existing file"**
3. Ziehe den gesamten Inhalt des `Discord`-Ordners per Drag & Drop hinein
4. Klicke **Commit changes**

**Wichtig:** Lade die `.env`-Datei NICHT hoch. Die Secrets traegst du direkt bei Railway/Render ein.

---

## Projektstruktur

```
Discord/
├── src/
│   ├── commands/       (7 Slash-Commands)
│   ├── events/         (4 Event-Handler)
│   ├── utils/          (Embed-Builder, XP-System)
│   └── data/           (JSON-Daten fuer Guides)
├── package.json
├── Procfile            (Railway)
├── render.yaml         (Render)
└── .env.example        (Vorlage fuer Umgebungsvariablen)
```
