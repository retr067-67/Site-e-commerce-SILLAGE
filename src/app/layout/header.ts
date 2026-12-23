import { ChangeDetectionStrategy, Component, HostListener, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../services/cart';
import { SHOW_REVIEWS } from '../data/perfumes';
import { Favorites } from '../services/favorites';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly cart = inject(Cart);
  protected readonly favorites = inject(Favorites);

  protected readonly showReviews = SHOW_REVIEWS;
  protected readonly solid = signal(false);
  /** Thème de la section qui passe sous l'en-tête : le texte s'adapte pour rester lisible. */
  protected readonly onLight = signal(false);

  private ticking = false;

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onScroll(): void {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      this.solid.set(window.scrollY > 40);
      this.detectTheme();
    });
  }

  private detectTheme(): void {
    const y = 44;
    const stack = document.elementsFromPoint(window.innerWidth / 2, y);
    for (const el of stack) {
      if (el.closest('app-header') || el.closest('app-cart-drawer')) continue;
      const zone = el.closest('[data-header]');
      if (zone) {
        this.onLight.set(zone.getAttribute('data-header') === 'light');
        return;
      }
    }
    this.onLight.set(false);
  }
}
