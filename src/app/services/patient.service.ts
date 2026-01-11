import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Patient } from '../models/patient.model';

/**
 * Service PatientService
 * Gère toutes les opérations CRUD pour les patients
 * Utilise HttpClient pour communiquer avec le backend JSON Server
 */
@Injectable({
    providedIn: 'root'  // Service disponible dans toute l'application (Singleton)
})
export class PatientService {

    // URL de base de l'API JSON Server
    private apiUrl = 'http://localhost:3000/patients';

    /**
     * Constructeur avec injection de dépendances
     * @param http - HttpClient pour les requêtes HTTP
     */
    constructor(private http: HttpClient) { }

    /**
     * Récupère tous les patients
     * @returns Observable<Patient[]> - Liste de tous les patients
     */
    getAllPatients(): Observable<Patient[]> {
        return this.http.get<Patient[]>(this.apiUrl);
    }

    /**
     * Récupère un patient par son ID
     * @param id - ID du patient à récupérer (string ou number)
     * @returns Observable<Patient> - Le patient correspondant
     */
    getPatientById(id: string | number): Observable<Patient> {
        return this.http.get<Patient>(`${this.apiUrl}/${id}`);
    }

    /**
     * Ajoute un nouveau patient
     * @param patient - Objet patient à ajouter (sans ID)
     * @returns Observable<Patient> - Le patient créé avec son ID
     */
    addPatient(patient: Patient): Observable<Patient> {
        return this.http.post<Patient>(this.apiUrl, patient);
    }

    /**
     * Met à jour un patient existant
     * @param patient - Objet patient avec les nouvelles données
     * @returns Observable<Patient> - Le patient mis à jour
     */
    updatePatient(patient: Patient): Observable<Patient> {
        return this.http.put<Patient>(`${this.apiUrl}/${patient.id}`, patient);
    }

    /**
     * Supprime un patient
     * @param id - ID du patient à supprimer (string ou number)
     * @returns Observable<void> - Confirmation de suppression
     */
    deletePatient(id: string | number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    /**
     * Recherche des patients par nom ou prénom
     * Utilise un filtrage côté client car le paramètre 'q' de JSON Server ne fonctionne pas correctement
     * @param keyword - Mot-clé de recherche
     * @returns Observable<Patient[]> - Liste des patients correspondants
     */
    searchPatients(keyword: string): Observable<Patient[]> {
        // Récupère tous les patients et filtre côté client
        return this.http.get<Patient[]>(this.apiUrl).pipe(
            map((patients: Patient[]) => {
                const lowerKeyword = keyword.toLowerCase();
                return patients.filter(p =>
                    p.nom.toLowerCase().includes(lowerKeyword) ||
                    p.prenom.toLowerCase().includes(lowerKeyword)
                );
            })
        );
    }

    /**
     * Filtre les patients par sexe
     * @param sexe - 'M' pour masculin, 'F' pour féminin
     * @returns Observable<Patient[]> - Liste des patients du sexe spécifié
     */
    filterPatientsBySexe(sexe: string): Observable<Patient[]> {
        return this.http.get<Patient[]>(`${this.apiUrl}?sexe=${sexe}`);
    }

    /**
     * Recherche avancée avec plusieurs critères
     * @param nom - Nom du patient (optionnel)
     * @param prenom - Prénom du patient (optionnel)
     * @param sexe - Sexe du patient (optionnel)
     * @returns Observable<Patient[]> - Liste des patients correspondants
     */
    searchPatientsAdvanced(nom?: string, prenom?: string, sexe?: string): Observable<Patient[]> {
        let url = this.apiUrl + '?';

        if (nom) {
            url += `nom_like=${nom}&`;
        }
        if (prenom) {
            url += `prenom_like=${prenom}&`;
        }
        if (sexe) {
            url += `sexe=${sexe}&`;
        }

        // Enlever le dernier '&' ou '?' si aucun paramètre
        url = url.slice(0, -1);

        return this.http.get<Patient[]>(url);
    }
}
