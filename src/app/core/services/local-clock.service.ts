import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  DestroyRef,
  Injectable,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { SupportedLang } from '../i18n/i18n.model';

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

@Injectable({
  providedIn: 'root',
})
export class LocalClockService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  private intervalId: ReturnType<typeof setInterval> | null = null;
  readonly now = signal<Date>(new Date());

  private readonly onVisibilityChange = (): void => {
    if (this.document.hidden) {
      this.stopTimer();
    } else {
      this.now.set(new Date());
      this.startTimer();
    }
  };

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    if (!this.document.hidden) {
      this.startTimer();
    }
    this.document.addEventListener('visibilitychange', this.onVisibilityChange);

    this.destroyRef.onDestroy(() => {
      this.stopTimer();
      this.document.removeEventListener('visibilitychange', this.onVisibilityChange);
    });
  }

  private startTimer(): void {
    if (this.intervalId !== null) return;
    this.intervalId = setInterval(() => {
      this.now.set(new Date());
    }, 30_000);
  }

  private stopTimer(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
