import { Component, inject } from '@angular/core';
import {RouterModule } from '@angular/router';
import { routes } from '../../../app.routes';
import { PreferenceService } from '../../../services/preference-service';
@Component({
  imports: [RouterModule],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {

  preferences = inject(PreferenceService);
  routes = routes.filter((routeItem) => 'title' in routeItem);

}
