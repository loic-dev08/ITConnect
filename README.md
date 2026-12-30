# ITConnect

Plateforme de mise en relation entre particuliers, entreprises et professionnels de l'informatique.
Projet du titre professionnel **Développeur Web et Web Mobile (DWWM)** — Centre Européen de Formation, 2026.

## Version de démonstration

Le site publié sur GitHub Pages est une **version de démonstration de l'interface** :
<https://loic-dev08.github.io/ITConnect/>

Il héberge uniquement le front-end (fichiers statiques). L'API Node.js et la base MySQL ne sont **pas hébergées** :
les listes dynamiques (professionnels, entreprises), l'authentification et les demandes nécessitent l'API,
qui fonctionne en local (voir « Lancer le projet en local »).

## Dépôts

| Partie | Dépôt |
| --- | --- |
| Front-end (ce dépôt) | <https://github.com/loic-dev08/ITConnect> |
| Back-end (API REST) | <https://github.com/loic-dev08/ITConnect-Backend> |

## Technologies

- **Front-end** : React, Vite, React Router (`HashRouter`), Axios, CSS Modules.
- **Back-end** : Node.js (≥ 18), Express 4, Sequelize 6, MySQL 8, JWT, bcryptjs, helmet, express-rate-limit.
- **Outils** : Git / GitHub, GitHub Actions (déploiement du front-end), Postman, Jest, Figma.

## Lancer le projet en local

Prérequis : Node.js 18 ou supérieur, MySQL 8 ou supérieur, npm, Git.

### 1. API (dépôt ITConnect-Backend)

```bash
git clone https://github.com/loic-dev08/ITConnect-Backend.git
cd ITConnect-Backend
npm install

# Créer la base et les tables (jeu de démonstration inclus)
mysql -u root -p < itconnect.sql

# Configurer l'environnement
cp .env.example .env     # puis renseigner les valeurs ci-dessous

npm run dev              # -> http://localhost:3000 (GET / confirme que l'API répond)
```

Variables d'environnement du back-end (fichier `.env`, non versionné) :

| Variable | Exemple | Rôle |
| --- | --- | --- |
| `PORT` | `3000` | Port de l'API |
| `DB_HOST` / `DB_PORT` | `localhost` / `3306` | Serveur MySQL |
| `DB_NAME` | `itconnect` | Nom de la base |
| `DB_USER` / `DB_PASSWORD` | `root` / *(à renseigner)* | Identifiants MySQL |
| `JWT_SECRET` | *(valeur secrète)* | Signature des jetons |
| `JWT_EXPIRES_IN` | `7d` | Durée de validité du jeton |
| `FRONTEND_URL` | `http://localhost:5173` | Origine autorisée par CORS (sans chemin) |

### 2. Front-end (ce dépôt)

```bash
git clone https://github.com/loic-dev08/ITConnect.git
cd ITConnect            # (ou le dossier Frontend selon votre organisation locale)
npm install
echo "VITE_API_URL=http://localhost:3000" > .env   # sans /api à la fin
npm run dev             # -> http://localhost:5173/ITConnect/
```

Les variables Vite ne sont lues qu'au démarrage : relancer `npm run dev` après toute modification du fichier `.env`.

## Tests

- **Tests unitaires (Jest)** : `npm test` dans le dossier du back-end (8 tests).
- **Tests d'API (Postman)** : collection « ITConnect – Contrôle d'accès » exécutée en local
  (particulier refusé en 403, administrateur autorisé en 200, absence de jeton refusée en 401,
  CORS limité au front-end, en-têtes Helmet) et vérification du limiteur de connexion
  (5 tentatives échouées maximum par tranche de 15 minutes et par adresse IP, puis réponse 429).

## Sécurité (résumé)

- Mots de passe hachés avec bcrypt ; jeton JWT transmis dans l'en-tête `Authorization`.
- Rôles contrôlés côté serveur ; le rôle `admin` ne peut pas être attribué à l'inscription.
- CORS limité à l'origine du front-end, sans `credentials` ; en-têtes de sécurité via Helmet.
- Limitation des tentatives de connexion échouées et plafond global de requêtes sur l'API.
- Secrets dans un fichier `.env` exclu de Git.

## Documentation

[Livrable de projet (PDF)](docs/ITConnect_Livrable_Projet_DWWM.pdf)

La version en ligne est une démonstration du front-end. L'inscription et la connexion nécessitent de lancer l'API en local.
