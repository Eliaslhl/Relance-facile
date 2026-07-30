import { describe, it, expect } from "vitest";
import robots from "./robots";

describe("robots", () => {
  it("retourne un objet avec des règles et un sitemap", () => {
    const result = robots();

    expect(result).toHaveProperty("rules");
    expect(result).toHaveProperty("sitemap");
  });

  it("autorise l'accès à la racine du site", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];

    const allowedPaths = rules.flatMap((rule) =>
      Array.isArray(rule.allow) ? rule.allow : rule.allow ? [rule.allow] : []
    );

    expect(allowedPaths).toContain("/");
  });

  it("interdit l'indexation des pages privées", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];

    const disallowedPaths = rules.flatMap((rule) =>
      Array.isArray(rule.disallow)
        ? rule.disallow
        : rule.disallow
          ? [rule.disallow]
          : []
    );

    expect(disallowedPaths).toContain("/dashboard");
    expect(disallowedPaths).toContain("/clients");
    expect(disallowedPaths).toContain("/compte");
  });
});
