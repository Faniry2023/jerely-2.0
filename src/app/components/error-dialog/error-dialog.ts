import { Component, Inject, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-error-dialog',
  imports: [],
  templateUrl: './error-dialog.html',
  styleUrl: './error-dialog.css',
})
export class ErrorDialog implements OnInit{
  private dialogRef = inject(MatDialogRef<ErrorDialog>);
  error = signal<string | null>(null);
  constructor(@Inject(MAT_DIALOG_DATA) public data:any){}
  ngOnInit() {
    this.error.set(this.data.msg);
    // if(this.data.type == "boarding"){
    //   this.isBoarding.set(true);
    // }else{
    //   this.isBoarding.set(false);
    // }
  }
  cancel(){
    this.dialogRef.close();
  }
}
