import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Session } from '../../services/session';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  session = inject(Session)

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    mdp: new FormControl('', [Validators.required, Validators.minLength(6)]),
  })

  connecter(){
    console.log(this.loginForm.value)
    if(this.loginForm.valid){
      this.session.seConnecter(this.loginForm.value.email!, this.loginForm.value.mdp!)

      console.log(this.session.user())
    }
  }

}
