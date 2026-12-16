import { Component, input, Input, output } from '@angular/core';
import { Evenement } from '../../modeles/evenement';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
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
