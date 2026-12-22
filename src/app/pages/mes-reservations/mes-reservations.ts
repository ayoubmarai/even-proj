import { Component, computed, inject, OnInit } from '@angular/core';
import { Session } from '../../services/session';
import { ReservationService } from '../../services/reservation-service';
import { ReservationCard } from '../../components/reservation-card/reservation-card';

@Component({
  imports: [ReservationCard],
  selector: 'app-mes-reservations',
  styleUrl: './mes-reservations.css',
  templateUrl: './mes-reservations.html',
})
export class MesReservations{
  session = inject(Session)
  reservationService = inject(ReservationService)
  

}
