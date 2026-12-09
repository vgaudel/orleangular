import { effect, EffectRef } from '@angular/core';

// ==========================================================================
//  genericDebounce : un "debounce" générique construit avec effect()
// ==========================================================================
//
//  Exécute `action` uniquement quand la valeur renvoyée par `source` est
//  restée STABLE pendant `delai` millisecondes. Chaque changement de la
//  source avant la fin du délai annule le déclenchement précédent.
//
//  ⚠️ `source` doit LIRE au moins un signal (ex : () => monSignal()) : c'est
//  cette lecture qui abonne l'effect aux changements.
//
//  ⚠️ Comme effect(), cette fonction doit être appelée dans un "contexte
//  d'injection" (le plus simple : dans le constructeur d'un composant).
//  L'effect est alors détruit automatiquement avec le composant.
export function genericDebounce<T>(
  source: () => T,
  action: (valeur: T) => void,
  delai: number,
): EffectRef {
  return effect((onCleanup) => {
    const valeur = source(); // lecture suivie
    const timer = setTimeout(() => action(valeur), delai); // déclenchement différé
    onCleanup(() => clearTimeout(timer)); // la source a changé avant la fin du délai : on annule
  });
}
