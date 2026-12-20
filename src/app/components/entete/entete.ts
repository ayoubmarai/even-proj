import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-entete',
  styleUrl: './entete.css',
  templateUrl: './entete.html',
})
export class Entete {
  session  = inject(Session)

  deconnecter(){
    this.session.seDeconnecter()
  }
}
