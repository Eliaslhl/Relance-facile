# Commandes — RelanceFacile

À lire uniquement quand une tâche implique de build/tester/déployer.

## Développement

```bash
npm install       # installer les dépendances
npm run dev       # serveur de développement
npm run build     # build de production
npm run start     # lancer le build de production en local
npm run lint      # ESLint (config à finaliser si absente)
```

## Tests

Aucun framework de test n'est encore configuré dans ce projet. Avant
d'écrire des tests, vérifier s'il faut d'abord installer un framework
(ex. Vitest + Testing Library) plutôt que de supposer qu'il existe déjà.

## Base de données

Le schéma se trouve dans `supabase/schema.sql`. Pas de CLI Supabase
configurée pour l'instant : le schéma s'exécute manuellement dans le SQL
Editor du projet Supabase (dashboard supabase.com).

## Git

`git push` / `git pull` doivent être exécutés depuis le poste local (accès
réseau complet à GitHub). Ne jamais forcer un push (`--force`/`-f`) sans
validation explicite de l'utilisateur — ce garde-fou est aussi appliqué
techniquement dans `.claude/settings.json`.
