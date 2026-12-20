import { Pipe, PipeTransform } from '@angular/core';
import { Categorie, Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filter',
})
export class FilterPipe implements PipeTransform {
  transform(value: Evenement[], recherche: string, categorie: string): Evenement[] {
    //club w titre w categorie
    return value.filter(
      v => (v.titre.toLowerCase().includes(recherche.toLowerCase()) 
      || v.club.toLowerCase().includes(recherche.toLowerCase()))
      && (categorie == "tout" ? true : v.categorie.includes(categorie))
    )
  }
}
