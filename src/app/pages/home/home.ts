import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PERFUMES, SHOW_REVIEWS } from '../../data/perfumes';
import { PerfumeCard } from '../../shared/perfume-card';
import { Nb } from '../../shared/eur';
import { Stars } from '../../shared/stars';
import { Hero } from './hero';

@Component({
  selector: 'app-home',
  imports: [Hero, PerfumeCard, Stars, Nb],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly perfumes = PERFUMES;
  protected readonly showReviews = SHOW_REVIEWS;

  /** Les mots du bandeau : les notes de tête et de cœur de toute la collection. */
  protected readonly words = PERFUMES.flatMap((p) => [...p.notes.top, ...p.notes.heart]);

  protected readonly totalReviews = PERFUMES.reduce((n, p) => n + p.reviewCount, 0);
  protected readonly average = (
    PERFUMES.reduce((n, p) => n + p.rating * p.reviewCount, 0) / this.totalReviews
  ).toFixed(1);

  /** Un avis mis en avant par parfum. */
  protected readonly quotes = PERFUMES.slice(0, 3).map((p) => ({
    perfume: p.name,
    review: p.reviews[0],
  }));
}
