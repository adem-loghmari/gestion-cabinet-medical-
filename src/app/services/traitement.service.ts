import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Traitement } from '../models/traitement.model';

/**
 * Service TraitementService
 * Gère toutes les opérations CRUD pour les traitements médicaux
 */
@Injectable({
    providedIn: 'root'
})
export class TraitementService {

    // URL de base de l'API JSON Server pour les traitements
    private apiUrl = 'http://localhost:3000/traitements';

    /**
     * Constructeur avec injection de HttpClient
     * @param http - HttpClient pour les requêtes HTTP
     */
    constructor(private http: HttpClient) { }

    /**
     * Récupère tous les traitements
     * @returns Observable<Traitement[]> - Liste de tous les traitements
     */
    getAllTraitements(): Observable<Traitement[]> {
        return this.http.get<Traitement[]>(this.apiUrl);
    }

    /**
     * Récupère un traitement par son ID
     * @param id - ID du traitement
     * @returns Observable<Traitement> - Le traitement correspondant
     */
    getTraitementById(id: string | number): Observable<Traitement> {
        return this.http.get<Traitement>(`${this.apiUrl}/${id}`);
    }

    /**
     * Récupère tous les traitements d'un patient
     * @param patientId - ID du patient
     * @returns Observable<Traitement[]> - Liste des traitements du patient
     */
    getTraitementsByPatient(patientId: string | number): Observable<Traitement[]> {
        return this.http.get<Traitement[]>(`${this.apiUrl}?patientId=${patientId}`);
    }

    /**
     * Ajoute un nouveau traitement
     * @param traitement - Objet traitement à créer
     * @returns Observable<Traitement> - Le traitement créé
     */
    addTraitement(traitement: Traitement): Observable<Traitement> {
        return this.http.post<Traitement>(this.apiUrl, traitement);
    }

    /**
     * Met à jour un traitement existant
     * @param traitement - Objet traitement avec les nouvelles données
     * @returns Observable<Traitement> - Le traitement mis à jour
     */
    updateTraitement(traitement: Traitement): Observable<Traitement> {
        return this.http.put<Traitement>(`${this.apiUrl}/${traitement.id}`, traitement);
    }

    /**
     * Supprime un traitement
     * @param id - ID du traitement à supprimer
     * @returns Observable<void> - Confirmation de suppression
     */
    deleteTraitement(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    /**
     * Récupère les traitements en cours (date de fin >= aujourd'hui)
     * Note: Cette méthode nécessite un filtrage côté client car JSON Server
     * ne supporte pas les comparaisons de dates complexes
     * @param patientId - ID du patient (optionnel)
     * @returns Observable<Traitement[]> - Liste des traitements en cours
     */
    getTraitementsEnCours(patientId?: string | number): Observable<Traitement[]> {
        if (patientId) {
            return this.http.get<Traitement[]>(`${this.apiUrl}?patientId=${patientId}`);
        }
        return this.http.get<Traitement[]>(this.apiUrl);
    }
}
