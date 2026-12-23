import { Component, inject, input, signal } from '@angular/core';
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
  session = inject(Session);
  router = inject(Router);
  erreurLogin = signal(false);

  retour = input<string>();
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    mdp: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  connecter() {
    console.log(this.loginForm.value);
    if (this.loginForm.valid) {
      if (this.session.seConnecter(this.loginForm.value.email!, this.loginForm.value.mdp!)) {
        this.router.navigate([this.retour() || "/evenements"]);
        this.erreurLogin.set(false)
        console.log(this.session.user());
      } else {
        this.erreurLogin.set(true)
      }
    }
  }
}
