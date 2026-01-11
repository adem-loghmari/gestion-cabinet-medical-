import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Observable, catchError, map, of, startWith } from 'rxjs';
import { RendezVous, StatutRendezVous } from '../../models/rendezvous.model';
import { Patient } from '../../models/patient.model';
import { RendezvousService } from '../../services/rendezvous.service';
import { PatientService } from '../../services/patient.service';
import { AppDataState, DataStateEnum } from '../../models/app-data-state.model';

/**
 * Composant Rendezvous
 * Gère l'affichage et la création des rendez-vous
 */
@Component({
  selector: 'app-rendezvous',
  standalone: false,
  templateUrl: './rendezvous.html',
  styleUrl: './rendezvous.css',
})
export class Rendezvous implements OnInit {

  // Observable pour les rendez-vous avec gestion d'état
  rendezVous$: Observable<AppDataState<RendezVous[]>> | null = null;

  // Liste des patients pour le formulaire
  patients: Patient[] = [];

  // Formulaire d'ajout de rendez-vous
  rendezVousForm!: FormGroup;

  // Indicateurs
  readonly DataStateEnum = DataStateEnum;
  readonly StatutRendezVous = StatutRendezVous;  // Exposer l'enum pour le template
  showForm: boolean = false;
  isSubmitting: boolean = false;

  // Filtre par statut
  selectedStatut: string = '';

  /**
   * Constructeur avec injection de dépendances
   */
  constructor(
    private rendezVousService: RendezvousService,
    private patientService: PatientService,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) { }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    this.loadRendezVous();
    this.loadPatients();
    this.createForm();
  }

  /**
   * Crée le formulaire réactif
   */
  createForm(): void {
    this.rendezVousForm = this.fb.group({
      patientId: ['', Validators.required],
      date: ['', Validators.required],
      heure: ['', Validators.required],
      motif: ['', Validators.required],
      statut: ['PLANIFIE', Validators.required]
    });
  }

  /**
   * Charge tous les rendez-vous
   */
  loadRendezVous(): void {
    this.rendezVous$ = this.rendezVousService.getAllRendezVous().pipe(
      map(data => ({ dataState: DataStateEnum.LOADED, data: data })),
      startWith({ dataState: DataStateEnum.LOADING }),
      catchError(err => of({
        dataState: DataStateEnum.ERROR,
        errorMessage: err.message
      }))
    );
    this.cdr.detectChanges();
  }

  /**
   * Charge la liste des patients
   */
  loadPatients(): void {
    this.patientService.getAllPatients().subscribe({
      next: (patients) => {
        this.patients = patients;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des patients:', err);
      }
    });
  }

  /**
   * Filtre les rendez-vous par statut
   */
  onFilterByStatut(): void {
    if (this.selectedStatut === '') {
      this.loadRendezVous();
    } else {
      this.rendezVous$ = this.rendezVousService.filterByStatut(this.selectedStatut as StatutRendezVous).pipe(
        map(data => ({ dataState: DataStateEnum.LOADED, data: data })),
        startWith({ dataState: DataStateEnum.LOADING }),
        catchError(err => of({
          dataState: DataStateEnum.ERROR,
          errorMessage: err.message
        }))
      );
    }
  }

  /**
   * Affiche/masque le formulaire
   */
  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.rendezVousForm.reset({ statut: 'PLANIFIE' });
    }
  }

  /**
   * Soumet le formulaire d'ajout
   */
  onSubmit(): void {
    if (this.rendezVousForm.invalid) {
      Object.keys(this.rendezVousForm.controls).forEach(key => {
        this.rendezVousForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;

    // Conversion de patientId en nombre
    const rendezVous = {
      ...this.rendezVousForm.value,
      patientId: Number(this.rendezVousForm.value.patientId)
    };

    this.rendezVousService.addRendezVous(rendezVous).subscribe({
      next: () => {
        alert('Rendez-vous ajouté avec succès!');
        this.rendezVousForm.reset({ statut: 'PLANIFIE' });
        this.showForm = false;
        this.isSubmitting = false;
        this.loadRendezVous();
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert('Erreur lors de l\'ajout: ' + err.message);
        this.isSubmitting = false;
      }
    });
  }

  /**
   * Change le statut d'un rendez-vous
   */
  changeStatut(rdv: RendezVous, newStatut: StatutRendezVous): void {
    this.rendezVousService.updateStatut(rdv.id!, newStatut).subscribe({
      next: () => {
        alert('Statut mis à jour avec succès!');
        this.loadRendezVous();
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert('Erreur lors de la mise à jour: ' + err.message);
      }
    });
  }

  /**
   * Supprime un rendez-vous
   */
  deleteRendezVous(rdv: RendezVous): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce rendez-vous ?')) {
      this.rendezVousService.deleteRendezVous(rdv.id!).subscribe({
        next: () => {
          alert('Rendez-vous supprimé avec succès!');
          this.loadRendezVous();
          this.cdr.detectChanges();
        },
        error: (err) => {
          alert('Erreur lors de la suppression: ' + err.message);
        }
      });
    }
  }

  /**
   * Récupère le nom du patient par son ID
   */
  getPatientName(patientId: string | number): string {
    const patient = this.patients.find(p => p.id == patientId);
    return patient ? `${patient.prenom} ${patient.nom}` : 'Patient inconnu';
  }

  /**
   * Getter pour accéder aux contrôles du formulaire
   */
  get f() {
    return this.rendezVousForm.controls;
  }
}
