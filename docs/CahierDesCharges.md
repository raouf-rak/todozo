# Cahier des charges — Application « Social To-Do + IA Companion »

## 1. Contexte & objectif

Cette application multiplateforme (Web, Mobile, Desktop) a pour objectif de combiner :

* la gestion de tâches / to-do lists,
* un réseau social autour des réalisations quotidiennes (feed privé / public),
* une gamification (streaks, badges, leaderboards),
* un compagnon IA capable de suggérer, planifier et, à terme, automatiser certaines actions via des agents compatibles avec le protocole MCP.
  L’app sera disponible en **français** et **anglais** dès le lancement. D’autres langues pourront être ajoutées ultérieurement.

## 2. Périmètre MVP

### Fonctionnalités à inclure dans la phase 1 (v1) — minimum viable product

* Authentification utilisateur (login Google/Apple/email).
* Gestion des tâches (création, modification, suppression, statut « fait », récurrence simple).
* Fil social : possibilité de créer un post lié à une tâche (texte + photo optionnelle), feed des abonnés, feed global pour profils publics.
* Profil utilisateur avec paramètre public / privé, affichage de streaks (jours consécutifs) et badges de base.
* Compagnon IA (v1) : interface chat + suggestions de to-do pour demain, l’utilisateur peut valider l’ajout de la to-do list. Pas d’automatisation complète dans cette phase.
* Interface bilingue FR/EN (interface utilisateur et contenus de base).
* Pile technique gratuite ou très faible coût pour la phase initiale.
* Base de données : Railway Postgres.
* Stockage de fichiers (photos) et médias.
* Dashboard simple : tâches du jour, résumé de progression.

### Fonctionnalités planifiées pour phases ultérieures (v2+)

* Leaderboards (global / par catégorie).
* Automatisation d’actions par l’agent (créer tâche, ajouter événement au calendrier, marquer comme fait) via protocole MCP.
* Multi-agents (assistant IA, planificateur, rappel).
* Intégrations avancées : calendrier (Google/Apple), notifications push, import/export CSV/ICS.
* Autres langues.
* Contenu story-style, défis communautaires, gamification avancée.
* Version desktop native optimisée (Tauri/Electron).
* Marketplace d’agents ou plugins compatibles MCP.

## 3. Stack technique recommandée

### Critères de choix

* Gratuit ou très faible coût pour démarrage / side-project.
* Facile à déployer et à maintenir seul.
* Permet évolution vers startup.
* Compatible code partagé entre plateformes.

### Stack choisie

* **Frontend Web** : Next.js (React) + Tailwind CSS.
* **Mobile** : Expo (React Native).
* **Desktop** : Tauri (wrapper léger) ou Electron (option).
* **Backend/API** : Node.js (TypeScript) + Express ou Fastify.
* **Base de données** : Railway Postgres (gratuit pour les débuts).
* **Auth & utilisateur** : NextAuth ou Clerk (avec plan gratuit).
* **Stockage médias** : S3 compatible ou service gratuit (ex. Railway Storage ou alternative).
* **IA companion** : Anthropic API (modèle Claude) pour la phase prototype. ([docs.anthropic.com][1])
* **Monorepo / gestion code** : pnpm workspaces ou yarn workspaces.
* **CI/CD** : GitHub Actions (plans gratuits) + déploiement sur Vercel (frontend) + Railway (backend).
* **Internationalisation (i18n)** : utiliser un framework comme i18next ou react-intl, pour gérer FR/EN et future extension.

> Remarque : même si “gratuit” est l’objectif initial, certaines API (comme Anthropic) ont des coûts à l’usage. Vérifier l’usage pour limiter les frais. ([docs.anthropic.com][2])

## 4. Environnements & déploiement

### Environnements

* **Dev** : branche `feature/*`, bases de données / services de test.
* **Staging** : branche `staging`, déploiement automatique à ce niveau pour tests intégrés.
* **Production** : branche `main`, déploiement automatique après tests, monitoring activé.

### CI/CD & workflow GitHub

* Workflow `ci.yml` : tests unitaires, lint, build.
* Workflow `release.yml` : création de release, build web + mobile + desktop, publication artefacts.
* Workflow `deploy-preview.yml` : pour chaque PR, déploiement preview sur Vercel / backend test.
* Branch protection : reviews obligatoires + statut CI vert.
* Releases versionnées (semver).
* Secrets stockés dans GitHub Secrets + variables d’environnement dans Vercel/Railway.
* Monorepo avec `apps/`, `packages/` etc.
* Déploiement multi-plateforme :

  * Web sur Vercel.
  * Mobile via Expo/EAS (TestFlight + Google Play Internal).
  * Desktop via Tauri build sur CI, publication sur GitHub Releases.

## 5. Squelette de projet & organisation code

```
/project-root
├─ apps
│  ├─ web         (Next.js)
│  ├─ mobile      (Expo)
│  └─ desktop     (Tauri + web build)
├─ packages
│  ├─ ui          (shared React components)
│  ├─ common      (types, utilitaires, i18n)
│  └─ api-client  (SDK pour backend)
├─ backend
│  ├─ src
│  │   ├─ controllers
│  │   ├─ services
│  │   └─ routes
│  └─ migrations
├─ infra
│  ├─ github-actions
│  └─ terraform (optionnel)
└─ package.json (mono-repo via pnpm/workspaces)
```

### Tickets / issues initiales

* #1 : Initialiser monorepo + Next.js + Tailwind + Expo + Tauri stub.
* #2 : Définir modèle de données initial (users, tasks, posts, comments, follows, badges, streaks).
* #3 : Implémenter auth (NextAuth) + signup/login + profil.
* #4 : CRUD tâches backend + UI liste tâches (web).
* #5 : Fil social minimal (post création + liste feed).
* #6 : IA Companion chat UI + backend proxy vers Anthropic API.
* #7 : Internationalisation (FR/EN) setup + toggler langue.
* #8 : CI/CD workflows + déploiement dev preview.

## 6. Bilinguisme (FR / EN)

* Tous les textes UI, alertes, notifications, badges doivent être disponibles en français **et** anglais.
* Utiliser un framework i18n (ex. i18next) pour charger les traductions.
* Sur onboarding, proposer la langue par défaut (via navigateur ou mobile) + possibilité de changer dans settings.
* Base de données : stocker données utilisateur (profil, tâches) indépendamment de la langue. Les posts peuvent être dans n’importe quelle langue mais UI d’app reste bilingue.
* Prévoir l’ajout futur d’autres langues (structure de traduction prête).

## 7. Utilisation de l’agent IA (Companion)

### Phase prototype (v1)

* L’UI “Companion” : chat dans l’app (web + mobile).
* Lorsqu’un utilisateur interagit : “Propose une liste de tâches pour demain”, l’agent (via Anthropic) génère un brouillon. L’utilisateur valide ou modifie. Ensuite l’app crée la to-do list dans la base.
* Mode suggestion uniquement — pas de création automatique d’actions sans intervention utilisateur.
* Stocker historique des interactions IA (log prompt + réponse) pour amélioration et audit.

### Phase future (v2 et plus)

* Mettre en place serveur compatible MCP (Model Context Protocol) pour orchestrer multi-agents.
* Agent autonomes peuvent proposer automatiquement des actions (avec consentement).
* Permissions granulaires pour l’agent : créer tâche, marquer faite, poster sur feed. UI de consent avec aperçu de l’action.
* Journalisation & audit complet des actions agent.
* Utiliser frameworks d’orchestration tels que LangChain ou AutoGen pour architecturer pipelines agents.

## 8. Pages & flows à designer

### Pages Web/Mobile/Desktop

1. Onboarding / Signup (choix langue + profil public/privé).
2. Dashboard (tâches du jour, ajout rapide, streaks).
3. TaskList (liste, filtre, search).
4. TaskDetail (description, checklist, photo, partages).
5. Feed – Suivis (posts des personnes que j’abonne).
6. Feed – Public (posts publics à découvrir).
7. Profil utilisateur (stats, badges, suivi/abonnés).
8. IA Companion chat.
9. Paramètres & langue (FR/EN), agent permissions, intégrations.
10. Page de modération/admin (backend) – rapport des posts, gestion utilisateurs.

### Flows utilisateur clés

* Création d’une tâche + marquage “terminée” + option “Je veux partager ma réalisation” -> création d’un post + feed.
* Chat avec compagnon IA -> suggestion de tâches -> validation -> ajout dans dashboard.
* Suivre un utilisateur -> voir ses posts dans feed -> liker/commenter.
* Changer langue -> adapter UI instantanément.
* Activer/Changer permissions agent -> aperçu des actions possibles -> consent.

## 9. Sécurité, gouvernance & données

* Auth sécurisée (OAuth + email) + vérification e-mail.
* Base de données sécurisée, accès restreint, chiffrement si besoin.
* Permissions agent (lecture seule / actions) avec interface utilisateur.
* Journalisation des actions agent et utilisateur.
* Politique de modération de contenu (signalement, suppression).
* Respect des données personnelles (RGPD), possibilité suppression compte + export données.
* Backups régulières de la DB (Railway offre options).
* Surveillance erreurs (Sentry), monitoring performances.

## 10. Budget & contraintes gratuites

* Utiliser plans gratuits/trial autant que possible :

  * Railway Postgres (gratuit jusqu’à X GB).
  * Vercel Hobby plan (gratuit).
  * Expo & monorepo dev local.
  * Anthropic API : même si payant, démarrer avec un usage limité. Vérifier le budget tokens. ([anthropicly.com][3])
* Prévoir dès le départ une estimation de consommation IA pour éviter surprise de coût.
* Limiter usage IA v1 (suggestions simples), stocker logs pour optimiser prompts/budget.

## 11. Roadmap & jalons

| Jalon                       | Description                                                          | Date estimée       |
| --------------------------- | -------------------------------------------------------------------- | ------------------ |
| Lancement v1 prototype      | Auth + tâches + feed minimal + IA suggestion + bilingue FR/EN        | T + 4-6 semaines   |
| Test utilisateur initial    | Beta privée + collecte feedback                                      | T + 8 semaines     |
| Release publique v1         | Bug fixes + premiers retours + landing page                          | T + 12-14 semaines |
| v2 Fonctionnalités avancées | Leaderboards, agent actions, intégrations calendrier, autres langues | T + 6-9 mois       |

## 12. Glossaire & termes clés

* “Tâche” : élément de to-do list.
* “Post” : partage social d’une réalisation.
* “Streak” : nombre de jours consécutifs d’usage.
* “Agent” : entité IA capable d’agir (dans v2).
* “MCP” : Model Context Protocol — standard pour que des agents puissent interagir de façon sécurisée avec l’app.
* “Bilingue” : interface et contenus disponibles en français et anglais.
* “Monorepo” : dépôt unique contenant web/mobile/desktop + packages partagées.