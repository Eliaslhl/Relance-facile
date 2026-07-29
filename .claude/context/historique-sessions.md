# Historique des sessions — RelanceFacile

Journal chronologique des sessions de travail passées ailleurs que dans
Claude Code (ex. Cowork), pour combler l'absence de pont natif d'historique
entre les deux outils. À lire seulement si tu as besoin de retrouver le
raisonnement derrière une décision déjà prise (les décisions stables
elles-mêmes sont dans `decisions.md`, pas ici).

## Session du 29 juillet 2026 (Cowork)

1. **Idéation** : génération de 12 idées de micro-SaaS lançables à 0 €
   (profil : développeur solo React/Next.js/RN/Node/Python, marché France).
   Comparaison détaillée (20 critères par idée) puis sélection d'un top 3 :
   AvisBooster (avis Google pour commerces locaux), RelanceFacile (relance
   d'impayés), LocalRank (audit SEO local). RelanceFacile retenu comme
   meilleure recommandation — cycle de vente 100 % à distance, technique
   la plus simple, douleur client la plus facile à chiffrer.
2. **Plan de lancement complet** rédigé pour RelanceFacile : proposition
   de valeur, stack, architecture, schéma DB, plan 30/90 jours, budget de
   lancement (0 €), stratégie de validation et d'acquisition des 10
   premiers clients.
3. **Scaffold du projet** : dépôt GitHub `Eliaslhl/Relance-facile` créé par
   l'utilisateur, projet Next.js 16 + TypeScript + Tailwind v4 + Supabase +
   Brevo écrit à la main (l'environnement Cowork n'avait pas accès réseau
   à npm/GitHub, donc `create-next-app` et le push direct n'ont pas
   fonctionné — le code a été committé localement puis le push final fait
   par l'utilisateur depuis son poste).
4. **Architecture multi-agents Claude Code** mise en place pour maîtriser
   les coûts de tokens/modèles : `CLAUDE.md` (classification des demandes,
   règles d'escalade, modes économique/standard/approfondi), 8 sous-agents
   dans `.claude/agents/` (exploration, fix-rapide, developpement, tests,
   revue, architecture, securite, documentation), permissions et hook de
   journalisation dans `.claude/settings.json` /
   `.claude/hooks/log-agent-usage.sh`, et 11 commandes personnalisées dans
   `.claude/commands/` (`/eco`, `/standard`, `/deep`, `/explore`, `/fix`,
   `/dev`, `/test`, `/review`, `/security`, `/arch`, `/docs`).
   Point vérifié dans la doc officielle : il n'existe pas de vrai budget
   natif en tokens/dollars dans Claude Code (contrairement à l'API brute où
   `task_budget` existe en beta) — le contrôle de coût repose sur le choix
   du modèle par agent, `maxTurns`, les permissions, et le hook de log.
5. Reprise du travail prévue directement dans Claude Code (CLI), avec
   `CLAUDE.md` comme mémoire persistante du projet.
