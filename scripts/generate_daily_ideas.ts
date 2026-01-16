#!/usr/bin/env npx ts-node

/**
 * generate_daily_ideas.ts
 *
 * Generiert 10 Ideen basierend auf den Input-Dateien.
 * Nutzt heuristische Kombinationen (kein LLM).
 */

import * as fs from "fs";
import * as path from "path";

// Types
interface Idea {
  id: string;
  title: string;
  one_liner: string;
  target_user: string;
  problem: string;
  solution: string;
  mvp_scope: string[];
  non_goals: string[];
  pages: string[];
  api_routes: string[];
  data_model: Record<string, string>;
  score: number;
  template: string;
}

interface ActiveTopics {
  ideas: Idea[];
  generated_at: string;
  count: number;
}

interface LastRun {
  timestamp: string;
  top3_ids: string[];
  total_generated: number;
}

// Helper Functions
function readInputFile(filename: string): string {
  const filepath = path.join(__dirname, "..", "inputs", filename);
  try {
    return fs.readFileSync(filepath, "utf-8");
  } catch {
    console.error(`Warnung: Konnte ${filename} nicht lesen`);
    return "";
  }
}

function extractItems(content: string, sectionPrefix: string = "- "): string[] {
  const lines = content.split("\n");
  const items: string[] = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith(sectionPrefix)) {
      let item = trimmed.slice(sectionPrefix.length).split(":")[0].trim();
      // Remove markdown bold markers
      item = item.replace(/\*\*/g, "");
      if (item && item.length > 0) {
        items.push(item);
      }
    }
  }
  return items;
}

function extractPatterns(
  content: string
): { name: string; description: string }[] {
  const patterns: { name: string; description: string }[] = [];
  const patternRegex = /## Pattern \d+: (.+)\n\*\*Beschreibung\*\*: (.+)/g;
  let match;
  while ((match = patternRegex.exec(content)) !== null) {
    patterns.push({ name: match[1], description: match[2] });
  }
  return patterns;
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[äöüß]/g, (c) => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss" }[c] || c))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function randomPick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomScore(): number {
  // Score between 15 and 28 (realistic range)
  return Math.floor(Math.random() * 14) + 15;
}

// Idea Template Type
interface IdeaTemplate {
  titleTemplate: string;
  oneLineTemplate: string;
  problemTemplate: string;
  solutionTemplate: string;
  mvpScope: string[];
  nonGoals: string[];
  pages: string[];
  apiRoutes: string[];
  dataModel: Record<string, string>;
}

// Idea Templates - kombinierbare Bausteine
const ideaTemplates: IdeaTemplate[] = [
  {
    titleTemplate: "{topic} Manager für {client}",
    oneLineTemplate: "Ein einfaches Tool um {topic} zu verwalten",
    problemTemplate:
      "{client} haben Schwierigkeiten, ihre {topic} zu organisieren und zu überblicken",
    solutionTemplate:
      "Eine übersichtliche Web-App die {topic} an einem Ort sammelt und verwaltet",
    mvpScope: [
      "Liste aller Einträge mit Suchfunktion",
      "Formular zum Hinzufügen neuer Einträge",
      "Export als CSV",
    ],
    nonGoals: [
      "Multi-User Support",
      "Cloud-Synchronisation",
      "Mobile App",
    ],
    pages: ["/", "/add", "/export"],
    apiRoutes: ["GET /api/items", "POST /api/items", "GET /api/export"],
    dataModel: {
      id: "number",
      title: "string",
      description: "string",
      status: "enum",
      created_at: "date",
    },
  },
  {
    titleTemplate: "{topic} Dashboard",
    oneLineTemplate: "Überblick über alle {topic} Metriken auf einen Blick",
    problemTemplate:
      "{client} fehlt der schnelle Überblick über wichtige {topic} Kennzahlen",
    solutionTemplate:
      "Ein Dashboard das die wichtigsten {topic} Metriken visualisiert",
    mvpScope: [
      "Übersichtsseite mit Key Metrics",
      "Einfache Diagramme",
      "Daten-Import via JSON",
    ],
    nonGoals: ["Echtzeit-Updates", "Benutzerdefinierte Widgets", "Alerts"],
    pages: ["/", "/settings"],
    apiRoutes: ["GET /api/metrics", "POST /api/import"],
    dataModel: {
      metric_name: "string",
      value: "number",
      unit: "string",
      timestamp: "date",
    },
  },
  {
    titleTemplate: "{topic} Tracker",
    oneLineTemplate: "Tägliches Tracking von {topic} mit Verlaufsansicht",
    problemTemplate:
      "{client} wollen ihre {topic} über Zeit verfolgen, haben aber keine einfache Lösung",
    solutionTemplate:
      "Ein Tracker der tägliche Einträge ermöglicht und den Verlauf visualisiert",
    mvpScope: [
      "Tägliche Eingabe-Maske",
      "Kalender/Verlaufsansicht",
      "Einfache Statistiken",
    ],
    nonGoals: [
      "Erinnerungen/Notifications",
      "Gamification",
      "Social Features",
    ],
    pages: ["/", "/history", "/stats"],
    apiRoutes: ["GET /api/entries", "POST /api/entries", "GET /api/stats"],
    dataModel: {
      id: "number",
      date: "date",
      value: "number",
      notes: "string",
    },
  },
  {
    titleTemplate: "{topic} Generator",
    oneLineTemplate: "Generiert {topic} basierend auf Eingaben",
    problemTemplate:
      "{client} brauchen oft {topic}, aber die Erstellung ist mühsam",
    solutionTemplate:
      "Ein Wizard der durch Fragen führt und am Ende {topic} generiert",
    mvpScope: [
      "Schritt-für-Schritt Wizard",
      "Vorschau des Ergebnisses",
      "Download/Export",
    ],
    nonGoals: ["Templates speichern", "Versionierung", "Kollaboration"],
    pages: ["/", "/wizard", "/result"],
    apiRoutes: ["POST /api/generate", "GET /api/preview"],
    dataModel: {
      input_field_1: "string",
      input_field_2: "string",
      options: "json",
      output: "text",
    },
  },
  {
    titleTemplate: "{topic} Katalog",
    oneLineTemplate: "Durchsuchbarer Katalog für {topic}",
    problemTemplate:
      "{client} haben viele {topic} aber keine gute Möglichkeit sie zu finden",
    solutionTemplate:
      "Ein durchsuchbarer Katalog mit Filtern und Detailansichten",
    mvpScope: [
      "Suchfunktion mit Filtern",
      "Grid/Listen-Ansicht",
      "Detailseiten",
    ],
    nonGoals: ["Bewertungen", "Kommentare", "Personalisierung"],
    pages: ["/", "/[id]", "/search"],
    apiRoutes: ["GET /api/items", "GET /api/items/:id", "GET /api/search"],
    dataModel: {
      id: "number",
      name: "string",
      category: "string",
      tags: "array",
      details: "json",
    },
  },
];

// Main Generation Logic
function generateIdeas(): Idea[] {
  const topicsContent = readInputFile("topics.md");
  const clientsContent = readInputFile("clients.md");
  const patternsContent = readInputFile("idea_patterns.md");

  const topics = extractItems(topicsContent);
  const clients = extractItems(clientsContent);
  const patterns = extractPatterns(patternsContent);

  console.log(`Geladen: ${topics.length} Topics, ${clients.length} Clients, ${patterns.length} Patterns`);

  const ideas: Idea[] = [];
  const usedCombinations = new Set<string>();

  // Generate 10 unique ideas
  let attempts = 0;
  while (ideas.length < 10 && attempts < 100) {
    attempts++;

    const topic = randomPick(topics);
    const client = randomPick(clients);
    const template = randomPick(ideaTemplates);

    const combinationKey = `${topic}-${client}-${template.titleTemplate}`;
    if (usedCombinations.has(combinationKey)) continue;
    usedCombinations.add(combinationKey);

    const title = template.titleTemplate
      .replace("{topic}", topic)
      .replace("{client}", client);

    const idea: Idea = {
      id: generateSlug(title) + "-" + Date.now().toString(36).slice(-4),
      title,
      one_liner: template.oneLineTemplate.replace("{topic}", topic.toLowerCase()),
      target_user: client,
      problem: template.problemTemplate
        .replace("{client}", client)
        .replace("{topic}", topic.toLowerCase()),
      solution: template.solutionTemplate.replace("{topic}", topic.toLowerCase()),
      mvp_scope: template.mvpScope,
      non_goals: template.nonGoals,
      pages: template.pages,
      api_routes: template.apiRoutes,
      data_model: template.dataModel,
      score: randomScore(),
      template: "nextjs-prototype",
    };

    ideas.push(idea);
  }

  // Sort by score (descending)
  ideas.sort((a, b) => b.score - a.score);

  return ideas;
}

function saveIdeas(ideas: Idea[]): void {
  const stateDir = path.join(__dirname, "..", "state");

  // Save active_topics.json
  const activeTopics: ActiveTopics = {
    ideas,
    generated_at: new Date().toISOString(),
    count: ideas.length,
  };

  fs.writeFileSync(
    path.join(stateDir, "active_topics.json"),
    JSON.stringify(activeTopics, null, 2),
    "utf-8"
  );

  // Save last_run.json
  const lastRun: LastRun = {
    timestamp: new Date().toISOString(),
    top3_ids: ideas.slice(0, 3).map((i) => i.id),
    total_generated: ideas.length,
  };

  fs.writeFileSync(
    path.join(stateDir, "last_run.json"),
    JSON.stringify(lastRun, null, 2),
    "utf-8"
  );

  console.log(`\n✓ ${ideas.length} Ideen generiert und gespeichert`);
  console.log(`✓ Top 3 IDs: ${lastRun.top3_ids.join(", ")}`);
}

// Main
function main() {
  console.log("=== Idea Factory: Generiere tägliche Ideen ===\n");

  const ideas = generateIdeas();

  console.log("\n--- Generierte Ideen (nach Score sortiert) ---\n");
  ideas.forEach((idea, idx) => {
    console.log(`${idx + 1}. [${idea.score}/30] ${idea.title}`);
    console.log(`   ${idea.one_liner}`);
    console.log(`   Zielgruppe: ${idea.target_user}\n`);
  });

  saveIdeas(ideas);

  console.log("\n=== Fertig ===");
  console.log("Führe nun 'npm run scaffold' aus, um die Top 3 Prototypen zu erstellen.");
}

main();
