import { Component, inject, OnInit, signal } from '@angular/core';
import { Header } from '../../components/dashboard/header/header';
import { MatIcon } from "@angular/material/icon";
import { Messages } from '../../components/dashboard/messages/messages';
import { Router } from '@angular/router';
import { Accueil } from '../../components/dashboard/accueil/accueil';
import { Plateform } from '../../components/dashboard/plateform/plateform';
import { MatDialog } from '@angular/material/dialog';
import { LoadingPop } from '../../components/loading-pop/loading-pop';
import { ErrorDialog } from '../../components/error-dialog/error-dialog';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-dashboard',
  imports: [Header, MatIcon,Messages,Accueil,Plateform,Footer],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
  ngOnInit(): void {
    // this.enregistrer()
    // this.errorDial();
  }
  private router = inject(Router)
  menu = signal(false);
  showMenu(){
    this.menu.set(!this.menu());
  }

  goToHome(){
    this.router.navigate(['jerely']);
  }

  //#######  TEST DIALOG LOADING ##############
  private dialog = inject(MatDialog);
async enregistrer() {
  const ref = this.dialog.open(LoadingPop, {
    disableClose: true,
    panelClass: 'loading-dialog',
    backdropClass: 'loading-backdrop'
  });

  // try {
  //   await this.store.creerPlateforme(this.model);
  // } finally {
  //   ref.close();     // se ferme même en cas d'erreur
  // }
  }
  errorDial(){
    this.dialog.open(ErrorDialog,{
      width: '450px',
      maxWidth: '92vw',
      maxHeight: '85vh',
      exitAnimationDuration: '200ms',
      enterAnimationDuration: '200ms',
      autoFocus: false,
      panelClass: 'book-dialog-panel',
      disableClose:true,
      data:{
        'type' : "payment",
        'msg' : 'ceci est un teste de message d\'erreur'
      }
    }) 
  }
}
