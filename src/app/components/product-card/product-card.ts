import { Component, input } from '@angular/core';
import { IProduct } from '../../model/IProduct';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCard {
  // Le produit à afficher est fourni 
  // par le composant parent qui utilise celui-ci
  produit = input.required<IProduct>();
  infoSupplementaire = input<string>('Aucune');
}
