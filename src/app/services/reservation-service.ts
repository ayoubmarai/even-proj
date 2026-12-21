import { Service, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Utilisateur } from '../modeles/utilisateur';

interface ReservationUser {
  userId: number;
  reservation: Reservation;
}
@Service()
export class ReservationService {
  reservations = signal<ReservationUser[]>([]);

  ajouterReservation(res: Reservation, id: number) {
    this.reservations.update((u) => [...u, { userId: id, reservation: res }]);
    this.sauvgarder()
  }

  sauvgarder(){
    localStorage.setItem("reservation", JSON.stringify(this.reservations()))
    console.log( JSON.stringify(this.reservations()))
  }

  charger(){
    try {
        let resultat: ReservationUser[] = JSON.parse(localStorage.getItem("reservations")!)
        this.reservations.set(resultat)
    }catch(error){
        console.error(error)
    }
  }
}
