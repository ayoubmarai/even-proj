import { Component, inject } from '@angular/core';
import { FormEvenement } from '../../components/form-evenement/form-evenement';
import { Evenement } from '../../modeles/evenement';
import { EvenementService } from '../../services/evenementservice';
import { Router } from '@angular/router';

@Component({
  imports: [FormEvenement],
  selector: 'app-organisateur-nouveau',
  styleUrl: './organisateur-nouveau.css',
  templateUrl: './organisateur-nouveau.html',
})
export class OrganisateurNouveau {
  eventService = inject(EvenementService);
  router = inject(Router);
  evenementResultat(event: Evenement) {
    event.id = this.eventService.getMaxId();
    this.eventService.ajouterevenement(event);
    this.router.navigate(['/evenements']);
    console.log(event);
  }
}
