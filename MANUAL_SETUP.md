# Todozo - Manual Setup Guide

This guide provides step-by-step instructions for manually setting up the Todozo project without using the automated script.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Initialization](#project-initialization)
3. [Backend Setup](#backend-setup)
4. [Web App Setup](#web-app-setup)
5. [Mobile App Setup](#mobile-app-setup)
6. [Shared Packages Setup](#shared-packages-setup)
7. [Git and GitHub Setup](#git-and-github-setup)
8. [Final Steps](#final-steps)

## Prerequisites

Ensure you have the following installed:

- **Node.js** >= 18.0.0 ([Download](https://nodejs.org/))
- **pnpm** >= 8.0.0 (Install: `npm install -g pnpm`)
- **Git** ([Download](https://git-scm.com/))
- **PostgreSQL** (local) or Railway account ([Sign up](https://railway.app))

## Project Initialization

### 1. Create Project Directory

```bash
mkdir todozo
cd todozo
```

### 2. Initialize Git

```bash
git init
git checkout -b main
```

### 3. Create Root Configuration Files

**Create `pnpm-workspace.yaml`:**

```yaml
packages:
  - "apps/*"
  - "backend"
  - "packages/*"
```

**Create root `package.json`:**

```json
{
  "name": "todozo",
  "private": true,
  "version": "0.1.0",
  "description": "Todozo - Social To-Do App with AI Companion",
  "scripts": {
    "dev": "concurrently \"pnpm dev:backend\" \"pnpm dev:web\"",
    "dev:web": "pnpm --filter web dev",
    "dev:mobile": "pnpm --filter mobile start",
    "dev:backend": "pnpm --filter backend dev",
    "build": "pnpm build:backend && pnpm build:web",
    "build:web": "pnpm --filter web build",
    "build:mobile": "pnpm --filter mobile build",
    "build:backend": "pnpm --filter backend build",
    "lint": "pnpm --filter \"./apps/**\" lint && pnpm --filter backend lint",
    "typecheck": "pnpm --filter \"./apps/**\" typecheck && pnpm --filter backend typecheck"
  },
  "devDependencies": {
    "@types/node": "^20.10.0",
    "concurrently": "^8.2.2",
    "eslint": "^8.55.0",
    "prettier": "^3.1.0",
    "typescript": "^5.3.3"
  }
}
```

**Create `tsconfig.json`:**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020"],
    "module": "commonjs",
    "moduleResolution": "node",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true
  }
}
```

**Create `.gitignore`:** (See the generated file in the project)

**Create `.env.example`:** (See the generated file in the project)

### 4. Install Root Dependencies

```bash
pnpm install
```

## Backend Setup

### 1. Create Backend Directory Structure

```bash
mkdir -p backend/src/{routes,middleware,services,controllers}
mkdir -p backend/prisma
```

### 2. Create Backend Files

All backend files have been created in the project. Key files:
- `backend/package.json`
- `backend/src/index.ts`
- `backend/prisma/schema.prisma`
- `backend/src/routes/*.ts`
- `backend/src/middleware/*.ts`

### 3. Install Backend Dependencies

```bash
cd backend
pnpm install
cd ..
```

### 4. Setup Database

```bash
cd backend

# Generate Prisma Client
pnpm prisma:generate

# Run migrations (requires DATABASE_URL in .env)
pnpm prisma:migrate

cd ..
```

## Web App Setup

### 1. Create Web Directory Structure

```bash
mkdir -p apps/web/{app,components,lib,locales}
```

### 2. Create Web App Files

All web app files have been created. Key files:
- `apps/web/package.json`
- `apps/web/app/page.tsx`
- `apps/web/app/layout.tsx`
- `apps/web/components/LanguageSwitcher.tsx`
- `apps/web/lib/i18n.ts`
- `apps/web/locales/fr.json` and `apps/web/locales/en.json`

### 3. Install Web Dependencies

```bash
cd apps/web
pnpm install
cd ../..
```

## Mobile App Setup

### 1. Create Mobile Directory Structure

```bash
mkdir -p apps/mobile/{screens,components,lib,locales,assets}
```

### 2. Create Mobile App Files

All mobile files have been created. Key files:
- `apps/mobile/package.json`
- `apps/mobile/App.tsx`
- `apps/mobile/app.json`
- `apps/mobile/screens/*.tsx`
- `apps/mobile/lib/i18n.ts`

### 3. Install Mobile Dependencies

```bash
cd apps/mobile
pnpm install
cd ../..
```

### 4. Create Placeholder Assets

```bash
cd apps/mobile

# Create placeholder images (you'll need to replace these with actual images)
mkdir -p assets
touch assets/icon.png
touch assets/splash.png
touch assets/adaptive-icon.png
touch assets/favicon.png

cd ../..
```

## Shared Packages Setup

### 1. Create Common Package

```bash
mkdir -p packages/common/src/{types,utils}
```

Files created:
- `packages/common/package.json`
- `packages/common/src/types/index.ts`
- `packages/common/src/utils/index.ts`
- `packages/common/src/constants/index.ts`

```bash
cd packages/common
pnpm install
pnpm build
cd ../..
```

### 2. Create UI Package

```bash
mkdir -p packages/ui/src
```

Files created:
- `packages/ui/package.json`
- `packages/ui/src/Button.tsx`
- `packages/ui/src/Card.tsx`
- `packages/ui/src/Input.tsx`

```bash
cd packages/ui
pnpm install
pnpm build
cd ../..
```

## Git and GitHub Setup

### 1. Create GitHub Workflows

```bash
mkdir -p .github/workflows
```

Files created:
- `.github/workflows/ci.yml`
- `.github/workflows/deploy-preview.yml`
- `.github/PULL_REQUEST_TEMPLATE.md`

### 2. Create Git Branches

```bash
# Create dev branch
git checkout -b dev

# Create staging branch
git checkout -b staging

# Return to main
git checkout main
```

### 3. Initial Commit

```bash
git add .
git commit -m "Initial commit: Todozo monorepo scaffold

- Setup Next.js web app with Tailwind CSS and i18n
- Setup Expo mobile app with i18n
- Setup Express backend with Prisma and TypeScript
- Create shared packages (ui and common)
- Configure GitHub Actions CI/CD
- Add comprehensive documentation"
```

### 4. Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository named `todozo`
2. Don't initialize with README (we have our own)
3. Connect your local repo:

```bash
git remote add origin https://github.com/YOUR_USERNAME/todozo.git
git push -u origin main
git push origin dev
git push origin staging
```

### 5. Setup Branch Protection (on GitHub)

1. Go to Settings > Branches
2. Add branch protection rule for `main`:
   - Require pull request reviews
   - Require status checks to pass
   - Require branches to be up to date
3. Repeat for `staging`

## Final Steps

### 1. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` with your actual values:
- `DATABASE_URL`: Your PostgreSQL connection string
- `JWT_SECRET`: A secure random string
- `ANTHROPIC_API_KEY`: Your Anthropic API key (optional initially)

### 2. Setup Railway Database (Optional)

1. Visit [Railway](https://railway.app) and create an account
2. Create new project → Add PostgreSQL
3. Copy the DATABASE_URL
4. Update `.env` with the connection string

### 3. Run Initial Build

```bash
pnpm install
pnpm build
```

### 4. Start Development

```bash
pnpm dev
```

### 5. Verify Setup

- Web: http://localhost:3000
- API: http://localhost:4000/api/health
- Prisma Studio: `cd backend && pnpm prisma:studio`

## Troubleshooting

### Common Issues

**1. Prisma Client Not Generated**
```bash
cd backend
pnpm prisma:generate
```

**2. Port Already in Use**
```bash
# Kill process on port 4000 (backend)
# Windows
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:4000 | xargs kill
```

**3. Module Not Found Errors**
```bash
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

**4. TypeScript Errors in Packages**
```bash
cd packages/common && pnpm build
cd ../ui && pnpm build
cd ../..
```

## Next Steps

1. ✅ Project structure created
2. ✅ Dependencies installed
3. ✅ Git initialized with branches
4. ✅ GitHub Actions configured
5. 🚀 Start implementing features from `docs/Backlog_GitHub.md`!

## Need Help?

- Check `SETUP.md` for quick start guide
- Review `README.md` for architecture overview
- Read `docs/CahierDesCharges.md` for specifications
- Open an issue on GitHub

Happy coding! 🎉

