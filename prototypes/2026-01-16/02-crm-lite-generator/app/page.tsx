import { promises as fs } from "fs";
import path from "path";

interface Spec {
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

async function getSpec(): Promise<Spec | null> {
  try {
    const filePath = path.join(process.cwd(), "data", "spec.json");
    const fileContents = await fs.readFile(filePath, "utf8");
    return JSON.parse(fileContents);
  } catch {
    return null;
  }
}

export default async function Home() {
  const spec = await getSpec();

  if (!spec) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Keine Spec gefunden
        </h1>
        <p className="text-gray-600">
          Bitte lege eine spec.json Datei im /data Ordner ab.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="border-b pb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
            Score: {spec.score}/30
          </span>
          <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {spec.template}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{spec.title}</h1>
        <p className="text-xl text-gray-600">{spec.one_liner}</p>
      </header>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Zielgruppe
          </h2>
          <p className="text-gray-600">{spec.target_user}</p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Problem</h2>
          <p className="text-gray-600">{spec.problem}</p>
        </div>
      </section>

      <section className="bg-blue-50 p-6 rounded-lg border border-blue-100">
        <h2 className="text-lg font-semibold text-blue-900 mb-3">Lösung</h2>
        <p className="text-blue-800">{spec.solution}</p>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            MVP Scope
          </h2>
          <ul className="space-y-2">
            {spec.mvp_scope.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-600">
                <span className="text-green-500 mt-1">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Non-Goals
          </h2>
          <ul className="space-y-2">
            {spec.non_goals.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2 text-gray-600">
                <span className="text-red-500 mt-1">✗</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Seiten</h2>
          <ul className="space-y-1">
            {spec.pages.map((page, idx) => (
              <li key={idx} className="text-gray-600 font-mono text-sm">
                {page}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            API Routes
          </h2>
          <ul className="space-y-1">
            {spec.api_routes.map((route, idx) => (
              <li key={idx} className="text-gray-600 font-mono text-sm">
                {route}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Datenmodell
          </h2>
          <ul className="space-y-1">
            {Object.entries(spec.data_model).map(([key, value], idx) => (
              <li key={idx} className="text-gray-600 text-sm">
                <span className="font-mono font-medium">{key}</span>:{" "}
                <span className="text-gray-500">{value}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-gray-100 p-6 rounded-lg">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">
          Raw Spec (JSON)
        </h2>
        <pre className="bg-gray-900 text-gray-100 p-4 rounded overflow-x-auto text-sm">
          {JSON.stringify(spec, null, 2)}
        </pre>
      </div>
    </div>
  );
}
