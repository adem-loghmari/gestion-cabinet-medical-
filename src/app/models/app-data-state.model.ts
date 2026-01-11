/**
 * Enum DataStateEnum
 * Définit les différents états possibles de chargement des données
 * Pattern utilisé pour gérer l'état de l'application (State Management)
 */
export enum DataStateEnum {
    LOADING,  // État de chargement en cours
    LOADED,   // Données chargées avec succès
    ERROR     // Erreur lors du chargement
}

/**
 * Interface AppDataState
 * Représente l'état global de l'application pour un type de données T
 * Ce pattern permet de gérer facilement les états de chargement, succès et erreur
 */
export interface AppDataState<T> {
    dataState?: DataStateEnum;  // État actuel (LOADING, LOADED, ERROR)
    data?: T;                   // Données chargées (présent si LOADED)
    errorMessage?: string;      // Message d'erreur (présent si ERROR)
}
