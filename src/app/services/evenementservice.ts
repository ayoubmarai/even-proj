import { Service, signal } from '@angular/core';
import { EVENEMENTS } from '../donnees/evenements';
import { Evenement } from '../modeles/evenement';

@Service()
export class EvenementService {
  events = signal<Evenement[]>([]);
  connecte = false;
  role = '';

  constructor() {
    this.charger();
    console.log('EvenementService init');
    console.table(this.events());
  }

  getById(id: string) {
    return this.events().find((e) => e.id.toString() == id);
  }

  getMaxId() {
    return Math.max(...this.events().map((r) => r.id), 0) + 1;
  }

  ajouterevenement(event: Evenement) {
    this.events.update((u) => [...u, event]);
    this.sauvgarder();
    console.log(this.events());
    // this.sauvgarder();
  }

  sauvgarder() {
    localStorage.setItem('evenement', JSON.stringify(this.events()));
    console.log(JSON.stringify(this.events()));
  }

  retirerEvenement(id: string) {
    this.events.update((evenements) => evenements.filter((e) => e.id.toString() != id));
    this.sauvgarder();
  }


  modifierEvenement(id: string, event: Evenement) {
  this.events.update(evenements =>
    evenements.map(e =>
      e.id.toString() == id ? Object.assign(e, event) : e
    )
  );
  this.sauvgarder();
}
  charger() {
    try {
      let resultat: Evenement[] = JSON.parse(localStorage.getItem('evenement') || '[]');
      if (resultat.length != 0) {
        resultat.forEach((res) => {
          res.date = new Date(res.date);
        });
        this.events.set([...resultat]);
      } else this.events.set([...EVENEMENTS]);
      console.log('charge evenements: ', resultat);
    } catch (error) {
      console.error(error);
    }
  }
}
