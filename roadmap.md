# Roadmap — Yowaki Poetry

> État au 10 octobre 2026 : le catalogue, l'administration, les médias PDF/image et les contributions publiques sont déployés sur Cloudflare Workers. D1 contient 558 ressources ; les migrations de notation/commentaires sont appliquées. Les pois, les commentaires modérés, les réglages globaux et par fiche sont en place.
> URL actuelle : `https://yowaki-poetry.yboawhafkuil.workers.dev`

Cette roadmap transforme les documents métier existants en une application déployable. Les phases doivent être réalisées dans l'ordre lorsque la phase suivante dépend du schéma ou des décisions de la précédente.

## Phase 0 — Cadrage et décisions

**Objectif :** fermer les décisions qui influencent le modèle et l'interface.

- répondre à `questions.md` ;
- confirmer le nom du recueil, le texte d'accueil et l'identité visuelle ;
- valider la définition de série, collection, thème et type de contenu ;
- décider si les notes d'administration sont publiques ou privées ;
- confirmer la politique de stockage et de consultation des PDF ;
- décider si les fiches utilisent un identifiant ou un slug dans leurs URL.

**Sortie attendue :** spécifications validées, questionnaire renseigné, liste des décisions gelées.

## Phase 1 — Préparation et audit des sources

**Objectif :** rendre l'import fiable avant de construire l'interface.

- inventorier les 494 textes détectés dans `poemes.md` et les lignes correspondantes du CSV ;
- détecter les titres manquants, doublons, variantes d'accents et collisions de séries ;
- utiliser `poemes.md` comme source prioritaire pour l'ordre, les titres et les textes ;
- repérer les poèmes dont la mise en page est un calligramme ;
- produire une liste des classifications certaines, incertaines et absentes ;
- définir le format de rapport d'import ;
- ajouter les exclusions Git nécessaires pour `.env`, `.data`, `.output` et les fichiers temporaires.

**Sortie obtenue :** jeu de données local nettoyé, rapports d'audit et de correspondance documentés.

## Phase 2 — Initialisation technique

**Objectif :** créer un socle Nuxt reproductible aligné sur Juno-Matos.

- initialiser Nuxt 4, Vuetify, NuxtHub, Drizzle et `nuxt-auth-utils` ;
- préparer `nuxt.config.ts`, `wrangler.jsonc`, `.env.example` et `package-lock.json` ;
- configurer SQLite local puis la bascule D1 par variable d'environnement ;
- préparer les scripts de développement, typecheck, build et export/import ;
- vérifier le fonctionnement sur `http://localhost:3000` sous Windows.

**Sortie obtenue :** application Nuxt qui démarre, se type-checke et se construit.

## Phase 3 — Modèle de données et migrations

**Objectif :** créer le schéma durable avant les pages métier.

- créer les tables `poems`, `themes`, les références nécessaires et `media` ;
- créer la relation des thèmes multiples ;
- ajouter la table `users` et la session d'administration ;
- ajouter les index de recherche et de filtrage ;
- générer les migrations Drizzle ;
- tester les migrations sur une base locale propre et sur une base vide de préproduction.

**Sortie obtenue :** schéma versionné, migration initiale appliquée en local et sur D1.

## Phase 4 — Import initial

**Objectif :** charger le corpus sans perte silencieuse.

- implémenter l'import CSV ;
- compléter les corps depuis les Markdown ;
- créer `documentOrder` dans l'ordre du Markdown, préserver `legacyId` lorsqu'il existe et conserver les caractères accentués ;
- ajouter une date de création facultative, vide lorsque l'information est inconnue ;
- normaliser les valeurs de référence ;
- signaler les textes absents, doublons et classifications ambiguës ;
- rendre l'import relançable sans doublons ;
- exporter un jeu initial compatible D1.

**Sortie obtenue :** 494 poèmes importés en local et dans D1, avec export SQL relançable.

## Phase 5 — Catalogue public

**Objectif :** rendre le corpus consultable.

- construire l'accueil ;
- construire la recherche textuelle ;
- ajouter filtres combinables et pagination ;
- créer les cartes responsive ;
- afficher trois suggestions aléatoires parmi les ressources illustrées ;
- créer la fiche détaillée ;
- préserver la mise en forme des poèmes ;
- ajouter navigation par caractéristiques ;
- ajouter SEO de base, états vides, chargement et erreurs.

**Sortie obtenue :** catalogue public déployé, avec recherche, filtres, pagination, cartes, fiches et suggestions illustrées.

## Phase 6 — Authentification et administration

**Objectif :** permettre la maintenance quotidienne avec un seul administrateur.

- implémenter login, logout et session ;
- protéger toutes les routes d'écriture côté serveur ;
- ajouter création, modification et suppression ;
- ajouter création contrôlée de références ;
- permettre le choix ou la création à la volée des valeurs de forme, métrique, schéma de rimes, thème et langue ;
- ajouter confirmations, validations et messages d'erreur ;
- mettre en place le bootstrap du premier administrateur.

**Sortie obtenue :** authentification, création et modification protégées ; valeurs éditoriales libres ou réutilisées ; langues enregistrées avec les fiches ; suppression de médias opérationnelle.

## Phase 7 — Images et PDF

**Objectif :** enrichir les fiches sans fragiliser le catalogue.

- implémenter l'upload image Cloudinary dans le dossier `poetry`, avec une limite de 10 Mo et une transformation HD adaptée ;
- tester remplacement et retrait d'une image ;
- définir et implémenter le stockage PDF ;
- limiter MIME, taille et extensions côté client et serveur ;
- afficher l'image dans les cartes et fiches ;
- proposer une ressource de type document PDF avec les mêmes métadonnées qu'un poème et un extrait facultatif ;
- téléverser séparément le PDF et son image de couverture/première page ;
- afficher l'image dans le catalogue et le PDF intégré dans la fiche publique ;
- traiter proprement l'absence ou l'échec d'un média.

**Sortie obtenue :** upload, remplacement et suppression d'image/PDF ; ressources PDF illustrées et consultables en ligne. Le téléchargement séparé reste dépendant des possibilités du lecteur PDF.

## Phase 8 — Qualité, sécurité et accessibilité

**Objectif :** valider le produit avant production.

- typecheck et build ;
- tests directs des routes publiques et protégées ;
- tests des validations, sessions expirées et uploads invalides ;
- tests de non-régression sur recherche, filtres et pagination ;
- revue clavier, focus, contrastes, textes alternatifs et mobile ;
- vérifier les logs et l'absence de secrets ;
- vérifier qu'aucun HTML non fiable n'est injecté depuis les poèmes.
- tester les limites anti-abus des contributions publiques et l'absence d'exposition des commentaires en attente.

**Sortie attendue :** checklist V1 complète, anomalies bloquantes corrigées.

## Phase 9 — Préproduction et déploiement

**Objectif :** mettre en production sans reproduire l'incident de double binding D1.

- créer la base D1 de production ;
- configurer les variables et secrets Cloudflare Production ;
- construire et inspecter `.output/server/wrangler.json` ;
- vérifier qu'un seul binding D1 est généré ;
- appliquer les migrations distantes ;
- importer les données initiales ;
- valider le bundle avec `npx wrangler deploy --dry-run` ;
- activer et vérifier le déploiement automatique via `.github/workflows/deploy.yml` ;
- créer l'administrateur ;
- supprimer `NUXT_BOOTSTRAP_SECRET` et redéployer ;
- tester le site public, l'administration, les médias et la persistance de session.

**Sortie obtenue :** Worker et D1 de production fonctionnels ; bootstrap supprimé après création de l'administrateur ; déploiement automatique actif sur `main`.

**État actuel :** la V1 est déployée. Le déploiement de la fonctionnalité de contributions (commits `fcb39b5` et `ee50914`) a appliqué les migrations `0001_feedback.sql` et `0002_feedback-comment-limits.sql` à la base existante sans remplacer ses données. Le nombre de ressources vérifié après migration est de 558. Une sauvegarde préalable a été exportée dans `.data/feedback-predeploy.sql` (fichier local ignoré par Git).

Le workflow GitHub déploie le Worker, mais n'applique pas automatiquement les migrations D1 : le jeton Cloudflare GitHub utilisé au déploiement n'a pas les droits D1. Appliquer explicitement chaque migration distante après sauvegarde et vérification du schéma existant, puis déployer le code compatible. Pour automatiser cette étape ultérieurement, il faudra accorder au jeton les permissions minimales D1 nécessaires et revoir la procédure avant de réintroduire une étape de migration dans le workflow.

## Phase 10 — Stabilisation et évolutions

**Objectif :** consolider le fonctionnement après mise en ligne.

- surveiller le volume et la qualité des votes/commentaires, les faux positifs et les tentatives automatisées ;
- réévaluer prochainement l'ajout de Cloudflare Turnstile : l'anti-abus actuel (cookies signés, délai, champ piège et limites de fréquence) est discret mais ne bloque pas les robots déterminés ;
- si Turnstile est activé, vérifier le jeton exclusivement côté serveur, le protéger par des secrets côté serveur et prévoir un parcours de repli accessible ;
- maintenir le workflow GitHub sans migration distante automatique tant que son jeton n'a pas les droits D1 nécessaires ;
- surveiller erreurs et temps de réponse ;
- corriger les problèmes éditoriaux issus de l'import ;
- documenter sauvegarde, migration et retour arrière ;
- corriger les anomalies éditoriales issues de l'import ;
- ajouter les tests automatisés manquants et une checklist de non-régression ;
- ajouter éventuellement des slugs, favoris ou statistiques ;
- concevoir l'intégration éditoriale des nouvelles (champs propres, publication et parcours dédié) ; le type `document` existant sert aux ressources PDF sans texte ;
- étudier une gestion plus fine des médias et des collections ;
- préparer les champs spécifiques aux nouvelles : auteur, date, résumé, contenu long, statut de publication ;
- décider si les nouvelles doivent partager la recherche et les filtres des poèmes ou disposer d'un espace séparé.

**Sortie attendue :** backlog priorisé à partir de l'usage réel, sans élargir la V1 prématurément.

## Backlog d'évolutions post-V1

### Évolution 0 — Confort de consultation

- ajouter des pages pédagogiques sur la technique de poésie ;
- ajouter un bouton « Voir un poème au hasard » ;
- proposer un mode sombre.

### Évolution A — Actualités et nouvelles

- ajouter un type de contenu `news` ou `short-story` distinct de `poem` et `document` ;
- définir une table ou des champs dédiés pour le titre, le résumé, le corps, la date, l'image et le PDF ;
- créer une page publique dédiée et un filtre par type de contenu ;
- ajouter dans l'administration une vue et un formulaire adaptés aux textes longs ;
- prévoir le statut brouillon/publié avant toute mise en ligne ;
- importer les sources PDF uniquement après validation éditoriale.

### Évolution B — Référentiels éditoriaux

- permettre de gérer les collections, formes, strophes, métriques, rimes et thèmes depuis une interface dédiée ;
- conserver la saisie libre actuelle pour ne pas bloquer l'administration ;
- fusionner ou renommer les valeurs uniquement après confirmation éditoriale.

### Évolution C — Exploitation

- ajouter un domaine personnalisé ;
- mettre en place une préproduction Cloudflare séparée ;
- automatiser les tests et le déploiement depuis GitHub ;
- documenter les sauvegardes D1 et les procédures de retour arrière.

## Jalons de validation

| Jalon | Condition de passage |
| --- | --- |
| J1 — Décisions | `questions.md` renseigné et modèle confirmé |
| J2 — Données | import local complet et rapport approuvé |
| J3 — Prototype | recherche, filtres et fiche lisibles |
| J4 — Administration | CRUD, recherche, pagination et autorisations testés |
| J5 — Médias | upload, remplacement et suppression implémentés |
| J6 — Préproduction | migrations, build et dry-run réussis |
| J7 — Production | URL publique, D1, admin et bootstrap vérifiés |

## Ordre de priorité en cas de réduction du périmètre

1. lecture publique des poèmes et qualité de l'import ;
2. recherche, filtres et fiche détaillée ;
3. authentification et CRUD administrateur ;
4. images ;
5. PDF consultable ;
6. enrichissements éditoriaux et fonctionnalités secondaires.
