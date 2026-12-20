import { Component } from '@angular/core';
import { RetourEvenement } from '../../components/retour-evenement/retour-evenement';

@Component({
  imports: [RetourEvenement],
  selector: 'app-evenement-reserver',
  styleUrl: './evenement-reserver.css',
  templateUrl: './evenement-reserver.html',
})
export class EvenementReserver {}
