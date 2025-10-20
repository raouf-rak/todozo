# Todozo - Setup Guide

## Prerequisites

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0 (Install with: `npm install -g pnpm`)
- **Git**
- **PostgreSQL** (for local development) or Railway account for hosted database

## Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url> todozo
cd todozo
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Environment Setup

Copy the example environment file and configure it:

```bash
cp .env.example .env
```

Edit `.env` with your actual values:
- Set `DATABASE_URL` to your PostgreSQL connection string
- Set `JWT_SECRET` to a secure random string
- Set `ANTHROPIC_API_KEY` if you have one (optional for initial setup)

### 4. Database Setup

Initialize the database with Prisma:

```bash
cd backend
pnpm prisma:generate
pnpm prisma:migrate
cd ..
```

### 5. Run Development Servers

**Option A: Run all services (recommended)**
```bash
pnpm dev
```

**Option B: Run services individually**

In separate terminals:

```bash
# Terminal 1 - Backend
pnpm dev:backend

# Terminal 2 - Web
pnpm dev:web

# Terminal 3 - Mobile (optional)
pnpm dev:mobile
```

## Access the Applications

- **Web App**: http://localhost:3000
- **Backend API**: http://localhost:4000
- **API Health Check**: http://localhost:4000/api/health
- **Mobile**: Expo DevTools will open automatically

## Project Structure

```
todozo/
├── apps/
│   ├── web/          # Next.js web application
│   └── mobile/       # Expo mobile application
├── backend/          # Express API server
├── packages/
│   ├── ui/           # Shared React components
│   └── common/       # Shared types and utilities
├── docs/             # Documentation
└── .github/          # GitHub Actions workflows
```

## Available Scripts

### Root Level

- `pnpm dev` - Run backend and web in parallel
- `pnpm dev:web` - Run Next.js web app
- `pnpm dev:mobile` - Run Expo mobile app
- `pnpm dev:backend` - Run Express backend
- `pnpm build` - Build all apps
- `pnpm lint` - Lint all apps
- `pnpm typecheck` - Type check all apps

### Backend Specific

```bash
cd backend
pnpm prisma:studio      # Open Prisma Studio (database GUI)
pnpm prisma:migrate     # Run database migrations
pnpm prisma:generate    # Generate Prisma client
```

## Database Setup (Railway)

1. Create an account at [Railway](https://railway.app)
2. Create a new project and add PostgreSQL
3. Copy the connection string
4. Update `DATABASE_URL` in your `.env` file
5. Run migrations: `cd backend && pnpm prisma:migrate`

## Mobile Development

### iOS (macOS only)

```bash
cd apps/mobile
pnpm ios
```

### Android

```bash
cd apps/mobile
pnpm android
```

### Web Preview

```bash
cd apps/mobile
pnpm web
```

## Troubleshooting

### Port Already in Use

If ports 3000 or 4000 are already in use:

```bash
# Change backend port in backend/.env
PORT=4001

# Next.js will prompt you to use a different port automatically
```

### Prisma Issues

If you encounter Prisma errors:

```bash
cd backend
pnpm prisma:generate
pnpm prisma:migrate
```

### Node Modules Issues

```bash
# Clean install
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

## Next Steps

1. Read the [Cahier des Charges](docs/CahierDesCharges.md) for feature specifications
2. Check the [Backlog](docs/Backlog_GitHub.md) for implementation tasks
3. Review the [Technical README](README.md) for architecture details
4. Start implementing features from the backlog!

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes
3. Run tests and linting: `pnpm lint && pnpm typecheck`
4. Commit with clear messages
5. Push and create a Pull Request

## Support

For issues or questions, please open an issue on GitHub.

