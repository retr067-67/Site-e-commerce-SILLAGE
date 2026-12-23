import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LEGAL } from '../../data/legal';

interface Segment { text: string; placeholder: boolean }

/** Découpe un texte pour surligner les [champs à compléter]. */
function split(text: string): Segment[] {
  return text.split(/(\[[^\]]+\])/).filter(Boolean).map((t) => ({ text: t, placeholder: /^\[.+\]$/.test(t) }));
}

@Component({
  selector: 'app-legal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './legal.html',
  styleUrl: './legal.scss',
})
export class LegalPage {
  /** Fourni par la route (data: { page: 'cgv' }). */
  readonly page = input.required<string>();

  protected readonly doc = computed(() => {
    const d = LEGAL[this.page()];
    return d && { ...d, intro: d.intro ? split(d.intro) : null, sections: d.sections.map((s) => ({ h: s.h, p: s.p.map(split) })) };
  });
}
