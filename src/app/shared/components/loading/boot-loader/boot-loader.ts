import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { I18nService, SupportedLang } from '@core';

interface BootLabels {
  readonly role: string;
  readonly phases: readonly [string, string, string];
  readonly skipHint: string;
  readonly ariaLabel: string;
}

const BOOT_LABELS: Record<SupportedLang, BootLabels> = {
  'pt-BR': {
    role: 'Engenheiro de Software',
    phases: ['Carregando portfólio', 'Preparando projetos', 'Pronto'],
    skipHint: 'Pular',
    ariaLabel: 'Carregando portfólio de Yuri Vieira',
  },
  en: {
    role: 'Software Engineer',
    phases: ['Loading portfolio', 'Preparing projects', 'Ready'],
    skipHint: 'Skip',
    ariaLabel: 'Loading Yuri Vieira portfolio',
  },
  es: {
    role: 'Ingeniero de Software',
    phases: ['Cargando portafolio', 'Preparando proyectos', 'Listo'],
    skipHint: 'Omitir',
    ariaLabel: 'Cargando portafolio de Yuri Vieira',
  },
};

const BOOT_SESSION_KEY = 'portfolio:boot-shown';
const BOOT_DURATION_MS = 380;
const HOLD_AT_COMPLETE_MS = 60;
const EXIT_DURATION_MS = 220;

@Component({
  selector: 'app-boot-loader',
  standalone: true,
  templateUrl: './boot-loader.html',
  styleUrl: './boot-loader.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BootLoader implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly i18n = inject(I18nService);

  readonly visible = signal<boolean>(false);
  readonly exiting = signal<boolean>(false);
  readonly progress = signal<number>(0);

  private rafId: number | null = null;
  private holdTimerId: ReturnType<typeof setTimeout> | null = null;
  private exitTimerId: ReturnType<typeof setTimeout> | null = null;
  private startTime = 0;

  readonly labels = computed<BootLabels>(
    () => BOOT_LABELS[this.i18n.currentLang()] ?? BOOT_LABELS['pt-BR'],
  );

  readonly progressFormatted = computed<string>(() =>
    String(Math.min(100, Math.max(0, Math.round(this.progress())))).padStart(2, '0'),
  );

  readonly activePhase = computed<string>(() => {
    const pct = this.progress();
    const phases = this.labels().phases;
    if (pct >= 96) return phases[2];
    if (pct >= 45) return phases[1];
    return phases[0];
  });

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.shouldSkipBoot()) {
      this.markSessionBooted();
      return;
    }

    this.markSessionBooted();
    this.visible.set(true);
    this.startProgressAnimation();
  }

  ngOnDestroy(): void {
    this.clearTimers();
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.visible() && !this.exiting()) {
      this.dismiss();
    }
  }

  dismiss(): void {
    if (!this.visible() || this.exiting()) return;
    this.clearTimers();
    this.progress.set(100);
    this.exiting.set(true);

    this.exitTimerId = setTimeout(() => {
      this.visible.set(false);
      this.exiting.set(false);
    }, EXIT_DURATION_MS);
  }

  private shouldSkipBoot(): boolean {
    try {
      if (typeof navigator !== 'undefined' && navigator.webdriver === true) {
        return true;
      }
      if (
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        return true;
      }
      if (
        typeof document !== 'undefined' &&
        (document.documentElement.classList.contains('a11y-pause-animations') ||
          document.documentElement.classList.contains('a11y-reduced-motion'))
      ) {
        return true;
      }
      if (typeof sessionStorage !== 'undefined' && sessionStorage.getItem(BOOT_SESSION_KEY) === '1') {
        return true;
      }
    } catch {
      return false;
    }
    return false;
  }

  private markSessionBooted(): void {
    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(BOOT_SESSION_KEY, '1');
      }
    } catch {}
  }

  private startProgressAnimation(): void {
    this.startTime = performance.now();

    const tick = (now: number): void => {
      const elapsed = now - this.startTime;
      const ratio = Math.min(1, elapsed / BOOT_DURATION_MS);
      const eased = 1 - Math.pow(1 - ratio, 3);
      this.progress.set(eased * 100);

      if (ratio < 1) {
        this.rafId = requestAnimationFrame(tick);
      } else {
        this.rafId = null;
        this.holdTimerId = setTimeout(() => this.dismiss(), HOLD_AT_COMPLETE_MS);
      }
    };

    this.rafId = requestAnimationFrame(tick);
  }

  private clearTimers(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.holdTimerId !== null) {
      clearTimeout(this.holdTimerId);
      this.holdTimerId = null;
    }
    if (this.exitTimerId !== null) {
      clearTimeout(this.exitTimerId);
      this.exitTimerId = null;
    }
  }
}
