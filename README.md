# 🐑 El Borrego De Oro — Restaurant Website

Full-stack restaurant website with online ordering, customer reviews, and admin dashboard.

## Deploy to Railway

### Option 1: GitHub → Railway (Recommended)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "El Borrego De Oro website"
   git branch -M main
   git remote add origin https://github.com/MKBILL23/el-borrego-de-oro.git
   git push -u origin main
   ```

2. **Deploy on Railway:**
   - Go to [railway.app](https://railway.app) and sign in
   - Click **"New Project"** → **"Deploy from GitHub Repo"**
   - Select your `el-borrego-de-oro` repo
   - Railway will auto-detect the Dockerfile and deploy
   - Once built, click **"Generate Domain"** in Settings to get your live URL

### Option 2: Railway CLI

```bash
npm install -g @railway/cli
railway login
railway init
railway up
railway domain   # generates a public URL
```

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
├── index.html          # Entry HTML
├── src/
│   ├── main.jsx        # React mount
│   └── App.jsx         # Full application (menu, cart, checkout, reviews, admin)
├── Dockerfile          # Production container
├── railway.toml        # Railway config
├── vite.config.js      # Vite bundler config
└── package.json
```

## Features

- **Online Ordering** — Full cart system, pickup/delivery, checkout flow
- **Customer Reviews** — Display + submission with star ratings
- **Admin Dashboard** — Revenue stats, live order management, menu overview, review monitoring
- **Responsive** — Mobile-first design
- **Dark Luxury Theme** — Gold + black aesthetic with premium typography
