import { Component, inject, OnInit, signal } from '@angular/core';
import { New } from './new/new';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PlateformeStore } from '../../../store/plateforme.store';
interface PlateformeItem {
  id: number;
  nom: string;
  image: string;
}
@Component({
  selector: 'app-plateform',
  imports: [New, MatIcon, MatProgressSpinnerModule],
  templateUrl: './plateform.html',
  styleUrl: './plateform.css',
})
export class Plateform{
  new_pl = signal(false);
  menus = [
    'Plateforme',
    'Configuration Plateforme',
    "Configuration de l'utilisateur",
    'Configuration du produit',
    'Information produit',
    'Information utilisateur',
  ];

  plateformes = signal<PlateformeItem[]>([
    { id: 1, nom: 'FAV', image: 'nos-client/m.jpg' },
    { id: 2, nom: 'LES JOB', image: 'nos-client/m.jpg' },
  ]);

  selected = signal<number | null>(null);   // aucune plateforme au début
  select_menu = signal<string>('Plateforme');
  recherche = signal('');

  choice(id: number) {
    this.selected.set(id);
    this.select_menu.set('Plateforme');     // menu par défaut après sélection
  }

  newPlateforme() {
    this.new_pl.set(!this.new_pl());
  }
}
