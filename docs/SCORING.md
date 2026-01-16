# Scoring System - Idea Factory

Jede generierte Idee wird auf einer Skala von 0-30 Punkten bewertet.

## Dimensionen

### 1. Pain (0-5 Punkte)
**Frage:** Wie stark ist der Schmerz des Problems?

| Punkte | Beschreibung |
|--------|--------------|
| 0 | Kein echtes Problem, "nice to have" |
| 1 | Minimaler Schmerz, Workarounds existieren |
| 2 | Leichter Schmerz, manuelle Prozesse nerven |
| 3 | Mittlerer Schmerz, kostet Zeit oder Geld |
| 4 | Starker Schmerz, tägliches Ärgernis |
| 5 | Kritischer Schmerz, verhindert Arbeit |

### 2. Reach (0-5 Punkte)
**Frage:** Wie viele Menschen haben dieses Problem?

| Punkte | Beschreibung |
|--------|--------------|
| 0 | Sehr nischig (<100 potentielle Nutzer) |
| 1 | Kleine Nische (100-1.000) |
| 2 | Moderate Zielgruppe (1.000-10.000) |
| 3 | Gute Größe (10.000-100.000) |
| 4 | Große Zielgruppe (100.000-1M) |
| 5 | Massenmarkt (>1M potentielle Nutzer) |

### 3. Monetization (0-5 Punkte)
**Frage:** Wie leicht lässt sich damit Geld verdienen?

| Punkte | Beschreibung |
|--------|--------------|
| 0 | Keine Monetarisierung erkennbar |
| 1 | Schwierig zu monetarisieren (Werbung?) |
| 2 | Freemium möglich, Conversion fraglich |
| 3 | Klares Freemium-Modell |
| 4 | Guter B2B-Case, Teams zahlen gerne |
| 5 | Offensichtlicher Mehrwert, hohe Zahlungsbereitschaft |

### 4. Feasibility (0-5 Punkte)
**Frage:** Wie einfach ist die technische Umsetzung?

| Punkte | Beschreibung |
|--------|--------------|
| 0 | Extrem komplex, braucht Team + Monate |
| 1 | Sehr aufwändig, viele Integrationen |
| 2 | Aufwändig, aber machbar |
| 3 | Moderate Komplexität |
| 4 | Einfach, Standard-Patterns |
| 5 | Trivial, in Stunden umsetzbar |

### 5. Data (0-5 Punkte)
**Frage:** Funktioniert es ohne externe Daten/APIs?

| Punkte | Beschreibung |
|--------|--------------|
| 0 | Braucht zwingend externe APIs |
| 1 | Stark von externen Daten abhängig |
| 2 | Teilweise externe Daten nötig |
| 3 | Mit Demo-Daten nutzbar |
| 4 | Funktioniert komplett lokal |
| 5 | User-generierte Daten, perfekt lokal |

### 6. Fit (0-5 Punkte)
**Frage:** Passt es zu einem schnellen Prototype?

| Punkte | Beschreibung |
|--------|--------------|
| 0 | Braucht lange Feedback-Loops |
| 1 | Schwer demonstrierbar |
| 2 | Nur mit echten Daten überzeugend |
| 3 | Demo-fähig mit Einschränkungen |
| 4 | Gut demo-fähig |
| 5 | Perfekt für Prototype, sofort "Aha!" |

## Berechnung

```
Total Score = Pain + Reach + Monetization + Feasibility + Data + Fit
```

**Maximale Punktzahl: 30**

## Interpretation

| Score | Bewertung | Empfehlung |
|-------|-----------|------------|
| 25-30 | Exzellent | Sofort prototypen! |
| 20-24 | Sehr gut | Hohe Priorität |
| 15-19 | Gut | Gute Kandidaten |
| 10-14 | Okay | Bei Zeit umsetzen |
| 5-9 | Schwach | Überarbeiten oder verwerfen |
| 0-4 | Schlecht | Verwerfen |

## Beispiel-Bewertung

**Idee:** "Freelancer Invoice Generator"

| Dimension | Punkte | Begründung |
|-----------|--------|------------|
| Pain | 3 | Rechnungen schreiben nervt, aber gibt Tools |
| Reach | 4 | Viele Freelancer weltweit |
| Monetization | 4 | Klarer B2B-Case, Freelancer zahlen für Tools |
| Feasibility | 5 | Standard CRUD + PDF, einfach |
| Data | 5 | User gibt alles selbst ein |
| Fit | 4 | Gut demo-fähig mit Beispiel-Rechnung |

**Total: 25/30 - Exzellent!**

## Verwendung in der Idea Factory

### Aktuelle Implementierung (Heuristisch)

Im MVP werden Scores zufällig zwischen 15-28 vergeben. Dies simuliert eine realistische Verteilung für Testing-Zwecke.

### Zukünftige Implementierung (LLM)

1. LLM bewertet jede Dimension einzeln
2. LLM gibt kurze Begründung pro Dimension
3. Scores werden summiert
4. Top 3 nach Score werden für Scaffolding ausgewählt

### Manuelles Rating

In `state/ratings.csv` können manuelle Bewertungen erfasst werden:

```csv
id,date,pain,reach,monetization,feasibility,data,fit,total,notes
freelancer-invoice-abc,2024-01-15,3,4,4,5,5,4,25,"Sehr gute Idee, klarer Use Case"
```

Dies ermöglicht:
- Tracking über Zeit
- Vergleich von LLM vs. manueller Bewertung
- Verbesserung der Heuristiken
