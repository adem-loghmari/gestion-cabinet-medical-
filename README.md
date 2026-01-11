# Application de Gestion des Malades pour Cabinet Médical

## 📋 Description

Application Angular complète pour la gestion des patients dans un cabinet médical. Cette application permet de gérer les patients, leurs rendez-vous et leurs traitements médicaux.

## 🎯 Fonctionnalités

### Gestion des Patients
- ✅ Affichage de la liste des patients dans un tableau Bootstrap
- ✅ Recherche par nom ou prénom
- ✅ Filtrage par sexe
- ✅ Ajout d'un nouveau patient avec formulaire réactif et validation
- ✅ Modification des informations d'un patient
- ✅ Suppression d'un patient (avec confirmation)
- ✅ Affichage des détails complets d'un patient

### Gestion des Rendez-vous
- ✅ Liste de tous les rendez-vous
- ✅ Ajout de nouveaux rendez-vous
- ✅ Filtrage par statut (Planifié, Effectué, Annulé)
- ✅ Changement de statut des rendez-vous
- ✅ Suppression de rendez-vous

### Fonctionnalités Techniques
- ✅ Gestion des états (LOADING, LOADED, ERROR)
- ✅ Spinners de chargement
- ✅ Messages de succès et d'erreur
- ✅ Validation des formulaires
- ✅ Routing Angular
- ✅ Services avec HttpClient
- ✅ Injection de dépendances

## 🛠️ Technologies Utilisées

- **Angular 21** (non-standalone)
- **Bootstrap 5.3** (UI/UX)
- **Bootstrap Icons** (Icônes)
- **JSON Server** (Backend simulé)
- **RxJS** (Programmation réactive)
- **TypeScript** (Langage)

## 📦 Installation

### Prérequis
- Node.js (version 18 ou supérieure)
- npm (version 10 ou supérieure)

### Étapes d'installation

1. **Naviguer vers le dossier du projet**
   ```bash
   cd gestion-cabinet-medical
   ```

2. **Installer les dépendances** (déjà fait normalement)
   ```bash
   npm install
   ```

## 🚀 Démarrage de l'Application

L'application nécessite **deux terminaux** pour fonctionner :

### Terminal 1 : Démarrer JSON Server (Backend)
```bash
npm run server
```
Le serveur JSON sera accessible sur `http://localhost:3000`

### Terminal 2 : Démarrer l'Application Angular
```bash
npm start
```
L'application sera accessible sur `http://localhost:4200`

## 📁 Structure du Projet

```
gestion-cabinet-medical/
├── src/
│   ├── app/
│   │   ├── components/          # Composants de l'application
│   │   │   ├── nav-bar/         # Barre de navigation
│   │   │   ├── patients/        # Liste des patients
│   │   │   ├── patient-add/     # Ajout de patient
│   │   │   ├── patient-edit/    # Modification de patient
│   │   │   ├── patient-details/ # Détails du patient
│   │   │   └── rendezvous/      # Gestion des rendez-vous
│   │   ├── models/              # Interfaces TypeScript
│   │   │   ├── patient.model.ts
│   │   │   ├── rendezvous.model.ts
│   │   │   ├── traitement.model.ts
│   │   │   └── app-data-state.model.ts
│   │   ├── services/            # Services Angular
│   │   │   ├── patient.service.ts
│   │   │   ├── rendezvous.service.ts
│   │   │   └── traitement.service.ts
│   │   ├── app-routing-module.ts # Configuration des routes
│   │   ├── app-module.ts        # Module principal
│   │   └── app.html             # Template principal
│   └── styles.css               # Styles globaux
├── db.json                      # Base de données JSON Server
├── package.json                 # Dépendances et scripts
└── README.md                    # Ce fichier
```

## 🔄 Routes de l'Application

| Route | Composant | Description |
|-------|-----------|-------------|
| `/` | Patients | Redirection vers /patients |
| `/patients` | Patients | Liste des patients |
| `/patients/new` | PatientAdd | Formulaire d'ajout |
| `/patients/:id` | PatientDetails | Détails d'un patient |
| `/patients/edit/:id` | PatientEdit | Modification d'un patient |
| `/rendezvous` | Rendezvous | Gestion des rendez-vous |

## 📊 Modèles de Données

### Patient
```typescript
{
  id?: number;
  nom: string;
  prenom: string;
  dateNaissance: string;  // Format: YYYY-MM-DD
  sexe: 'M' | 'F';
  telephone: string;
  email: string;
  adresse: string;
}
```

### RendezVous
```typescript
{
  id?: number;
  patientId: number;
  date: string;           // Format: YYYY-MM-DD
  heure: string;          // Format: HH:mm
  motif: string;
  statut: 'PLANIFIE' | 'EFFECTUE' | 'ANNULE';
}
```

### Traitement
```typescript
{
  id?: number;
  patientId: number;
  medicament: string;
  posologie: string;
  dateDebut: string;
  dateFin: string;
}
```

## 🎨 Fonctionnalités de l'Interface

### Barre de Navigation
- Logo du cabinet médical
- Liens vers Patients et Rendez-vous
- Bouton "Nouveau Patient"
- Design responsive

### Liste des Patients
- Tableau avec toutes les informations
- Barre de recherche en temps réel
- Filtre par sexe
- Boutons d'action : Détails, Modifier, Supprimer
- Badges colorés pour le sexe

### Formulaires
- Validation en temps réel
- Messages d'erreur personnalisés
- Champs requis marqués avec *
- Validation d'email et de téléphone
- Boutons Enregistrer/Annuler

### Détails du Patient
- Informations personnelles complètes
- Liste des rendez-vous avec statuts
- Liste des traitements en cours
- Calcul automatique de l'âge
- Boutons d'action rapides

### Gestion des Rendez-vous
- Formulaire d'ajout intégré
- Filtrage par statut
- Changement de statut (Effectué/Annulé)
- Association avec les patients

## 🔧 Services et API

### PatientService
- `getAllPatients()` - Récupère tous les patients
- `getPatientById(id)` - Récupère un patient par ID
- `addPatient(patient)` - Ajoute un nouveau patient
- `updatePatient(patient)` - Met à jour un patient
- `deletePatient(id)` - Supprime un patient
- `searchPatients(keyword)` - Recherche par mot-clé
- `filterPatientsBySexe(sexe)` - Filtre par sexe

### RendezVousService
- `getAllRendezVous()` - Récupère tous les rendez-vous
- `getRendezVousByPatient(patientId)` - Rendez-vous d'un patient
- `addRendezVous(rdv)` - Ajoute un rendez-vous
- `updateStatut(id, statut)` - Change le statut
- `filterByStatut(statut)` - Filtre par statut
- `deleteRendezVous(id)` - Supprime un rendez-vous

### TraitementService
- `getAllTraitements()` - Récupère tous les traitements
- `getTraitementsByPatient(patientId)` - Traitements d'un patient
- `addTraitement(traitement)` - Ajoute un traitement
- `updateTraitement(traitement)` - Met à jour un traitement
- `deleteTraitement(id)` - Supprime un traitement

## 📚 Concepts Pédagogiques Illustrés

Cette application démontre les concepts suivants pour un niveau L3/3GT :

1. **Architecture Angular**
   - Modules (AppModule)
   - Composants
   - Services
   - Routing

2. **Injection de Dépendances**
   - Services injectés dans les composants
   - HttpClient pour les requêtes HTTP

3. **Programmation Réactive (RxJS)**
   - Observables
   - Opérateurs (map, catchError, startWith)
   - Gestion asynchrone

4. **Formulaires Réactifs**
   - FormBuilder
   - Validators
   - Validation personnalisée

5. **Gestion d'État**
   - Pattern LOADING/LOADED/ERROR
   - Interface AppDataState

6. **Routing**
   - Navigation
   - Paramètres de route
   - Guards (possibilité d'extension)

7. **HTTP et REST**
   - CRUD complet
   - JSON Server comme backend

## 🎓 Utilisation Pédagogique

Ce projet peut servir de :
- **TP complet** sur Angular
- **Exemple de CRUD** avec gestion d'état
- **Base pour des extensions** (authentification, pagination, etc.)
- **Référence** pour les bonnes pratiques Angular

## 🔐 Validation des Formulaires

### Champs Patient
- **Nom/Prénom** : Requis, minimum 2 caractères
- **Date de naissance** : Requise
- **Sexe** : Requis (M ou F)
- **Téléphone** : Requis, format 0XXXXXXXXX
- **Email** : Requis, format email valide
- **Adresse** : Requise

### Champs Rendez-vous
- **Patient** : Requis (sélection)
- **Date** : Requise
- **Heure** : Requise
- **Motif** : Requis
- **Statut** : Requis (par défaut: PLANIFIE)

## 🎯 Améliorations Possibles

- Pagination de la liste des patients
- Authentification et autorisation
- Export des données (PDF, Excel)
- Statistiques et graphiques
- Notifications par email
- Historique des modifications
- Recherche avancée multi-critères
- Gestion des médecins
- Calendrier des rendez-vous

## 📝 Notes Importantes

- Le code est entièrement commenté en français
- Tous les services retournent des Observables
- La gestion d'erreur est implémentée partout
- L'interface est responsive (Bootstrap)
- Les données sont persistées dans db.json

## 👨‍🏫 Auteur

Développé comme projet pédagogique pour l'enseignement d'Angular niveau L3/3GT.

## 📄 Licence

Projet éducatif - Libre d'utilisation pour l'apprentissage.
