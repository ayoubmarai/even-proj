import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Session } from '../../services/session';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
})
export class Connexion {
  session = inject(Session)
  router = inject(Router)
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    mdp: new FormControl('', [Validators.required, Validators.minLength(6)]),
  })

  connecter(){
    console.log(this.loginForm.value)
    if(this.loginForm.valid){
      this.session.seConnecter(this.loginForm.value.email!, this.loginForm.value.mdp!)
      this.router.navigate(['/evenements'])
      console.log(this.session.user())
    }
  }

}
