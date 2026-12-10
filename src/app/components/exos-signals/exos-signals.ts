import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  imports: [
    FormsModule, 
    RouterModule,
    CommonModule
  ],
  selector: 'app-exos-signals',
  styleUrl: './exos-signals.scss',
  templateUrl: './exos-signals.html',
})
export class ExosSignals implements OnInit, AfterViewInit {
  ngAfterViewInit(): void {
  this.selectedSousComposant = this._router.url.split('/').at(-1)??'ex01-compteur';
  }

  private _router = inject(Router);
  private _routeService = inject(ActivatedRoute);

  sousComposants: string[] = [
    'ex01-compteur',
    'ex02-signal-texte',
    'ex03-surface',
    'ex04-toggle',
    'ex05-notes',
    'ex06-todo',
    'ex07-computed-chaine',
    'ex08-effect',
    'ex09-panier',
    'ex10-filtre',
  ];

  selectedSousComposant: string =this._router.url.split('/').at(-1)??'ex01-compteur';

  ngOnInit(): void {
   this.selectedSousComposant = this._router.url.split('/').at(-1)??'ex01-compteur';
  }

  goToExercise(){
    this._router.navigate(['exossignals',this.selectedSousComposant])
  }

}
