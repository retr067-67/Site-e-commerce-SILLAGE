import { Injectable, inject, signal } from '@angular/core';
import { Cart } from './cart';

/** Envoie le panier au serveur, qui crée la session de paiement Stripe et renvoie son adresse. */
@Injectable({ providedIn: 'root' })
export class Checkout {
  private readonly cart = inject(Cart);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  constructor() {
    // Retour arrière depuis la page de paiement : on réactive le bouton.
    window.addEventListener('pageshow', (e) => {
      if ((e as PageTransitionEvent).persisted) this.loading.set(false);
    });
  }

  async pay(): Promise<void> {
    const cart = this.cart.lines().map((l) => ({ slug: l.perfume.slug, ml: l.ml, qty: l.qty }));
    if (cart.length === 0 || this.loading()) return;

    this.loading.set(true);
    this.error.set(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ cart }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.error ?? 'Le paiement est indisponible pour le moment.');
      window.location.href = data.url;
    } catch (e) {
      this.error.set(e instanceof Error ? e.message : 'Le paiement est indisponible pour le moment.');
      this.loading.set(false);
    }
  }
}
