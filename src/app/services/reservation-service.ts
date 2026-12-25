import { computed, inject, Service, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Utilisateur } from '../modeles/utilisateur';
import { Session } from './session';
import { EvenementService } from './evenementservice';

@Service()
export class ReservationService {
  private _reservations = signal<Reservation[]>([]);
  readonly reservations = this._reservations.asReadonly();

  session = inject(Session);
  evenementService = inject(EvenementService);
  mesReservations = computed(() =>
    this._reservations().filter((r) => r.email == this.session.user()?.email),
  );

  ajouterReservation(res: Reservation) {
    let event = this.evenementService.getById(res.evenementId.toString())
    if (event) {
      this._reservations.update((u) => [...u, res]);
      event.placesReservees += res.nbPlaces
      console.log(this._reservations());
      this.sauvgarder();
    }
  }

  annulerReservation(id: number){
    let res = this._reservations().find(r => r.id == id) 
    if(res){
      let event = this.evenementService.getById(res?.evenementId!.toString())!
      event.placesReservees -= res.nbPlaces;
      this._reservations.update(r => r.filter(res => res.id != id))
    }
    this.sauvgarder()
    console.log(this._reservations())
  }

  constructor() {
    this.charger();
    console.log('ReservationService init');
    console.table(this._reservations());
  }

  sauvgarder() {
    localStorage.setItem('reservation', JSON.stringify(this._reservations()));
    console.log(JSON.stringify(this._reservations()));
  }
  //ekher id
  getMaxId(){
    return Math.max(...this._reservations().map((r) => r.id), 0) + 1;
  }
  charger() {
    try {
      let resultat: Reservation[] = JSON.parse(localStorage.getItem('reservation') || '[]');
      this._reservations.set(resultat);
      resultat.forEach(res => {
        res.dateReservation = new Date(res.dateReservation)
      }) 
      resultat.forEach(res => {
        let event = this.evenementService.getById(res.evenementId.toString())
        if(event){
          event.placesReservees += res.nbPlaces
        }
      })
      console.log('charge: ', resultat);
    } catch (error) {
      console.error(error);
    }
  }
}
