import { Routes } from '@angular/router';
import { TextInterpolation } from './components/text-interpolation/text-interpolation';
import { Bindings } from './components/bindings/bindings';

export const routes: Routes = [
    { path: 'textinterpolation', component: TextInterpolation},
    { path: 'bindings', component: Bindings},
];
