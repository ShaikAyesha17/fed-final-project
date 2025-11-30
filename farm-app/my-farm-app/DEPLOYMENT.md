# FarmValue - Vercel Deployment Guide

## Overview
The app is now configured to work on Vercel with serverless functions for the backend.

## What Changed
1. Created serverless API functions in `/api` folder:
   - `/api/data.js` - Get/save all data
   - `/api/login.js` - User login
   - `/api/signup.js` - User registration

2. Added `vercel.json` for configuration
3. Updated API URLs to work in both development and production

## How to Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy from the project folder:
```bash
cd my-farm-app
vercel
```

4. Follow the prompts and your app will be deployed!

### Option 2: Deploy via Vercel Dashboard

1. Go to https://vercel.com
2. Sign up or login
3. Click "Add New Project"
4. Import your Git repository (GitHub, GitLab, or Bitbucket)
5. Vercel will auto-detect the settings
6. Click "Deploy"

## Important Notes

### Data Persistence
⚠️ **Important**: Vercel serverless functions use `/tmp` storage which is **ephemeral**. This means:
- Data is stored temporarily during function execution
- Data may be lost between deployments or after inactivity
- For production, you should use a database

### Recommended for Production
For a real production app, replace the file-based storage with:
- **MongoDB Atlas** (free tier available)
- **Supabase** (PostgreSQL, free tier)
- **Firebase** (NoSQL, free tier)
- **PlanetScale** (MySQL, free tier)

## Local Development
To run locally with the serverless functions:
```bash
npm run dev:all
```

This runs both:
- Frontend: http://localhost:5173
- Backend: http://localhost:3001

## Environment Variables
The app automatically detects the environment:
- **Development**: Uses `http://localhost:3001/api`
- **Production**: Uses `/api` (relative URLs)

## Build Command
Vercel will automatically use:
```bash
npm run build
```

## Output Directory
```
dist
```

## Framework Preset
Vite

## After Deployment
Your app will be available at:
```
https://your-project-name.vercel.app
```

All API endpoints will work at:
```
https://your-project-name.vercel.app/api/data
https://your-project-name.vercel.app/api/login
https://your-project-name.vercel.app/api/signup
```
