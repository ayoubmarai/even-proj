import { computed, inject, Service, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Utilisateur } from '../modeles/utilisateur';
import { Session } from './session';
import { EvenementService } from './evenementservice';

@Service()
export class ReservationService {
  reservations = signal<Reservation[]>([]);
  session = inject(Session);
  evenementService = inject(EvenementService);
  mesReservations = computed(() =>
    this.reservations().filter((r) => r.email == this.session.user()?.email),
  );

  idAct = 0;
  ajouterReservation(res: Reservation) {
    let event = this.evenementService.getById(res.evenementId.toString())
    if (event) {
      this.reservations.update((u) => [...u, res]);
      event.placesReservees += res.nbPlaces
      console.log(this.reservations());
      this.idAct++;
      this.sauvgarder();
    }
  }

  annulerReservation(id: number){
    let res = this.reservations().find(r => r.id == id) 
    if(res){
      let event = this.evenementService.getById(res?.evenementId!.toString())!
      event.placesReservees -= res.nbPlaces;
      this.reservations.update(r => r.filter(res => res.id != id))
    }
    this.sauvgarder()
    console.log(this.reservations())
  }

  constructor() {
    this.charger();
    console.log('Service refreshed');
    console.log(this.reservations());
  }

  sauvgarder() {
    localStorage.setItem('reservation', JSON.stringify(this.reservations()));
    console.log(JSON.stringify(this.reservations()));
  }

  charger() {
    try {
      let resultat: Reservation[] = JSON.parse(localStorage.getItem('reservation') || '[]');
      this.reservations.set(resultat);
      resultat.forEach(res => {
        let event = this.evenementService.getById(res.evenementId.toString())
        if(event){
          event.placesReservees += res.nbPlaces
        }
      })
      this.idAct = Math.max(...resultat.map(r => r.id), 0) + 1
      console.log(this.idAct)
      console.log('charge: ', resultat);
    } catch (error) {
      console.error(error);
    }
  }
}
