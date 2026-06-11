import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'TD-Form-Task-4-E';

  @ViewChild('loanForm') loanForm !: NgForm

  constructor(
    private _matSnackBar : MatSnackBar    
  ){}

  
  onAdd(){
    if(this.loanForm.invalid){
      this.loanForm.form.markAllAsTouched()
      return
    }else{
        this.loanForm.reset()
       this._matSnackBar.open('Loan Application is applied successfully !!!', 'close',{
      duration : 3000,
      horizontalPosition : 'left',
      verticalPosition : 'top'
    })
    }
  }

}
