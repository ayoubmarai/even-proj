import { Component, inject, input, Input, output } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { DatePipe } from '@angular/common';
import { EtatPipe } from '../../pipes/etat-pipe';
import { RouterLink } from '@angular/router';
import { EvenementService } from '../../services/evenementservice';
import { Session } from '../../services/session';

@Component({
  imports: [DatePipe, EtatPipe, RouterLink],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  event = input.required<Evenement>();
  eventService = inject(EvenementService)
  session = inject(Session)
  favori = output<number>()

  estPasse(){
    return this.event().date.getTime() < Date.now();
  }

  ajouterFavori(){
    this.favori.emit(this.event().id)
  }

  annuler(){
    if(confirm("Retirer cette evenement?"))
      this.eventService.retirerEvenement(this.event().id.toString());
  }

}
