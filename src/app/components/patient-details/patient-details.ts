import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Patient } from '../../models/patient.model';
import { RendezVous } from '../../models/rendezvous.model';
import { Traitement } from '../../models/traitement.model';
import { PatientService } from '../../services/patient.service';
import { RendezvousService } from '../../services/rendezvous.service';
import { TraitementService } from '../../services/traitement.service';

/**
 * Composant PatientDetails
 * Affiche les détails complets d'un patient
 * Avec ses rendez-vous et traitements associés
 */
@Component({
  selector: 'app-patient-details',
  standalone: false,
  templateUrl: './patient-details.html',
  styleUrl: './patient-details.css',
})
export class PatientDetails implements OnInit {

  // Données du patient
  currentPatient: Patient | null = null;

  // Rendez-vous du patient
  appointments: RendezVous[] = [];

  // Traitements du patient
  activeTreatments: Traitement[] = [];

  // Formulaire de traitement
  treatmentForm!: FormGroup;
  showTreatmentForm: boolean = false;
  editingTreatment: boolean = false;
  currentTreatmentId: number | null = null;

  // Indicateur de chargement
  isLoading: boolean = true;
  savingTreatment: boolean = false;

  // ID du patient (peut être string ou number)
  patientId!: string | number;

  /**
   * Constructeur avec injection de dépendances
   */
  constructor(
    private patientService: PatientService,
    private rendezVousService: RendezvousService,
    private traitementService: TraitementService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef, // Injecter ChangeDetectorRef
    private fb: FormBuilder
  ) { }

  /**
   * Initialisation du composant
   */
  ngOnInit(): void {
    // Récupération de l'ID depuis l'URL
    this.patientId = this.route.snapshot.paramMap.get('id')!;
    this.initTreatmentForm();
    this.loadPatientDetails();
  }

  /**
   * Initialise le formulaire de traitement
   */
  initTreatmentForm(): void {
    this.treatmentForm = this.fb.group({
      drug: ['', Validators.required],
      dosage: ['', Validators.required],
      start: [new Date().toISOString().split('T')[0], Validators.required],
      end: ['', Validators.required]
    });
  }

  /**
   * Charge toutes les données du patient
   */
  loadPatientDetails(): void {
    this.isLoading = true;

    // Chargement du patient
    this.patientService.getPatientById(this.patientId).subscribe({
      next: (patient) => {
        this.currentPatient = patient;

        // Charger les rendez-vous associés
        this.rendezVousService.getRendezVousByPatient(this.patientId).subscribe({
          next: (rdv) => {
            this.appointments = rdv;
            this.cdr.detectChanges(); // Forcer maj
          },
          error: (err) => {
            console.error('Erreur lors du chargement des rendez-vous:', err);
          }
        });

        // Charger les traitements associés
        this.traitementService.getTraitementsByPatient(this.patientId).subscribe({
          next: (tr) => {
            // Trier par date de début (plus récent en premier)
            this.activeTreatments = tr.sort((a, b) => new Date(b.dateDebut).getTime() - new Date(a.dateDebut).getTime());
            this.cdr.detectChanges(); // Forcer maj
          },
          error: (err) => {
            console.error('Erreur lors du chargement des traitements:', err);
          }
        });

        this.isLoading = false;
        this.cdr.detectChanges(); // Forcer maj
      },
      error: (err) => {
        alert('Erreur lors du chargement du patient: ' + err.message);
        this.isLoading = false;
        this.cdr.detectChanges(); // Forcer maj
        this.router.navigate(['/patients']);
      }
    });
  }

  /**
   * Navigue vers la page de modification
   */
  openEditPatient(): void {
    this.router.navigate(['/patients/edit', this.patientId]);
  }

  /**
   * Supprime le patient après confirmation
   */
  removePatient(): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer le patient ${this.currentPatient?.prenom} ${this.currentPatient?.nom} ?`)) {
      this.patientService.deletePatient(this.patientId).subscribe({
        next: () => {
          alert('Patient supprimé avec succès');
          this.router.navigate(['/patients']);
        },
        error: (err) => {
          alert('Erreur lors de la suppression: ' + err.message);
        }
      });
    }
  }

  /**
   * Retourne à la liste des patients
   */
  navigateBack(): void {
    this.router.navigate(['/patients']);
  }

  // --- GESTION DES TRAITEMENTS ---

  toggleTreatmentEditor(): void {
    this.showTreatmentForm = !this.showTreatmentForm;
    if (!this.showTreatmentForm) {
      this.resetTreatmentForm();
    }
  }

  resetTreatmentForm(): void {
    this.editingTreatment = false;
    this.currentTreatmentId = null;
    this.treatmentForm.reset({
      start: new Date().toISOString().split('T')[0]
    });
  }

  editTreatment(traitement: Traitement): void {
    this.showTreatmentForm = true;
    this.editingTreatment = true;
    this.currentTreatmentId = traitement.id!;
    this.treatmentForm.patchValue({
      drug: traitement.medicament,
      dosage: traitement.posologie,
      start: traitement.dateDebut,
      end: traitement.dateFin
    });
  }

  removeTreatment(traitement: Traitement): void {
    if (confirm(`Supprimer le traitement ${traitement.medicament} ?`)) {
      this.traitementService.deleteTraitement(traitement.id!).subscribe({
        next: () => {
          this.loadPatientDetails();
        },
        error: (err) => alert("Erreur lors de la suppression")
      });
    }
  }

  submitTreatment(): void {
    if (this.treatmentForm.invalid) return;

    this.savingTreatment = true;
    const formValues = this.treatmentForm.value;

    const traitementData: Traitement = {
      medicament: formValues.drug,
      posologie: formValues.dosage,
      dateDebut: formValues.start,
      dateFin: formValues.end,
      patientId: Number(this.patientId)
    };

    if (this.editingTreatment && this.currentTreatmentId) {
      traitementData.id = this.currentTreatmentId;
      this.traitementService.updateTraitement(traitementData).subscribe({
        next: () => {
          this.savingTreatment = false;
          this.toggleTreatmentEditor();
          this.loadPatientDetails();
        },
        error: (err) => {
          alert("Erreur modif : " + err.message);
          this.savingTreatment = false;
        }
      });
    } else {
      this.traitementService.addTraitement(traitementData).subscribe({
        next: () => {
          this.savingTreatment = false;
          this.toggleTreatmentEditor();
          this.loadPatientDetails();
        },
        error: (err) => {
          alert("Erreur ajout : " + err.message);
          this.savingTreatment = false;
        }
      });
    }
  }

  // --- HELPERS ---

  computeAge(): number {
    if (!this.currentPatient?.dateNaissance) return 0;
    const today = new Date();
    const birthDate = new Date(this.currentPatient!.dateNaissance);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  getTreatmentState(t: Traitement): string {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const start = new Date(t.dateDebut);
    const end = new Date(t.dateFin);

    if (today < start) return 'À venir';
    if (today > end) return 'Terminé';
    return 'En cours';
  }

  getDureeTraitement(t: Traitement): string {
    const start = new Date(t.dateDebut);
    const end = new Date(t.dateFin);
    const timeDiff = end.getTime() - start.getTime();
    const days = Math.ceil(timeDiff / (1000 * 3600 * 24));
    return (days + 1) + ' jours';
  }
}
