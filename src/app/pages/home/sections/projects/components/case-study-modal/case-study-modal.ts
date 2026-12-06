import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  computed,
  inject,
  signal,
} from '@angular/core';
import { I18nService, SupportedLang, copyTextToClipboard } from '@core';
import { ModalA11yDirective } from '@shared';
import { Heading } from '@ui';
import { Project } from '../../project.model';

interface CaseStudyModalLabels {
  readonly eyebrow: string;
  readonly confidentialBadge: string;
  readonly copyLinkBtn: string;
  readonly copiedLinkBtn: string;
  readonly copyLinkAria: string;
  readonly closeBtn: string;
  readonly closeAria: string;
  readonly modalAria: (title: string) => string;
  readonly techStack: string;
  readonly challenge: string;
  readonly challengeTitle: string;
  readonly solution: string;
  readonly solutionTitle: string;
  readonly archDecisions: string;
  readonly archDecisionsTitle: string;
  readonly results: string;
  readonly resultsTitle: string;
  readonly viewFleetOpsDossier: string;
  readonly viewFarmFlowDossier: string;
  readonly viewArchitecture: string;
  readonly previewBadge: string;
  readonly zoomHint: string;
  readonly closeZoomAria: string;
  readonly impactAria: string;
  readonly prevCase: string;
  readonly nextCase: string;
  readonly prevCaseAria: (title: string | null) => string;
  readonly nextCaseAria: (title: string | null) => string;
}

const LABELS_I18N: Record<SupportedLang, CaseStudyModalLabels> = {
  'pt-BR': {
    eyebrow: 'ESTUDO DE CASO',
    confidentialBadge: 'CONFIDENCIAL (NDA)',
    copyLinkBtn: 'Copiar link',
    copiedLinkBtn: 'Link copiado!',
    copyLinkAria: 'Copiar link direto deste estudo de caso',
    closeBtn: 'Fechar',
    closeAria: 'Fechar modal de estudo de caso',
    modalAria: (title: string) => `Estudo de caso do projeto ${title}`,
    techStack: 'Stack Tecnológica',
    challenge: 'Desafio',
    challengeTitle: 'Problema & Contexto Crítico',
    solution: 'Solução',
    solutionTitle: 'Engenharia & Solução Implementada',
    archDecisions: 'Arquitetura',
    archDecisionsTitle: 'Decisões de Arquitetura & Padrões',
    results: 'Resultados',
    resultsTitle: 'Resultados & Métricas Conquistadas',
    viewFleetOpsDossier: 'Ver Dossiê Completo',
    viewFarmFlowDossier: 'Ver Dossier Completo',
    viewArchitecture: 'Ver Diagrama de Arquitetura',
    previewBadge: 'INTERFACE EM PRODUÇÃO',
    zoomHint: 'Ampliar tela ↗',
    closeZoomAria: 'Fechar visualização ampliada',
    impactAria: 'Principais métricas de impacto',
    prevCase: 'Anterior',
    nextCase: 'Próximo',
    prevCaseAria: (title: string | null) => (title ? `Projeto anterior: ${title}` : 'Sem projeto anterior'),
    nextCaseAria: (title: string | null) => (title ? `Próximo projeto: ${title}` : 'Sem próximo projeto'),
  },
  en: {
    eyebrow: 'CASE STUDY',
    confidentialBadge: 'CONFIDENTIAL (NDA)',
    copyLinkBtn: 'Copy link',
    copiedLinkBtn: 'Link copied!',
    copyLinkAria: 'Copy direct link to this case study',
    closeBtn: 'Close',
    closeAria: 'Close case study modal',
    modalAria: (title: string) => `Case study for ${title}`,
    techStack: 'Technology Stack',
    challenge: 'Challenge',
    challengeTitle: 'Critical Problem & Context',
    solution: 'Solution',
    solutionTitle: 'Engineering & Implemented Solution',
    archDecisions: 'Architecture',
    archDecisionsTitle: 'Architecture Decisions & Patterns',
    results: 'Results',
    resultsTitle: 'Results & Delivered Metrics',
    viewFleetOpsDossier: 'View Full Dossier',
    viewFarmFlowDossier: 'View Full Dossier',
    viewArchitecture: 'View Architecture Diagram',
    previewBadge: 'LIVE SYSTEM PREVIEW',
    zoomHint: 'Expand screen ↗',
    closeZoomAria: 'Close enlarged preview',
    impactAria: 'Key impact metrics',
    prevCase: 'Previous',
    nextCase: 'Next',
    prevCaseAria: (title: string | null) => (title ? `Previous project: ${title}` : 'No previous project'),
    nextCaseAria: (title: string | null) => (title ? `Next project: ${title}` : 'No next project'),
  },
  es: {
    eyebrow: 'ESTUDIO DE CASO',
    confidentialBadge: 'CONFIDENCIAL (NDA)',
    copyLinkBtn: 'Copiar enlace',
    copiedLinkBtn: '¡Enlace copiado!',
    copyLinkAria: 'Copiar enlace directo a este estudio de caso',
    closeBtn: 'Cerrar',
    closeAria: 'Cerrar modal de estudio de caso',
    modalAria: (title: string) => `Estudio de caso del proyecto ${title}`,
    techStack: 'Stack Tecnológico',
    challenge: 'Desafío',
    challengeTitle: 'Problema & Contexto Crítico',
    solution: 'Solución',
    solutionTitle: 'Ingeniería & Solución Implementada',
    archDecisions: 'Arquitectura',
    archDecisionsTitle: 'Decisiones de Arquitectura & Patrones',
    results: 'Resultados',
    resultsTitle: 'Resultados & Métricas Logradas',
    viewFleetOpsDossier: 'Ver Dossier Completo',
    viewFarmFlowDossier: 'Ver Dossier Completo',
    viewArchitecture: 'Ver Diagrama de Arquitectura',
    previewBadge: 'VISTA PREVIA DEL SISTEMA',
    zoomHint: 'Ampliar pantalla ↗',
    closeZoomAria: 'Cerrar vista ampliada',
    impactAria: 'Métricas de impacto clave',
    prevCase: 'Anterior',
    nextCase: 'Siguiente',
    prevCaseAria: (title: string | null) => (title ? `Proyecto anterior: ${title}` : 'Sin proyecto anterior'),
    nextCaseAria: (title: string | null) => (title ? `Siguiente proyecto: ${title}` : 'Sin proyecto siguiente'),
  },
};

@Component({
  selector: 'app-case-study-modal',
  standalone: true,
  imports: [Heading, ModalA11yDirective],
  hostDirectives: [ModalA11yDirective],
  templateUrl: './case-study-modal.html',
  styleUrl: './case-study-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaseStudyModal implements OnChanges {
  @Input({ required: true }) project!: Project;
  @Input() prevProjectTitle: string | null = null;
  @Input() nextProjectTitle: string | null = null;

  @Output() close = new EventEmitter<void>();
  @Output() openArchitecture = new EventEmitter<void>();
  @Output() openFleetOps = new EventEmitter<void>();
  @Output() openFarmFlow = new EventEmitter<void>();
  @Output() navigatePrev = new EventEmitter<void>();
  @Output() navigateNext = new EventEmitter<void>();

  private readonly i18n = inject(I18nService);
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  readonly linkCopied = signal<boolean>(false);
  readonly previewZoomed = signal<boolean>(false);

  readonly labels = computed(() => {
    const lang = this.i18n.currentLang();
    return LABELS_I18N[lang] ?? LABELS_I18N['pt-BR'];
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['project']) {
      this.previewZoomed.set(false);
      this.linkCopied.set(false);
      const body = this.elementRef.nativeElement.querySelector('.case-modal__body') as HTMLElement | null;
      if (body) {
        body.scrollTop = 0;
      }
    }
  }

  buildShareUrl(): string {
    const origin =
      typeof window !== 'undefined'
        ? window.location.origin
        : 'https://devyurivieira.vercel.app';
    const lang = this.i18n.currentLang();
    const query = lang !== 'pt-BR' ? `?lang=${lang}` : '';
    return `${origin}/projects/${encodeURIComponent(this.project.id)}${query}`;
  }

  async copyCaseUrl(): Promise<void> {
    const ok = await copyTextToClipboard(this.buildShareUrl());
    this.linkCopied.set(ok);
    if (ok) {
      setTimeout(() => this.linkCopied.set(false), 2500);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (typeof document !== 'undefined' && document.querySelector('.cmd-backdrop')) {
      return;
    }
    if (this.previewZoomed()) {
      this.previewZoomed.set(false);
      return;
    }
    this.closeModal();
  }

  @HostListener('document:keydown.arrowleft', ['$event'])
  onArrowLeft(event: Event): void {
    if (!this.canNavigateByArrow(event) || !this.prevProjectTitle) return;
    this.navigatePrev.emit();
  }

  @HostListener('document:keydown.arrowright', ['$event'])
  onArrowRight(event: Event): void {
    if (!this.canNavigateByArrow(event) || !this.nextProjectTitle) return;
    this.navigateNext.emit();
  }

  private canNavigateByArrow(event: Event): boolean {
    if (this.previewZoomed()) return false;
    if (typeof document !== 'undefined' && document.querySelector('.cmd-backdrop')) {
      return false;
    }
    const target = event.target as HTMLElement | null;
    const tag = target?.tagName?.toUpperCase();
    return tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT';
  }

  togglePreviewZoom(): void {
    this.previewZoomed.update((v) => !v);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  closeModal(): void {
    this.close.emit();
  }

  onOpenArchitecture(): void {
    this.openArchitecture.emit();
  }

  onOpenFleetOps(): void {
    this.openFleetOps.emit();
  }

  onOpenFarmFlow(): void {
    this.openFarmFlow.emit();
  }
}
