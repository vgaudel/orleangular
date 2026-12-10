import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AbreviationPipe } from '../../pipes-perso/abreviation-pipe';
import { TimeAgoPipe } from '../../pipes-perso/time-ago-pipe';

@Component({
  imports: [CommonModule, AbreviationPipe, TimeAgoPipe],
  selector: 'app-pipes',
  styleUrl: './pipes.scss',
  templateUrl: './pipes.html',
})
export class Pipes {

// Pipes sur les chaînes de caractères
  nom = "John Legend BAGUETTE";
  nom2 = "BeVyVin";
  // pipes sur les nombres
  prix = 1234.567;
  pourcentage = 0.8542;

  // pipes sur les dates
  maintenant = new Date();

  hier = new Date("2026-12-10T11:44:00") ;

  // Pipes sur les objets / JSON
  utilisateur = {
    prenom : 'Marie',
    nom : 'Curie',
    age : 66,
    prix_nobel : ['Physique','Chimie', 'Maths', 'Biologie']
  }
}
