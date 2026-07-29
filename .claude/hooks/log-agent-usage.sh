#!/usr/bin/env bash
# Hook PreToolUse déclenché à chaque invocation d'un sous-agent (Task).
# Rôle : donner une visibilité réelle sur le nombre de sous-agents lancés
# (il n'existe pas de budget natif en tokens/dollars qui bloque
# automatiquement dans Claude Code — ceci est un journal, pas une limite).
# Ne bloque jamais l'appel : il se contente de journaliser.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOG_DIR="$SCRIPT_DIR/../logs"
LOG_FILE="$LOG_DIR/agents.log"
mkdir -p "$LOG_DIR"

INPUT="$(cat || true)"
TIMESTAMP="$(date -u +"%Y-%m-%dT%H:%M:%SZ")"

# Extraction best-effort du type de sous-agent depuis le JSON reçu sur
# stdin, sans dépendance à jq (pas garanti installé sur tous les postes).
SUBAGENT="$(echo "$INPUT" | grep -o '"subagent_type"[[:space:]]*:[[:space:]]*"[^"]*"' | head -1 | sed -E 's/.*:\s*"([^"]*)"/\1/')"
SUBAGENT="${SUBAGENT:-inconnu}"

echo "$TIMESTAMP - sous-agent invoqué: $SUBAGENT" >> "$LOG_FILE"

exit 0
