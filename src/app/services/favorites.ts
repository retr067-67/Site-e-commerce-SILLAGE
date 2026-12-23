import { Injectable, computed, effect, signal } from '@angular/core';

const KEY = 'sillage-favorites';

@Injectable({ providedIn: 'root' })
export class Favorites {
  private readonly slugs = signal<string[]>(this.load());

  readonly list = this.slugs.asReadonly();
  readonly count = computed(() => this.slugs().length);

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.slugs()));
      } catch {
        /* stockage indisponible */
      }
    });
  }

  has(slug: string): boolean {
    return this.slugs().includes(slug);
  }

  toggle(slug: string): void {
    this.slugs.update((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug]));
  }

  private load(): string[] {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]');
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }
}
