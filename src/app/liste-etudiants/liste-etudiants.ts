import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Etudiant } from '../../smart_school_models';
import { LISTE_ETUDIANTS } from '../data';
import { DetailsEtudiant } from '../details-etudiant/details-etudiant';
import { error } from 'console';
import { EtudiantService } from '../services/etudiant-service';

@Component({
  imports: [DetailsEtudiant],
  selector: 'app-liste-etudiants',
  styleUrl: './liste-etudiants.scss',
  templateUrl: './liste-etudiants.html',
})

export class ListeEtudiants implements OnInit{
  etudiants:    Etudiant[] = [];
  errorMsg:     string="";
  loading:      boolean=false;


  constructor(
    private etudiantService:    EtudiantService, 
    private cdr:                ChangeDetectorRef) {}



  //Ensuite essayer OnInit() mais avec subscribe(NomObserver)
  ngOnInit(): void {
    this.loading=true;
    this.etudiantService.getAllEtudiants().subscribe({
      next: (data: Etudiant[]): void => {
        console.log("Reception de ${data.length} etudiants")
        this.etudiants=data;
      },
      error: (error:any) : void => {
        this.errorMsg='Erreur : ${error}';
        this.loading=false;
        this.cdr.detectChanges();
      },
      complete: () : void => {
        console.log("Fin reception + Raffraichissement de la page!");
        this.loading=false;
        this.cdr.detectChanges();
      }
    });
  }
}