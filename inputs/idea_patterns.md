# Idea Patterns - Idea Factory

Diese Datei enthält bewährte Muster für SaaS/Tool-Ideen.

## Pattern 1: List + Detail + Export
**Beschreibung**: Einfache CRUD-App mit Listenansicht, Detailansicht und Export
**Beispiele**: Kontaktliste, Projektübersicht, Inventar
**Seiten**: Home (Liste), Detail Modal/Page, Export
**API**: GET /items, POST /items, GET /export

## Pattern 2: Dashboard + Metrics
**Beschreibung**: Übersichtsseite mit Key Metrics und einfacher Visualisierung
**Beispiele**: Sales Dashboard, Projekt-Status, Fitness-Tracker
**Seiten**: Dashboard, Settings
**API**: GET /metrics, GET /data

## Pattern 3: Form Wizard + Result
**Beschreibung**: Mehrstufiges Formular mit Ergebnis/Zusammenfassung
**Beispiele**: Quote Generator, Assessment, Onboarding
**Seiten**: Wizard Steps, Result/Summary
**API**: POST /submit, GET /result

## Pattern 4: Calendar + Events
**Beschreibung**: Kalenderbasierte Planung mit Event-Management
**Beispiele**: Content Calendar, Appointment Scheduler, Sprint Planning
**Seiten**: Calendar View, Event Detail, Settings
**API**: GET /events, POST /events

## Pattern 5: Kanban + Cards
**Beschreibung**: Board-basierte Organisation mit Drag & Drop (oder Simple Toggle)
**Beispiele**: Task Board, Pipeline, Content Status
**Seiten**: Board View, Card Detail
**API**: GET /cards, PATCH /cards/:id

## Pattern 6: Search + Filter + Results
**Beschreibung**: Durchsuchbare Sammlung mit Filteroptionen
**Beispiele**: Knowledge Base, Resource Library, Product Catalog
**Seiten**: Search/Browse, Detail View
**API**: GET /search, GET /items/:id

## Pattern 7: Input + Transform + Output
**Beschreibung**: Tool das Input transformiert und Output liefert
**Beispiele**: Markdown zu HTML, CSV Parser, Text Formatter
**Seiten**: Input Page, Output/Preview
**API**: POST /transform

## Pattern 8: Tracker + History
**Beschreibung**: Wiederholte Eingaben mit Verlaufsansicht
**Beispiele**: Habit Tracker, Mood Log, Time Logger
**Seiten**: Today View, History, Stats
**API**: POST /entries, GET /history

## Kombinierbare Elemente

### UI Components
- DataTable mit Sortierung
- Formulare (1-5 Felder)
- Cards/Tiles Grid
- Simple Charts (Bar, Line)
- Tabs/Accordion
- Modal/Drawer

### Actions
- Create/Add
- Edit/Update
- Delete
- Export (CSV/JSON)
- Filter/Search
- Sort

### Data Types
- Text/String
- Number/Currency
- Date/DateTime
- Boolean/Status
- Select/Enum
- Tags/Array
