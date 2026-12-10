import { Component } from '@angular/core';
import { MatSliderModule } from '@angular/material/slider';

@Component({
  imports: [MatSliderModule],
  selector: 'app-welcome',
  styleUrl: './welcome.scss',
  templateUrl: './welcome.html',
})
export class Welcome {}
