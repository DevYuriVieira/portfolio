import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  HostListener,
  Output,
  computed,
  inject,
  signal,
} from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { I18nService, TelemetryService, TelemetryTab, copyTextToClipboard } from '@core';
import { ModalA11yDirective } from '@shared';
import {
  TELEMETRY_MODAL_LABELS,
  TelemetryModalLabels,
} from './telemetry-modal.data';

export type VitalStatus = 'optimal' | 'good' | 'degraded' | 'pending';

@Component({
  selector: 'app-telemetry-modal',
  standalone: true,
  imports: [UpperCasePipe],
  hostDirectives: [ModalA11yDirective],
  templateUrl: './telemetry-modal.html',
  styleUrl: './telemetry-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TelemetryModal {
  private readonly i18n = inject(I18nService);
  readonly telemetry = inject(TelemetryService);

  @Output() close = new EventEmitter<void>();

  readonly copied = signal<boolean>(false);
  readonly resetNotice = signal<boolean>(false);

  readonly currentLang = this.i18n.currentLang;

  readonly labels = computed<TelemetryModalLabels>(() => {
    return (
      TELEMETRY_MODAL_LABELS[this.currentLang()] ??
      TELEMETRY_MODAL_LABELS['pt-BR']
    );
  });

  readonly totalConversions = computed<number>(() => {
    return (
      this.telemetry.totalCvDownloads() +
      this.telemetry.whatsappClicks() +
      this.telemetry.linkedinClicks() +
      this.telemetry.caseStudyOpens()
    );
  });

  readonly fullstackPercent = computed<number>(() => {
    const total = this.telemetry.totalCvDownloads();
    if (total === 0) return 0;
    return Math.round(
      (this.telemetry.cvDownloadsByTrack().fullstack / total) * 100
    );
  });

  readonly backendPercent = computed<number>(() => {
    const total = this.telemetry.totalCvDownloads();
    if (total === 0) return 0;
    return Math.round(
      (this.telemetry.cvDownloadsByTrack().backend / total) * 100
    );
  });

  readonly frontendPercent = computed<number>(() => {
    const total = this.telemetry.totalCvDownloads();
    if (total === 0) return 0;
    return Math.round(
      (this.telemetry.cvDownloadsByTrack().frontend / total) * 100
    );
  });

  readonly healthScore = computed<number>(() => {
    let score = 100;
    const cls = this.telemetry.cls();
    const longTasks = this.telemetry.longTasks();
    const lcp = this.telemetry.lcp();
    const inp = this.telemetry.inp();
    const ttfb = this.telemetry.ttfb();

    if (cls > 0.1) score -= 15;
    else if (cls > 0.05) score -= 5;

    if (longTasks > 5) score -= 15;
    else if (longTasks > 0) score -= 4 * Math.min(longTasks, 3);

    if (lcp !== null) {
      if (lcp > 2500) score -= 15;
      else if (lcp > 1800) score -= 5;
    }

    if (inp !== null) {
      if (inp > 200) score -= 15;
      else if (inp > 100) score -= 5;
    }

    if (ttfb !== null) {
      if (ttfb > 800) score -= 10;
      else if (ttfb > 400) score -= 3;
    }

    return Math.max(50, Math.min(100, score));
  });

  readonly lcpStatus = computed<VitalStatus>(() => {
    const v = this.telemetry.lcp();
    if (v === null) return 'pending';
    if (v <= 2500) return 'optimal';
    return v <= 4000 ? 'good' : 'degraded';
  });

  readonly clsStatus = computed<VitalStatus>(() => {
    const v = this.telemetry.cls();
    if (v <= 0.1) return 'optimal';
    return v <= 0.25 ? 'good' : 'degraded';
  });

  readonly inpStatus = computed<VitalStatus>(() => {
    const v = this.telemetry.inp();
    if (v === null) return 'pending';
    if (v <= 200) return 'optimal';
    return v <= 500 ? 'good' : 'degraded';
  });

  readonly ttfbStatus = computed<VitalStatus>(() => {
    const v = this.telemetry.ttfb();
    if (v === null) return 'pending';
    if (v <= 800) return 'optimal';
    return v <= 1800 ? 'good' : 'degraded';
  });

  readonly longTasksStatus = computed<VitalStatus>(() => {
    const v = this.telemetry.longTasks();
    if (v === 0) return 'optimal';
    return v <= 3 ? 'good' : 'degraded';
  });

  vitalStatusLabel(status: VitalStatus): string {
    const v = this.labels().vitals;
    if (status === 'optimal') return v.goodLabel;
    if (status === 'good') return v.needsImprovementLabel;
    if (status === 'degraded') return v.poorLabel;
    return v.pendingLabel;
  }

  readonly lcpBarPercent = computed<number>(() => {
    const v = this.telemetry.lcp();
    return v === null ? 0 : Math.min(100, Math.max(4, Math.round((v / 4000) * 100)));
  });

  readonly clsBarPercent = computed<number>(() => {
    const v = this.telemetry.cls();
    return v === 0 ? 4 : Math.min(100, Math.max(4, Math.round((v / 0.25) * 100)));
  });

  readonly inpBarPercent = computed<number>(() => {
    const v = this.telemetry.inp();
    return v === null ? 0 : Math.min(100, Math.max(4, Math.round((v / 500) * 100)));
  });

  readonly ttfbBarPercent = computed<number>(() => {
    const v = this.telemetry.ttfb();
    return v === null ? 0 : Math.min(100, Math.max(4, Math.round((v / 1800) * 100)));
  });

  readonly memoryBarPercent = computed<number>(() => {
    const v = this.telemetry.memoryMb();
    return v === null ? 0 : Math.min(100, Math.max(4, Math.round((v / 150) * 100)));
  });

  readonly longTasksBarPercent = computed<number>(() => {
    const v = this.telemetry.longTasks();
    return v === 0 ? 4 : Math.min(100, Math.round((v / 10) * 100));
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (typeof document !== 'undefined' && document.querySelector('.cmd-backdrop')) return;
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.classList.contains('telemetry-modal-backdrop')) {
      this.close.emit();
    }
  }

  selectTab(tab: TelemetryTab): void {
    this.telemetry.setTab(tab);
  }

  resampleMemory(): void {
    this.telemetry.sampleMemory();
  }

  simulateEvent(
    type: 'cv_fullstack' | 'cv_backend' | 'cv_frontend' | 'whatsapp' | 'linkedin'
  ): void {
    this.telemetry.simulateEvent(type);
  }

  async copyDiagnostics(): Promise<void> {
    const json = this.telemetry.exportSnapshotJson();
    const ok = await copyTextToClipboard(json);
    if (ok) {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2500);
    } else {
      this.copied.set(false);
    }
  }

  resetSession(): void {
    this.telemetry.resetSession();
    this.resetNotice.set(true);
    setTimeout(() => this.resetNotice.set(false), 3000);
  }
}

