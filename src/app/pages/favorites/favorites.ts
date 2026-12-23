import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERFUMES } from '../../data/perfumes';
import { Favorites } from '../../services/favorites';
import { PerfumeCard } from '../../shared/perfume-card';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink, PerfumeCard],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page" data-header="light">
      <h1>Mes favoris</h1>
      @if (items().length > 0) {
        <p class="lead">Retrouvez ici les parfums que vous avez gardés de côté. Ils restent sur cet appareil.</p>
        <div class="grid">
          @for (p of items(); track p.slug) {
            <app-perfume-card [perfume]="p" />
          }
        </div>
      } @else {
        <div class="empty">
          <p>Rien ici pour l'instant.</p>
          <p class="soft">Touchez le cœur sur un parfum pour le retrouver plus tard.</p>
          <a routerLink="/" fragment="collection">Découvrir la collection</a>
        </div>
      }
    </section>
  `,
  styles: `
    .page { min-height: 100svh; padding: 9.5rem clamp(1.25rem, 6vw, 6rem) 6rem; }
    h1 { font-family: var(--font-display); font-weight: 400; font-size: clamp(3rem, 7vw, 6rem); line-height: 0.95; }
    .lead { margin-top: 1rem; max-width: 30rem; color: var(--ink-soft); line-height: 1.6; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3rem 2rem; margin-top: 3rem; }
    .empty { margin-top: 3rem; display: grid; gap: 0.7rem; justify-items: start; p:first-child { font-family: var(--font-display); font-size: 2rem; } .soft { color: var(--ink-soft); } a { margin-top: 0.8rem; padding: 0.9rem 1.5rem; border-radius: 99px; background: var(--ink); color: #fff; } }
    @media (max-width: 980px) { .grid { grid-template-columns: repeat(2, 1fr); } }
    @media (max-width: 600px) { .grid { grid-template-columns: 1fr; } }
  `,
})
export class FavoritesPage {
  private readonly favorites = inject(Favorites);
  protected readonly items = computed(() => PERFUMES.filter((p) => this.favorites.list().includes(p.slug)));
}
