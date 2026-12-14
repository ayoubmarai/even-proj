import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Entete } from './components/entete/entete';
import { Pied } from './components/pied/pied';

@Component({
  imports: [RouterOutlet, Entete, Pied],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('projexam');
}
