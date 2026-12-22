import { Component, inject, OnInit, signal } from '@angular/core';
import { New } from './new/new';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PlateformeStore } from '../../../store/plateforme.store';
import { AllDataPlHelper } from '../../../helpers/all-data-pl-helper';
import { DatePipe } from '@angular/common';
interface PlateformeItem {
  id: number;
  nom: string;
  image: string;
}
@Component({
  selector: 'app-plateform',
  imports: [New, MatIcon, MatProgressSpinnerModule, DatePipe],
  templateUrl: './plateform.html',
  styleUrl: './plateform.css',
})
export class Plateform implements OnInit {

  loading_list_pl = signal<boolean>(false);
  loading_charge_data = signal<boolean>(false);

  new_pl = signal(false);
  all_data_selected = signal<AllDataPlHelper | null>(null);
  plateformeStore = inject(PlateformeStore);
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

  selected = signal<string | null>(null);   // aucune plateforme au début
  select_menu = signal<string>('Plateforme');
  recherche = signal('');

  async ngOnInit() {
    this.loading_list_pl.set(true);
    await this.plateformeStore.ListPl();
    this.loading_list_pl.set(false);
  }
  // choice(id: string) {
  //   this.selected.set(id);
  //   this.select_menu.set('Plateforme');     // menu par défaut après sélection
  // }

  newPlateforme() {
    this.new_pl.set(!this.new_pl());
  }
  async selectPlateforme(id_pl: string) {
    this.selected.set(id_pl);
    this.select_menu.set('Plateforme');
    this.loading_charge_data.set(true)
    await this.plateformeStore.SelectPlateformToAllData(id_pl);
    if(!this.plateformeStore.isError()){
      this.all_data_selected.set(this.plateformeStore.allDataPlateforme());
    }
    this.loading_charge_data.set(false);
    var test = this.all_data_selected()?.plateforme.name
  }
  async update(step: number) {
    await this.plateformeStore.SelectToUpdate(step);
    this.new_pl.set(!this.new_pl());
  }
}
