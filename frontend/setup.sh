#!/bin/bash

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found!"
    echo "Please run this script from the /app/frontend directory"
    exit 1
fi

echo "📦 Installing dependencies..."
yarn install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully!"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "=================================="
echo "Setup Complete!"
echo "=================================="
echo ""
echo "To start the application:"
echo ""
echo "1. Start PHP Backend (in terminal 1):"
echo "   cd /app/backend"
echo "   php -S localhost:8000"
echo ""
echo "2. Start React Frontend (in terminal 2):"
echo "   cd /app/frontend"
echo "   yarn start"
echo ""
echo "3. Open browser: http://localhost:3000"
echo ""
echo "=================================="
