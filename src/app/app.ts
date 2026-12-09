import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { TextInterpolation } from './components/text-interpolation/text-interpolation';
import { Bindings } from './components/bindings/bindings';
import { ControlFlow } from './components/control-flow/control-flow';
import { Signals } from './components/signals/signals';
import { ExosBindings } from './components/exos-bindings/exos-bindings';
import { ExosSignals } from './components/exos-signals/exos-signals';
import { ProductList } from './components/product-list/product-list';

import { BureauVoteListe } from './components/bureau-vote-liste/bureau-vote-liste';

@Component({
  imports: [
    RouterOutlet,
    CommonModule,
    Header,
    Footer,
    TextInterpolation,
    Bindings,
    ControlFlow,
    ExosBindings,
    Signals,
    ExosSignals,
    ProductList,
    BureauVoteListe
],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html', 
})
export class App {
  protected readonly title = signal('orleangular');
}
