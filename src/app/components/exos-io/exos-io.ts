import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Ei01Carte } from './ei01-carte/ei01-carte';
import { Ei02Notes } from './ei02-notes/ei02-notes';
import { Ei03Contacts } from './ei03-contacts/ei03-contacts';
import { Ei04Cinema } from './ei04-cinema/ei04-cinema';
import { Ei05Alertes } from './ei05-alertes/ei05-alertes';
import { Ei06Couleur } from './ei06-couleur/ei06-couleur';
import { Ei07Reactions } from './ei07-reactions/ei07-reactions';
import { Ei08Formulaire } from './ei08-formulaire/ei08-formulaire';
import { Ei09Todos } from './ei09-todos/ei09-todos';
import { Ei10Boutique } from './ei10-boutique/ei10-boutique';

@Component({
  imports: [Ei01Carte,
    Ei02Notes,
    Ei03Contacts,
    Ei04Cinema,
    Ei05Alertes,
    Ei06Couleur,
    Ei07Reactions,
    Ei08Formulaire,
    Ei09Todos,
    Ei10Boutique,
    FormsModule],
  selector: 'app-exos-io',
  styleUrl: './exos-io.scss',
  templateUrl: './exos-io.html',
})
export class ExosIO {

  sousComposants: string[] = [
    'ei01-carte',
    'ei02-notes',
    'ei03-contacts',
    'ei04-cinema',
    'ei05-alertes',
    'ei06-couleur',
    'ei07-reactions',
    'ei08-formulaire',
    'ei09-todos',
    'ei10-boutique',
  ];

  selectedSousComposant: string = this.sousComposants[this.sousComposants.length - 1];

}
