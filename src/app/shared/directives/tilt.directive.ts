import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Directive({
  selector: '[appTilt]',
  host: {
    '[class.has-tilt]': 'true',
  },
})
export class TiltDirective implements OnInit, OnDestroy {
  @Input() tiltMax = 3.5;

  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private boundMove: ((e: MouseEvent) => void) | null = null;
  private boundLeave: (() => void) | null = null;
  private rafId: number | null = null;
  private latestEvent: MouseEvent | null = null;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.shouldDisableTilt()) return;

    const host = this.el.nativeElement as HTMLElement;

    this.boundMove = (e: MouseEvent) => {
      if (this.shouldDisableTilt()) return;
      this.latestEvent = e;
      if (this.rafId !== null) return;
      this.rafId = window.requestAnimationFrame(() => {
        this.rafId = null;
        if (!this.latestEvent) return;
        const rect = host.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;

        const px = (this.latestEvent.clientX - rect.left) / rect.width;
        const py = (this.latestEvent.clientY - rect.top) / rect.height;
        const clampedX = Math.max(0, Math.min(1, px));
        const clampedY = Math.max(0, Math.min(1, py));

        const rotateY = (clampedX - 0.5) * this.tiltMax * 2;
        const rotateX = (0.5 - clampedY) * this.tiltMax * 2;

        host.setAttribute('data-tilt-active', 'true');
        host.style.setProperty('--glare-x', `${(clampedX * 100).toFixed(1)}%`);
        host.style.setProperty('--glare-y', `${(clampedY * 100).toFixed(1)}%`);
        host.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(0)`;
      });
    };

    this.boundLeave = () => {
      if (this.rafId !== null) {
        window.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.latestEvent = null;
      host.removeAttribute('data-tilt-active');
      host.style.removeProperty('--glare-x');
      host.style.removeProperty('--glare-y');
      host.style.transform = '';
    };

    host.addEventListener('mousemove', this.boundMove, { passive: true });
    host.addEventListener('mouseleave', this.boundLeave);
  }

  ngOnDestroy(): void {
    const host = this.el.nativeElement as HTMLElement;
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.boundMove) host.removeEventListener('mousemove', this.boundMove);
    if (this.boundLeave) host.removeEventListener('mouseleave', this.boundLeave);
    this.boundMove = null;
    this.boundLeave = null;
    this.latestEvent = null;
  }

  private shouldDisableTilt(): boolean {
    if (typeof window === 'undefined' || typeof document === 'undefined') return true;
    const reduced =
      typeof window.matchMedia === 'function' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        window.matchMedia('(hover: none)').matches);
    return reduced || document.documentElement.classList.contains('a11y-pause-animations');
  }
}
