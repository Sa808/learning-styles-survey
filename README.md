# استبيان أنماط التعلم - المتوسطة العشرون بالدمام

A full-stack Arabic RTL survey application for classifying students' learning styles, behavioral patterns, and support levels. Built with React, Express, tRPC, and SQLite.

## Features

- **Student Survey**: 20-question questionnaire classifying learning style (visual/auditory/kinesthetic), behavioral pattern (initiative/shy/distracted/leadership), and support level (needs support/average/advanced)
- **Teacher Dashboard**: Password-protected dashboard with results table, charts, filters, CSV export, and educational recommendations
- **Arabic RTL**: Full right-to-left Arabic interface
- **SQLite Database**: Self-contained database requiring no external services

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Tailwind CSS, Radix UI, Recharts, Framer Motion |
| Backend | Express, tRPC v11, SuperJSON |
| Database | SQLite via better-sqlite3 + Drizzle ORM |
| Auth | JWT cookies (jose library) |
| Build | Vite (client), esbuild (server) |

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `TEACHER_PASSWORD` | PIN for teacher dashboard access | *(required)* |
| `JWT_SECRET` | Secret key for JWT token signing | `default-secret-change-me` |
| `PORT` | Server port | `3000` |
| `DATABASE_PATH` | Path to SQLite database file | `./data/survey.db` |

## Local Development

```bash
# Install dependencies
npm install

# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Deployment Options

### Option 1: Render.com (Recommended)

1. Push this repo to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com)
3. Click "New" > "Blueprint" and connect your repo
4. The `render.yaml` file will auto-configure everything
5. Set `TEACHER_PASSWORD` in environment variables

### Option 2: Railway

```bash
npm install -g @railway/cli
railway login
railway init
railway up
railway variables set TEACHER_PASSWORD=sa1234SA1234
railway variables set JWT_SECRET=$(openssl rand -hex 32)
```

### Option 3: Docker

```bash
docker build -t learning-survey .
docker run -p 3000:3000 \
  -e TEACHER_PASSWORD=sa1234SA1234 \
  -e JWT_SECRET=your-secret-key \
  -v survey-data:/app/data \
  learning-survey
```

### Option 4: Vercel (Serverless)

> Note: Requires adapting the Express server to Vercel serverless functions. SQLite may not persist across invocations on Vercel.

### Option 5: Any Node.js Host (VPS, DigitalOcean, etc.)

```bash
npm install
npm run build
TEACHER_PASSWORD=sa1234SA1234 JWT_SECRET=your-secret npm start
```

## Teacher Dashboard Access

- Navigate to `/dashboard`
- Enter the configured `TEACHER_PASSWORD` (default: `sa1234SA1234`)
- View results, charts, recommendations, export CSV, and print reports

## Project Structure

```
├── client/              # React frontend
│   ├── src/
│   │   ├── pages/       # Home, Survey, SurveyResult, Dashboard
│   │   ├── components/  # UI components (shadcn/ui)
│   │   └── lib/         # tRPC client, utilities
│   └── index.html
├── server/              # Express + tRPC backend
│   ├── index.ts         # Server entry point
│   ├── routers.ts       # tRPC routes (survey, dashboard, teacher auth)
│   └── db.ts            # SQLite database operations
├── shared/              # Shared types and constants
│   ├── survey.ts        # Questions, classification logic, recommendations
│   ├── const.ts         # Shared constants
│   └── types.ts         # TypeScript types
├── drizzle/             # Database schema
│   └── schema.ts        # Drizzle ORM schema (SQLite)
├── Dockerfile           # Docker deployment
├── render.yaml          # Render.com blueprint
└── package.json
```
