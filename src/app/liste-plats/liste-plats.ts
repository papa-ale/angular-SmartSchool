import { Component } from '@angular/core';
import { LISTE_PLATS } from '../data-plats';
import { Plat } from '../../smart_school_models'
import { DetailsPlats } from '../details-plats/details-plats'

@Component({
  imports: [DetailsPlats],
  selector: 'app-liste-plats',
  styleUrl: './liste-plats.scss',
  templateUrl: './liste-plats.html',
})
export class ListePlats {
  plats : Plat[] = LISTE_PLATS
}

