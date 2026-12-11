import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { ActivatedRoute, Router } from '@angular/router';
import { ICredentials } from '../../model/IAuth';
import { form, required, FormField } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { MatFormFieldModule, MatLabel, MatError } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

@Component({
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatLabel,
    FormField,
    MatError,
    MatButtonModule,
    MatIcon
],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {

  private _auth = inject(AuthService);
  private _router = inject(Router);
  private _activeRoute = inject(ActivatedRoute);

  identifiants = signal<ICredentials>({ username: '', password: '' });
  hide = signal(true);
  erreurServeur = signal<string>('');

  loginForm = form(
    this.identifiants,
    (path) => {
      required(path.username, { message: "Le nom de l'utilisateur est obligatoire" });
      required(path.password, { message: "Le mot de passe est obligatoire" });
    },
    {
      submission: {
        action: this.seConnecter,
      }
    }
  )

  private async seConnecter() {
    this.erreurServeur.set('');
    try {
      // On fait appel à login$ (qui renvoie un observable)
      //on utilise firstValueFrom pour teransformer l'observable en promise et  
      // attend la réponse
      await firstValueFrom(this._auth.login$(this.identifiants()));
    } catch (erreur) {
      if (erreur instanceof HttpErrorResponse && erreur.status === 401) {
        // Une erreur RENVOYÉE par l'action est attachée au formulaire, comme une erreur
        // de validation : elle s'affiche via loginForm().errors(), et s'efface toute
        // seule dès que l'utilisateur modifie un champ.
        this.erreurServeur.set('Identifiants invalides.');
      } else {
      // Autre problème (serveur arrêté, réseau...) : ce n'est pas la faute des
      // champs, on l'affiche à part. Sinon, un serveur éteint se confondrait avec
      // un mauvais mot de passe.
      this.erreurServeur.set('Le serveur est injoignable. Réessayez plus tard.');
      }
    }
       // Connexion réussie : on retourne sur la page demandée avant la redirection
    // (paramètre ?retour= ajouté par authGuard), ou à l'accueil.
    this._router.navigateByUrl(this.pageDeRetour());
    return undefined; // aucune erreur
  }

  clickEvent(event: MouseEvent) {
    this.hide.set(!this.hide());
    event.stopPropagation();
  }

  private pageDeRetour(): string {
    const retour = this._activeRoute.snapshot.queryParamMap.get('retour');
    // Prudence : on n'accepte qu'un chemin INTERNE ("/...", mais pas "//site.com"),
    // pour qu'un lien piégé ne puisse pas nous envoyer sur un autre site.
    return retour && retour.startsWith('/') && !retour.startsWith('//') ? retour : '/';
  }
}
