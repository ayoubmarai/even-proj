import { input, Service, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';
import { UTILISATEURS } from '../donnees/utilisateurs';

@Service()
export class Session {
  readonly utilisateurs = UTILISATEURS;
  connecte = signal(false);
  user = signal<Utilisateur | null>(null);

  seConnecter(email: string, mdp: string): boolean {
    let u = this.utilisateurs.find((u) => u.user.email == email);
    if (u && u.mdp == mdp) {
      this.connecte.set(true);
      this.user.set(u.user);
      return true
    }
    return false
  }

  seDeconnecter() {
    this.connecte.set(false);
    this.user.set(null);
  }
}
