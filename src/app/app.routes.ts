import { Routes } from '@angular/router';
import { Accueil } from './accueil/accueil';
import { ListeEtudiants } from './liste-etudiants/liste-etudiants';
import { ListePlats } from './liste-plats/liste-plats';

export const routes: Routes = [
    { path :'',                                     component: Accueil},
    { path :'etudiants',                            component: ListeEtudiants},
    { path :'menu',                                 component: ListePlats},

];
