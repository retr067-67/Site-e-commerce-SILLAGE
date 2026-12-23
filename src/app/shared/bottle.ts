import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Perfume } from '../data/perfumes';

/** Flacon dessiné en CSS : aucune image nécessaire pour la première version. */
@Component({
  selector: 'app-bottle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bottle.html',
  styleUrl: './bottle.scss',
  host: {
    '[class]': 'perfume().bottle.shape',
    '[style]': 'vars()',
    role: 'img',
    '[attr.aria-label]': 'perfume().name',
  },
})
export class Bottle {
  readonly perfume = input.required<Perfume>();

  protected readonly vars = computed(() => {
    const b = this.perfume().bottle;
    return (
      `--g0:${b.glass[0]};--g1:${b.glass[1]};--c0:${b.cap[0]};--c1:${b.cap[1]};` +
      `--lbg:${b.labelBg};--link:${b.labelInk}`
    );
  });
}
