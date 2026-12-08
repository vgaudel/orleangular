import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-text-interpolation',
  styleUrl: './text-interpolation.scss',
  templateUrl: './text-interpolation.html',
})
export class TextInterpolation {

  message: string = "Bonjour Messieurs, bienvenus sur l'application OrléAngular !";
  user = { nom: "Baguette", prenom: "John", age: 40 };

}
