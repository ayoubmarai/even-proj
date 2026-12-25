# EventHub

EventHub est une application web développée avec Angular. Elle permet aux étudiants de consulter les événements organisés par les clubs et de réserver des places.

L'application propose aussi un espace organisateur pour creer, modifier et gerer les événements.

## Fonctionnalités

| Référence | Fonctionnalité                                                                           | État    |
| --------- | ---------------------------------------------------------------------------------------- | ------- |
| EF-01     | Structure générale, navigation et affichage de la session utilisateur                    | Réalisé |
| EF-02     | Liste des événements, cartes réutilisables et favoris                                    | Réalisé |
| EF-03     | Recherche, filtres, tri et affichage des places disponibles avec des pipes personnalisés | Réalisé |
| EF-04     | Page de détail d'un événement et accès à la réservation                                  | Réalisé |
| EF-05     | Connexion, gestion de session et protection des routes avec des guards                   | Réalisé |
| EF-06     | Réservation avec formulaire réactif et validation des champs                             | Réalisé |
| EF-07     | Consultation et annulation des réservations                                              | Réalisé |
| EF-08     | Création d'événements avec formulaire réactif                                            | Réalisé |
| EF-09     | Page 404 pour les routes inconnues                                                       | Réalisé |
| EF-10-1     | **Persistance des données :** les événements et les réservations sont sauvegardés dans localStorage et restaurés au chargement de l'application.                                                       | Réalisé |
| EF-10-2     | **Gestion des événements :** les organisateurs peuvent modifier et supprimer des événements. Le formulaire est réutilisé pour la création et la modification.                                                       | Réalisé |
| EF-10-5 ⚠️ | **Design responsive :** un adaptation responsive de l'interface a été mise en place, mais elle n'est pas pu etre implementé completement | Incomplet |

*Comptes de test dans `src/app/donnees/utilisateurs.ts`*

|Rôle	        |E-mail	            |Mot de passe |
|---------------|-------------------|------------|
|Étudiant	    |etudiant1@gmail.com	|123456 |
|Étudiant	    |etudiant2@gmail.com	|123456 |
|Organisateur	|prof1@gmail.com	    |123456 |

## L'interface

Les captures d'écran suivantes présentent les principales pages et fonctionnalités de l'application

### Connexion

![connexion](docs/connexion.png)

Formulaire simple de login

### Liste des événements


![Liste des événements](docs/evenements.png)

La page principale affiche les événements disponibles sous forme de cartes. Elle permet de rechercher, filtrer et trier les événements.

### Détails d'un événement

![Détails d'un événement](docs/evenements-detail.png)

Presente les details d'un evenement, et permet de reserver si l'evenement n'est pas complet, n'est pas passé et l'utilisateur est authentifié

### Réservation

![Formulaire de réservation](docs/reserver.png)

L'étudiant peut choisir le nombre de places (1-4) et saisir ses informations personnelles. Les erreurs de validation sont affichées lorsque les champs ne sont pas correctement remplis.

![Liste des réservations](docs/reserver-erreur.png)

> En cas d'erreur

![Liste des réservations](docs/reserver-confirmer.png)

> Confirmation si la reservation se passe avec succés

### Gestion des reservation

![Liste des réservations](docs/mes-reservations.png)

L'utilisateur peut consulter ses reservations et annuler celles dont il n'a plus besoin. Les reservations ne sont visible que a leur propriataire.

### Gestion des événements

![Liste des événements côté organisateur](docs/evenements-organisateur.png)

L'organisateur profite de plus d'option danse la page `/evenements`

![Modifier evenement](docs/modifier-evenement.png)

Le formulaire du modification et du creation son le meme composants (`/src/app/components/form-evenement`)

![Formulaire de création d'événement](docs/creer-evenement.png)

Ce formulaire permet de créer un événement en renseignant son titre, sa description, sa catégorie, son club, sa date, son lieu et sa capacité.

## Installation et lancement

### Prérequis

- Node.js
- npm

### Installation

Cloner le projet, puis installer les dépendances :

```bash
npm install
```

### Lancer l'application

```bash
npx ng serve
```

Ouvrir ensuite l'adresse suivante dans un navigateur `http://localhost:4200`

### Générer la version de production

```bash
npx ng build
```


## Difficultés rencontrées

- Mise en place des formulaires réactifs et de leurs validateurs.
- Gestion des réservations et du nombre de places disponibles, surtout aprés des modifications des reservations et des evenements.
- Gestion des evenements (modification et annuler)
- Design et interface responsive

> Projet réalisé dans le cadre d'un mini-projet Angular
