import { ChangeDetectionStrategy, Component, ElementRef, afterNextRender, computed, effect, inject, input, signal, viewChild, DestroyRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PERFUMES, SHOW_REVIEWS, findPerfume, themeVars } from '../../data/perfumes';
import { Cart } from '../../services/cart';
import { Favorites } from '../../services/favorites';
import { Atmosphere } from '../../shared/atmosphere';
import { Bottle } from '../../shared/bottle';
import { Eur, Nb } from '../../shared/eur';
import { Parallax } from '../../shared/parallax';
import { PayBadges } from '../../shared/pay-badges';
import { Stars } from '../../shared/stars';

@Component({
  selector: 'app-product',
  imports: [RouterLink, Parallax, Atmosphere, Bottle, Eur, Nb, PayBadges, Stars],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product.html',
  styleUrl: './product.scss',
})
export class Product {
  private readonly cart = inject(Cart);
  protected readonly favorites = inject(Favorites);
  protected readonly showReviews = SHOW_REVIEWS;
  private readonly destroyRef = inject(DestroyRef);

  /** Le paramètre d'URL :slug est injecté automatiquement (withComponentInputBinding). */
  readonly slug = input.required<string>();

  protected readonly perfume = computed(() => findPerfume(this.slug()));
  protected readonly vars = computed(() => {
    const p = this.perfume();
    return p ? themeVars(p) : '';
  });

  protected readonly selectedMl = signal(0);
  protected readonly size = computed(() => {
    const p = this.perfume();
    return p?.sizes.find((s) => s.ml === this.selectedMl()) ?? p?.sizes[0];
  });
  protected readonly qty = signal(1);
  protected readonly justAdded = signal(false);

  protected readonly others = computed(() => PERFUMES.filter((p) => p.slug !== this.slug()).slice(0, 3));
  protected readonly themeVars = themeVars;

  /** La barre d'achat collante apparaît quand le bouton principal sort de l'écran. */
  private readonly buyBox = viewChild<ElementRef<HTMLElement>>('buyBox');
  protected readonly stickyVisible = signal(false);
  protected readonly nearFooter = signal(false);

  constructor() {
    let io: IntersectionObserver | undefined;
    const observe = () => {
      const el = this.buyBox()?.nativeElement;
      if (io && el) {
        io.disconnect();
        io.observe(el);
      }
    };

    afterNextRender(() => {
      io = new IntersectionObserver(([entry]) => {
        this.stickyVisible.set(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      });
      observe();

      // La barre d'achat se range quand on arrive sur le pied de page.
      const footer = document.querySelector('app-footer');
      const ioFooter = new IntersectionObserver(([entry]) => this.nearFooter.set(entry.isIntersecting));
      if (footer) ioFooter.observe(footer);

      this.destroyRef.onDestroy(() => {
        io?.disconnect();
        ioFooter.disconnect();
      });
    });

    effect(() => {
      this.buyBox();
      observe();
    });

    // Quand on passe d'un parfum à un autre, on repart de zéro.
    effect(() => {
      this.slug();
      this.selectedMl.set(0);
      this.qty.set(1);
      window.scrollTo({ top: 0 });
    });
  }

  protected add(): void {
    const p = this.perfume();
    const s = this.size();
    if (!p || !s) return;
    this.cart.add(p.slug, s.ml, this.qty());
    this.justAdded.set(true);
    setTimeout(() => this.justAdded.set(false), 1600);
  }
}
