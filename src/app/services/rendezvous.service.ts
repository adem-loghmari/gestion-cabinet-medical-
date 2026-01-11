import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RendezVous, StatutRendezVous } from '../models/rendezvous.model';

/**
 * Service RendezVousService
 * Gère toutes les opérations CRUD pour les rendez-vous
 * Permet également de filtrer et modifier le statut des rendez-vous
 */
@Injectable({
    providedIn: 'root'
})
export class RendezvousService {

    // URL de base de l'API JSON Server pour les rendez-vous
    private apiUrl = 'http://localhost:3000/rendezVous';

    /**
     * Constructeur avec injection de HttpClient
     * @param http - HttpClient pour les requêtes HTTP
     */
    constructor(private http: HttpClient) { }

    /**
     * Récupère tous les rendez-vous
     * @returns Observable<RendezVous[]> - Liste de tous les rendez-vous
     */
    getAllRendezVous(): Observable<RendezVous[]> {
        return this.http.get<RendezVous[]>(this.apiUrl);
    }

    /**
     * Récupère un rendez-vous par son ID
     * @param id - ID du rendez-vous
     * @returns Observable<RendezVous> - Le rendez-vous correspondant
     */
    getRendezVousById(id: string | number): Observable<RendezVous> {
        return this.http.get<RendezVous>(`${this.apiUrl}/${id}`);
    }

    /**
     * Récupère tous les rendez-vous d'un patient
     * @param patientId - ID du patient
     * @returns Observable<RendezVous[]> - Liste des rendez-vous du patient
     */
    getRendezVousByPatient(patientId: string | number): Observable<RendezVous[]> {
        return this.http.get<RendezVous[]>(`${this.apiUrl}?patientId=${patientId}`);
    }

    /**
     * Ajoute un nouveau rendez-vous
     * @param rendezVous - Objet rendez-vous à créer
     * @returns Observable<RendezVous> - Le rendez-vous créé
     */
    addRendezVous(rendezVous: RendezVous): Observable<RendezVous> {
        return this.http.post<RendezVous>(this.apiUrl, rendezVous);
    }

    /**
     * Met à jour un rendez-vous existant
     * @param rendezVous - Objet rendez-vous avec les nouvelles données
     * @returns Observable<RendezVous> - Le rendez-vous mis à jour
     */
    updateRendezVous(rendezVous: RendezVous): Observable<RendezVous> {
        return this.http.put<RendezVous>(`${this.apiUrl}/${rendezVous.id}`, rendezVous);
    }

    /**
     * Supprime un rendez-vous
     * @param id - ID du rendez-vous à supprimer
     * @returns Observable<void> - Confirmation de suppression
     */
    deleteRendezVous(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    /**
     * Change le statut d'un rendez-vous
     * @param id - ID du rendez-vous
     * @param statut - Nouveau statut (PLANIFIE, EFFECTUE, ANNULE)
     * @returns Observable<RendezVous> - Le rendez-vous avec le statut mis à jour
     */
    updateStatut(id: string | number, statut: StatutRendezVous): Observable<RendezVous> {
        return this.http.patch<RendezVous>(`${this.apiUrl}/${id}`, { statut });
    }

    /**
     * Filtre les rendez-vous par statut
     * @param statut - Statut recherché
     * @returns Observable<RendezVous[]> - Liste des rendez-vous avec ce statut
     */
    filterByStatut(statut: StatutRendezVous): Observable<RendezVous[]> {
        return this.http.get<RendezVous[]>(`${this.apiUrl}?statut=${statut}`);
    }

    /**
     * Filtre les rendez-vous par date
     * @param date - Date recherchée (format YYYY-MM-DD)
     * @returns Observable<RendezVous[]> - Liste des rendez-vous à cette date
     */
    filterByDate(date: string): Observable<RendezVous[]> {
        return this.http.get<RendezVous[]>(`${this.apiUrl}?date=${date}`);
    }

    /**
     * Récupère les rendez-vous à venir (planifiés)
     * @returns Observable<RendezVous[]> - Liste des rendez-vous planifiés
     */
    getUpcomingRendezVous(): Observable<RendezVous[]> {
        return this.http.get<RendezVous[]>(`${this.apiUrl}?statut=PLANIFIE`);
    }
}
