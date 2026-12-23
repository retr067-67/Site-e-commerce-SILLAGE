import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Étoiles de notation (supporte les demi-étoiles par remplissage partiel). */
@Component({
  selector: 'app-stars',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span class="stars" [style.--p]="percent()" aria-hidden="true">★★★★★</span>
    @if (label()) {
      <span class="label">{{ label() }}</span>
    }`,
  styles: `
    :host { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.85rem; }
    .stars {
      letter-spacing: 0.12em;
      line-height: 1;
      background: linear-gradient(90deg, var(--star, #e6b457) var(--p), color-mix(in srgb, currentColor 22%, transparent) var(--p));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .label { opacity: 0.8; font-variant-numeric: tabular-nums; }
  `,
})
export class Stars {
  readonly value = input.required<number>();
  readonly label = input<string>('');
  protected readonly percent = computed(() => `${Math.min(Math.max(this.value() / 5, 0), 1) * 100}%`);
}
