/**
 * Interface Patient
 * Définit la structure d'un patient dans l'application
 */
export interface Patient {
  id?: string | number;  // ID peut être string ou number (JSON Server retourne des strings)
  nom: string;
  prenom: string;
  dateNaissance: string;  // Format: YYYY-MM-DD
  sexe: 'M' | 'F';
  telephone: string;
  email: string;
  adresse: string;
  antecedents?: string; // Antécédents médicaux
  remarques?: string;   // Remarques éventuelles
}
