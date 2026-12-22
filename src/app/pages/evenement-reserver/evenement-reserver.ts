import { Component, inject, input, OnInit } from '@angular/core';
import { RetourEvenement } from '../../components/retour-evenement/retour-evenement';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { ReservationService } from '../../services/reservation-service';
import { Session } from '../../services/session';
import { EvenementService } from '../../services/evenementservice';
import { Router } from '@angular/router';
import { Evenement } from '../../modeles/evenement';

@Component({
  imports: [RetourEvenement, ReactiveFormsModule],
  selector: 'app-evenement-reserver',
  styleUrl: './evenement-reserver.css',
  templateUrl: './evenement-reserver.html',
})
export class EvenementReserver implements OnInit {
  id = input.required<string>();
  reservationService = inject(ReservationService);
  session = inject(Session);
  router = inject(Router);
  evenemnetService = inject(EvenementService);

  event!: Evenement;

  now = Date.now()

  nbPlaceValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (
        this.event &&
        Number(control.value) > this.event?.capacite! - this.event?.placesReservees!
      )
        return { placesInsuffisantes: true };
      return null;
    };
  }
  ngOnInit(): void {
    this.event = this.evenemnetService.getById(this.id())!;
    if (this.event) {
      this.reserverForm = new FormGroup({
        nom: new FormControl(this.session.user()?.nom, [
          Validators.required,
          //FIXME regex n7esha ghalta
          Validators.pattern(/^[a-zA-ZÀ-ÿ]+(?:\s+[a-zA-ZÀ-ÿ]+)+$/),
        ]),
        tel: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]),
        nbPlaces: new FormControl('', [
          Validators.required,
          Validators.min(1),
          Validators.max(4),
          this.nbPlaceValidator(),
        ]),
        accepteReg: new FormControl(false, [Validators.requiredTrue]),
      });
    }
  }
  reserverForm!: FormGroup;

  reserver() {
    this.reserverForm.markAllAsTouched();
    if (this.reserverForm.valid) {
      let res = {
        dateReservation: new Date(),
        email: this.session.user()?.email!,
        telephone: this.reserverForm.value.tel!,
        nbPlaces: parseInt(this.reserverForm.value.nbPlaces!),
        evenementId: parseInt(this.id()),
        id: this.reservationService.idAct,
      };
      this.reservationService.ajouterReservation(res);
      this.router.navigate(['/mes-reservations']);
      console.log(res);
    }
  }

  dejaReserve(): boolean{
    console.log(this.reservationService.mesReservations())
    return this.reservationService.mesReservations().some(res => res.evenementId.toString() == this.id())
  }
}
