# Auralis Cards : notes de développement

Collection de cartes Lovelace pour Home Assistant, distribuée par HACS dans un seul fichier `auralis-cards.js`.

## Commandes

- `npm ci` puis `npm run verify` : vérification des types, tests Vitest et build. À lancer avant chaque PR.
- `npm run dev` : page de démonstration (`index.html` + `src/demo.ts`) avec des données simulées. Ses images sont dans `demo-public/` et `images/`.
- `npm test -- tests/<fichier>.test.ts` : un seul fichier de tests.

## Organisation

- `auralis-cards.ts` : point d'entrée. Enregistre chaque carte (`customElements.define`) et la déclare dans `window.customCards`. Une nouvelle carte doit être ajoutée aux deux endroits.
- `src/cards/` : une carte par fichier, toutes dérivées de `auralis-base-card.ts` (redessin ciblé, `runCommand`, affichage optimiste, focus des fenêtres).
- `src/utils/` : logique partagée (`optimistic.ts`, `areas.ts`, `machines.ts`…). `src/styles/shared.ts` : styles communs et thèmes.
- `tests/` : un fichier de tests par carte et par utilitaire.
- `docs/` : un guide par carte, `examples/` : un YAML par carte.

## Conventions

- Tout est en français : interface, documentation, CHANGELOG, messages de commit (`feat(carte): …`, `fix: …`).
- Le bundle est commité : après un build, `auralis-cards.js`, `orbit-home-cards.js` et leurs `.map` doivent être à jour (la CI le vérifie).
- Chaque PR qui change le comportement monte la version dans `package.json`, `package-lock.json` et `VERSION` d'`auralis-cards.ts`, avec une entrée dans `CHANGELOG.md`. Le tag `vX.Y.Z` publié après fusion déclenche la release HACS (voir `docs/PUBLISHING.md`).
- Une carte qui accepte une nouvelle option la documente dans son guide `docs/` et son exemple `examples/`.
- Les types `custom:orbit-*` sont des alias de compatibilité : ne pas les retirer sans prévenir.
