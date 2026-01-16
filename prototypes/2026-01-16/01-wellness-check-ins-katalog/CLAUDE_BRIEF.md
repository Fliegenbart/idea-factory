# CLAUDE_BRIEF.md

## Kontext

Du arbeitest in folgendem Prototype-Ordner:
```
/Users/davidwegener/idea-factory/prototypes/2026-01-16/01-wellness-check-ins-katalog
```

Dieser Prototype wurde von der **Idea Factory** generiert.

## Aufgabe

Mache aus dem Template ein glaubwürdiges MVP entsprechend `data/spec.json`.

### Die Idee

- **Titel**: Wellness Check-ins Katalog
- **One-Liner**: Durchsuchbarer Katalog für wellness check-ins
- **Zielgruppe**: Ehrenamtlicher
- **Problem**: Ehrenamtlicher haben viele wellness check-ins aber keine gute Möglichkeit sie zu finden
- **Lösung**: Ein durchsuchbarer Katalog mit Filtern und Detailansichten
- **Score**: 26/30

### MVP Scope

- Suchfunktion mit Filtern
- Grid/Listen-Ansicht
- Detailseiten

### Non-Goals (NICHT implementieren)

- Bewertungen
- Kommentare
- Personalisierung

### Seiten

- `/`
- `/[id]`
- `/search`

### API Routes

- `GET /api/items`
- `GET /api/items/:id`
- `GET /api/search`

### Datenmodell

```json
{
  "id": "number",
  "name": "string",
  "category": "string",
  "tags": "array",
  "details": "json"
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
