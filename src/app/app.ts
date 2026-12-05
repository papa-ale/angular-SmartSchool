import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DetailsEtudiant } from './details-etudiant/details-etudiant';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('smartschool');
}
