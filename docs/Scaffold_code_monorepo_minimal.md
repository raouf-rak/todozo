## Scaffold code monorepo minimal (Next.js + Expo + backend starter)

Je vais te donner les fichiers de base (squelettes) pour démarrer. Tu peux les copier dans ton monorepo.

### Structure de dossier suggérée

```
/project-root
├─ apps
│   ├─ web
│   └─ mobile
├─ backend
├─ packages
│   ├─ ui
│   └─ common
├─ package.json
├─ tsconfig.json
├─ pnpm-workspace.yaml (ou yarn workspace config)
```

### Quelques fichiers exemples

#### `pnpm-workspace.yaml`

```yaml
packages:
  - "apps/*"
  - "backend"
  - "packages/*"
```

#### `package.json` (racine)

```json
{
  "name": "social-todo-app",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev:web": "pnpm --filter web dev",
    "dev:mobile": "pnpm --filter mobile start",
    "dev:backend": "pnpm --filter backend dev",
    "build:web": "pnpm --filter web build",
    "build:mobile": "pnpm --filter mobile build",
    "build:backend": "pnpm --filter backend build"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "eslint": "^8.0.0",
    "prettier": "^2.0.0"
  }
}
```

#### `apps/web/package.json`

```json
{
  "name": "web",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "react": "latest",
    "react-dom": "latest",
    "next": "latest",
    "i18next": "latest",
    "react-i18next": "latest",
    // etc.
  }
}
```

#### `apps/mobile/package.json`

```json
{
  "name": "mobile",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "start": "expo start",
    "android": "expo run:android",
    "ios": "expo run:ios"
  },
  "dependencies": {
    "react": "latest",
    "react-native": "latest",
    "expo": "latest",
    "i18next": "latest",
    "react-i18next": "latest"
  }
}
```

#### `backend/package.json`

```json
{
  "name": "backend",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "ts-node-dev src/index.ts",
    "build": "tsc"
  },
  "dependencies": {
    "express": "latest",
    "cors": "latest",
    "body-parser": "latest",
    "prisma": "latest",   // si tu utilises Prisma
    "pg": "latest"
  },
  "devDependencies": {
    "typescript": "latest",
    "@types/express": "latest",
    "@types/node": "latest"
  }
}
```

#### Exemple minimal de `backend/src/index.ts`

```ts
import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// endpoint utilisateur exemple
app.get('/api/users/me', (req, res) => {
  // TODO : récupérer à partir de session / token
  res.json({ id: 'user1', name: 'Alice' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
```