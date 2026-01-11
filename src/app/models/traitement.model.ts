/**
 * Interface Traitement
 * Représente un traitement médical prescrit à un patient
 */
export interface Traitement {
    id?: number;           // ID auto-généré (optionnel pour la création)
    patientId: number;     // ID du patient concerné (clé étrangère)
    medicament: string;    // Nom du médicament
    posologie: string;     // Posologie (comment prendre le médicament)
    dateDebut: string;     // Date de début du traitement (format: YYYY-MM-DD)
    dateFin: string;       // Date de fin du traitement (format: YYYY-MM-DD)
}
