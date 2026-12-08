import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-control-flow',
  styleUrl: './control-flow.scss',
  templateUrl: './control-flow.html',
})
export class ControlFlow {

  // --- @if / @else if / @else ---
  isLoggedIn: boolean = true;
  userRole: 'admin' | 'editor' | 'guest' = 'editor';

  // --- @for ---
  fruits: string[] = ['Pomme', 'Banane', 'Cerise', 'Datte', 'Poire'];
  users: { id: number, name: string }[] =
    [
      { id: 1, name: "Ada" },
      { id: 2, name: "Alan" },
      { id: 5, name: "Grace" },
    ];
  emptyList: string[] = [];

  // --- @switch ---
  status: 'success' | 'loading' | 'error' = 'success';

  // --- @let ---
  firstname = 'Ada';
  lastname = 'Lovelace';

  //Méthodes d'interaction 
  toggleLogin(): void{
    this.isLoggedIn = !this.isLoggedIn;
  }

  changeStatus(value : 'success' | 'loading' | 'error'): void {
    this.status = value;
  }
}
