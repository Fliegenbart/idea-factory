#!/usr/bin/env npx ts-node

/**
 * scaffold_prototypes.ts
 *
 * Erstellt die Top 3 Prototypen basierend auf den generierten Ideen.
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

// Helper Functions
function copyDirSync(src: string, dest: string): void {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirSync(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[äöüß]/g, (c) => ({ ä: "ae", ö: "oe", ü: "ue", ß: "ss" }[c] || c))
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 30);
}

function generateClaudeBrief(idea: Idea, prototypeDir: string): string {
  return `# CLAUDE_BRIEF.md

## Kontext

Du arbeitest in folgendem Prototype-Ordner:
\`\`\`
${prototypeDir}
\`\`\`

Dieser Prototype wurde von der **Idea Factory** generiert.

## Aufgabe

Mache aus dem Template ein glaubwürdiges MVP entsprechend \`data/spec.json\`.

### Die Idee

- **Titel**: ${idea.title}
- **One-Liner**: ${idea.one_liner}
- **Zielgruppe**: ${idea.target_user}
- **Problem**: ${idea.problem}
- **Lösung**: ${idea.solution}
- **Score**: ${idea.score}/30

### MVP Scope

${idea.mvp_scope.map((s) => `- ${s}`).join("\n")}

### Non-Goals (NICHT implementieren)

${idea.non_goals.map((s) => `- ${s}`).join("\n")}

### Seiten

${idea.pages.map((s) => `- \`${s}\``).join("\n")}

### API Routes

${idea.api_routes.map((s) => `- \`${s}\``).join("\n")}

### Datenmodell

\`\`\`json
${JSON.stringify(idea.data_model, null, 2)}
\`\`\`

## Definition of Done

- [ ] \`npm install\` läuft ohne Fehler
- [ ] \`npm run dev\` startet den Dev-Server
- [ ] Startseite (\`/\`) zeigt die Spec an
- [ ] Demo-Seite (\`/demo\`) funktioniert mit Form + Table
- [ ] Export CSV funktioniert über \`/api/export\`
- [ ] README.md im Projekt erklärt den Start

## Implementierungs-Hinweise

1. **Startseite anpassen**: Passe den Titel und die Beschreibung in \`app/layout.tsx\` an
2. **Demo-Seite erweitern**: Passe die Felder im Formular an das Datenmodell an
3. **API Route**: Stelle sicher, dass der Export die richtigen Felder enthält
4. **Daten**: Erstelle passende Demo-Daten in \`data/demo.json\`

## Befehle

\`\`\`bash
# Installation
npm install

# Development
npm run dev

# Build
npm run build

# Lint
npm run lint
\`\`\`

## Dateien die du bearbeiten solltest

- \`app/layout.tsx\` - Titel und Navigation anpassen
- \`app/page.tsx\` - Falls nötig, Spec-Anzeige erweitern
- \`app/demo/page.tsx\` - Formular und Tabelle an Datenmodell anpassen
- \`app/api/export/route.ts\` - Export-Felder anpassen
- \`data/spec.json\` - Bereits vorbefüllt
- \`data/demo.json\` - Demo-Daten anpassen

---

*Generiert von Idea Factory am ${new Date().toISOString().split("T")[0]}*
`;
}

function updateLayoutTitle(prototypeDir: string, title: string): void {
  const layoutPath = path.join(prototypeDir, "app", "layout.tsx");
  let content = fs.readFileSync(layoutPath, "utf-8");

  // Update metadata title
  content = content.replace(
    /title: "Prototype"/,
    `title: "${title}"`
  );

  // Update nav title
  content = content.replace(
    /className="text-xl font-bold text-gray-900">\s*Prototype/,
    `className="text-xl font-bold text-gray-900">\n              ${title}`
  );

  fs.writeFileSync(layoutPath, content, "utf-8");
}

function updatePackageJson(prototypeDir: string, slug: string): void {
  const pkgPath = path.join(prototypeDir, "package.json");
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
  pkg.name = slug;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2), "utf-8");
}

// Main
function main(): void {
  console.log("=== Idea Factory: Scaffold Prototypes ===\n");

  // Read active topics
  const activeTopicsPath = path.join(__dirname, "..", "state", "active_topics.json");

  if (!fs.existsSync(activeTopicsPath)) {
    console.error("Fehler: Keine Ideen gefunden. Führe zuerst 'npm run generate' aus.");
    process.exit(1);
  }

  const activeTopics: ActiveTopics = JSON.parse(
    fs.readFileSync(activeTopicsPath, "utf-8")
  );

  if (activeTopics.ideas.length === 0) {
    console.error("Fehler: Keine Ideen in active_topics.json gefunden.");
    process.exit(1);
  }

  // Get top 3 ideas
  const top3 = activeTopics.ideas.slice(0, 3);
  console.log(`Erstelle ${top3.length} Prototypen:\n`);

  // Create date folder
  const today = new Date().toISOString().split("T")[0];
  const prototypesBaseDir = path.join(__dirname, "..", "prototypes", today);
  fs.mkdirSync(prototypesBaseDir, { recursive: true });

  const templateDir = path.join(__dirname, "..", "templates", "nextjs-prototype");

  if (!fs.existsSync(templateDir)) {
    console.error("Fehler: Template nicht gefunden unter", templateDir);
    process.exit(1);
  }

  // Create each prototype
  const createdPrototypes: { dir: string; idea: Idea; port: number }[] = [];

  top3.forEach((idea, index) => {
    const num = String(index + 1).padStart(2, "0");
    const slug = generateSlug(idea.title);
    const prototypeDir = path.join(prototypesBaseDir, `${num}-${slug}`);
    const port = 3001 + index;

    console.log(`${num}. ${idea.title}`);
    console.log(`   Score: ${idea.score}/30`);
    console.log(`   Ordner: ${prototypeDir}`);
    console.log(`   Port: ${port}\n`);

    // Copy template
    copyDirSync(templateDir, prototypeDir);

    // Write spec.json
    const specPath = path.join(prototypeDir, "data", "spec.json");
    fs.writeFileSync(specPath, JSON.stringify(idea, null, 2), "utf-8");

    // Update layout title
    updateLayoutTitle(prototypeDir, idea.title);

    // Update package.json name
    updatePackageJson(prototypeDir, slug);

    // Write CLAUDE_BRIEF.md
    const briefPath = path.join(prototypeDir, "CLAUDE_BRIEF.md");
    fs.writeFileSync(briefPath, generateClaudeBrief(idea, prototypeDir), "utf-8");

    createdPrototypes.push({ dir: prototypeDir, idea, port });
  });

  // Summary
  console.log("\n=== Prototypen erstellt ===\n");
  console.log("Nächste Schritte:\n");

  createdPrototypes.forEach(({ dir, idea, port }) => {
    console.log(`📁 ${idea.title}`);
    console.log(`   cd "${dir}"`);
    console.log(`   npm install`);
    console.log(`   npm run dev -- -p ${port}`);
    console.log(`   → http://localhost:${port}\n`);
  });

  console.log("Oder nutze: npm run start:all\n");

  // Write run info for run_all.sh
  const runInfoPath = path.join(prototypesBaseDir, ".run_info.json");
  fs.writeFileSync(
    runInfoPath,
    JSON.stringify(
      createdPrototypes.map(({ dir, port }) => ({ dir, port })),
      null,
      2
    ),
    "utf-8"
  );
}

main();
