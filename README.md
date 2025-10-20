Voici un **README technique** + **diagrammes d’architecture** pour ton application. Tu peux intégrer ce contenu dans un fichier `README.md` à côté de ton `CahierDesCharges.md`, ou dans `/docs/README-tech.md`.

---

# README Technique — Application « Social To-Do + IA Companion »

## Table des matières

1. Contexte
2. Architecture globale
3. Schéma de déploiement / Infra
4. Schéma de base de données (modèle)
5. Endpoints API principaux
6. Internationalisation (FR/EN)
7. IA Companion & agents
8. Monorepo & organisation code
9. CI/CD & déploiement multi-plateformes
10. Bonnes pratiques et normes
11. Prochaines étapes

---

## 1. Contexte

Cette application multiplateforme (Web, Mobile, Desktop) combine gestion de tâches + réseau social des réalisations quotidiennes + companion IA. Le but est de lancer rapidement une version MVP gratuite ou à coût minimal, puis d’évoluer vers un produit plus complet.
Langues : français et anglais (internationalisation prête).
Stack gratuite/low-cost pour démarrage, donc choix de Railway Postgres, Anthropic API pour IA prototype, etc.

---

## 2. Architecture globale

Voici comment les composants principaux interagissent :

![Image](https://acropolium.com/img/articles/modern-web-app-architecture/img02.jpg)

![Image](https://www.workingsoftware.dev/content/images/size/w1200/2022/12/Untitled-2022-05-21-1141.png)

![Image](https://media.licdn.com/dms/image/v2/C4D12AQHh6l0xkbhTPg/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1622931040032?e=2147483647\&t=KP6s82dMHXyOTcVsNCkKypBjIlQSWYCqI4ucfTrzTJg\&v=beta)

![Image](https://miro.medium.com/1%2Am3jEkdc9SKTK6vNPhRHCqg.jpeg)

![Image](https://talent500.com/blog/wp-content/uploads/sites/42/2025/07/fullstack.png)

![Image](https://miro.medium.com/1%2ASMwZyk2i81uN9aj5G4vSZQ.png)

### Description

* Frontend Web (Next.js) / Mobile (Expo) / Desktop (Tauri) : tous communiquent avec le backend via API REST/GraphQL.
* Backend/API (Node.js, TypeScript) héberge la logique métier, l’auth, les endpoints, la connexion à la base.
* Base de données (Railway Postgres) stocke les utilisateurs, tâches, posts, relations followers, etc.
* Stockage fichiers/médias (S3-compatible ou équivalent).
* IA Companion service (Anthropic) : une couche de service qui dialogue avec l’API IA et fournit des suggestions.
* Monorepo pour partager composants UI + logic entre plateformes.
* CI/CD & déploiement vers Vercel (frontend) + Railway (backend) + builds mobiles/desktop automatisés.

---

## 3. Schéma de déploiement / Infrastructure

![Image](https://cdn-ilcdecb.nitrocdn.com/yttubmDMzxAtNQKtQKoqEmxCuRzwLZxI/assets/images/optimized/rev-05a458b/www.intellectsoft.net/blog/wp-content/uploads/web-application-architecture-diagram-2.png)

![Image](https://b4130876.smushcdn.com/4130876/wp-content/uploads/2025/01/MVC-Architecture-in-Rails.webp?lossy=2\&strip=1\&webp=1)

![Image](https://media2.dev.to/dynamic/image/width%3D1000%2Cheight%3D420%2Cfit%3Dcover%2Cgravity%3Dauto%2Cformat%3Dauto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fcwuwg19hcudnvlrssagm.png)

![Image](https://d2908q01vomqb2.cloudfront.net/7719a1c782a1ba91c031a682a0a2f8658209adbf/2022/03/27/1-ArchitectureDiagram.png)

* Environnements : `dev` (branches feature), `staging` (branch staging), `production` (branch main).
* Backend & API déployés sur Railway.
* Frontend Web sur Vercel.
* Mobile via Expo/EAS + TestFlight/Google Play pour tests puis production.
* Desktop via Tauri build CI → publication sur GitHub Releases.
* CI/CD via GitHub Actions avec workflows : build/test, preview deploy, release multi-platform.

---

## 4. Schéma de base de données (modèle)

Voici un modèle simplifié des tables principales :

```
Users
  - id (PK)
  - email
  - name
  - avatarUrl
  - language (enum: 'fr','en')
  - isPublicProfile (bool)
  - streakCount (int)
  - createdAt, updatedAt

Tasks
  - id (PK)
  - userId (FK → Users)
  - title
  - description
  - dueDate (timestamp)
  - repeatRule (string / nullable)    // e.g., RRULE
  - status (enum: 'pending','done','skipped')
  - createdAt, updatedAt

Posts
  - id (PK)
  - userId (FK → Users)
  - taskId (FK → Tasks, nullable)    // post may link to task or be generic
  - content (text)
  - imageUrl (string, nullable)
  - isPublic (bool)
  - createdAt, updatedAt

Followers
  - id (PK)
  - followerId (FK → Users)
  - followingId (FK → Users)
  - createdAt

Badges
  - id (PK)
  - name
  - description
  - iconUrl

UserBadges
  - id (PK)
  - userId (FK → Users)
  - badgeId (FK → Badges)
  - awardedAt

IAInteractions
  - id (PK)
  - userId (FK → Users)
  - inputPrompt (text)
  - outputResponse (text)
  - createdAt
```

### Relations clés

* Un utilisateur peut avoir plusieurs tâches, plusieurs posts, plusieurs badges.
* Un post peut être associé à une tâche ou non.
* Followers établissent la relation sociale.
* IAInteractions journalisent l’usage du compagnon IA.

---

## 5. Endpoints API principaux

Basé sur les meilleures pratiques REST (ressources, verbes HTTP) ([Microsoft Learn][1])

### Auth

* `POST /api/auth/signup` : créer compte
* `POST /api/auth/login` : login
* `GET /api/auth/me` : récupérer profil connecté

### Utilisateur

* `GET /api/users/{userId}` : obtenir profil public
* `PATCH /api/users/{userId}` : mettre à jour profil (auth utilisateur)
* `GET /api/users/{userId}/followers` : liste abonnés
* `GET /api/users/{userId}/following` : liste personnes suivies
* `POST /api/users/{userId}/follow` : suivre / unfollow

### Tâches

* `GET /api/tasks` : lister tâches utilisateur (filtré)
* `POST /api/tasks` : créer tâche
* `GET /api/tasks/{taskId}` : détails tâche
* `PATCH /api/tasks/{taskId}` : mettre à jour tâche
* `DELETE /api/tasks/{taskId}` : supprimer tâche

### Posts

* `GET /api/posts/feed/following` : feed des personnes suivies
* `GET /api/posts/feed/public` : feed public
* `POST /api/posts` : créer post
* `GET /api/posts/{postId}` : détails post
* `PATCH /api/posts/{postId}` : mettre à jour post (utilisateur)
* `DELETE /api/posts/{postId}` : supprimer post
* `POST /api/posts/{postId}/like` : like post
* `POST /api/posts/{postId}/comment` : commenter

### Badges / Leaderboards

* `GET /api/badges` : liste badges disponibles
* `GET /api/users/{userId}/badges` : badges utilisateur
* (v2) `GET /api/leaderboards` : classement

### IA Companion

* `POST /api/ia/suggest-tasks` : envoyer prompt → obtenir suggestions tâches
* `POST /api/ia/create-task` : (v2) créer tâche via agent (si autorisé)

---

## 6. Internationalisation (FR / EN)

* Utiliser i18next (ou équivalent) dans frontend pour traduire UI.
* Fichiers de traduction : `/locales/fr.json`, `/locales/en.json`.
* Sélection de langue : paramètre utilisateur + détection navigateur/mobile.
* Le backend renvoie toujours des champs standardisés ; l’internationalisation concerne l’UI + messages côté client.
* Conserver structure prête pour ajout d’autres langues.

---

## 7. IA Companion & Agents

* Phase prototype (v1) : l’agent IA utilise l’API d’Anthropic (Claude) pour générer suggestions.

* Flow : utilisateur envoie requête → backend relaie à Anthropic → backend stocke interaction → frontend affiche réponse → utilisateur valide action.

* Préparer future compatibilité avec Model Context Protocol (MCP) pour actions automatisées et multi-agents (lire la spec MCP).

* Permissions agent à implémenter : scopes, journalisation, révocation.

* Stockage IAInteractions (voir DB schema).

* Endpoint distinct `api/ia/…` pour isoler logique IA.

---

## 8. Monorepo & organisation code

* Utiliser `pnpm workspaces` ou `yarn workspaces` pour partager code entre apps/web/mobile/desktop.
* Structure recommandée (voir section 4).
* Les composants UI partagés (buttons, cards, modals) dans `packages/ui`.
* Types et utilitaires partagés dans `packages/common`.
* API client dans `packages/api-client`.
* Backend séparé sous `/backend`.
* Chaque app (`/apps/web`, `/apps/mobile`, `/apps/desktop`) a son propre `package.json` mais partage la config monorepo.

---

## 9. CI/CD & déploiement multi-plateformes

* **GitHub Actions** pour automatiser build / test / release.
* Branches : `main` (prod), `staging`, `feature/*`. Branch protection activée.
* workflows :

  * `ci.yml` (lint + tests + build)
  * `preview.yml` (déploiement preview sur Vercel/Railway)
  * `release.yml` (tag → build web/mobile/desktop + publication)
* Déploiement :

  * Web : Vercel
  * Mobile : Expo/EAS → TestFlight/Google Play
  * Desktop : Tauri build → GitHub Releases
* Variables d’environnement stockées dans GitHub Secrets + plateformes d’hébergement.
* Monitoring : Sentry (frontend + backend), logs backend.

---

## 10. Bonnes pratiques et normes

* API REST : suivre principes RESTful (ressources, verbes, stateless) ([Microsoft Learn][1])
* Versioning des API (ex. `/api/v1/…`) pour éviter rupture des clients.
* Documenter API (OpenAPI/Swagger).
* Coder lisiblement, tests unitaires/integ, coverage minimale.
* Séparation des environnements, backups DB, plan de montée en charge.
* Architecture diagramme clair = communication + alignement équipe ([vFunction][2])
* Internationalisation dès le départ, éviter “bolting on” plus tard.
* Sécurité IA : logs, consent, permissions.

---

## 11. Prochaines étapes

* Créer ce `README.md` dans ton repo.
* Produire les diagrammes visuels (ex : via Mermaid, draw.io, Lucidchart) et les inclure dans `/docs/architecture`.
* Mettre en place monorepo + structure de dossiers.
* Initialiser backend + DB schema + API endpoints simples (auth + tasks).
* Initialiser frontend Web (Next.js) avec i18n.
* Connecter backend à Railway Postgres.
* Intégrer Anthropic API pour IA compagnon minimal.
* Configurer GitHub Actions workflows pour `ci.yml`.