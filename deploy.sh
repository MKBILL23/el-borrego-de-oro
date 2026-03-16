#!/bin/bash
# Deploy El Borrego De Oro to GitHub → Railway
# Run: chmod +x deploy.sh && ./deploy.sh

echo "🐑 El Borrego De Oro — Deploying..."

git init
git config user.name "MKBILL23"
git config user.email "bencosmeluis2310@gmail.com"
git add .
git commit -m "🐑 El Borrego De Oro — restaurant website"
git branch -M main
git remote add origin https://github.com/MKBILL23/el-borrego-de-oro.git
git push -u origin main

echo ""
echo "✅ Pushed to GitHub!"
echo ""
echo "Next steps:"
echo "  1. Go to https://railway.app"
echo "  2. New Project → Deploy from GitHub Repo"
echo "  3. Select 'el-borrego-de-oro'"
echo "  4. Wait for build, then click 'Generate Domain'"
echo ""
echo "🎉 Done! Share the Railway URL with your customer."
