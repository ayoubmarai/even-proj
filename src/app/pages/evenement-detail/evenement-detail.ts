import { Component, computed, inject, input, Input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { EvenementService } from '../../services/evenementservice';
import { EtatPipe } from '../../pipes/etat-pipe';
import { DatePipe } from '@angular/common';
import { RetourEvenement } from '../../components/retour-evenement/retour-evenement';

@Component({
  imports: [EtatPipe, DatePipe, RouterLink, RetourEvenement],
  selector: 'app-evenement-detail',
  styleUrl: './evenement-detail.css',
  templateUrl: './evenement-detail.html',
  
})
export class EvenementDetail {
  router = inject(Router)
  eventService = inject(EvenementService)
  id = input.required<string>();
  event = computed(() => this.eventService.getById(this.id()))

}
