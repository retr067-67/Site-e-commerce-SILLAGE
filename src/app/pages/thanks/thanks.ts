import { ChangeDetectionStrategy, Component, effect, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../../services/cart';
import { Eur } from '../../shared/eur';

interface Order { email: string | null; total: number; ref: string }

@Component({
  selector: 'app-thanks',
  imports: [RouterLink, Eur],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './thanks.html',
  styleUrl: './thanks.scss',
})
export class Thanks {
  private readonly cart = inject(Cart);

  /** Paramètre ?session_id=… ajouté par Stripe à l'adresse de retour. */
  readonly sessionId = input<string | undefined>(undefined, { alias: 'session_id' });

  protected readonly order = signal<Order | null>(null);
  protected readonly checked = signal(false);

  constructor() {
    effect(() => {
      const id = this.sessionId();
      if (!id) {
        this.checked.set(true);
        return;
      }
      fetch(`/api/session?id=${encodeURIComponent(id)}`)
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((o: Order) => {
          this.order.set(o);
          this.cart.clear(); // le paiement est confirmé : on vide le panier
        })
        .catch(() => undefined)
        .finally(() => this.checked.set(true));
    });
  }
}
