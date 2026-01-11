import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Patients } from './components/patients/patients';
import { PatientAdd } from './components/patient-add/patient-add';
import { PatientEdit } from './components/patient-edit/patient-edit';
import { PatientDetails } from './components/patient-details/patient-details';
import { Rendezvous } from './components/rendezvous/rendezvous';

/**
 * Configuration des routes de l'application
 * Définit la navigation entre les différentes pages
 */
const routes: Routes = [
  // Route par défaut - redirige vers la liste des patients
  { path: '', redirectTo: '/patients', pathMatch: 'full' },

  // Route pour la liste des patients
  { path: 'patients', component: Patients },

  // Route pour ajouter un nouveau patient (DOIT être avant :id)
  { path: 'patients/new', component: PatientAdd },

  // Route pour modifier un patient (DOIT être avant :id)
  { path: 'patients/edit/:id', component: PatientEdit },

  // Route pour afficher les détails d'un patient (après les routes spécifiques)
  { path: 'patients/:id', component: PatientDetails },

  // Route pour la gestion des rendez-vous
  { path: 'rendezvous', component: Rendezvous },

  // Route wildcard - redirige vers patients si la route n'existe pas
  { path: '**', redirectTo: '/patients' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
