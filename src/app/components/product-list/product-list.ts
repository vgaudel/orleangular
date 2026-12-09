import { Component } from '@angular/core';
import { IProduct } from '../../model/IProduct';
import { CommonModule } from '@angular/common';
import { ProductCard } from '../product-card/product-card';

@Component({
  imports: [CommonModule, ProductCard],
  selector: 'app-product-list',
  styleUrl: './product-list.scss',
  templateUrl: './product-list.html',
})
export class ProductList {

  produitTest: IProduct = {
    id: "001",
    name: "Echantillon Test",
    description: "Produit pour tester l'input",
    price: 0,
    category: "fictive",
    stock: 1000,
  };

  productsList: IProduct[] = [ 
    { id: '1', name: 'MacBook Pro 16"', description: 'Ordinateur portable Apple M3 Pro, 18 Go RAM, 512 Go SSD', price: 2799.99, category: 'informatique', stock: 25 },
    { id: '2', name: 'iPhone 15 Pro', description: 'Smartphone Apple 256 Go, titane naturel', price: 1229.00, category: 'smartphone', stock: 80 },
    { id: '3', name: 'Samsung Galaxy S24 Ultra', description: 'Smartphone Samsung 256 Go, titane violet', price: 1469.00, category: 'smartphone', stock: 55 },
    { id: '4', name: 'Sony WH-1000XM5', description: 'Casque audio sans fil à réduction de bruit', price: 349.99, category: 'audio', stock: 120 },
    { id: '5', name: 'Dell UltraSharp U2723QE', description: 'Moniteur 4K 27 pouces IPS USB-C', price: 579.00, category: 'informatique', stock: 40 },
    { id: '6', name: 'Logitech MX Master 3S', description: 'Souris sans fil ergonomique', price: 99.99, category: 'accessoire', stock: 200 },
    { id: '7', name: 'Clavier Keychron K8 Pro', description: 'Clavier mécanique TKL sans fil, switches Gateron Brown', price: 109.00, category: 'accessoire', stock: 75 },
    { id: '8', name: 'iPad Air M2', description: 'Tablette Apple 11 pouces, 128 Go, bleu', price: 699.00, category: 'tablette', stock: 60 },
    { id: '9', name: 'AirPods Pro 2', description: 'Écouteurs sans fil Apple avec réduction de bruit', price: 279.00, category: 'audio', stock: 150 },
    { id: '10', name: 'Samsung T7 Shield 2 To', description: 'Disque SSD externe USB-C, résistant aux chocs', price: 149.99, category: 'stockage', stock: 90 },
    { id: '11', name: 'LG OLED C3 55"', description: 'Téléviseur OLED 4K 55 pouces, HDR Dolby Vision', price: 1299.00, category: 'tv', stock: 20 },
    { id: '12', name: 'Nintendo Switch OLED', description: 'Console de jeu portable, écran OLED 7 pouces', price: 349.99, category: 'gaming', stock: 45 },
    { id: '13', name: 'PlayStation 5', description: 'Console de jeu Sony, lecteur Blu-ray, 825 Go SSD', price: 549.99, category: 'gaming', stock: 30 },
    { id: '14', name: 'Xbox Series X', description: 'Console de jeu Microsoft, 1 To SSD', price: 499.99, category: 'gaming', stock: 35 },
    { id: '15', name: 'Canon EOS R6 Mark II', description: 'Appareil photo hybride plein format 24,2 MP', price: 2599.00, category: 'photo', stock: 15 },
    { id: '16', name: 'GoPro Hero 12 Black', description: 'Caméra d\'action 5,3K étanche', price: 399.99, category: 'photo', stock: 70 },
    { id: '17', name: 'DJI Mini 4 Pro', description: 'Drone compact avec caméra 4K HDR', price: 959.00, category: 'photo', stock: 25 },
    { id: '18', name: 'Bose SoundLink Flex', description: 'Enceinte Bluetooth portable étanche IP67', price: 149.99, category: 'audio', stock: 110 },
    { id: '19', name: 'Razer DeathAdder V3', description: 'Souris gaming filaire ultra-légère 59g', price: 89.99, category: 'gaming', stock: 85 },
    { id: '20', name: 'Corsair Vengeance DDR5 32 Go', description: 'Kit mémoire RAM DDR5 5600 MHz (2x16 Go)', price: 109.99, category: 'composant', stock: 60 },
  ];

}
