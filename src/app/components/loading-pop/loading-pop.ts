import { Component, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PlateformeStore } from '../../store/plateforme.store';

@Component({
  selector: 'app-loading-pop',
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="contenu">
      <mat-spinner diameter="50"></mat-spinner>
      <p>Chargement...</p>
    </div>
  `,
  styles: `
    .contenu {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 24px;
      color: white;
    }
    .contenu p {
      margin: 0;
      font-style: italic;
      letter-spacing: 1px;
    }
    mat-spinner {
      --mat-progress-spinner-active-indicator-color: #FE5442;
      --mdc-circular-progress-active-indicator-color: #FE5442;
    }
  `
})
export class LoadingPop {
  plateformStore = inject(PlateformeStore);
}
