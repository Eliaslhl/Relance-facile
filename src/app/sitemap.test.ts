import { describe, it, expect } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("contient les pages publiques attendues", () => {
    const result = sitemap();
    const urls = result.map((entry) => entry.url);

    const cheminsAttendus = [
      "/",
      "/mentions-legales",
      "/cgu",
      "/cgv",
      "/confidentialite",
      "/cookies",
      "/contact",
    ];

    for (const chemin of cheminsAttendus) {
      expect(urls.some((url) => url.endsWith(chemin))).toBe(true);
    }
  });

  it("ne contient pas les pages privées", () => {
    const result = sitemap();
    const urls = result.map((entry) => entry.url);

    const cheminsPrives = ["/dashboard", "/clients", "/compte"];

    for (const chemin of cheminsPrives) {
      expect(urls.some((url) => url.endsWith(chemin))).toBe(false);
    }
  });
});
