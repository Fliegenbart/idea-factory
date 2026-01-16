# CLAUDE_BRIEF.md

## Kontext

Du arbeitest in folgendem Prototype-Ordner:
```
/Users/davidwegener/idea-factory/prototypes/2026-01-16/03-crm-lite-generator
```

Dieser Prototype wurde von der **Idea Factory** generiert.

## Aufgabe

Mache aus dem Template ein glaubwürdiges MVP entsprechend `data/spec.json`.

### Die Idee

- **Titel**: CRM Lite Generator
- **One-Liner**: Generiert crm lite basierend auf Eingaben
- **Zielgruppe**: Agentur
- **Problem**: Agentur brauchen oft crm lite, aber die Erstellung ist mühsam
- **Lösung**: Ein Wizard der durch Fragen führt und am Ende crm lite generiert
- **Score**: 24/30

### MVP Scope

- Schritt-für-Schritt Wizard
- Vorschau des Ergebnisses
- Download/Export

### Non-Goals (NICHT implementieren)

- Templates speichern
- Versionierung
- Kollaboration

### Seiten

- `/`
- `/wizard`
- `/result`

### API Routes

- `POST /api/generate`
- `GET /api/preview`

### Datenmodell

```json
{
  "input_field_1": "string",
  "input_field_2": "string",
  "options": "json",
  "output": "text"
}
```

## Definition of Done

- [ ] `npm install` läuft ohne Fehler
- [ ] `npm run dev` startet den Dev-Server
- [ ] Startseite (`/`) zeigt die Spec an
- [ ] Demo-Seite (`/demo`) funktioniert mit Form + Table
- [ ] Export CSV funktioniert über `/api/export`
- [ ] README.md im Projekt erklärt den Start

## Implementierungs-Hinweise

1. **Startseite anpassen**: Passe den Titel und die Beschreibung in `app/layout.tsx` an
2. **Demo-Seite erweitern**: Passe die Felder im Formular an das Datenmodell an
3. **API Route**: Stelle sicher, dass der Export die richtigen Felder enthält
4. **Daten**: Erstelle passende Demo-Daten in `data/demo.json`

## Befehle

```bash
# Installation
npm install

# Development
npm run dev

# Build
npm run build

# Lint
npm run lint
```

## Dateien die du bearbeiten solltest

- `app/layout.tsx` - Titel und Navigation anpassen
- `app/page.tsx` - Falls nötig, Spec-Anzeige erweitern
- `app/demo/page.tsx` - Formular und Tabelle an Datenmodell anpassen
- `app/api/export/route.ts` - Export-Felder anpassen
- `data/spec.json` - Bereits vorbefüllt
- `data/demo.json` - Demo-Daten anpassen

---

*Generiert von Idea Factory am 2026-01-16*
