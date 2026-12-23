import { Component, inject, output } from '@angular/core';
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
export class FormEvenement {
  evenement = output<Evenement>()
  evenementService = inject(EvenementService)

  evenementForm = new FormGroup({
    titre: new FormControl('', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]),
    description: new FormControl('', [Validators.required,  Validators.minLength(20)]),
    categorie: new FormControl<Categorie>('atelier', [Validators.required]),
    club: new FormControl('', [Validators.required]),
    date: new FormControl(new Date(), [Validators.required, dateFuture]),
    lieu: new FormControl('', [Validators.required]),
    capacite: new FormControl(1, [Validators.required, Validators.min(5)]),
    gratuit: new FormControl(false)
  });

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
      gratuit: valeur.gratuit!
    };

    console.log(event);
    this.evenement.emit(event)
  }
}