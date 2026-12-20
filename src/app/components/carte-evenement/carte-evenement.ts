import { Component, input, Input, output } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { DatePipe } from '@angular/common';
import { EtatPipe } from '../../pipes/etat-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, EtatPipe, RouterLink],
  selector: 'app-carte-evenement',
  styleUrl: './carte-evenement.css',
  templateUrl: './carte-evenement.html',
})
export class CarteEvenement {
  event = input.required<Evenement>();
  favori = output<number>()

  estPasse(){
    return this.event().date.getTime() < Date.now();
  }

  ajouterFavori(){
    this.favori.emit(this.event().id)
  }
}
