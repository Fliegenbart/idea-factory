import { NextRequest, NextResponse } from "next/server";

interface ExportItem {
  id: number;
  name: string;
  email: string;
  status: string;
  created_at: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const items: ExportItem[] = body.items || [];

    if (items.length === 0) {
      return new NextResponse("Keine Daten zum Exportieren", { status: 400 });
    }

    // Generate CSV
    const headers = ["ID", "Name", "E-Mail", "Status", "Erstellt"];
    const csvRows = [headers.join(";")];

    for (const item of items) {
      const row = [
        item.id,
        `"${item.name.replace(/"/g, '""')}"`,
        `"${item.email.replace(/"/g, '""')}"`,
        item.status,
        item.created_at,
      ];
      csvRows.push(row.join(";"));
    }

    const csvContent = csvRows.join("\n");

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="export-${
          new Date().toISOString().split("T")[0]
        }.csv"`,
      },
    });
  } catch {
    return new NextResponse("Fehler beim Export", { status: 500 });
  }
}

export async function GET() {
  // Return demo data as CSV for simple GET requests
  const demoData = [
    {
      id: 1,
      name: "Demo User",
      email: "demo@example.com",
      status: "active",
      created_at: new Date().toISOString().split("T")[0],
    },
  ];

  const headers = ["ID", "Name", "E-Mail", "Status", "Erstellt"];
  const csvRows = [headers.join(";")];

  for (const item of demoData) {
    const row = [item.id, item.name, item.email, item.status, item.created_at];
    csvRows.push(row.join(";"));
  }

  const csvContent = csvRows.join("\n");

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="demo-export.csv"`,
    },
  });
}
