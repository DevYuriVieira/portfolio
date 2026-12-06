import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { I18nService, SupportedLang } from '@core';
import { SpotlightDirective, TiltDirective } from '@shared';
import { Container, Heading, Section, Text } from '@ui';
import { getAboutData } from './about.data';

export function formatBrazilLocalTime(date: Date, lang: SupportedLang): string {
  try {
    if (lang === 'en') {
      const time = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Sao_Paulo',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      }).format(date);
      return `${time} (UTC-3)`;
    }
    if (lang === 'es') {
      const time = new Intl.DateTimeFormat('es-ES', {
        timeZone: 'America/Sao_Paulo',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(date);
      return `${time} (UTC-3)`;
    }
    const time = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
    return `${time} BRT (UTC-3)`;
  } catch {
    return 'UTC-3';
  }
}

@Component({
  selector: 'app-about',
  imports: [Section, Container, Heading, Text, SpotlightDirective, TiltDirective],
  templateUrl: './about.html',
  styleUrl: './about.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSection implements AfterViewInit, OnDestroy {
  private readonly i18n = inject(I18nService);
  private readonly elementRef = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;
  private clockIntervalId: ReturnType<typeof setInterval> | null = null;

  private readonly now = signal<Date>(new Date());

  readonly data = computed(() => getAboutData(this.i18n.currentLang()));
  readonly profile = computed(() => this.data().profile);
  readonly blocks = computed(() => this.data().blocks);
  readonly principles = computed(() => this.data().principles);
  readonly localTimeDisplay = computed(() =>
    formatBrazilLocalTime(this.now(), this.i18n.currentLang()),
  );

  constructor() {
    effect(() => {
      this.i18n.currentLang();
      if (isPlatformBrowser(this.platformId)) {
        queueMicrotask(() => this.observeCards());
      }
    });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.clockIntervalId = setInterval(() => {
      this.now.set(new Date());
    }, 30_000);

    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              this.observer?.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -20px 0px',
        },
      );

      this.observeCards();
    } else {
      const cards = this.elementRef.nativeElement.querySelectorAll('.about__principle-card');
      cards.forEach((card: Element) => card.classList.add('is-visible'));
    }
  }

  private observeCards(): void {
    const cards = this.elementRef.nativeElement.querySelectorAll('.about__principle-card');
    cards.forEach((card: Element, index: number) => {
      (card as HTMLElement).style.setProperty('--delay-index', index.toString());
      if (this.observer) {
        this.observer.observe(card);
      } else {
        card.classList.add('is-visible');
      }
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.clockIntervalId !== null) {
      clearInterval(this.clockIntervalId);
      this.clockIntervalId = null;
    }
  }
}
