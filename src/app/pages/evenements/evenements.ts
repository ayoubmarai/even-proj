import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { EvenementService } from '../../services/evenementservice';
import { CarteEvenement } from '../../components/carte-evenement/carte-evenement';
import { FormsModule } from '@angular/forms';
import { FilterPipe } from '../../pipes/filter-pipe';
import { TriPipe } from '../../pipes/tri-pipe';
import { TitleCasePipe } from '@angular/common';

@Component({
  imports: [CarteEvenement, FormsModule, FilterPipe, TriPipe, TitleCasePipe],
  selector: 'app-evenements',
  styleUrl: './evenements.css',
  templateUrl: './evenements.html',
})
export class Evenements implements OnInit {
  private eventService = inject(EvenementService)
  events = this.eventService.events;

  categories: string[] = []

  favoris = signal<number[]>([])
  nbFavori = computed<number>(() => this.favoris().length)

  recherche = ""
  triCritere = "date"
  categorieCritere = "tout"
  triOrdre: 'ASC' | 'DESC' = "ASC"

  favoriAjoute(id: number){
    if(!this.favoris().includes(id)){
      this.favoris.update(liste => [...liste, id])
    }
  }

  ngOnInit(): void {
    this.events().forEach(event => {
      if(!this.categories.includes(event.categorie))
        this.categories.push(event.categorie)
    })
  }
}
