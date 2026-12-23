import { Routes } from '@angular/router';
import { FavoritesPage } from './pages/favorites/favorites';
import { Home } from './pages/home/home';
import { LegalPage } from './pages/legal/legal';
import { Product } from './pages/product/product';
import { Thanks } from './pages/thanks/thanks';

export const routes: Routes = [
  { path: '', component: Home, title: 'Sillage — Parfums' },
  { path: 'parfum/:slug', component: Product, title: 'Sillage — Parfum' },
  { path: 'favoris', component: FavoritesPage, title: 'Sillage — Mes favoris' },
  { path: 'commande/merci', component: Thanks, title: 'Sillage — Merci' },
  { path: 'mentions-legales', component: LegalPage, data: { page: 'mentions-legales' }, title: 'Sillage — Mentions légales' },
  { path: 'cgv', component: LegalPage, data: { page: 'cgv' }, title: 'Sillage — Conditions générales de vente' },
  { path: 'confidentialite', component: LegalPage, data: { page: 'confidentialite' }, title: 'Sillage — Confidentialité' },
  { path: 'livraison-retours', component: LegalPage, data: { page: 'livraison-retours' }, title: 'Sillage — Livraison et retours' },
  { path: '**', redirectTo: '' },
];
