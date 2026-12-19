import { Component, Input } from '@angular/core';
import { Etudiant } from '../../smart_school_models';

@Component({
  imports: [],
  selector: 'app-details-etudiant',
  styleUrl: './details-etudiant.scss',
  templateUrl: './details-etudiant.html',
})
export class DetailsEtudiant {
  @Input()
  etudiant: Etudiant = {
    prenom: "Fatima Zahra",
    nom: "Lame",
    email: "fatimazahralame@gmail.com",
    photoProfil: '',
    tel: 771068350
  }

  @Input()
  paire: boolean = false;

  @Input()
  index?: number;

  @Input()
  showDetails:boolean =true;

}



// export class DetailsEtudiant {
//   @Input()
//   etudiant: Etudiant | undefined }
//} 
