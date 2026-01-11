import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NavBar } from './components/nav-bar/nav-bar';
import { Patients } from './components/patients/patients';
import { PatientAdd } from './components/patient-add/patient-add';
import { PatientEdit } from './components/patient-edit/patient-edit';
import { PatientDetails } from './components/patient-details/patient-details';
import { Rendezvous } from './components/rendezvous/rendezvous';

/**
 * Module principal de l'application
 * Configure tous les imports et déclare tous les composants
 */
@NgModule({
  // Déclaration de tous les composants de l'application
  declarations: [
    App,
    NavBar,
    Patients,
    PatientAdd,
    PatientEdit,
    PatientDetails,
    Rendezvous
  ],
  // Import des modules nécessaires
  imports: [
    BrowserModule,           // Module de base pour les applications web
    AppRoutingModule,        // Module de routing
    HttpClientModule,        // Module pour les requêtes HTTP
    ReactiveFormsModule,     // Module pour les formulaires réactifs
    FormsModule              // Module pour les formulaires template-driven (ngModel)
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]  // Composant racine à démarrer
})
export class AppModule { }
