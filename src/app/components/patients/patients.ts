import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, map, of, startWith } from 'rxjs';
import { Patient } from '../../models/patient.model';
import { PatientService } from '../../services/patient.service';
import { AppDataState, DataStateEnum } from '../../models/app-data-state.model';

/**
 * Composant Patients
 * Affiche la liste des patients avec fonctionnalités de recherche, filtrage et CRUD
 */
@Component({
  selector: 'app-patients',
  standalone: false,
  templateUrl: './patients.html',
  styleUrl: './patients.css',
})
export class Patients implements OnInit {

  // Observable qui contient l'état de l'application (LOADING, LOADED, ERROR)
  patients$: Observable<AppDataState<Patient[]>> | null = null;

  // Référence à l'enum pour l'utiliser dans le template
  readonly DataStateEnum = DataStateEnum;

  // Terme de recherche
  searchTerm: string = '';

  // Filtre par sexe
  selectedSexe: string = '';

  /**
   * Constructeur avec injection de dépendances
   * @param patientService - Service pour gérer les patients
   * @param router - Router pour la navigation
   * @param cdr - ChangeDetectorRef pour forcer la maj de l'UI
   */
  constructor(
    private patientService: PatientService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  /**
   * Méthode appelée à l'initialisation du composant
   * Charge la liste des patients
   */
  ngOnInit(): void {
    this.loadPatients();
  }

  /**
   * Charge tous les patients depuis le serveur
   * Gère les états LOADING, LOADED et ERROR
   */
  loadPatients(): void {
    this.patients$ = this.patientService.getAllPatients().pipe(
      // Transforme les données en état LOADED
      map(data => ({ dataState: DataStateEnum.LOADED, data: data })),
      // Commence avec l'état LOADING
      startWith({ dataState: DataStateEnum.LOADING }),
      // En cas d'erreur, retourne l'état ERROR
      catchError(err => of({
        dataState: DataStateEnum.ERROR,
        errorMessage: err.message
      }))
    );
    // Optionnel: forcer une maj si nécessaire
    this.cdr.detectChanges();
  }

  /**
   * Recherche des patients par nom ou prénom
   */
  onSearch(): void {
    if (this.searchTerm.trim() === '') {
      this.loadPatients();
    } else {
      this.patients$ = this.patientService.searchPatients(this.searchTerm).pipe(
        map(data => ({ dataState: DataStateEnum.LOADED, data: data })),
        startWith({ dataState: DataStateEnum.LOADING }),
        catchError(err => of({
          dataState: DataStateEnum.ERROR,
          errorMessage: err.message
        }))
      );
      this.cdr.detectChanges();
    }
  }

  /**
   * Filtre les patients par sexe
   */
  onFilterBySexe(): void {
    if (this.selectedSexe === '') {
      this.loadPatients();
    } else {
      this.patients$ = this.patientService.filterPatientsBySexe(this.selectedSexe).pipe(
        map(data => ({ dataState: DataStateEnum.LOADED, data: data })),
        startWith({ dataState: DataStateEnum.LOADING }),
        catchError(err => of({
          dataState: DataStateEnum.ERROR,
          errorMessage: err.message
        }))
      );
      this.cdr.detectChanges();
    }
  }

  /**
   * Réinitialise tous les filtres
   */
  resetFilters(): void {
    this.searchTerm = '';
    this.selectedSexe = '';
    this.loadPatients();
  }

  /**
   * Navigue vers la page de détails d'un patient
   * @param id - ID du patient (string ou number)
   */
  viewDetails(id: string | number): void {
    this.router.navigate(['/patients', id]);
  }

  /**
   * Navigue vers la page de modification d'un patient
   * @param id - ID du patient (string ou number)
   */
  editPatient(id: string | number): void {
    this.router.navigate(['/patients/edit', id]);
  }

  /**
   * Supprime un patient après confirmation
   * @param patient - Patient à supprimer
   */
  deletePatient(patient: Patient): void {
    console.log('👉 Click reçu sur le bouton supprimer pour :', patient);
    if (confirm(`Êtes-vous sûr de vouloir supprimer le patient ${patient.prenom} ${patient.nom} ?`)) {
      console.log('✅ Confirmation acceptée');
      this.patientService.deletePatient(patient.id!).subscribe({
        next: () => {
          // Recharge la liste après suppression
          this.loadPatients();
          this.cdr.detectChanges(); // Forcer maj pour refléter la suppression
          alert('Patient supprimé avec succès');
        },
        error: (err) => {
          alert('Erreur lors de la suppression: ' + err.message);
        }
      });
    }
  }

  /**
   * Navigue vers la page d'ajout d'un nouveau patient
   */
  addNewPatient(): void {
    this.router.navigate(['/patients/new']);
  }
}
