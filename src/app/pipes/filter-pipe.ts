import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'filter',
})
export class FilterPipe implements PipeTransform {
  transform(value: Evenement[], recherche: string): Evenement[] {
    //club w titre
    return value.filter(v => v.titre.toLowerCase().includes(recherche.toLowerCase()) || v.club.toLowerCase().includes(recherche.toLowerCase()))
  }
}
