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
import { I18nService } from '@core';
import { SpotlightDirective } from '@shared';
import { Container, Heading, Section, Text } from '@ui';
import { getExperienceData } from './experience.data';

export type TimelineTrackFilter = 'highlights' | 'career' | 'academic' | 'all';

interface TrackFilterTab {
  readonly id: TimelineTrackFilter;
  readonly label: string;
  readonly count: number;
}

@Component({
  selector: 'app-experience',
  imports: [Section, Container, Heading, Text, SpotlightDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection implements AfterViewInit, OnDestroy {
  private readonly i18n = inject(I18nService);
  private readonly elementRef = inject(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);
  private observer: IntersectionObserver | null = null;

  readonly i18nData = computed(() => getExperienceData(this.i18n.currentLang()));
  readonly data = computed(() => this.i18nData().sectionData);
  readonly milestones = computed(() => this.i18nData().milestones);
  readonly certifications = computed(() => this.i18nData().certifications);
  readonly currentFocus = computed(() => this.i18nData().currentFocus);

  readonly activeFocusIndex = signal<number>(0);
  readonly trackFilter = signal<TimelineTrackFilter>('highlights');
  readonly showAllMilestones = computed(() => this.trackFilter() === 'all');

  readonly filterTabs = computed<readonly TrackFilterTab[]>(() => {
    const all = this.milestones();
    const highlightsCount = all.filter((m) => m.highlighted).length;
    const careerCount = all.filter((m) => m.categoryType === 'career').length;
    const academicCount = all.filter((m) => m.categoryType === 'academic').length;
    const lang = this.i18n.currentLang();

    if (lang === 'en') {
      return [
        { id: 'highlights', label: 'Key Highlights', count: highlightsCount },
        { id: 'career', label: 'Career & Teaching', count: careerCount },
        { id: 'academic', label: 'Academic Degrees', count: academicCount },
        { id: 'all', label: 'Full Timeline', count: all.length },
      ];
    }
    if (lang === 'es') {
      return [
        { id: 'highlights', label: 'Principales', count: highlightsCount },
        { id: 'career', label: 'Carrera & Docencia', count: careerCount },
        { id: 'academic', label: 'Grados Académicos', count: academicCount },
        { id: 'all', label: 'Trayectoria Completa', count: all.length },
      ];
    }
    return [
      { id: 'highlights', label: 'Principais', count: highlightsCount },
      { id: 'career', label: 'Carreira & Docência', count: careerCount },
      { id: 'academic', label: 'Graduação & Pós', count: academicCount },
      { id: 'all', label: 'Trilha Completa', count: all.length },
    ];
  });

  readonly displayedMilestones = computed(() => {
    const all = this.milestones();
    const filter = this.trackFilter();
    if (filter === 'all') return all;
    if (filter === 'career') return all.filter((m) => m.categoryType === 'career');
    if (filter === 'academic') return all.filter((m) => m.categoryType === 'academic');
    return all.filter((m) => m.highlighted);
  });

  readonly hiddenMilestonesCount = computed(() => {
    const all = this.milestones();
    return all.length - all.filter((m) => m.highlighted).length;
  });

  readonly timelineToggleLabel = computed(() => {
    const lang = this.i18n.currentLang();
    const expanded = this.showAllMilestones();
    const extraCount = this.hiddenMilestonesCount();
    const totalCount = this.milestones().length;

    if (lang === 'en') {
      return expanded
        ? 'Show key milestones only (5)'
        : `+ View ${extraCount} complementary trainings & bootcamps (${totalCount} total)`;
    }
    if (lang === 'es') {
      return expanded
        ? 'Mostrar solo hitos principales (5)'
        : `+ Ver ${extraCount} formaciones y bootcamps complementarios (${totalCount} en total)`;
    }
    return expanded
      ? 'Mostrar apenas marcos principais (5)'
      : `+ Ver ${extraCount} formações e bootcamps complementares (${totalCount} no total)`;
  });

  readonly carouselAria = computed(() => {
    const lang = this.i18n.currentLang();
    if (lang === 'en') {
      return { prev: 'Previous card', next: 'Next card' };
    }
    if (lang === 'es') {
      return { prev: 'Tarjeta anterior', next: 'Siguiente tarjeta' };
    }
    return { prev: 'Card anterior', next: 'Próximo card' };
  });

  constructor() {
    effect(() => {
      this.i18n.currentLang();
      this.trackFilter();
      if (isPlatformBrowser(this.platformId)) {
        queueMicrotask(() => this.observeItems());
      }
    });
  }

  setTrackFilter(filter: TimelineTrackFilter): void {
    this.trackFilter.set(filter);
    this.markTimelineVisibleSoon();
  }

  toggleMilestones(): void {
    this.trackFilter.update((current) => (current === 'all' ? 'highlights' : 'all'));
    this.markTimelineVisibleSoon();
  }

  private markTimelineVisibleSoon(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const items = this.elementRef.nativeElement.querySelectorAll('.experience__item');
        items.forEach((item: Element) => item.classList.add('is-visible'));
      }, 20);
    }
  }

  private isDesktopViewport(): boolean {
    return (
      isPlatformBrowser(this.platformId) &&
      typeof window !== 'undefined' &&
      window.innerWidth >= 768
    );
  }

  isFocusCardVisible(index: number): boolean {
    const total = this.currentFocus().items.length;
    const active = this.activeFocusIndex();
    if (!this.isDesktopViewport() || total <= 2) {
      return index === active;
    }
    const startIndex = Math.min(active, total - 2);
    return index === startIndex || index === startIndex + 1;
  }

  nextFocus(): void {
    const total = this.currentFocus().items.length;
    if (total === 0) return;
    const current = this.activeFocusIndex();

    if (this.isDesktopViewport() && total > 2) {
      const maxStart = total - 2;
      if (current >= maxStart) {
        this.activeFocusIndex.set(0);
      } else {
        this.activeFocusIndex.set(Math.min(maxStart, current + 2));
      }
      return;
    }

    this.activeFocusIndex.set((current + 1) % total);
  }

  prevFocus(): void {
    const total = this.currentFocus().items.length;
    if (total === 0) return;
    const current = this.activeFocusIndex();

    if (this.isDesktopViewport() && total > 2) {
      const maxStart = total - 2;
      if (current <= 0) {
        this.activeFocusIndex.set(maxStart);
      } else if (current >= maxStart) {
        this.activeFocusIndex.set(Math.max(0, maxStart - 1));
      } else {
        this.activeFocusIndex.set(Math.max(0, current - 2));
      }
      return;
    }

    this.activeFocusIndex.set((current - 1 + total) % total);
  }

  selectFocus(index: number): void {
    const total = this.currentFocus().items.length;
    if (index >= 0 && index < total) {
      this.activeFocusIndex.set(index);
    }
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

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
          threshold: 0.1,
          rootMargin: '0px 0px -20px 0px',
        },
      );

      this.observeItems();
    } else {
      this.markAllVisible();
    }
  }

  private observeItems(): void {
    const items = this.elementRef.nativeElement.querySelectorAll('.experience__item');
    items.forEach((item: Element) => {
      if (this.observer) {
        this.observer.observe(item);
      } else {
        item.classList.add('is-visible');
      }
    });
  }

  private markAllVisible(): void {
    const items = this.elementRef.nativeElement.querySelectorAll('.experience__item');
    items.forEach((item: Element) => item.classList.add('is-visible'));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
