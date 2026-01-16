# Idea Factory

Eine lokale "Idea Factory", die täglich 3 Next.js-Prototypen scaffolded.

**Fokus:** Next.js-first, ultraschnell, lauffähige Demos. Alles lokal, DSGVO-freundlich.

## Quick Start

```bash
# 1. Abhängigkeiten installieren
npm install

# 2. Ideen generieren (10 Stück)
npm run generate

# 3. Top 3 Prototypen scaffolden
npm run scaffold

# 4. Prototypen starten
npm run start:all
```

Oder alles in einem Schritt:

```bash
npm run daily
```

## Projekt-Struktur

```
idea-factory/
├── inputs/                      # Input-Daten für Ideengenerierung
│   ├── topics.md                # Themengebiete
│   ├── clients.md               # Zielgruppen/Personas
│   ├── constraints.md           # Technische Einschränkungen
│   └── idea_patterns.md         # Bewährte Produkt-Patterns
│
├── state/                       # Aktueller Zustand
│   ├── active_topics.json       # Generierte Ideen
│   ├── last_run.json            # Letzter Lauf (Timestamp, Top 3)
│   └── ratings.csv              # Manuelle Bewertungen
│
├── templates/
│   └── nextjs-prototype/        # Das Basis-Template
│       ├── app/                 # Next.js App Router
│       ├── data/                # spec.json + demo.json
│       └── ...
│
├── scripts/
│   ├── generate_daily_ideas.ts  # Generiert 10 Ideen
│   ├── scaffold_prototypes.ts   # Erstellt Top 3 Prototypen
│   └── run_all.sh               # Startet alle Prototypen
│
├── prototypes/                  # Generierte Prototypen
│   └── YYYY-MM-DD/
│       ├── 01-idea-slug/
│       ├── 02-idea-slug/
│       └── 03-idea-slug/
│
├── docs/
│   ├── SYSTEM_PROMPTS.md        # LLM Prompt-Templates
│   └── SCORING.md               # Scoring-System Dokumentation
│
├── package.json
└── README.md
```

## Workflow

### 1. Ideen generieren

```bash
npm run generate
```

Liest die Input-Dateien und generiert 10 Ideen mit heuristischen Kombinationen.
Speichert die Ideen in `state/active_topics.json`.

**Output:**
- Liste aller 10 Ideen mit Score
- Top 3 IDs in `state/last_run.json`

### 2. Prototypen scaffolden

```bash
npm run scaffold
```

Nimmt die Top 3 Ideen und erstellt für jede einen Prototype-Ordner unter `prototypes/YYYY-MM-DD/`.

Jeder Prototype enthält:
- Vollständiges Next.js Projekt (kopiert vom Template)
- `data/spec.json` mit der Idee
- `CLAUDE_BRIEF.md` mit Implementierungsaufgaben

### 3. Prototypen starten

```bash
npm run start:all
```

Zeigt Befehle zum Starten der 3 Prototypen auf Ports 3001, 3002, 3003.

**Manuell:**

```bash
cd prototypes/YYYY-MM-DD/01-slug
npm install
npm run dev -- -p 3001
```

## Das Template

Jeder Prototype basiert auf `templates/nextjs-prototype/`:

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **ESLint**

### Seiten

| Route | Beschreibung |
|-------|--------------|
| `/` | Startseite - zeigt die Spec als formatierte Übersicht |
| `/demo` | Demo-Seite mit Formular, Tabelle und Export-Button |

### API Routes

| Route | Beschreibung |
|-------|--------------|
| `GET /api/export` | Demo-CSV Export |
| `POST /api/export` | Exportiert übergebene Items als CSV |

### Datendateien

| Datei | Beschreibung |
|-------|--------------|
| `/data/spec.json` | Die Idee/Spezifikation des Prototyps |
| `/data/demo.json` | Demo-Daten für die Tabelle |

## CLAUDE_BRIEF.md

Jeder Prototype enthält eine `CLAUDE_BRIEF.md` Datei mit:

- Kontext (Pfad, Idee)
- Aufgabenbeschreibung
- Definition of Done
- Implementierungshinweise

Diese Datei kann direkt an Claude übergeben werden, um den Prototype weiterzuentwickeln.

## Scoring

Ideen werden auf 6 Dimensionen bewertet (je 0-5 Punkte):

| Dimension | Frage |
|-----------|-------|
| Pain | Wie stark ist der Schmerz? |
| Reach | Wie viele haben das Problem? |
| Monetization | Wie leicht monetarisierbar? |
| Feasibility | Wie einfach umsetzbar? |
| Data | Funktioniert es lokal? |
| Fit | Passt es zu einem Prototype? |

**Gesamt: 0-30 Punkte**

Details: [docs/SCORING.md](docs/SCORING.md)

## Konfiguration

### Inputs anpassen

Bearbeite die Dateien in `inputs/`:

- `topics.md` - Themen hinzufügen/entfernen
- `clients.md` - Neue Zielgruppen definieren
- `constraints.md` - Einschränkungen anpassen
- `idea_patterns.md` - Neue Patterns definieren

### Template anpassen

Das Template in `templates/nextjs-prototype/` kann erweitert werden:

- Neue Komponenten hinzufügen
- Styling anpassen
- Zusätzliche API Routes

## Constraints

- **Keine externen APIs** - Alles lokal, DSGVO-freundlich
- **Keine Auth** - Prototypen haben kein Login
- **Keine Payment** - Keine Zahlungsintegration
- **macOS + Linux** - Plattformübergreifend

## Commands

| Command | Beschreibung |
|---------|--------------|
| `npm run generate` | Generiert 10 Ideen |
| `npm run scaffold` | Erstellt Top 3 Prototypen |
| `npm run daily` | generate + scaffold |
| `npm run start:all` | Zeigt Start-Befehle |
| `npm run clean` | Löscht alle Prototypen |

## Zukünftige Erweiterungen

- [ ] LLM-Integration für bessere Ideengenerierung (Ollama)
- [ ] Automatisches Rating durch LLM
- [ ] Mehr Templates (Dashboard, Kanban, etc.)
- [ ] Web-Interface für Ideen-Übersicht
- [ ] Automatische Tests für generierte Prototypen

## Lizenz

MIT
