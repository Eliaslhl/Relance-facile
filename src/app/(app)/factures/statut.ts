import type { Facture } from "@/types/database";

export const STATUT_LABELS: Record<Facture["statut"], string> = {
  en_attente: "En attente",
  en_retard: "En retard",
  payee: "Payée",
};

export const STATUT_STYLES: Record<Facture["statut"], string> = {
  en_attente: "bg-slate-100 text-slate-700",
  en_retard: "bg-red-100 text-red-700",
  payee: "bg-green-100 text-green-700",
};
