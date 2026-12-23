import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { ReservationService } from '../../services/reservation-service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-entete',
  styleUrl: './entete.css',
  templateUrl: './entete.html',
})
export class Entete {
  session  = inject(Session)
  router = inject(Router)
  reservationService = inject(ReservationService)
  deconnecter(){
    this.session.seDeconnecter()
    this.router.navigate(["/evenements"])
  }
}
