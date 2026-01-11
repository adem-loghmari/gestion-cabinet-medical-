import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patient-edit',
  standalone: false,
  templateUrl: './patient-edit.html',
  styleUrl: './patient-edit.css',
})
export class PatientEdit implements OnInit {

  editForm!: FormGroup;

  patientId!: string | number;

  saving: boolean = false;
  loadingData: boolean = true;

  constructor(
    private fb: FormBuilder,
    private patientService: PatientService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) { }


  ngOnInit(): void {
    this.patientId = this.route.snapshot.paramMap.get('id')!;

    this.editForm = this.fb.group({
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      birthDate: ['', Validators.required],
      gender: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^0[1-9]\d{8}$/)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      medicalHistory: [''],
      notes: ['']
    });

    this.loadPatient();
  }


  loadPatient(): void {
    this.patientService.getPatientById(this.patientId).subscribe({
      next: (patient: Patient) => {
        if (patient) {
          this.editForm.patchValue({
            lastName: patient.nom,
            firstName: patient.prenom,
            birthDate: patient.dateNaissance,
            gender: patient.sexe,
            phone: patient.telephone,
            email: patient.email,
            address: patient.adresse,
            medicalHistory: patient.antecedents,
            notes: patient.remarques
          });
        }
        this.loadingData = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        alert('Erreur lors du chargement du patient: ' + err.message);
        this.loadingData = false;
        this.cdr.detectChanges();
        this.router.navigate(['/patients']);
      }
    });
  }


  get ctrl() {
    return this.editForm.controls;
  }

  submitUpdate(): void {
    if (this.editForm.invalid) {
      Object.keys(this.editForm.controls).forEach(key => {
        this.editForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.saving = true;

    const updatedPatient: Patient = {
      id: this.patientId,
      nom: this.editForm.value.lastName,
      prenom: this.editForm.value.firstName,
      dateNaissance: this.editForm.value.birthDate,
      sexe: this.editForm.value.gender,
      telephone: this.editForm.value.phone,
      email: this.editForm.value.email,
      adresse: this.editForm.value.address,
      antecedents: this.editForm.value.medicalHistory,
      remarques: this.editForm.value.notes
    };

    this.patientService.updatePatient(updatedPatient).subscribe({
      next: () => {
        alert('Patient modifié avec succès!');
        this.router.navigate(['/patients']);
      },
      error: (err) => {
        alert('Erreur lors de la modification: ' + err.message);
        this.saving = false;
      }
    });
  }
  cancelEdit(): void {
    if (confirm('Voulez-vous vraiment annuler? Les modifications seront perdues.')) {
      this.router.navigate(['/patients']);
    }
  }
}
