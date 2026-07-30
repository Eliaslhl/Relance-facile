/**
 * Rate limiting basique en mémoire (pas de dépendance externe, pas de Redis).
 *
 * Limite : cette protection ne fonctionne que par instance de serverless
 * function (la Map n'est pas partagée entre instances) — c'est une
 * protection basique, pas une solution distribuée. Pour une vraie
 * protection multi-instance il faudrait un store partagé comme Upstash
 * Redis ou équivalent, mais ce n'est pas nécessaire au stade actuel du
 * projet.
 */

const hits = new Map<string, number[]>();

/**
 * Renvoie `true` si la requête est autorisée, `false` si la limite est
 * dépassée pour cette clé sur la fenêtre de temps donnée.
 */
export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): boolean {
  const now = Date.now();
  const timestamps = (hits.get(key) ?? []).filter(
    (t) => now - t < windowMs
  );

  if (timestamps.length >= maxRequests) {
    hits.set(key, timestamps);
    return false;
  }

  timestamps.push(now);
  hits.set(key, timestamps);
  return true;
}
