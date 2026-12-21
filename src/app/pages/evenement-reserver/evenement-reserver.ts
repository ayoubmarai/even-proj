import { Component } from '@angular/core';
import { RetourEvenement } from '../../components/retour-evenement/retour-evenement';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [RetourEvenement, ReactiveFormsModule],
  selector: 'app-evenement-reserver',
  styleUrl: './evenement-reserver.css',
  templateUrl: './evenement-reserver.html',
})
//TODO: reserver evenement par un etudiant
export class EvenementReserver {
  reserverForm = new FormGroup({
    nom: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-ZÀ-ÿ]+(?:\s+[a-zA-ZÀ-ÿ]+)+$/),
    ]),
    tel: new FormControl('', [Validators.required, Validators.pattern(/[0-9]{8}/)]),
    nbPlaces: new FormControl('', [Validators.required, Validators.min(1), Validators.max(4)]),
    accepteReg: new FormControl(false, [Validators.requiredTrue]),
  });

  reserver() {}
}
