import { AfterViewInit, Directive, ElementRef, NgZone, OnDestroy, inject } from '@angular/core';

/**
 * Pose trois variables CSS sur l'élément :
 *  --mx / --my : position de la souris (-1 à 1), lissée
 *  --sy        : progression du scroll sur l'élément (0 à 1)
 * Chaque calque les multiplie par sa propre "profondeur" pour créer l'effet de relief.
 */
@Directive({ selector: '[appParallax]' })
export class Parallax implements AfterViewInit, OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly zone = inject(NgZone);

  private tx = 0;
  private ty = 0;
  private cx = 0;
  private cy = 0;
  private raf = 0;

  ngAfterViewInit(): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('pointermove', this.onMove, { passive: true });
      this.raf = requestAnimationFrame(this.tick);
    });
  }

  ngOnDestroy(): void {
    window.removeEventListener('pointermove', this.onMove);
    cancelAnimationFrame(this.raf);
  }

  private onMove = (e: PointerEvent): void => {
    this.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    this.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };

  private tick = (): void => {
    const node = this.el.nativeElement;
    const rect = node.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < window.innerHeight) {
      this.cx += (this.tx - this.cx) * 0.07;
      this.cy += (this.ty - this.cy) * 0.07;
      const sy = Math.min(Math.max(-rect.top / rect.height, 0), 1);
      node.style.setProperty('--mx', this.cx.toFixed(4));
      node.style.setProperty('--my', this.cy.toFixed(4));
      node.style.setProperty('--sy', sy.toFixed(4));
    }
    this.raf = requestAnimationFrame(this.tick);
  };
}
