import { Component, computed, inject, input, signal } from '@angular/core';
import { EvenementService } from '../../services/evenementservice';
import { CarteEvenement } from '../../components/carte-evenement/carte-evenement';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../pipes/filter-pipe';

@Component({
  imports: [CarteEvenement, FormsModule, FilterPipe],
  selector: 'app-evenements',
  styleUrl: './evenements.css',
  templateUrl: './evenements.html',
})
export class Evenements {
  private eventService = inject(EvenementService)
  events = this.eventService.events;

  favoris = signal<number[]>([])
  nbFavori = computed<number>(() => this.favoris().length)

  recherche = ""

  favoriAjoute(id: number){
    if(!this.favoris().includes(id)){
      this.favoris.update(liste => [...liste, id])
    }
  }
}
