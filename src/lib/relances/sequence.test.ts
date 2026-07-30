import { describe, it, expect } from "vitest";
import { calculerJoursDeRetard, determinerTypeRelance } from "./sequence";

describe("determinerTypeRelance", () => {
  const config = {
    jours_rappel: 3,
    jours_relance_ferme: 15,
    jours_mise_en_demeure: 30,
  };

  it("retourne null quand il n'y a aucun retard", () => {
    expect(determinerTypeRelance(0, config)).toBeNull();
  });

  it("retourne null juste avant le seuil de rappel", () => {
    expect(determinerTypeRelance(2, config)).toBeNull();
  });

  it("retourne 'rappel' exactement au seuil de rappel (égalité)", () => {
    expect(determinerTypeRelance(3, config)).toBe("rappel");
  });

  it("retourne 'rappel' entre le seuil de rappel et celui de la relance ferme", () => {
    expect(determinerTypeRelance(10, config)).toBe("rappel");
  });

  it("retourne 'ferme' exactement au seuil de relance ferme (égalité)", () => {
    expect(determinerTypeRelance(15, config)).toBe("ferme");
  });

  it("retourne 'ferme' entre le seuil de relance ferme et celui de la mise en demeure", () => {
    expect(determinerTypeRelance(20, config)).toBe("ferme");
  });

  it("retourne 'mise_en_demeure' exactement au seuil de mise en demeure (égalité)", () => {
    expect(determinerTypeRelance(30, config)).toBe("mise_en_demeure");
  });

  it("retourne toujours 'mise_en_demeure' très au-delà du seuil, jamais autre chose", () => {
    expect(determinerTypeRelance(100, config)).toBe("mise_en_demeure");
  });

  it("vérifie l'ordre de priorité (mise_en_demeure avant ferme avant rappel) même avec des seuils mal ordonnés", () => {
    // Seuils volontairement incohérents (ne devrait pas arriver grâce à la
    // validation du formulaire séquences), mais le code vérifie
    // mise_en_demeure en premier : avec jours_mise_en_demeure=1, un retard de
    // 12 jours déclenche donc "mise_en_demeure" même si jours_rappel=10 et
    // jours_relance_ferme=5 seraient normalement "atteints" aussi.
    const configDesordonnee = {
      jours_rappel: 10,
      jours_relance_ferme: 5,
      jours_mise_en_demeure: 1,
    };

    expect(determinerTypeRelance(12, configDesordonnee)).toBe("mise_en_demeure");
  });
});

describe("calculerJoursDeRetard", () => {
  it("calcule 0 jour quand la date de référence est la date d'échéance", () => {
    expect(calculerJoursDeRetard(new Date("2026-01-15T00:00:00.000Z"), "2026-01-15T00:00:00.000Z")).toBe(0);
  });

  it("calcule 10 jours de retard entre deux dates connues", () => {
    expect(calculerJoursDeRetard(new Date("2026-01-25T00:00:00.000Z"), "2026-01-15T00:00:00.000Z")).toBe(10);
  });

  it("retourne un nombre négatif quand l'échéance n'est pas encore passée", () => {
    expect(calculerJoursDeRetard(new Date("2026-01-10T00:00:00.000Z"), "2026-01-15T00:00:00.000Z")).toBe(-5);
  });
});
