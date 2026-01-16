# Prototype

Ein generierter Next.js Prototype von der Idea Factory.

## Voraussetzungen

- Node.js 18+
- npm

## Installation

```bash
npm install
```

## Entwicklung

```bash
npm run dev
```

Die App läuft dann unter [http://localhost:3000](http://localhost:3000).

## Seiten

- `/` - Startseite mit Spec-Anzeige (liest `/data/spec.json`)
- `/demo` - Demo mit Formular, Tabelle und Export-Funktion

## API Routes

- `GET /api/export` - Demo-CSV Export
- `POST /api/export` - Exportiert übergebene Items als CSV

## Datendateien

- `/data/spec.json` - Die Spezifikation dieses Prototyps
- `/data/demo.json` - Demo-Daten für die Tabelle

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- ESLint
