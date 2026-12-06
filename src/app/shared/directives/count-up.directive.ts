import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  SimpleChanges,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface ParsedCount {
  readonly value: number;
  readonly separator: string;
  readonly prefix: string;
  readonly suffix: string;
}

@Directive({
  selector: '[appCountUp]',
})
export class CountUpDirective implements OnInit, OnChanges, OnDestroy {
  @Input({ required: true }) appCountUp = '';

  private readonly el = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;
  private rafId: number | null = null;
  private hasAnimated = false;

  ngOnInit(): void {
    this.renderFinalValue();

    if (!isPlatformBrowser(this.platformId) || this.isMotionPaused()) {
      return;
    }

    if (typeof IntersectionObserver === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.hasAnimated = true;
            this.observer?.disconnect();
            this.animateFromZero();
          }
        });
      },
      { threshold: 0.2 },
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('appCountUp' in changes) {
      this.renderFinalValue();
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = null;
    if (this.rafId !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  private renderFinalValue(): void {
    (this.el.nativeElement as HTMLElement).textContent = this.appCountUp;
  }

  private parseTarget(raw: string): ParsedCount | null {
    const match = raw.match(/^([^0-9]*)([0-9][0-9.,]*)(.*)$/);
    if (!match) return null;

    const prefix = match[1] ?? '';
    const numToken = match[2];
    const suffix = match[3] ?? '';
    const separator = numToken.includes('.') ? '.' : numToken.includes(',') ? ',' : '';
    const numeric = Number.parseInt(numToken.replace(/[.,]/g, ''), 10);

    if (!Number.isFinite(numeric) || numeric <= 0) {
      return null;
    }

    return { value: numeric, separator, prefix, suffix };
  }

  private formatNumber(value: number, separator: string): string {
    const raw = Math.round(value).toString();
    if (!separator) return raw;
    return raw.replace(/\B(?=(\d{3})+(?!\d))/g, separator);
  }

  private animateFromZero(): void {
    const parsed = this.parseTarget(this.appCountUp);
    if (!parsed) {
      this.renderFinalValue();
      return;
    }

    const durationMs = 820;
    const start = performance.now();
    const target = this.el.nativeElement as HTMLElement;

    const step = (now: number) => {
      if (this.isMotionPaused()) {
        this.renderFinalValue();
        return;
      }

      const elapsed = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = parsed.value * eased;

      if (elapsed < 1) {
        target.textContent = `${parsed.prefix}${this.formatNumber(current, parsed.separator)}${parsed.suffix}`;
        this.rafId = window.requestAnimationFrame(step);
      } else {
        this.rafId = null;
        this.renderFinalValue();
      }
    };

    this.rafId = window.requestAnimationFrame(step);
  }

  private isMotionPaused(): boolean {
    if (typeof window === 'undefined' || typeof document === 'undefined') return true;
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return reduced || document.documentElement.classList.contains('a11y-pause-animations');
  }
}
