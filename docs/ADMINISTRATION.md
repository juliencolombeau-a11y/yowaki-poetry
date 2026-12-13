# Administration — mode d’emploi

Ce guide décrit l’utilisation quotidienne de l’espace d’administration du site Yowaki.

- **URL de production** : <https://yowaki-poetry.yboawhafkuil.workers.dev/login>
- **Accès** : `/login`, puis `/admin`
- **Prérequis** : un compte administrateur (voir « Créer le premier administrateur »)

## Connexion

1. Ouvrir `/login`.
2. Saisir l’adresse e-mail et le mot de passe du compte administrateur.
3. Après validation, l’application redirige vers `/admin`.

La session est signée et stockée dans un cookie. Le bouton **Se déconnecter**, en haut de la page d’administration, met fin à la session.

### Créer le premier administrateur

L’inscription publique n’existe pas. Tant qu’aucun utilisateur n’est enregistré, la route de bootstrap permet de créer le premier compte administrateur. Elle exige le secret `NUXT_BOOTSTRAP_SECRET` :

```bash
curl -X POST https://yowaki-poetry.yboawhafkuil.workers.dev/api/auth/bootstrap \
  -H "content-type: application/json" \
  -H "x-bootstrap-secret: $NUXT_BOOTSTRAP_SECRET" \
  -d '{"email":"admin@example.com","password":"MotDePasseSolide123!"}'
```

Une fois le premier compte créé, la route renvoie `409` : elle ne peut plus servir à créer d’autres comptes.

### Politique de mot de passe

Tout mot de passe doit contenir **entre 12 et 128 caractères** et mélanger **au moins trois** des quatre catégories suivantes :

- minuscules ;
- majuscules ;
- chiffres ;
- symboles.

La politique s’applique à la création du premier administrateur. Elle est vérifiée côté serveur ; aucune information n’est stockée en clair (hachage via `nuxt-auth-utils`).

### Limitation des tentatives

La connexion est limitée à **10 tentatives par 15 minutes** par adresse IP (ou par e-mail si l’IP est indisponible). Au-delà, l’API renvoie `429` avec un en-tête `Retry-After` indiquant le nombre de secondes à attendre. Une connexion réussie remet le compteur à zéro.

## Page principale d’administration

La page `/admin` regroupe la gestion des ressources et des contributions.

### Rechercher et filtrer

- La recherche porte sur tout le contenu ou seulement sur les titres (bouton **Titre**).
- Les filtres permettent de restreindre par type de contenu, thème et statut de publication.
- Le bouton **Réinitialiser** efface la recherche et les filtres.

### Créer une ressource

1. Cliquer sur **Nouvelle ressource**.
2. Renseigner au minimum le titre et le corps.
3. Choisir le type de contenu (poème ou document PDF), puis compléter les métadonnées utiles : collection, forme, strophe de référence, métrique, schéma de rimes, langues, thèmes, date de création.
4. Valider avec **Créer la ressource**.

Le champ **Strophe (référence)** est distinct des thèmes. Les thèmes se sélectionnent dans une liste dédiée et sont enregistrés dans les tables `themes` / `poem_themes`. Ils deviennent des filtres publics et des puces cliquables sur la fiche.

### Modifier une ressource

1. Sélectionner la ressource dans la liste.
2. Modifier les champs souhaités.
3. Cliquer sur **Enregistrer**.

Les colonnes de recherche (`search_title`, `search_text`) sont recalculées automatiquement à chaque création ou modification. Il ne faut pas modifier ces colonnes à la main.

### Supprimer une ressource

1. Sélectionner la ressource.
2. Cliquer sur le bouton de suppression et confirmer.

La suppression retire la ressource, ses thèmes associés et ses médias. Les images et PDF hébergés sur Cloudinary sont supprimés avec `invalidate=1`, ce qui vide aussi leur cache CDN.

### Gérer les médias

- Les images sont envoyées sur Cloudinary et optimisées à l’affichage (`f_auto,q_auto,c_limit,w_…`).
- Les PDF sont également stockés sur Cloudinary.
- Chaque média peut être activé ou désactivé et supprimé depuis la fiche de la ressource.
- Remplacer un fichier invalide l’ancienne URL Cloudinary.

### Réglages de contributions

Dans la fiche d’une ressource, les réglages permettent d’autoriser ou non :

- les notes (étoiles) ;
- les commentaires.

Ils complètent le réglage global disponible sur la page **Contributions**.

## Modération des contributions

La page `/admin/comments` centralise les notes et commentaires.

### Activation générale

Le bloc **Activation générale** permet d’autoriser ou de désactiver globalement :

- les notes sur toutes les fiches ;
- les commentaires sur toutes les fiches.

Ces réglages s’appliquent par défaut ; les réglages par ressource peuvent les restreindre.

### Modérer les commentaires

1. Filtrer par statut : **En attente**, **Approuvés** ou **Tous**.
2. Lire le commentaire et son contexte (pseudonyme, ressource, date).
3. Choisir **Approuver** ou **Refuser**.

Un commentaire refusé n’est plus visible publiquement. Les commentaires approuvés apparaissent sur la fiche de la ressource.

## Fiche publique et données exposées

- La fiche publique affiche le titre, le corps, les métadonnées, les thèmes, les médias, les notes et les commentaires approuvés.
- La **date de création** est réservée à l’administration : elle reste éditable dans `/admin` mais n’est ni renvoyée par l’API publique ni affichée sur la fiche.
- L’identifiant des ressources est numérique et visible dans l’URL (`/poems/:id`).

## Bonnes pratiques

- Ne pas partager le compte administrateur ; créer un compte par personne si plusieurs personnes administrent le site.
- Choisir un mot de passe long et unique, stocké dans un gestionnaire de mots de passe.
- Se déconnecter après une session sur un poste partagé.
- Vérifier les contributions en attente régulièrement.
- Ne jamais modifier les migrations déjà appliquées en production : créer un nouveau fichier dans `server/db/migrations/`.
- En cas de doute sur une ressource, la désactiver plutôt que la supprimer.

## Dépannage

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| `401` à la connexion | Identifiants incorrects ou compte absent | Vérifier l’e-mail et le mot de passe ; recréer le premier compte si la base est vide |
| `409` au bootstrap | Un utilisateur existe déjà | Utiliser la connexion normale |
| `429` à la connexion | Limite de tentatives atteinte | Attendre la durée indiquée par `Retry-After` |
| Session perdue après déploiement | `NUXT_SESSION_PASSWORD` a changé | Stabiliser le secret entre les déploiements |
| Recherche accentuée sans résultat | Colonnes de recherche non régénérées | Relancer `npm run data:export` et réimporter, ou réenregistrer la ressource |
| Média introuvable après suppression | Fichier supprimé de Cloudinary | Renvoyer le fichier |

Pour les procédures de déploiement, de migration D1 et d’import de données, voir le [README](../README.md).
