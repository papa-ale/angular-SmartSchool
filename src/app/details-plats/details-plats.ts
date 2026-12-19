import { Component, Input } from '@angular/core';
import { Plat } from '../../smart_school_models';

@Component({
  imports: [],
  selector: 'app-details-plats',
  styleUrl: './details-plats.scss',
  templateUrl: './details-plats.html',
})
export class DetailsPlats { 

  @Input()
  plat: Plat = {
    nom_plat: 'Yassa Poulet',
    prix: 3000,
    description: 'Riz avec du poulet et de la sauce soblé',
    image: '../../images-plats/couscous-au-poulet.png'
  }
}
