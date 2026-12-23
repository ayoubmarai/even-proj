import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'tri',
})
export class TriPipe implements PipeTransform {
  transform(value: Evenement[], critere: string, ordre: string): Evenement[] {
    if (critere == 'date') {
      let newArr = [...value].sort((a, b) => a.date.getTime() - b.date.getTime());
      if(ordre == "DESC")
        newArr.reverse()
      return newArr;
    } else {
      let newArr = [...value].sort((a, b) => (a.capacite - a.placesReservees) - (b.capacite - b.placesReservees));
      if(ordre == "DESC")
        newArr.reverse()
      return newArr;
    }
  }
}
