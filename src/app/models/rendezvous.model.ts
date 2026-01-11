/**
 * Enum StatutRendezVous
 * Définit les différents statuts possibles d'un rendez-vous
 */
export enum StatutRendezVous {
    PLANIFIE = 'PLANIFIE',     // Rendez-vous planifié (à venir)
    EFFECTUE = 'EFFECTUE',     // Rendez-vous effectué (terminé)
    ANNULE = 'ANNULE'          // Rendez-vous annulé
}

/**
 * Interface RendezVous
 * Représente un rendez-vous médical
 */
export interface RendezVous {
    id?: number;                      // ID auto-généré (optionnel pour la création)
    patientId: number;                // ID du patient concerné (clé étrangère)
    date: string;                     // Date du rendez-vous (format: YYYY-MM-DD)
    heure: string;                    // Heure du rendez-vous (format: HH:mm)
    motif: string;                    // Motif de la consultation
    statut: StatutRendezVous | string; // Statut du rendez-vous
}
