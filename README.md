# Yowaki — créations diverses

Site de publication des poèmes et documents de Yowaki : catalogue public, fiches de lecture, notes et commentaires modérés, administration sécurisée et médias hébergés sur Cloudinary.

- **Production** : <https://yowaki-poetry.yboawhafkuil.workers.dev/>
- **Framework** : Nuxt 4, Vue 3, Vuetify
- **Hébergement** : Cloudflare Workers
- **Base de données** : Cloudflare D1 (SQLite) via NuxtHub + Drizzle ORM
- **Images** : Cloudinary
- **Authentification** : `nuxt-auth-utils`

## Fonctionnalités

- Catalogue paginé avec recherche accent-insensible et filtres par collection, forme, langue, thème, métrique, schéma de rimes et type de contenu.
- Fiches poèmes/documents, suggestions illustrées, calligrammes, notes et commentaires publics modérés.
- Administration : création, modification et suppression de ressources, gestion des thèmes et des médias, modération des commentaires.
- Images Cloudinary optimisées à la volée, cache invalidé au remplacement.
- `sitemap.xml`, `robots.txt` et page d’erreur personnalisée.
- En-têtes de sécurité, politique de mot de passe et limitation des tentatives de connexion.

## Documentation

- [Mode d’emploi de l’administration](docs/ADMINISTRATION.md) : connexion, gestion des ressources, thèmes, médias, modération et dépannage.

## Démarrage local

```bash
npm ci --legacy-peer-deps
cp .env.example .env
```

Renseigner les variables dans `.env`, puis :

```bash
npm run dev
```

La base SQLite locale est créée dans `.data/db/sqlite.db`. Les migrations sont appliquées automatiquement au démarrage du serveur de développement.

### Créer le premier administrateur

L’application n’expose pas d’inscription publique. Le premier compte se crée avec la route de bootstrap, uniquement tant qu’aucun utilisateur n’existe :

```bash
curl -X POST http://localhost:3000/api/auth/bootstrap \
  -H "content-type: application/json" \
  -H "x-bootstrap-secret: $NUXT_BOOTSTRAP_SECRET" \
  -d '{"email":"admin@example.com","password":"MotDePasseSolide123!"}'
```

Le mot de passe doit contenir entre 12 et 128 caractères et mélanger au moins trois types de caractères (minuscules, majuscules, chiffres, symboles).

## Variables d’environnement

| Variable | Rôle | Portée |
| --- | --- | --- |
| `NUXT_SESSION_PASSWORD` | Secret de signature des sessions, 32 caractères minimum | Serveur |
| `NUXT_BOOTSTRAP_SECRET` | Secret de création du premier administrateur | Serveur |
| `CLOUDINARY_CLOUD_NAME` | Nom du cloud Cloudinary | Build + serveur |
| `CLOUDINARY_API_KEY` | Clé API Cloudinary | Serveur |
| `CLOUDINARY_API_SECRET` | Secret API Cloudinary | Serveur |
| `CLOUDFLARE_D1_DATABASE_ID` | Identifiant de la base D1 | Build + serveur |
| `NUXT_PUBLIC_SITE_URL` | URL publique utilisée par le sitemap et robots.txt | Public |

En production, ces valeurs sont fournies par les variables et secrets GitHub Actions (`Production`), et par les secrets du Worker Cloudflare.

## Base de données et migrations

Le schéma Drizzle est dans `server/db/schema.ts`. Les migrations SQL versionnées sont dans `server/db/migrations/`.

### En local

Le serveur de développement applique automatiquement les migrations en attente.

### En production

**Les migrations D1 ne sont pas appliquées automatiquement pendant le déploiement.** Il faut les exécuter explicitement avant de déployer du code qui dépend du nouveau schéma :

```bash
npx wrangler d1 execute yowaki-poetry --remote --file server/db/migrations/0003_search-text.sql --yes
npx wrangler d1 execute yowaki-poetry --remote --file server/db/migrations/0004_stanza-themes.sql --yes
npx wrangler d1 execute yowaki-poetry --remote --file server/db/migrations/0005_auth-rate-limits.sql --yes
npx wrangler d1 execute yowaki-poetry --remote --file server/db/migrations/0006_clear-stanza-themes.sql --yes
```

Ces quatre migrations sont nécessaires avant le premier déploiement de cette version :

| Migration | Contenu |
| --- | --- |
| `0003_search-text.sql` | Ajoute `search_title` / `search_text` et normalise les données existantes pour la recherche sans accents |
| `0004_stanza-themes.sql` | Reprend les anciens « thèmes » stockés dans `stanza` vers les tables `themes` / `poem_themes` |
| `0005_auth-rate-limits.sql` | Crée la table de limitation des tentatives de connexion |
| `0006_clear-stanza-themes.sql` | Vide les valeurs de `stanza` qui ne sont que des thèmes dupliqués (nettoyage des anciennes saisies) |

Pour une future migration, appliquer le fichier de la même manière, puis vérifier le résultat :

```bash
npx wrangler d1 execute yowaki-poetry --remote --command "select count(*) from poems" --yes
```

Ne jamais modifier une migration déjà appliquée en production : créer un nouveau fichier.

### Import des données

```bash
npm run data:export
npx wrangler d1 execute yowaki-poetry --remote --file .data/poems-data.sql --yes
```

Appliquer les migrations **avant** l’import : le fichier généré contient les colonnes de recherche.

## Scripts

| Commande | Description |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run lint` | Analyse ESLint |
| `npm run lint:fix` | ESLint avec correction automatique |
| `npm run test` | Tests unitaires Vitest |
| `npm run test:watch` | Tests en mode veille |
| `npm run typecheck` | Vérification TypeScript (`vue-tsc`) |
| `npm run data:export` | Génère le fichier SQL d’import des poèmes |

Les tests couvrent la normalisation de recherche, la construction des champs de recherche, les URLs Cloudinary et la politique de mot de passe.

## Déploiement

Le workflow `.github/workflows/deploy.yml` se déclenche sur chaque push vers `main` et peut être lancé manuellement. Il exécute :

1. installation des dépendances ;
2. lint ;
3. tests ;
4. typecheck ;
5. build avec le preset `cloudflare_module` ;
6. `wrangler deploy`.

### Procédure de mise en production

1. Vérifier que les migrations D1 sont appliquées (voir ci-dessus).
2. Pousser sur `main` ou lancer le workflow manuellement.
3. Vérifier la version déployée et les routes principales :
   - `/` et `/api/poems`
   - `/api/poems/references`
   - `/sitemap.xml` et `/robots.txt`
   - connexion à `/admin`
4. En cas de retour arrière de code, ne pas oublier que les migrations D1 ne sont pas annulées automatiquement.

## Sécurité

- Sessions signées via `nuxt-auth-utils` ; secret obligatoire d’au moins 32 caractères.
- Routes d’administration protégées par `requireAdmin`.
- Connexion limitée à **10 tentatives par 15 minutes** par IP (ou par e-mail si l’IP est indisponible), avec en-tête `Retry-After`.
- En-têtes ajoutés à toutes les réponses : `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Strict-Transport-Security`.
- Uploads et suppressions Cloudinary signés côté serveur.
- Les commentaires sont créés en attente de modération.

La table `auth_rate_limits` peut être purgée occasionnellement :

```sql
delete from auth_rate_limits where updated_at < strftime('%s', 'now') - 86400;
```

## SEO

- `server/routes/sitemap.xml.ts` génère le plan du site à partir des poèmes en base.
- `server/routes/robots.txt.ts` exclut `/admin`, `/login` et `/api/`.
- L’URL publique est configurée par `NUXT_PUBLIC_SITE_URL` (valeur par défaut : l’URL de production).
- `app/error.vue` fournit une page 404/erreur cohérente avec le site.
- Les pages d’administration et de connexion sont marquées `noindex, nofollow`.
- Chaque page expose une URL canonique et des métadonnées Open Graph / Twitter.

## Icônes et partage

- `public/favicon.svg` et `public/icons/` : favicon, icône iOS (`apple-touch-icon.png`) et icônes PWA.
- `public/site.webmanifest` : nom, couleurs et icônes pour l’ajout à l’écran d’accueil.
- `public/og-image.jpg` : image affichée lors d’un partage social ; les fiches poèmes utilisent leur illustration quand elle existe.
- Pour régénérer les icônes : `npm install --no-save --package-lock=false sharp && node scripts/generate-icons.mjs`.

## Structure

```
app/
  pages/            Pages publiques et administration
  layouts/          Layout Vuetify global
  utils/            Utilitaires client (URLs Cloudinary)
  app.vue           Configuration globale et métadonnées
  error.vue         Page d’erreur personnalisée
server/
  api/              Routes publiques, authentification et administration
  db/               Schéma Drizzle et migrations SQL
  middleware/       En-têtes de sécurité
  routes/           sitemap.xml et robots.txt
  utils/            Recherche, thèmes, langues, auth, rate limit, Cloudinary
tests/              Tests unitaires Vitest
scripts/            Export SQL des données et génération des icônes
public/             Favicon, icônes PWA, manifest et image de partage
```

## Points de vigilance

- Appliquer les migrations D1 **avant** le déploiement du code correspondant.
- Sauvegarder la base D1 avant toute migration destructive.
- `NUXT_SESSION_PASSWORD` doit rester stable entre les déploiements, sinon les sessions sont invalidées.
- Les colonnes `search_title` / `search_text` sont maintenues à chaque création ou modification via l’API d’administration. Un import SQL direct doit donc utiliser le script `npm run data:export`.
