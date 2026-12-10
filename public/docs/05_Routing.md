# Le Routing en Angular

> **Prérequis** : Angular 22, composants standalone, `inject()`, notions de `signal()` et `input()`.
> **Objectif** : Comprendre comment Angular associe une **URL** à un **composant**, savoir déclarer des routes (simples, paramétrées, enfants, *lazy*), naviguer depuis un template ou depuis le code, et lire les paramètres de l'URL.
> **Pour aller plus loin** : la protection des routes est traitée dans [07_Guards.md](07_Guards.md).

---

## 1. Pourquoi un routeur ?

Une application Angular est une **SPA** (*Single Page Application*) : le navigateur ne charge **qu'une seule page HTML** (`index.html`). Pourtant, l'utilisateur voit plusieurs « pages » (`/welcome`, `/login`, `/produitshttp`…), et les boutons *Précédent* / *Suivant* du navigateur fonctionnent.

C'est le travail du **routeur** :

1. il **observe l'URL** de la barre d'adresse ;
2. il cherche la **route** qui correspond dans une table de routage ;
3. il **affiche le composant** associé à un emplacement prévu dans la page ;
4. quand on clique sur un lien interne, il **change l'URL sans recharger** la page.

```
URL : http://localhost:4200/produitshttp
                            └────┬─────┘
                     table de routage : 'produitshttp' → ProduitTableHttp
                                 │
                     <router-outlet/> ← ProduitTableHttp s'affiche ici
```

> **Règle directrice** : l'URL est la **source de vérité** de « où suis-je dans l'application ». Tout ce qui doit survivre à un rafraîchissement ou être partageable par lien (page, id, filtre…) a sa place dans l'URL.

---

## 2. Mise en place : les 3 pièces du puzzle

### a) La table de routage : `app.routes.ts`

Un tableau d'objets `Route`. Chaque route associe un **chemin** (`path`, sans `/` initial) à un **composant**.

```typescript
// app.routes.ts (extrait du projet)
import { Routes } from '@angular/router';
import { Welcome } from './components/layout/welcome/welcome';
import { Bindings } from './components/bindings/bindings';
import { Login } from './components/login/login';
import { NotFound } from './components/layout/not-found/not-found';

export const routes: Routes = [
  { path: 'welcome', component: Welcome },
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  { path: 'bindings', component: Bindings },
  { path: 'login', component: Login },
  { path: '**', component: NotFound },
];
```

### b) L'enregistrement : `app.config.ts`

On **fournit** le routeur à l'application avec `provideRouter()` (pas de `RouterModule` en standalone).

```typescript
// app.config.ts
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // ...
  ],
};
```

### c) L'emplacement d'affichage : `<router-outlet/>`

Dans le template du composant racine, `<router-outlet/>` marque **où** le composant de la route active est inséré. Tout ce qui est autour (header, footer) reste affiché en permanence.

```html
<!-- app.html -->
<app-header-v2 [titleHeader]="title()"/>

<router-outlet/>   <!-- Welcome, Login, ProduitTableHttp... s'affichent ICI -->

<app-footer/>
```

> **Piège classique** : oublier d'importer `RouterOutlet` dans le tableau `imports` du composant. Angular signale alors que `router-outlet` n'est pas un élément connu.

---

## 3. Les routes particulières

| Route | Rôle |
|-------|------|
| `{ path: '', redirectTo: 'welcome', pathMatch: 'full' }` | **Redirection** de la racine `/` vers `/welcome` |
| `{ path: '**', component: NotFound }` | **Wildcard** : toute URL inconnue → page 404 |

### `pathMatch: 'full'` : pourquoi est-ce obligatoire ici ?

Par défaut (`pathMatch: 'prefix'`), une route correspond si l'URL **commence par** son chemin. Or **toutes** les URL commencent par la chaîne vide `''` ! Sans `'full'`, `/bindings` serait aussi redirigé vers `/welcome`. `'full'` impose que l'URL restante soit **exactement** `''`.

### L'ordre des routes compte

Le routeur parcourt le tableau **de haut en bas** et prend la **première** route qui correspond (*first match wins*).

> **⚠️ La route `'**'` doit TOUJOURS être la dernière.** Placée au milieu, elle « avalerait » toutes les routes déclarées après elle, qui deviendraient inaccessibles.

C'est exactement le même principe que côté backend Express, où la route `/:id` doit être déclarée après `/organisateurs` (voir `evenementsRouter.ts`).

---

## 4. Naviguer depuis un template : `routerLink`

On n'utilise **jamais** `href` pour un lien interne : il **rechargerait toute l'application** (perte de l'état, des signals…). On utilise la directive `routerLink`.

```html
<!-- Chemin fixe -->
<a routerLink="/login">Connexion</a>

<!-- Chemin construit dynamiquement : tableau de segments -->
<a [routerLink]="['/evenements', evenement.id]">Détail</a>   <!-- /evenements/42 -->

<!-- Avec des query params : /login?retour=/produitshttp -->
<a routerLink="/login" [queryParams]="{ retour: '/produitshttp' }">Connexion</a>
```

### Mettre en évidence le lien actif : `routerLinkActive`

`routerLinkActive` ajoute une classe CSS au lien quand sa route est active. C'est ce que fait le menu du projet (`header-v2.html`) :

```html
<nav class="links">
  @for (link of navLinks; track link.path) {
    <a matButton [routerLink]="link.path" routerLinkActive="active">{{ link.label }}</a>
  }
</nav>
```

```typescript
// header-v2.ts : le menu est construit à partir d'un tableau de données
navLinks: NavLink[] = [
  { path: '/produitshttp', label: 'ProduitsHttp' },
  { path: '/evenementshttp', label: 'EvènementsHttp' },
  // ...
];
```

> **Astuce** : sur un lien vers `/` (accueil), ajoutez `[routerLinkActiveOptions]="{ exact: true }"`, sinon il serait considéré actif sur **toutes** les pages.

> **Imports** : `RouterLink` et `RouterLinkActive` doivent figurer dans les `imports` du composant.

---

## 5. Naviguer depuis le code : le service `Router`

Après une action (connexion réussie, enregistrement d'un formulaire…), on navigue **par programmation** avec le service `Router`.

| Méthode | Paramètre | Exemple |
|---------|-----------|---------|
| `navigate()` | tableau de segments | `router.navigate(['exossignals', 'ex03-surface'])` |
| `navigateByUrl()` | URL complète (chaîne) | `router.navigateByUrl('/welcome')` |

Exemple du projet : le `<select>` des exercices de signals change de route à chaque sélection.

```typescript
// exos-signals.ts
export class ExosSignals {
  private router = inject(Router);
  selectedComponent = 'ex01-compteur';

  goToExercice() {
    this.router.navigate(['exossignals', this.selectedComponent]); // → /exossignals/ex01-compteur
  }
}
```

Et la déconnexion, dans `header-v2.ts` :

```typescript
logout() {
  this.auth.logout();
  this.router.navigate(['welcome']);
}
```

> **Navigation relative** : par défaut, `navigate()` part de la **racine**. Pour naviguer par rapport à la route courante, on précise `relativeTo` :
> ```typescript
> private route = inject(ActivatedRoute);
> this.router.navigate(['ex03-surface'], { relativeTo: this.route });
> ```

---

## 6. Les paramètres de route : `/evenements/:id`

Pour afficher le détail d'**un** élément, on ne crée pas une route par id : on déclare un **paramètre** avec `:`.

```typescript
{ path: 'evenements/:id', component: EvenementDetail }
// correspond à /evenements/1, /evenements/42, /evenements/abc...
```

### Méthode moderne : recevoir le paramètre dans un `input()`

Avec l'option `withComponentInputBinding()`, le routeur **injecte automatiquement** les paramètres de l'URL dans les `input()` du composant **de même nom**.

```typescript
// app.config.ts
provideRouter(routes, withComponentInputBinding()),
```

```typescript
// evenement-detail.ts
export class EvenementDetail {
  private evenementService = inject(EvenementService);

  // Rempli automatiquement avec la valeur de :id
  id = input.required<string>();

  // Recharge l'évènement à chaque changement d'id (voir 06_Cycle_De_Vie.md)
  evenement = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.evenementService.getEvenementById$(id),
  });
}
```

> **Avantage** : le composant ne dépend plus du routeur. C'est un composant « normal » avec un `input()`, facile à tester et réutilisable.

### Méthode classique : `ActivatedRoute`

On injecte `ActivatedRoute`, qui décrit la route **actuellement affichée**.

```typescript
private route = inject(ActivatedRoute);

// Instantané : valeur au moment de l'appel
const id = this.route.snapshot.paramMap.get('id');

// Observable : suit les changements sans recréer le composant
this.route.paramMap.subscribe((params) => console.log(params.get('id')));
```

> **⚠️ Piège du `snapshot`** : si l'on navigue de `/evenements/1` vers `/evenements/2`, Angular **réutilise** le même composant (même route, autre paramètre). Le `ngOnInit` ne se relance pas et le `snapshot` lu au départ reste `1`. Il faut alors utiliser l'Observable `paramMap`, ou mieux, la méthode `input()` ci-dessus.

> **Les paramètres sont toujours des `string`.** Si vous attendez un nombre : `Number(params.get('id'))`.
