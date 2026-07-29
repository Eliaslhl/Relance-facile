# RelanceFacile — contexte pour Claude Code

Relance automatique des factures impayées pour indépendants et TPE françaises.

## Stack et commandes

Next.js 16 (App Router) + TypeScript, Tailwind v4, Supabase (DB + auth), Resend
(email transactionnel), GitHub Actions (cron quotidien), Stripe (à venir pour
l'abonnement). Détail des commandes : voir `.claude/context/commandes.md`
(ne le lire que si une tâche implique de build/tester/déployer).

## Domaines fonctionnels

Auth (`src/app/login`), clients (`src/app/clients`), factures
(`src/app/factures`), séquences de relance (`src/app/parametres/sequences`),
cron de relance (`src/app/api/cron/relances` — logique métier la plus
sensible du projet), compte/abonnement (`src/app/compte`).

Décisions déjà validées (stack, hébergement, tarif, schéma DB) : voir
`.claude/context/decisions.md` — à lire seulement si la tâche en dépend, pas
par défaut.

## Principe fondamental de coût

Toujours utiliser le modèle le moins cher capable de faire correctement la
tâche. Ne jamais utiliser le modèle avancé par défaut. Ne pas déléguer à un
sous-agent quand la tâche peut être traitée directement, vite, avec peu de
contexte. Le coût de l'orchestration ne doit jamais dépasser le gain attendu.

Priorités dans l'ordre : fiabilité du résultat > coût minimal > faible
consommation de tokens > simplicité de maintenance > rapidité d'exécution.

## Sous-agents disponibles

| Agent | Modèle par défaut | Rôle | Fichier |
|---|---|---|---|
| exploration | haiku | Localiser fichiers/fonctions, résumé court, lecture seule | `.claude/agents/exploration.md` |
| fix-rapide | haiku | Bugs simples, typage, lint, corrections locales | `.claude/agents/fix-rapide.md` |
| developpement | sonnet | Fonctionnalités standards sur plusieurs fichiers | `.claude/agents/developpement.md` |
| tests | haiku → sonnet | Tests ciblés, analyse d'échecs | `.claude/agents/tests.md` |
| revue | sonnet | Revue des changements réalisés, lecture seule | `.claude/agents/revue.md` |
| architecture | opus | Décisions structurantes, sur demande explicite | `.claude/agents/architecture.md` |
| securite | sonnet → opus si critique | Auth, secrets, validation des entrées | `.claude/agents/securite.md` |
| documentation | haiku | README, commentaires, guides | `.claude/agents/documentation.md` |

Il n'y a pas d'agent « orchestrateur » séparé : c'est la session principale
(toi, guidé par ce fichier) qui classe la demande et décide de déléguer ou
non — un sous-agent supplémentaire pour ça coûterait plus qu'il ne ferait
économiser.

## Classification des demandes

| Catégorie | Agent | Modèle par défaut | Escalade si… | Fichiers max (lecture initiale) | Budget contexte | Vérification finale |
|---|---|---|---|---|---|---|
| Question simple | aucun (réponse directe) | haiku | Réponse fausse/incomplète | 0-1 | Minimal | Relecture rapide |
| Exploration du code | exploration | haiku | Résultat ambigu après 2 recherches | 3-5 | Faible | Le résumé pointe les bons fichiers |
| Petite correction | fix-rapide | haiku | Erreur persiste après 1 tentative | 1-2 | Faible | Lint/typecheck passe |
| Développement standard | developpement | sonnet | Périmètre dépasse ~5 fichiers imprévus | 3-6 | Moyen | Build + tests ciblés passent |
| Fonctionnalité complexe | developpement (+ architecture si besoin) | sonnet, opus si décision structurante | Plusieurs compromis d'architecture réels | 5-10 | Moyen-élevé | Build + tests + revue rapide |
| Tests | tests | haiku → sonnet | Échecs répétés ou logique métier complexe | 2-4 | Faible-moyen | Tests ciblés passent |
| Documentation | documentation | haiku | Contenu technique mal compris | 2-4 | Faible | Cohérence doc/code |
| Revue de code | revue | sonnet | Doute sur un risque de sécurité | diff uniquement | Faible-moyen | Liste courte de risques réels |
| Sécurité | securite | sonnet, opus si audit critique | Vulnérabilité critique suspectée | 3-8 | Moyen | Revalidation du correctif |
| Architecture | architecture | opus | Toujours (niveau déjà maximal) | 5-10 | Élevé | Décision consignée dans `decisions.md` |
| Investigation de bug | fix-rapide → developpement | haiku → sonnet → opus si échec répété | 2 tentatives infructueuses | 2-6 puis plus | Variable | Bug reproduit puis corrigé + non-régression |
| Tâche critique | architecture ou securite | opus | Toujours | Selon besoin | Élevé | Double vérification + validation utilisateur avant d'agir |

## Stratégie d'escalade

1. Commencer avec le modèle économique (haiku) si la tâche semble simple.
2. Passer au modèle intermédiaire (sonnet) seulement si : la tâche dépasse
   les capacités du modèle économique, le résultat est incomplet, des
   erreurs persistent, plusieurs fichiers/concepts liés doivent être
   analysés ensemble, ou la confiance dans le résultat est insuffisante.
3. Passer au modèle avancé (opus) seulement si les deux niveaux précédents
   ont échoué, la tâche est critique, une décision architecturale majeure
   est nécessaire, ou une analyse approfondie a une réelle valeur.
4. Ne jamais recommencer toute la tâche lors d'une escalade : transmettre
   uniquement le résumé du problème, les fichiers concernés, les tentatives
   déjà faites, les erreurs restantes et les décisions déjà validées.

## Modes

Préciser en début de message `mode: économique`, `mode: standard` ou
`mode: approfondi`. Sans précision : **mode économique**.

- **Économique (défaut)** : haiku prioritaire partout où il suffit, un seul
  sous-agent à la fois, recherches ciblées, réponses courtes, tests ciblés,
  modifications minimales, opus interdit sans raison explicite.
- **Standard** : sonnet par défaut pour dev/tests/revue, jusqu'à 2
  sous-agents en parallèle si les tâches sont vraiment indépendantes.
- **Approfondi** : opus autorisé sans justification préalable — réservé aux
  audits, migrations risquées, décisions critiques.

## Gestion du contexte (règles courtes)

Ne jamais transmettre tout le dépôt par défaut. Toujours chercher avant de
lire (Grep/Glob avant Read). Lire seulement les portions pertinentes d'un
fichier quand c'est possible. Ne pas relire un fichier qui n'a pas changé
depuis la dernière lecture dans la même tâche. Donner aux sous-agents un
résumé du besoin, pas l'historique complet de la conversation. Ne pas
inclure de logs complets quand un extrait suffit.

## Réduction des appels inutiles

Ne pas faire analyser la même chose par plusieurs agents. Ne pas lancer de
revue après une modification triviale. Ne pas lancer toute la suite de
tests quand des tests ciblés suffisent. Ne pas produire de plan détaillé
pour une modification évidente. Ne jamais utiliser un modèle avancé pour
reformater, documenter ou écrire du code répétitif. Ne pas lancer de
recherche web quand ce n'est pas nécessaire. Ne pas générer de
documentation non demandée. Ne pas refactorer des fichiers sans rapport
avec la tâche.

## Format attendu

Avant une tâche non triviale, afficher un résumé court : classification,
agent choisi, modèle choisi, raison, fichiers probablement concernés,
niveau de coût estimé (très faible/faible/moyen/élevé). Pour une tâche
triviale, commencer directement sans ce résumé.

Après la tâche : ce qui a été fait, fichiers modifiés, tests exécutés, s'il
y a eu escalade de modèle et pourquoi, risques restants éventuels.

## Suivi de consommation

Chaque invocation de sous-agent est journalisée dans `.claude/logs/agents.log`
par le hook `.claude/hooks/log-agent-usage.sh`. Utiliser `/context` et
`/usage` en cours de session pour surveiller la consommation réelle — il
n'existe pas de budget en dollars/tokens qui bloque automatiquement une
tâche dans Claude Code (contrairement à l'API brute), donc ce journal et
ces commandes sont le seul vrai levier de suivi disponible ici.

## Comment modifier cette configuration

- Changer le modèle d'un sous-agent : éditer le champ `model` dans le
  frontmatter de `.claude/agents/<nom>.md` (`haiku`, `sonnet`, `opus`, ou
  `inherit`).
- Changer une règle de classification/escalade : éditer la table
  ci-dessus, directement dans ce fichier.
- Changer les commandes bloquées : éditer `.claude/settings.json`
  (section `permissions.deny`).
- Voir l'historique des sous-agents invoqués : `.claude/logs/agents.log`.
- Décisions d'architecture stables : `.claude/context/decisions.md`.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).

## Principes d'implémentation

Sélection courte inspirée de andrej-karpathy-skills (multica-ai), en complément de ce qui est déjà couvert plus haut (coût, contexte, refactoring hors périmètre) :

- Avant une modification non triviale : expliciter les hypothèses prises, signaler s'il existe plusieurs interprétations possibles, et s'arrêter pour demander si quelque chose reste réellement ambigu plutôt que de deviner.
- Écrire le minimum de code qui résout la demande : pas de fonctionnalité, configurabilité ou gestion d'erreur non demandée, pas d'abstraction pour un usage unique.
- Transformer une demande floue en critère de réussite vérifiable (« corriger le bug » → « écrire un test qui le reproduit, puis le faire passer ») ; pour une tâche à plusieurs étapes, annoncer brièvement le plan avec un moyen de vérification par étape.
- Ne supprimer que les imports/variables devenus inutilisés à cause de son propre changement — jamais du code mort préexistant sans qu'on l'ait demandé (le signaler suffit).

Pour une correction triviale (typo, import inutilisé, renommage local, formatage) : appliquer directement le changement et lancer la vérification ciblée, sans passer par cette liste.
