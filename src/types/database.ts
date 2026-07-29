// Types manuels correspondant au schéma défini dans supabase/schema.sql.
// À terme, ils peuvent être régénérés automatiquement avec :
// npx supabase gen types typescript --project-id <id> > src/types/database.ts

export type StatutFacture = "en_attente" | "en_retard" | "payee";
export type TypeRelance = "rappel" | "ferme" | "mise_en_demeure";
export type StatutEnvoi = "envoye" | "echec" | "en_attente";

export interface UserProfile {
  id: string;
  email: string;
  nom_entreprise: string | null;
  plan: "essai" | "starter";
  stripe_customer_id: string | null;
  created_at: string;
}

export interface Client {
  id: string;
  user_id: string;
  nom: string;
  email: string;
  entreprise: string | null;
  created_at: string;
}

export interface Facture {
  id: string;
  user_id: string;
  client_id: string;
  montant: number;
  date_emission: string;
  date_echeance: string;
  statut: StatutFacture;
  created_at: string;
}

export interface Relance {
  id: string;
  facture_id: string;
  type: TypeRelance;
  date_envoi: string;
  statut_envoi: StatutEnvoi;
}

export interface SequenceConfig {
  id: string;
  user_id: string;
  jours_rappel: number;
  jours_relance_ferme: number;
  jours_mise_en_demeure: number;
  actif: boolean;
}
