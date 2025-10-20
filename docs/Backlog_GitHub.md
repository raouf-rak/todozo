## Backlog MVP — Issues

### Setup & infrastructure
1. Init monorepo  
   - Configurer `pnpm` / `yarn workspaces`  
   - Créer dossiers `apps/web`, `apps/mobile`, `backend`, `packages/ui`, `packages/common`  
   - Installer config de base (typescript, eslint, prettier)

2. Setup CI/CD initial  
   - Workflow `ci.yml` (lint, tests)  
   - Workflow `preview.yml` (déploiement preview)  
   - Workflow `release.yml` (build web/mobile/desktop)  
   - Branch protection (main, staging)

3. Configuration de la base de données  
   - Provisionner Railway Postgres  
   - Ajouter les variables d’environnement  
   - Initialiser migrations / ORM (Prisma / TypeORM / etc.)

### Auth & utilisateurs
4. Auth (signup / login)  
   - Backend : routes `/api/auth/signup`, `/api/auth/login`, `/api/auth/me`  
   - Frontend web : pages login / signup  
   - Gestion de sessions, tokens, cookies sécurisés

5. Profil utilisateur  
   - Endpoint `GET /api/users/:id`, `PATCH /api/users/:id`  
   - Modèle user (nom, avatar, langue, visibility)  
   - UI profil web (afficher nom, avatar, stats de base)

6. Internationalisation (i18n)  
   - Mettre en place i18next (ou équivalent) dans web + mobile  
   - Fichiers de traduction FR / EN  
   - Composant de switch de langue

### Tâches (Tasks)
7. CRUD tâches  
   - Backend : endpoints pour créer / lire / modifier / supprimer tâches  
   - Modèle task (title, description, dueDate, status, récurrence)  
   - Frontend web : composant TaskList, TaskItem, formulaire ajout tâche  

8. Filtrer / afficher tâches du jour / prochaines  
   - UI pour vue “aujourd’hui”  
   - API query params (ex. `?dueDate=today`)

### Posts / Social
9. Création de post  
   - Endpoint `POST /api/posts` (liée à tâche ou non)  
   - Backend gérer upload image (optionnel)  
   - Frontend : composer un post + uploader image + partager

10. Feed suivis & public  
    - Endpoints `GET /api/posts/feed/following` et `GET /api/posts/feed/public`  
    - UI feed web : liste de posts, carte post (auteur, contenu, image, boutons like/commentaire)  

11. Like & commenter  
    - Endpoint `POST /api/posts/:postId/like`  
    - Endpoint `POST /api/posts/:postId/comment`  
    - UI like / comment dans carte post

12. Suivre / unfollow  
    - Endpoint `POST /api/users/:id/follow`  
    - UI bouton suivre / ne plus suivre sur profil

### IA Companion
13. Endpoint IA suggest tasks  
    - `POST /api/ia/suggest-tasks` : reçoit prompt utilisateur, appelle l’API Anthropic, retourne suggestions  
    - Stockage dans table `IAInteractions`

14. UI chat companion (web)  
    - Composant chat simple  
    - Envoyer message → afficher réponse IA → bouton “Accepter suggestion”  

### Dashboard & statistiques
15. Dashboard web  
    - Afficher tâches du jour, streaks, résumé (nombre de tâches, posts)  
    - Utiliser données du backend

16. Badges & streaks de base  
    - Modèle badge  
    - Logique pour accorder streaks / badges basiques  
    - Endpoint `GET /api/badges` et `GET /api/users/:id/badges`

### Divers
17. Stockage d’images / médias  
    - Intégrer un service S3-compatible ou stockage Railway  
    - Backend support upload / retour URL

18. Sécurité & validation  
    - Middleware pour protéger les routes (auth obligatoire)  
    - Validation des payloads (schemas)  
    - Gestion des erreurs unifiée

19. Tests & couverture  
    - Ajouter tests unitaires pour backend (routes / services)  
    - Tests composants UI (web)  
    - Setup couverture minimale

20. Documentation API  
    - Générer documentation (OpenAPI / Swagger)  
    - Inclure dans le repo `/docs/api.yaml`

