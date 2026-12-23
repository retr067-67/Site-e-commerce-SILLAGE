import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../services/cart';
import { Bottle } from '../shared/bottle';
import { Eur } from '../shared/eur';
import { FREE_SHIPPING, PERFUMES, SHIPPING_FEE, themeVars } from '../data/perfumes';
import { Checkout } from '../services/checkout';
import { PayBadges } from '../shared/pay-badges';

@Component({
  selector: 'app-cart-drawer',
  imports: [RouterLink, Bottle, Eur, PayBadges],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.scss',
})
export class CartDrawer {
  protected readonly cart = inject(Cart);
  protected readonly checkout = inject(Checkout);
  protected readonly accepted = signal(false);
  protected readonly themeVars = themeVars;
  protected readonly threshold = FREE_SHIPPING;

  protected readonly remaining = computed(() => Math.max(0, FREE_SHIPPING - this.cart.total()));
  protected readonly progress = computed(() => Math.min(100, (this.cart.total() / FREE_SHIPPING) * 100));

  /** Deux parfums qui ne sont pas encore dans le panier. */
  protected readonly suggestions = computed(() => {
    const inCart = new Set(this.cart.lines().map((l) => l.perfume.slug));
    return PERFUMES.filter((p) => !inCart.has(p.slug)).slice(0, 2);
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.cart.close();
  }

  protected readonly shipping = computed(() => (this.cart.total() >= FREE_SHIPPING ? 0 : SHIPPING_FEE));
  protected readonly grand = computed(() => this.cart.total() + this.shipping());

  protected onCgv(event: Event): void {
    this.accepted.set((event.target as HTMLInputElement).checked);
  }

  protected pay(): void {
    this.checkout.pay();
  }

  protected close(): void {
    this.cart.close();
  }
}
