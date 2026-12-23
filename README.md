# Sillage — Boutique de parfums (E-commerce fictif)

**Sillage** est un projet de boutique e-commerce fictive conçu pour mon portfolio. L'objectif était de créer une expérience d'achat en ligne immersive, fluide et moderne autour de l'univers de la parfumerie, tout en intégrant un vrai parcours de commande complet.

*(Note : les produits, prix, avis et textes présents sur le site sont purement fictifs et servent uniquement à des fins de démonstration.)*

## Ce que le projet inclut

* **Expérience utilisateur immersive :** interface animée et responsive pensée pour mettre en valeur les flacons et l'identité olfactive de chaque parfum.
* **Catalogue & panier dynamiques :** gestion des produits, sélection des contenances, calcul des frais/seuils de livraison et panier interactif.
* **Tunnel de paiement sécurisé (mode test) :** intégration de **Stripe** en mode test pour simuler un véritable paiement sans exposer les données bancaires.
* **Architecture sécurisée :** recalcul des prix côté serveur (Node.js / Express) à partir du catalogue centralisé (`catalog.json`), validation des quantités et séparation des clés API.

## Technologies utilisées

* **Front-end :** Angular
* **Back-end :** Node.js & Express
* **Paiement :** Stripe (mode test)
* **Design & typographies :** Polices hébergées en local pour de meilleures performances

## Pour le visiter directement en ligne
* **Lien :** https://site-e-commerce-sillage.vercel.app
