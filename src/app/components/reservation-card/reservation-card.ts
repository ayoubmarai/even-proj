import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Reservation } from '../../modeles/reservation';
import { EvenementService } from '../../services/evenementservice';
import { ReservationService } from '../../services/reservation-service';

@Component({
  selector: 'app-reservation-card',
  imports: [DatePipe],
  templateUrl: './reservation-card.html',
  styleUrl: './reservation-card.css'
})
export class ReservationCard {
  reservation = input.required<Reservation>();
  reservationService = inject(ReservationService)
  evenementService = inject(EvenementService)
  
  annuler(){
    this.reservationService.annulerReservation(this.reservation().id)
  }
}