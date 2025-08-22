# IconCraft AI - Deployment Guide

## Overview
IconCraft AI is a full-stack web application that generates professional icons using artificial intelligence. It features a two-step AI pipeline: OpenAI GPT-4 refines user concepts into detailed prompts, which are then used by Recraft AI to generate high-quality icons.

## Features
- 🎨 AI-powered icon generation
- 🔄 Smart fallback system (works even if APIs fail)
- 💫 Modern React frontend with TypeScript
- ⚡ Express.js backend with RESTful API
- 🎯 Professional UI with Tailwind CSS
- 📱 Responsive design

## Tech Stack
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express.js, TypeScript
- **AI Services**: OpenAI GPT-4, Recraft AI
- **Database**: PostgreSQL (Drizzle ORM)
- **State Management**: TanStack Query

## Environment Variables Required
```
OPENAI_API_KEY=your_openai_api_key
RECRAFT_API_KEY=your_recraft_api_key
PORT=5000
```

## Installation
1. Extract the archive
2. Install dependencies: `npm install`
3. Set up environment variables
4. Run development server: `npm run dev`

## Deployment Options
- **Vercel**: Deploy frontend and backend separately
- **Railway**: Full-stack deployment
- **Render**: Full-stack deployment
- **Heroku**: Full-stack deployment

## API Keys Setup
1. **OpenAI API Key**: Get from https://platform.openai.com/api-keys
2. **Recraft API Key**: Get from https://www.recraft.ai/

## GitHub Deployment Steps
1. Create new GitHub repository
2. Extract iconcraft-ai.tar.gz
3. Push files to repository
4. Deploy using your preferred platform
5. Add environment variables in deployment platform

The application includes smart fallbacks and will work even if API services are temporarily unavailable.