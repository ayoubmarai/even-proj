import { Evenement } from '../modeles/evenement';

export const EVENEMENTS: Evenement[] = [
  {
    id: 1,
    titre: 'Introduction à Arduino',
    description: 'Découvrez les bases de la programmation Arduino et réalisez vos premiers montages électroniques.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date('2027-01-15T10:00:00'),
    lieu: 'Salle A1',
    capacite: 25,
    placesReservees: 25,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Intelligence artificielle',
    description: 'Une conférence sur les applications actuelles et futures de l’intelligence artificielle.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date('2027-01-20T14:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 100,
    placesReservees: 99,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Tournoi de football',
    description: 'Participez au tournoi interclubs de football.',
    categorie: 'competition',
    club: 'Club Sportif',
    date: new Date('2027-01-25T09:00:00'),
    lieu: 'Terrain universitaire',
    capacite: 40,
    placesReservees: 20,
    gratuit: true
  },
  {
    id: 4,
    titre: 'Sortie à Sidi Bou Saïd',
    description: 'Une journée de découverte et de visite de Sidi Bou Saïd.',
    categorie: 'sortie',
    club: 'Club Culturel',
    date: new Date('2027-02-01T08:00:00'),
    lieu: 'Sidi Bou Saïd',
    capacite: 30,
    placesReservees: 12,
    gratuit: false
  },
  {
    id: 5,
    titre: 'Développement Web avec Angular',
    description: 'Apprenez à créer une application web avec Angular.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date('2027-02-05T13:00:00'),
    lieu: 'Laboratoire informatique',
    capacite: 20,
    placesReservees: 8,
    gratuit: true
  },
  {
    id: 6,
    titre: 'Compétition de programmation',
    description: 'Testez vos compétences en algorithmique et en programmation.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date('2027-02-10T09:00:00'),
    lieu: 'Salle B2',
    capacite: 50,
    placesReservees: 32,
    gratuit: false
  },
  {
    id: 7,
    titre: 'Conférence sur la cybersécurité',
    description: 'Découvrez les principales menaces informatiques et les méthodes de protection.',
    categorie: 'conference',
    club: 'Club Cyber Security',
    date: new Date('2027-02-15T10:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 80,
    placesReservees: 35,
    gratuit: true
  },
  {
    id: 8,
    titre: 'Atelier HTML et CSS',
    description: 'Apprenez à structurer et styliser des pages web.',
    categorie: 'atelier',
    club: 'Club Web',
    date: new Date('2026-12-10T09:00:00'),
    lieu: 'Salle C1',
    capacite: 20,
    placesReservees: 15,
    gratuit: true
  }
];