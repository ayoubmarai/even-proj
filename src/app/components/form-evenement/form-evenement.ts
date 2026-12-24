import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { RetourEvenement } from '../retour-evenement/retour-evenement';
import { Categorie, Evenement } from '../../modeles/evenement';
import { EvenementService } from '../../services/evenementservice';
import { TitleCasePipe } from '@angular/common';
import { dateFuture } from './dateFuture.validator';

@Component({
  imports: [ReactiveFormsModule, RetourEvenement, TitleCasePipe],
  selector: 'app-form-evenement',
  styleUrl: './form-evenement.css',
  templateUrl: './form-evenement.html',
})
export class FormEvenement implements OnInit {
  evenement = output<Evenement>();
  evenementService = inject(EvenementService);
  eventId = input<string>();
  evenementForm!: FormGroup;

  ngOnInit(): void {
    let eventBase = this.evenementService.getById(this.eventId()!);
    console.log(eventBase, this.eventId())
    this.evenementForm = new FormGroup({
      titre: new FormControl(eventBase?.titre ?? '', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(60),
      ]),
      description: new FormControl(eventBase?.description ?? '', [
        Validators.required,
        Validators.minLength(20),
      ]),
      categorie: new FormControl<Categorie>(eventBase?.categorie ?? 'atelier', [
        Validators.required,
      ]),
      club: new FormControl(eventBase?.club ?? '', [Validators.required]),
      date: new FormControl(eventBase?.date ?? new Date(), [Validators.required, dateFuture]),
      lieu: new FormControl(eventBase?.lieu ?? '', [Validators.required]),
      capacite: new FormControl(eventBase?.capacite ?? 1, [Validators.required, Validators.min(5)]),
      gratuit: new FormControl(eventBase?.gratuit ?? false),
    });
  }

  ajouterEvenement() {
    if (this.evenementForm.invalid) {
      this.evenementForm.markAllAsTouched();
      return;
    }

    const valeur = this.evenementForm.value;

    const event: Evenement = {
      id: 0,
      titre: valeur.titre!,
      description: valeur.description!,
      categorie: valeur.categorie!,
      club: valeur.club!,
      date: new Date(valeur.date!),
      lieu: valeur.lieu!,
      capacite: valeur.capacite!,
      placesReservees: 0,
      gratuit: valeur.gratuit!,
    };

    console.log(event);
    this.evenement.emit(event);
  }
}
