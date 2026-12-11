import { Routes } from '@angular/router';
import { TextInterpolation } from './components/text-interpolation/text-interpolation';
import { Bindings } from './components/bindings/bindings';
import { Welcome } from './components/layout/welcome/welcome';
import { NotFound } from './components/layout/not-found/not-found';
import { ExosBindings } from './components/exos-bindings/exos-bindings';
import { Signals } from './components/signals/signals';
import { ExosSignals } from './components/exos-signals/exos-signals';
import { ProductList } from './components/product-list/product-list';
import { BureauVoteListe } from './components/bureau-vote-liste/bureau-vote-liste';
import { ExosIO } from './components/exos-io/exos-io';
import { Ex01Compteur } from './components/exos-signals/ex01-compteur/ex01-compteur';
import { Ex02SignalTexte } from './components/exos-signals/ex02-signal-texte/ex02-signal-texte';
import { Ex03Surface } from './components/exos-signals/ex03-surface/ex03-surface';
import { Ex04Toggle } from './components/exos-signals/ex04-toggle/ex04-toggle';
import { Ex05Notes } from './components/exos-signals/ex05-notes/ex05-notes';
import { Ex06Todo } from './components/exos-signals/ex06-todo/ex06-todo';
import { Ex07ComputedChaine } from './components/exos-signals/ex07-computed-chaine/ex07-computed-chaine';
import { Ex08Effect } from './components/exos-signals/ex08-effect/ex08-effect';
import { Ex09Panier } from './components/exos-signals/ex09-panier/ex09-panier';
import { Ex10Filtre } from './components/exos-signals/ex10-filtre/ex10-filtre';
import { Pipes } from './components/pipes/pipes';
import { ProductReactiveForm } from './components/product-reactive-form/product-reactive-form';
import { ProductTable } from './components/product-table/product-table';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth-guard';
import { preferenceGuard } from './guards/preference-guard';

export const routes: Routes = [
    { path: 'welcome', component: Welcome, title : 'Accueil' },
    { path: '', redirectTo: 'welcome', pathMatch: 'full'},
    { path: 'textinterpolation', component: TextInterpolation, title : 'Text-Interpolation', canActivate : [preferenceGuard]},
    { path: 'bindings', component: Bindings, title : 'Bindings'},
    { path: 'exosbindings', component: ExosBindings, title : 'Exos-Bindings'},
    { path: 'signals', component: Signals, title : 'Signaux'},
    { path: 'exossignals', component: ExosSignals, title : 'Exos-Signaux',
        children: [
            { path: 'ex01-compteur', component : Ex01Compteur},
            { path: 'ex02-signal-texte', component : Ex02SignalTexte},
            { path: 'ex03-surface', component : Ex03Surface},
            { path: 'ex04-toggle', component : Ex04Toggle},
            { path: 'ex05-notes', component : Ex05Notes},
            { path: 'ex06-todo', component : Ex06Todo},
            { path: 'ex07-computed-chaine', component : Ex07ComputedChaine},
            { path: 'ex08-effect', component : Ex08Effect},
            { path: 'ex09-panier', component : Ex09Panier},
            { path: 'ex10-filtre', component : Ex10Filtre},
            { path: '', redirectTo : 'ex01-compteur', pathMatch: 'full'}
        ]
    },
    { path: 'input', component: ProductList, title : 'Input'},
    { path: 'output', component: BureauVoteListe, title : 'Output'},
    { path: 'exosio', component: ExosIO, title : 'Exos-IO'},
    { path: 'pipes', component: Pipes, title : 'Pipes'},
    { path: 'addproduct', component: ProductReactiveForm, title : 'Reactive Form', canActivate: [authGuard]},
    { path: 'products', component: ProductTable, title : 'Products', canActivate: [authGuard]},
    { path: 'login', component: Login},
    { path: '**', component: NotFound},
];
