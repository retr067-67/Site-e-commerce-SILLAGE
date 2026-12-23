import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Perfume, SHOW_REVIEWS, notesLine, themeVars } from '../data/perfumes';
import { Cart } from '../services/cart';
import { Favorites } from '../services/favorites';
import { Bottle } from './bottle';
import { Eur, Nb } from './eur';
import { Stars } from './stars';

@Component({
  selector: 'app-perfume-card',
  imports: [RouterLink, Bottle, Eur, Nb, Stars],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './perfume-card.html',
  styleUrl: './perfume-card.scss',
  host: { '[class.feature]': 'feature()', '[style]': 'vars()' },
})
export class PerfumeCard {
  private readonly cart = inject(Cart);
  protected readonly favorites = inject(Favorites);
  protected readonly showReviews = SHOW_REVIEWS;

  readonly perfume = input.required<Perfume>();
  readonly feature = input(false);

  protected readonly vars = computed(() => themeVars(this.perfume()));
  protected readonly notes = computed(() => notesLine(this.perfume()));
  protected readonly added = signal(false);

  protected add(): void {
    const p = this.perfume();
    this.cart.add(p.slug, p.sizes[0].ml);
    this.added.set(true);
    setTimeout(() => this.added.set(false), 1500);
  }
}
