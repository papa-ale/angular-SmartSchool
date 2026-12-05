import { Component } from '@angular/core';
import { Etudiant } from '../../smart_school_models';
import { LISTE_ETUDIANTS } from '../data';
import { DetailsEtudiant } from '../details-etudiant/details-etudiant';

@Component({
  imports: [DetailsEtudiant],
  selector: 'app-liste-etudiants',
  styleUrl: './liste-etudiants.scss',
  templateUrl: './liste-etudiants.html',
})

export class ListeEtudiants {
  etudiants: Etudiant[]=LISTE_ETUDIANTS
}