import { isPlatformBrowser } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { I18nService, TelemetryService, copyTextToClipboard } from '@core';
import { RevealDirective, SpotlightDirective } from '@shared';
import { Button, Container, Heading, Section, Text } from '@ui';
import { formatBrazilLocalTime } from '../about/about';
import { getContactData } from './contact.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [Section, Container, Heading, Text, Button, RevealDirective, SpotlightDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection implements AfterViewInit, OnDestroy {
  private readonly i18n = inject(I18nService);
  private readonly telemetry = inject(TelemetryService);
  private readonly platformId = inject(PLATFORM_ID);
  private clockIntervalId: ReturnType<typeof setInterval> | null = null;
  private readonly now = signal<Date>(new Date());

  readonly data = computed(() => getContactData(this.i18n.currentLang()));
  readonly copied = signal<boolean>(false);
  readonly localTimeDisplay = computed(() =>
    formatBrazilLocalTime(this.now(), this.i18n.currentLang()),
  );

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.clockIntervalId = setInterval(() => {
      this.now.set(new Date());
    }, 30_000);
  }

  ngOnDestroy(): void {
    if (this.clockIntervalId !== null) {
      clearInterval(this.clockIntervalId);
      this.clockIntervalId = null;
    }
  }

  get emailUrl(): string {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.data().info.email}`;
  }

  get mailtoUrl(): string {
    return `mailto:${this.data().info.email}`;
  }

  onFastTrackClick(): void {
    if (this.data().primaryChannel === 'whatsapp') {
      this.telemetry.trackWhatsAppClick('contact', this.i18n.currentLang());
    }
  }

  onWhatsAppClick(): void {
    this.telemetry.trackWhatsAppClick('contact', this.i18n.currentLang());
  }

  async copyEmail(): Promise<void> {
    const ok = await copyTextToClipboard(this.data().info.email);
    this.copied.set(ok);
    if (ok) {
      setTimeout(() => this.copied.set(false), 2500);
    }
  }
}
