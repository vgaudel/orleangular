import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { PreferenceService } from '../../../services/preference-service';
import { AuthService } from '../../../services/auth-service';
import { MatToolbar } from '@angular/material/toolbar';
import { TitleCasePipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { MatButton, MatIconButton } from '@angular/material/button';
import { routes } from '../../../app.routes';

interface NavLink {
  label: string;
  path: string;
}

@Component({
  imports: [MatToolbar, TitleCasePipe, RouterLink, RouterLinkActive, MatIcon, MatMenu, MatMenuItem, MatMenuTrigger, MatIconButton, MatButton],
  selector: 'app-header-v2',
  styleUrl: './header-v2.scss',
  templateUrl: './header-v2.html',
})
export class HeaderV2 {

  private router = inject(Router);
  private preferenceService = inject(PreferenceService);
  protected auth = inject(AuthService);

    titleHeader = input.required<string>();

  navLinks: NavLink[] = routes.filter((routeItem) => 'title' in routeItem).map((r) => ({path: r.path as string , label: r.title as string}));

  goToWelcome() {
    this.router.navigate(['welcome']);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['welcome']);
  }
}
