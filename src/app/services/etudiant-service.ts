import { Service } from '@angular/core';
import { delay, Observable, of } from 'rxjs'
import { Etudiant } from '../../smart_school_models';
import { LISTE_ETUDIANTS } from '../data';

@Service()
export class EtudiantService {

    getAllEtudiants():Observable<Etudiant[]>{
        const etudiants:Etudiant[]=LISTE_ETUDIANTS;
        return of(etudiants).pipe(delay(3000));
    }


}
