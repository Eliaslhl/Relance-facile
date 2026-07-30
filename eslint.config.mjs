import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

const eslintConfig = [
  // `.claude/**` contient des scripts d'outillage tiers (skills Claude Code)
  // et, dans certains environnements de dev, une copie imbriquée du dépôt
  // via `git worktree` (`.claude/worktrees/**`) : ce n'est pas du code de
  // l'application et ça ne doit jamais être analysé par ce lint.
  { ignores: [".claude/**", "graphify-out/**", "node_modules/**", ".next/**"] },
  ...nextCoreWebVitals,
  ...nextTypescript,
];

export default eslintConfig;
