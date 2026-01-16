#!/bin/bash

# run_all.sh
# Startet alle 3 Prototypes (oder gibt Anweisungen)

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"
PROTOTYPES_DIR="$ROOT_DIR/prototypes"

# Get latest date folder
LATEST_DATE=$(ls -1 "$PROTOTYPES_DIR" 2>/dev/null | grep -E '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' | sort -r | head -1)

if [ -z "$LATEST_DATE" ]; then
    echo "Fehler: Keine Prototypen gefunden."
    echo "Führe zuerst aus:"
    echo "  npm run generate"
    echo "  npm run scaffold"
    exit 1
fi

DATE_DIR="$PROTOTYPES_DIR/$LATEST_DATE"
echo "=== Idea Factory: Starte Prototypen vom $LATEST_DATE ==="
echo ""

# Find prototype directories
PROTOTYPES=$(ls -1 "$DATE_DIR" | grep -E '^[0-9]{2}-' | head -3)

if [ -z "$PROTOTYPES" ]; then
    echo "Fehler: Keine Prototype-Ordner gefunden in $DATE_DIR"
    exit 1
fi

PORT=3001
echo "Gefundene Prototypen:"
echo ""

for PROTO in $PROTOTYPES; do
    PROTO_DIR="$DATE_DIR/$PROTO"
    echo "📁 $PROTO"
    echo "   Pfad: $PROTO_DIR"
    echo "   Port: $PORT"
    echo ""
    ((PORT++))
done

echo "=== Start-Befehle ==="
echo ""
echo "Option 1: Alle in separaten Terminals starten"
echo ""

PORT=3001
for PROTO in $PROTOTYPES; do
    PROTO_DIR="$DATE_DIR/$PROTO"
    echo "# Terminal $((PORT-3000)):"
    echo "cd \"$PROTO_DIR\" && npm install && npm run dev -- -p $PORT"
    echo ""
    ((PORT++))
done

echo "---"
echo ""
echo "Option 2: Mit & im Hintergrund (alle in einem Terminal)"
echo ""
echo "cd \"$DATE_DIR\""

PORT=3001
for PROTO in $PROTOTYPES; do
    echo "(cd \"$PROTO\" && npm install && npm run dev -- -p $PORT) &"
    ((PORT++))
done

echo ""
echo "---"
echo ""
echo "URLs nach dem Start:"
echo "  http://localhost:3001"
echo "  http://localhost:3002"
echo "  http://localhost:3003"
echo ""
echo "Tipp: Nutze 'npm install' einmal pro Prototype, danach nur 'npm run dev'"
