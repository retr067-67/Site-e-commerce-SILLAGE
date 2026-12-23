import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Perfume } from '../data/perfumes';

interface Particle {
  kind: string;
  style: string;
}

/** Générateur pseudo-aléatoire déterministe : la même composition à chaque chargement. */
function seeded(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** Calque d'éléments flottants (feuilles, pétales, poussière dorée) avec une profondeur par élément. */
@Component({
  selector: 'app-atmosphere',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './atmosphere.html',
  styleUrl: './atmosphere.scss',
})
export class Atmosphere {
  readonly perfume = input.required<Perfume>();
  /** back : derrière le flacon · front : devant le flacon, grands et flous */
  readonly layer = input<'back' | 'front'>('back');

  protected readonly particles = computed<Particle[]>(() => {
    const p = this.perfume();
    const front = this.layer() === 'front';
    const rnd = seeded(p.slug + this.layer());
    const colors = p.theme.particleColors;
    const kind = p.theme.particle;
    const count = front ? 6 : 14;
    const list: Particle[] = [];

    for (let i = 0; i < count; i++) {
      // Devant : on reste sur les bords pour ne pas cacher le flacon ni le texte.
      const x = front
        ? (i % 2 === 0 ? -8 + rnd() * 20 : 84 + rnd() * 20)
        : 4 + rnd() * 92;
      const y = front ? 4 + rnd() * 92 : 2 + rnd() * 92;
      const base = kind === 'orb' ? (front ? 90 : 8) : front ? 150 : 22;
      const size = base * (0.6 + rnd() * 0.9) + (kind === 'orb' ? 0 : rnd() * (front ? 90 : 26));
      const depth = front ? 1.3 + rnd() * 1.1 : 0.2 + rnd() * 0.6;
      const blur = front ? 5 + rnd() * 6 : rnd() * 1.6;
      const opacity = front ? 0.55 + rnd() * 0.3 : 0.35 + rnd() * 0.4;
      const rot = Math.round(rnd() * 360);
      const dur = 7 + rnd() * 8;
      const del = -rnd() * 10;
      const color = colors[Math.floor(rnd() * colors.length)];
      list.push({
        kind,
        style:
          `--x:${x.toFixed(1)}%;--y:${y.toFixed(1)}%;--s:${size.toFixed(0)}px;--d:${depth.toFixed(2)};` +
          `--r:${rot}deg;--b:${blur.toFixed(1)}px;--o:${opacity.toFixed(2)};` +
          `--dur:${dur.toFixed(1)}s;--del:${del.toFixed(1)}s;--c:${color}`,
      });
    }

    if (!front) {
      for (let i = 0; i < 12; i++) {
        const size = 2 + rnd() * 4;
        list.push({
          kind: 'spark',
          style:
            `--x:${(rnd() * 100).toFixed(1)}%;--y:${(rnd() * 96).toFixed(1)}%;--s:${size.toFixed(1)}px;` +
            `--d:${(0.4 + rnd() * 0.9).toFixed(2)};--r:0deg;--b:0px;--o:${(0.5 + rnd() * 0.5).toFixed(2)};` +
            `--dur:${(3 + rnd() * 5).toFixed(1)}s;--del:${(-rnd() * 6).toFixed(1)}s;--c:${p.theme.accent}`,
        });
      }
    }
    return list;
  });
}
