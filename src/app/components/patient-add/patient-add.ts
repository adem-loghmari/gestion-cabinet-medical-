import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-patient-add',
  standalone: false,
  templateUrl: './patient-add.html',
  styleUrl: './patient-add.css',
})
export class PatientAdd implements OnInit {

  patientForm!: FormGroup;

  isSubmitting: boolean = false;

  /**
   * Constructeur avec injection de dépendances
   * @param fb - FormBuilder pour créer le formulaire réactif
   * @param patientService - Service pour gérer les patients
   * @param router - Router pour la navigation
   * @param cdr - ChangeDetectorRef pour la maj de l'UI
   */
  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.patientForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      dateNaissance: ['', Validators.required],
      sexe: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^0[1-9]\d{8}$/)]],
      email: ['', [Validators.required, Validators.email]],
      adresse: ['', Validators.required],
      antecedents: [''],
      remarques: ['']
    });
  }


  get f() {
    return this.patientForm.controls;
  }

  onSubmit(): void {
    if (this.patientForm.invalid) {
      Object.keys(this.patientForm.controls).forEach(key => {
        this.patientForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;

    this.patientService.addPatient(this.patientForm.value).subscribe({
      next: (patient) => {
        alert('Patient ajouté avec succès!');
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        alert('Erreur lors de l\'ajout du patient: ' + err.message);
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    if (confirm('Voulez-vous vraiment annuler? Les données saisies seront perdues.')) {
      this.router.navigate(['/patients']);
    }
  }
}
