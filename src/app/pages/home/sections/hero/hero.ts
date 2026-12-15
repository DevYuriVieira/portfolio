import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { I18nService, TelemetryService } from '@core';
import { CountUpDirective } from '@shared';
import { Button, Container, Heading, ScrollIndicator, Section, Text } from '@ui';
import { HeroParticlesVisual } from './hero-particles-visual';
import { getHeroData } from './hero.data';
import { CvTrack, HeroCvOption } from './hero.model';

@Component({
  selector: 'app-hero',
  imports: [Section, Container, Heading, Text, Button, ScrollIndicator, HeroParticlesVisual, CountUpDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection implements OnInit, OnDestroy {
  private readonly i18n = inject(I18nService);
  private readonly telemetry = inject(TelemetryService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly elementRef: ElementRef<HTMLElement> = inject(ElementRef);

  readonly data = computed(() => getHeroData(this.i18n.currentLang()));
  readonly isDesktop = signal<boolean>(false);
  readonly selectedCvTrack = signal<CvTrack>('fullstack');
  readonly cvMenuOpen = signal<boolean>(false);
  readonly cvDownloaded = signal<boolean>(false);

  private cvResetTimerId: ReturnType<typeof setTimeout> | null = null;

  readonly activeCv = computed<HeroCvOption>(() => {
    const options = this.data().cvOptions;
    const track = this.selectedCvTrack();
    return options.find((opt) => opt.id === track) ?? options[0];
  });

  selectCvTrack(track: CvTrack): void {
    this.selectedCvTrack.set(track);
    this.cvMenuOpen.set(false);
    if (isPlatformBrowser(this.platformId)) {
      window.dispatchEvent(new CustomEvent('portfolio:cv-track', { detail: track }));
    }
  }

  selectCvTrackAndDownload(track: CvTrack): void {
    this.selectCvTrack(track);
    this.onCvDownload();
  }

  onCvMenuKeydown(event: KeyboardEvent): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const menuItems = Array.from(
      this.elementRef.nativeElement.querySelectorAll<HTMLElement>('.hero__cv-menu-item')
    );
    if (menuItems.length === 0) return;

    const currentIndex = menuItems.findIndex((el) => el === document.activeElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      menuItems[(currentIndex + 1 + menuItems.length) % menuItems.length]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      menuItems[(currentIndex - 1 + menuItems.length) % menuItems.length]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      menuItems[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      menuItems[menuItems.length - 1]?.focus();
    }
  }

  toggleCvMenu(): void {
    this.cvMenuOpen.update((v) => !v);
  }

  closeCvMenu(): void {
    this.cvMenuOpen.set(false);
  }

  onCvDownload(): void {
    this.telemetry.trackCvDownload(this.selectedCvTrack(), this.i18n.currentLang());
    if (this.cvResetTimerId !== null) clearTimeout(this.cvResetTimerId);
    this.cvDownloaded.set(true);
    this.cvResetTimerId = setTimeout(() => {
      this.cvDownloaded.set(false);
    }, 1200);
  }

  ngOnDestroy(): void {
    if (this.cvResetTimerId !== null) clearTimeout(this.cvResetTimerId);
  }

  onSecondaryCtaClick(): void {
    if (this.data().secondaryCtaType === 'linkedin') {
      this.telemetry.trackLinkedInClick('hero', this.i18n.currentLang());
      return;
    }
    this.telemetry.trackWhatsAppClick('hero', this.i18n.currentLang());
  }

  onWhatsAppClick(): void {
    this.telemetry.trackWhatsAppClick('hero', this.i18n.currentLang());
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.cvMenuOpen()) return;
    const target = event.target as Node | null;
    const splitEl = this.elementRef.nativeElement.querySelector('.hero__cv-split');
    if (splitEl && target && !splitEl.contains(target)) {
      this.cvMenuOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey(): void {
    if (this.cvMenuOpen()) {
      this.cvMenuOpen.set(false);
    }
  }

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (window.innerWidth < 768) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const scheduleVisual = () => {
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(() => this.isDesktop.set(true), { timeout: 2000 });
      } else {
        setTimeout(() => this.isDesktop.set(true), 200);
      }
    };

    if (document.readyState === 'complete') {
      setTimeout(scheduleVisual, 250);
    } else {
      window.addEventListener('load', () => setTimeout(scheduleVisual, 250), { once: true });
    }
  }

  scrollToProjects(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.dispatchEvent(new CustomEvent('portfolio:hydrate-sections'));
    }
    const scrollNow = () => {
      const el = document.getElementById('projects');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };
    scrollNow();
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(scrollNow, 120);
    }
  }
}
