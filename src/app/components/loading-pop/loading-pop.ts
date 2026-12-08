import { Component, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PlateformeStore } from '../../store/plateforme.store';

@Component({
  selector: 'app-loading-pop',
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="contenu">
      <mat-spinner diameter="50"></mat-spinner>
      <p>Chargement... ({{plateformStore.isLoading()}})</p>
    </div>
  `,
  styles: `
    .contenu { display: flex; flex-direction: column; align-items: center; gap: 16px; color: white; padding: 24px; },
    ::ng-deep .white-spinner circle { stroke: #d3d3d3 !important;}
  `
})
export class LoadingPop {
  plateformStore = inject(PlateformeStore);
}
