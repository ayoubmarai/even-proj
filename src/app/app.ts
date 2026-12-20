import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Entete } from './components/entete/entete';
import { Pied } from './components/pied/pied';
import { Navbar } from './components/navbar/navbar';

@Component({
  imports: [RouterOutlet, Entete, Pied, Navbar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('projexam');
}
