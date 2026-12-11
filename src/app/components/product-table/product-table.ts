import { AfterViewInit, Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { MatTableDataSource, MatTable, MatTableModule } from '@angular/material/table';
import { IProduct } from '../../model/IProduct';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { AbreviationPipe } from '../../pipes-perso/abreviation-pipe';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatButtonModule,
    MatInputModule,
    FormsModule,
    AbreviationPipe,
    MatIconModule,
  ],
  selector: 'app-product-table',
  styleUrl: './product-table.scss',
  templateUrl: './product-table.html',
})
export class ProductTable implements OnInit, AfterViewInit{

  //Attributs
  private _productService = inject(ProductService);
  private _snackbar = inject(MatSnackBar);
  dataSource = new MatTableDataSource<IProduct>([]);

  colonnes: string[]= ['name','description', 'price', 'category', 'stock', 'action']; 
  // productList = toSignal(this._productService.getAllProducts$());

  error = signal('');

  //configuration du paginator Material et du tri des colonnes
  @ViewChild(MatPaginator) paginator! : MatPaginator; 
  @ViewChild(MatSort) sort! : MatSort;
  //Constructor

  //Hooks (cycle de vie)
  ngOnInit(): void {
    this.loadProducts();
  }
  ngAfterViewInit(): void {
   this.dataSource.paginator = this.paginator; 
   this.dataSource.sort = this.sort;
  }

  // Méthodes spécifiques
  loadProducts() {
    console.log("Load Products Launched");

    this._productService.getAllProducts$().subscribe({
      //On définit notre Observer
      next: (productFromBack) => {
        this.dataSource.data = productFromBack; 
        this.error.set('ProductsLoaded');
      },
      error: (err) => {
        this.error.set(`Erreur du backEnd: ${err.message??err}`)
      }
    });
  }

  deleteProduct(product: IProduct){
    const confirmation = confirm(`Voulez-vous supprimer le produit "${product.name}"`);
    if (!confirmation){return;}

    this._productService.deleteProductById$(product.id).subscribe({
      next: (response) => {
        this.loadProducts();
        this._snackbar.open(response.message, '' , {duration: 3000});
      },
      error: (err) => {this._snackbar.open( err.message??err, '' , {duration: 3000})}
    });
  }
}
