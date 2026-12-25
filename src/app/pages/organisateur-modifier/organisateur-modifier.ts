import { Component, inject, input, signal } from '@angular/core';
import { FormEvenement } from '../../components/form-evenement/form-evenement';
import { Evenement } from '../../modeles/evenement';
import { EvenementService } from '../../services/evenementservice';
import { Router } from '@angular/router';
import { RetourEvenement } from '../../components/retour-evenement/retour-evenement';

@Component({
  imports: [FormEvenement, RetourEvenement],
  selector: 'app-organisateur-modifier',
  styleUrl: './organisateur-modifier.css',
  templateUrl: './organisateur-modifier.html',
})
export class OrganisateurModifier {
  eventService = inject(EvenementService);
  router = inject(Router);
  error = signal(false)
  id = input.required<string>();
  evenementResultat(event: Evenement) {
    event.id = parseInt(this.id())
    let eventBase = this.eventService.getById(this.id())
    if(event.capacite >= eventBase?.placesReservees!){
      event.placesReservees = eventBase?.placesReservees!
      this.eventService.modifierEvenement(this.id(), event)
      this.router.navigate(['/evenements']);
      console.log(event);
    } else {
      this.error.set(true)
    }
  }

}
