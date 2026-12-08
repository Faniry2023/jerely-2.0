import { Component, inject, OnInit, signal } from '@angular/core';
import { New } from './new/new';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PlateformeStore } from '../../../store/plateforme.store';

@Component({
  selector: 'app-plateform',
  imports: [New, MatIcon, MatProgressSpinnerModule],
  templateUrl: './plateform.html',
  styleUrl: './plateform.css',
})
export class Plateform implements OnInit{

 newPlateform = signal<boolean>(false);
 select_menu = signal<string>("Plateforme");
 plateformeStore = inject(PlateformeStore);
  async ngOnInit() {
    //await this.plateformeStore.
  }
 update_action(number_step: number){

 }
}
