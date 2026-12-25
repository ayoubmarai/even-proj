import { Utilisateur } from '../modeles/utilisateur';

export const UTILISATEURS = [
  {
    user: { email: 'etudiant1@gmail.com', nom: 'Samir', role: 'etudiant' } as Utilisateur,
    mdp: '123456',
  },
  {
    user: { email: 'etudiant2@gmail.com', nom: 'Omar', role: 'etudiant' } as Utilisateur,
    mdp: '123456',
  },
  {
    user: { email: 'prof1@gmail.com', nom: 'Rafiq', role: 'organisateur' } as Utilisateur,
    mdp: '123456'
  },
  {
    user: { email: 'etudiant@iset.tn', nom: 'Sami', role: 'etudiant' } as Utilisateur,
    mdp: 'etudiant123'
  },
  {
    user: { email: 'club@iset.tn', nom: 'Club', role: 'organisateur' } as Utilisateur,
    mdp: 'club123'
  },
];
