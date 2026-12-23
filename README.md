# Sillage — boutique de parfums (Angular + paiement Stripe)

Projet portfolio : e-commerce de parfums, immersif et animé, avec un vrai tunnel de paiement (mode test).

## Lancer le site (sans paiement)

Prérequis : Node.js 24.15 ou plus.

```bash
npm install
npm start
```

Puis ouvre http://localhost:4200 (le bouton « Payer » affichera « paiement pas encore configuré »).

## Activer le paiement en mode test

1. Crée un compte sur https://dashboard.stripe.com et reste en **mode test** (interrupteur en haut).
2. Dans « Développeurs > Clés API », copie la clé secrète de test (`sk_test_...`).
3. Copie `.env.example` en `.env` et colle la clé dans `STRIPE_SECRET_KEY`.
4. Lance le site ET le serveur de paiement ensemble :

```bash
npm run dev
```

5. Ajoute un parfum au panier, accepte les CGV, clique sur « Payer ». Sur la page Stripe, utilise la carte de test
   `4242 4242 4242 4242`, une date future, un CVC quelconque.
   (Carte avec authentification 3-D Secure : `4000 0027 6000 3184`.)

### Recevoir les confirmations de commande (webhook)

Installe la Stripe CLI (https://docs.stripe.com/stripe-cli), puis dans un 3e terminal :

```bash
stripe listen --forward-to localhost:4242/api/webhook
```

Copie le secret `whsec_...` affiché dans `STRIPE_WEBHOOK_SECRET` (fichier `.env`) et relance `npm run dev`.
Chaque commande payée est ajoutée dans `server/orders.jsonl`.

### Tester le serveur sans Stripe

```bash
npm run test:server
```

## Comment c'est sécurisé

- Le client paie sur la page hébergée par Stripe : les numéros de carte ne passent jamais par ton site ni ton serveur.
- Le serveur recalcule tous les prix à partir de `src/app/data/catalog.json`. Les prix envoyés par le navigateur sont ignorés.
- La clé secrète reste dans `.env` (ignoré par git), jamais dans le code Angular.
- Quantités, produits et contenances sont validés, les requêtes de paiement sont limitées en nombre.

## Où modifier quoi

- `src/app/data/catalog.json` : prix, contenances, frais et seuil de livraison (partagé site + serveur)
- `src/app/data/perfumes.ts` : textes, notes, couleurs, forme des flacons
- `src/app/data/shop.ts` : tes infos légales (SIRET, adresse, email...), à compléter
- `src/app/data/legal.ts` : textes des CGV, mentions légales, confidentialité, livraison et retours
- `server/` : serveur de paiement (Express + Stripe)

## Passer à la version officielle

1. Remplis `src/app/data/shop.ts`, relis les pages légales (champs en surbrillance), choisis un médiateur de la consommation.
2. Mets `SHOW_REVIEWS = false` dans `perfumes.ts` tant que tu n'as pas de vrais avis (ou branche un service d'avis vérifiés).
3. Remplace les flacons dessinés par de vraies photos détourées : mets un PNG transparent dans `public/images/` puis ajoute `image: 'images/mayara.png'` au parfum.
4. Remplace les noms et textes de démo par ta marque et tes produits réels (vérifie ingrédients et conformité cosmétique).
5. Passe Stripe en mode live (clé `sk_live_...`) et mets l'adresse publique du site dans `SITE_URL`.
6. Déploie : `npm run build` puis `npm run serve:prod` sert le site et l'API sur un même serveur Node
   (Render, Railway, Fly.io...). Ajoute un nom de domaine : le HTTPS est fourni par l'hébergeur.
7. Dans Stripe : active l'envoi des reçus par email et crée un code promo pour la remise de bienvenue.

Les polices sont installées en local (pas de requête vers Google), les produits et prix sont fictifs.
