import type { SequenceConfig, TypeRelance } from "@/types/database";

/**
 * Nombre de jours entiers écoulés entre la date d'échéance d'une facture et
 * une date de référence (typiquement "aujourd'hui"). Peut être négatif si
 * l'échéance n'est pas encore passée.
 */
export function calculerJoursDeRetard(aujourdhui: Date, dateEcheance: string): number {
  return Math.floor(
    (aujourdhui.getTime() - new Date(dateEcheance).getTime()) / (1000 * 60 * 60 * 24)
  );
}

/**
 * Détermine l'étape de relance à envoyer en fonction du nombre de jours de
 * retard et des seuils configurés par l'utilisateur.
 * Ordre de priorité : mise en demeure > relance ferme > rappel.
 * Retourne `null` si aucun seuil n'est atteint.
 */
export function determinerTypeRelance(
  joursDeRetard: number,
  config: Pick<SequenceConfig, "jours_rappel" | "jours_relance_ferme" | "jours_mise_en_demeure">
): TypeRelance | null {
  if (joursDeRetard >= config.jours_mise_en_demeure) {
    return "mise_en_demeure";
  } else if (joursDeRetard >= config.jours_relance_ferme) {
    return "ferme";
  } else if (joursDeRetard >= config.jours_rappel) {
    return "rappel";
  }

  return null;
}
