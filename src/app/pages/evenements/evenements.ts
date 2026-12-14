import { Component, inject } from '@angular/core';
import { EvenementService } from '../../services/evenementservice';
import { CarteEvenement } from '../../components/carte-evenement/carte-evenement';

@Component({
  imports: [CarteEvenement],
  selector: 'app-evenements',
  styleUrl: './evenements.css',
  templateUrl: './evenements.html',
})
export class Evenements {
  private eventService = inject(EvenementService)

  events = this.eventService.events;
}
