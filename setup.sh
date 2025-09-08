#!/bin/bash

echo ""
echo "=========================================="
echo "   3D SPACE KANBAN - SETUP SCRIPT"
echo "=========================================="
echo ""

echo "[1/3] Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo ""
    echo "ERROR: Failed to install dependencies!"
    echo "Please check your Node.js installation and try again."
    exit 1
fi

echo ""
echo "[2/3] Setup complete!"
echo ""
echo "[3/3] Starting development server..."
echo ""
echo "Opening 3D Space Kanban in your browser..."
echo "Navigate to: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop the server when done."
echo ""

npm run dev
