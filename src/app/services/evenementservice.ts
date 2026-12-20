import { Service, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Service()
export class EvenementService {
    events = signal<Evenement[]>(EVENEMENTS);
    connecte = false
    role = ""

    getById(id: string){
        return this.events().find(e => e.id.toString() == id)
    }


}
