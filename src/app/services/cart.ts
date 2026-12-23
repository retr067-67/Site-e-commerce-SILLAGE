import { Injectable, computed, effect, signal } from '@angular/core';
import { Perfume, findPerfume } from '../data/perfumes';

interface StoredLine {
  slug: string;
  ml: number;
  qty: number;
}

export interface CartLine {
  perfume: Perfume;
  ml: number;
  qty: number;
  unit: number;
  total: number;
}

const KEY = 'sillage-cart';

@Injectable({ providedIn: 'root' })
export class Cart {
  private readonly stored = signal<StoredLine[]>(this.load());

  readonly isOpen = signal(false);

  readonly lines = computed<CartLine[]>(() =>
    this.stored().flatMap((l) => {
      const perfume = findPerfume(l.slug);
      const size = perfume?.sizes.find((s) => s.ml === l.ml);
      if (!perfume || !size) return [];
      return [{ perfume, ml: l.ml, qty: l.qty, unit: size.price, total: size.price * l.qty }];
    }),
  );

  readonly count = computed(() => this.lines().reduce((n, l) => n + l.qty, 0));
  readonly total = computed(() => this.lines().reduce((n, l) => n + l.total, 0));

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.stored()));
      } catch {
        /* stockage indisponible : le panier reste en mémoire */
      }
    });
  }

  add(slug: string, ml: number, qty = 1, openDrawer = true): void {
    this.stored.update((lines) => {
      const found = lines.find((l) => l.slug === slug && l.ml === ml);
      if (found) {
        return lines.map((l) => (l === found ? { ...l, qty: l.qty + qty } : l));
      }
      return [...lines, { slug, ml, qty }];
    });
    if (openDrawer) this.isOpen.set(true);
  }

  setQty(slug: string, ml: number, qty: number): void {
    if (qty <= 0) {
      this.remove(slug, ml);
      return;
    }
    this.stored.update((lines) =>
      lines.map((l) => (l.slug === slug && l.ml === ml ? { ...l, qty } : l)),
    );
  }

  remove(slug: string, ml: number): void {
    this.stored.update((lines) => lines.filter((l) => !(l.slug === slug && l.ml === ml)));
  }

  clear(): void {
    this.stored.set([]);
  }

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }

  private load(): StoredLine[] {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
