# Constraints - Idea Factory

Diese Datei definiert Einschränkungen und Anforderungen für generierte Ideen.

## Technische Constraints

### Must Have
- Next.js App Router
- TypeScript
- Tailwind CSS
- Lokale Datenhaltung (JSON/File-based)
- Keine externen API-Abhängigkeiten im MVP
- Lauffähig unter macOS und Linux

### Nice to Have
- SQLite als Alternative zu JSON
- Export-Funktionalität (CSV, JSON)
- Dark Mode Support
- Responsive Design

### Verboten im MVP
- Authentifizierung
- Payment Integration
- Cloud-Datenbanken
- Externe AI APIs
- E-Mail-Versand

## Business Constraints

### Scope
- MVP in 1-2 Stunden umsetzbar
- Maximal 5 Seiten pro Prototype
- Maximal 3 API Routes
- Einfaches Datenmodell (max 3 Entities)

### Fokus
- Eine Kernfunktion richtig machen
- Demo-Daten mitliefern
- Sofort verständlich beim ersten Aufruf

## UX Constraints

### Pflicht
- Klare Navigation
- Sichtbare Hauptaktion
- Feedback bei Aktionen

### Vermeiden
- Komplexe Formulare (max 5 Felder)
- Verschachtelte Navigation
- Leere Zustände ohne Guidance
