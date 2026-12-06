import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import {
  I18nService,
  LocalClockService,
  TelemetryService,
  copyTextToClipboard,
  formatBrazilLocalTime,
} from '@core';
import { RevealDirective, SpotlightDirective } from '@shared';
import { Button, Container, Heading, Section, Text } from '@ui';
import { getContactData } from './contact.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [Section, Container, Heading, Text, Button, RevealDirective, SpotlightDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  private readonly i18n = inject(I18nService);
  private readonly telemetry = inject(TelemetryService);
  private readonly clock = inject(LocalClockService);

  readonly data = computed(() => getContactData(this.i18n.currentLang()));
  readonly copied = signal<boolean>(false);
  readonly localTimeDisplay = computed(() =>
    formatBrazilLocalTime(this.clock.now(), this.i18n.currentLang()),
  );

  get emailUrl(): string {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${this.data().info.email}`;
  }

  get mailtoUrl(): string {
    return `mailto:${this.data().info.email}`;
  }

  onFastTrackClick(): void {
    if (this.data().primaryChannel === 'linkedin') {
      this.telemetry.trackLinkedInClick('contact', this.i18n.currentLang());
      return;
    }
    this.telemetry.trackWhatsAppClick('contact', this.i18n.currentLang());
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
