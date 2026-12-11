import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatAnchor, MatButtonModule } from '@angular/material/button';
import { MatError, MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { IProduct } from '../../model/IProduct';
import { champsDifferentsValidator } from '../../validators/champs-differents-validator';
import { ProductService } from '../../services/product-service';
import { CommonModule } from '@angular/common';
import { nomProduitUniqueAsyncValidator } from '../../validators/nom-produit-unique-asyncvalidator';
// ────────────────────────────────────────────────────────────────────────────
  // FormControl : représente UN champ (sa valeur, sa validité, son état).
  // Côté template, on le relie à un input avec formControlName="name".
  //
  // Deux écritures possibles :
  //   new FormControl(valeurInitiale, validateursSync, validateursAsync)
  //   new FormControl(valeurInitiale, { options })      ← utilisée ici, plus lisible
  //
  // valeurInitiale : une valeur simple ('' ou 0), ou un objet pour démarrer désactivé :
  //   new FormControl({ value: '', disabled: true })
  //
  // Options (toutes facultatives) :
  //   nonNullable: true      → reset() remet la valeur INITIALE au lieu de null,
  //                            et le type devient string au lieu de string | null
  //   validators: [...]      → validateurs synchrones (un seul, ou un tableau)
  //   asyncValidators: [...] → validateurs asynchrones (ex : nom déjà pris côté serveur),
  //                            lancés seulement si tous les validateurs synchrones passent
  //   updateOn: 'change'     → quand mettre à jour la valeur et relancer la validation :
  //                            'change' (à chaque frappe, par défaut),
  //                            'blur'   (quand on quitte le champ),
  //                            'submit' (à la soumission du formulaire)
  //   (initialValueIsDefault : ancien nom de nonNullable, déprécié)
  //
  // ────────────────────────────────────────────────────────────────────────────
  // FormGroup : regroupe plusieurs contrôles sous un objet unique.
  // Côté template, on le relie à la balise form avec [formGroup]="form".
  //
  //   new FormGroup({ nomDuChamp: controle, ... }, { options })
  //
  // 1er paramètre : les contrôles, qui peuvent être des FormControl, des FormArray
  //   (liste de champs) ou d'autres FormGroup (ex : une adresse dans un client).
  //
  // Options (2e paramètre, facultatif) :
  //   validators: [...]      → règles portant sur PLUSIEURS champs à la fois, ex :
  //                            [champsDifferentsValidator('name', 'description')]
  //                            L'erreur est alors sur le groupe : form.hasError('champsIdentiques')
  //   asyncValidators: [...] → idem, en asynchrone
  //   updateOn: 'blur'       → valeur par défaut pour tous les champs du groupe
  //                            (un champ peut la redéfinir)
  //   Pas de nonNullable ici : il se règle sur chaque FormControl.
  //
  // ────────────────────────────────────────────────────────────────────────────
  // Propriétés et méthodes utiles (communes au FormControl et au FormGroup) :
  //   .value                 → valeur actuelle (sur un groupe : SANS les champs désactivés)
  //   .getRawValue()         → valeur actuelle, champs désactivés COMPRIS
  //   .status                → 'VALID' | 'INVALID' | 'PENDING' (validation async en cours) | 'DISABLED'
  //   .valid / .invalid      → un groupe est invalide dès qu'un de ses champs l'est
  //   .touched / .dirty      → l'utilisateur a quitté le champ / a modifié la valeur
  //   .errors, .hasError('required') → erreurs en cours
  //   .setValue(v)           → remplace la valeur (sur un groupe : TOUS les champs sont obligatoires)
  //   .patchValue(v)         → sur un groupe : ne modifie que les champs fournis
  //   .reset()               → valeur par défaut + état pristine (non modifié) et untouched
  //   .enable() / .disable() → active / désactive (un champ désactivé n'est plus validé)
  //   .valueChanges, .statusChanges → Observables pour réagir aux changements
  //
  // Accéder à un champ du groupe : form.controls.name (typé) ou form.get('name')
  //
  // ────────────────────────────────────────────────────────────────────────────
  // Validators disponibles (built-in) :
  //   Validators.required          → le champ ne doit pas être vide
  //   Validators.requiredTrue      → la valeur doit être true (case à cocher)
  //   Validators.minLength(n)      → longueur minimale de n caractères
  //   Validators.maxLength(n)      → longueur maximale de n caractères
  //   Validators.min(n)            → valeur numérique minimale
  //   Validators.max(n)            → valeur numérique maximale
  //   Validators.email             → format email valide
  //   Validators.pattern(regex)    → correspond à une expression régulière
  //   Validators.nullValidator     → ne fait rien (placeholder utile)
  //   Validators.compose([...])    → combine plusieurs validateurs (équivalent à un tableau)
  //   Validators.composeAsync([...]) → idem pour les validateurs asynchrones
  // ────────────────────────────────────────────────────────────────────────────

@Component({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormField,
    MatError,
    MatLabel,
    MatInput,
    MatSelect,
    MatOption,
    MatIconModule,
    MatAnchor,
    MatPrefix
  ],
  selector: 'app-product-reactive-form',
  styleUrl: './product-reactive-form.scss',
  templateUrl: './product-reactive-form.html',
})
export class ProductReactiveForm {
 
  private _productService = inject(ProductService);
  categories$ = this._productService.getProductsCategories$(); 

  form = new FormGroup(
    { 
      name: new FormControl( '' , {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(5)],
        asyncValidators: [nomProduitUniqueAsyncValidator(this._productService)],
      }), //valeurInitiales, puis objet contenant des options
      description: new FormControl('' , {
        nonNullable: true,
        validators: [Validators.required, Validators.minLength(5), Validators.maxLength(50)],
        asyncValidators: [],
      }),
      price: new FormControl( 0 , {
        nonNullable: true,
        validators: [Validators.required, Validators.min(0.01)],
        asyncValidators: [],
      }),
      category: new FormControl('' , {
        nonNullable: true,
        validators: [Validators.required],
        asyncValidators: [],
      }),
      stock: new FormControl( 0 , {
        nonNullable: true,
        validators: [Validators.required, Validators.min(0)],
        asyncValidators: [],
      }),
    }, champsDifferentsValidator('name','description')

  );

  onSubmit(){
    if (this.form.invalid){
      return;
    }

    console.log(this.form.getRawValue());
    
    let monProduit: Omit<IProduct,'id'> = this.form.getRawValue(); 
    // let monProduit: Partial<IProduct> = this.form.getRawValue();
  }

}
