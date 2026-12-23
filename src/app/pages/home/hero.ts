import { ChangeDetectionStrategy, Component, HostListener, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERFUMES, Perfume, SHOW_REVIEWS, notesLine, themeVars } from '../../data/perfumes';
import { Cart } from '../../services/cart';
import { Atmosphere } from '../../shared/atmosphere';
import { Bottle } from '../../shared/bottle';
import { Eur, Nb } from '../../shared/eur';
import { Parallax } from '../../shared/parallax';
import { Stars } from '../../shared/stars';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Parallax, Atmosphere, Bottle, Eur, Nb, Stars],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly cart = inject(Cart);

  protected readonly worlds = PERFUMES.map((perfume) => ({
    perfume,
    vars: themeVars(perfume),
    notes: notesLine(perfume),
  }));
  protected readonly total = PERFUMES.length;
  protected readonly showReviews = SHOW_REVIEWS;
  protected readonly index = signal(0);
  protected readonly justAdded = signal(false);

  /** Défilement automatique : s'arrête dès que la personne prend la main. */
  private readonly stopped = signal(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  protected readonly autoplay = computed(() => !this.stopped());
  private readonly DELAY = 8000;

  constructor() {
    effect((onCleanup) => {
      const i = this.index();
      if (this.stopped()) return;
      const t = setTimeout(() => this.index.set((i + 1) % this.total), this.DELAY);
      onCleanup(() => clearTimeout(t));
    });
  }

  protected go(i: number): void {
    this.stopped.set(true);
    this.index.set((i + this.total) % this.total);
  }

  protected add(p: Perfume): void {
    this.cart.add(p.slug, p.sizes[0].ml);
    this.justAdded.set(true);
    setTimeout(() => this.justAdded.set(false), 1600);
  }

  @HostListener('window:keydown', ['$event'])
  onKey(e: KeyboardEvent): void {
    if (window.scrollY > window.innerHeight * 0.5 || this.cart.isOpen()) return;
    if (e.key === 'ArrowRight') this.go(this.index() + 1);
    if (e.key === 'ArrowLeft') this.go(this.index() - 1);
  }
}
