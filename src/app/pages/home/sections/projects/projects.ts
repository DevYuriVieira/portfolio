import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { I18nService, SeoService, TelemetryService } from '@core';
import { ModalLoader, SpotlightDirective, TiltDirective } from '@shared';
import { Button, Container, Heading, Link, Section, Text } from '@ui';
import { ArchitectureModal } from './components/architecture-modal/architecture-modal';
import { FleetOpsModal } from './components/fleetops-modal/fleetops-modal';
import { FarmFlowModal } from './components/farmflow-modal/farmflow-modal';
import { CaseStudyModal } from './components/case-study-modal/case-study-modal';
import { Project } from './project.model';
import { getCachedProjectsData, getProjectsData, loadProjectsData } from './projects.data';

export type ProjectFilterTrack = 'all' | 'fullstack' | 'backend' | 'frontend';

const PRIORITY_PROJECT_ORDER: readonly string[] = [
  'zeiss-recommendation-assistant',
  'work-fitness',
  'skybook',
  'ledgerpulse',
  'fleetops-api',
  'farmflow',
  'gatesight',
  'parkmesh',
  'aurora-growth-platform',
  'payroll-system-java',
  'django-ecommerce',
  'spring-boot-ecommerce-api',
  'playstation-evolution-timeline',
  'fleet-management-system',
  'anime-weather-platform',
  'hogwarts-interactive-hub',
  'kuro-seafood-ecommerce',
  'modern-fighter-jets',
  'dental-clinic-db',
  'interactive-auth-ui',
];

const PROJECT_TRACK_MAP: Record<string, Exclude<ProjectFilterTrack, 'all'>> = {
  'zeiss-recommendation-assistant': 'fullstack',
  'fleetops-api': 'backend',
  farmflow: 'fullstack',
  'work-fitness': 'frontend',
  gatesight: 'backend',
  parkmesh: 'backend',
  skybook: 'fullstack',
  ledgerpulse: 'backend',
  'aurora-growth-platform': 'frontend',
  'payroll-system-java': 'backend',
  'django-ecommerce': 'fullstack',
  'spring-boot-ecommerce-api': 'backend',
  'playstation-evolution-timeline': 'frontend',
  'fleet-management-system': 'frontend',
  'anime-weather-platform': 'frontend',
  'hogwarts-interactive-hub': 'frontend',
  'kuro-seafood-ecommerce': 'frontend',
  'modern-fighter-jets': 'frontend',
  'dental-clinic-db': 'backend',
  'interactive-auth-ui': 'frontend',
};

@Component({
  selector: 'app-projects',
  imports: [
    Section,
    Container,
    Heading,
    Text,
    Link,
    Button,
    ArchitectureModal,
    FleetOpsModal,
    FarmFlowModal,
    CaseStudyModal,
    ModalLoader,
    SpotlightDirective,
    TiltDirective,
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsSection implements OnInit {
  private readonly i18n = inject(I18nService);
  private readonly seoService = inject(SeoService);
  private readonly telemetry = inject(TelemetryService);
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly platformId = inject(PLATFORM_ID);

  readonly allRawProjects = signal<readonly Project[]>(getProjectsData(this.i18n.currentLang()));

  readonly projects = computed<readonly Project[]>(() => {
    const raw = this.allRawProjects();
    const map = new Map(raw.map((p) => [p.id, p]));
    const ordered = PRIORITY_PROJECT_ORDER.map((id) => map.get(id)).filter(
      (p): p is Project => p !== undefined
    );
    const orderedIds = new Set(ordered.map((p) => p.id));
    const remaining = raw.filter((p) => !orderedIds.has(p.id));
    return [...ordered, ...remaining];
  });

  readonly activeFilter = signal<ProjectFilterTrack>('all');
  readonly displayLimit = signal<number>(7);
  readonly architectureModalOpen = signal<boolean>(false);
  readonly fleetOpsModalOpen = signal<boolean>(false);
  readonly farmFlowModalOpen = signal<boolean>(false);
  private readonly selectedCaseStudyId = signal<string | null>(null);
  readonly selectedCaseStudyProject = computed<Project | null>(() => {
    const id = this.selectedCaseStudyId();
    if (!id) return null;
    return this.projects().find((p) => p.id === id) ?? null;
  });

  readonly activeCaseIndex = computed<number>(() => {
    const id = this.selectedCaseStudyId();
    if (!id) return -1;
    return this.filteredProjects().findIndex((p) => p.id === id);
  });

  readonly prevCaseProject = computed<Project | null>(() => {
    const idx = this.activeCaseIndex();
    return idx > 0 ? this.filteredProjects()[idx - 1] : null;
  });

  readonly nextCaseProject = computed<Project | null>(() => {
    const idx = this.activeCaseIndex();
    const list = this.filteredProjects();
    return idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
  });

  constructor() {
    effect(() => {
      const lang = this.i18n.currentLang();
      const cached = getCachedProjectsData(lang);
      if (cached) {
        this.allRawProjects.set(cached);
        const active = this.selectedCaseStudyProject();
        if (active) this.applyProjectSeo(active);
        return;
      }
      void loadProjectsData(lang).then((data) => {
        if (this.i18n.currentLang() === lang) {
          this.allRawProjects.set(data);
          const active = this.selectedCaseStudyProject();
          if (active) this.applyProjectSeo(active);
        }
      });
    });
  }

  readonly filteredProjects = computed<readonly Project[]>(() => {
    const filter = this.activeFilter();
    const list = this.projects();
    if (filter === 'all') return list;
    return list.filter((p) => PROJECT_TRACK_MAP[p.id] === filter);
  });

  readonly showAll = computed(() => this.displayLimit() >= this.filteredProjects().length);

  readonly displayedProjects = computed<readonly Project[]>(() => {
    const filtered = this.filteredProjects();
    if (this.activeFilter() !== 'all') {
      return filtered;
    }
    return filtered.slice(0, this.displayLimit());
  });

  readonly filterCounts = computed(() => {
    const list = this.projects();
    return {
      all: list.length,
      fullstack: list.filter((p) => PROJECT_TRACK_MAP[p.id] === 'fullstack').length,
      backend: list.filter((p) => PROJECT_TRACK_MAP[p.id] === 'backend').length,
      frontend: list.filter((p) => PROJECT_TRACK_MAP[p.id] === 'frontend').length,
    };
  });

  readonly labels = computed(() => {
    const lang = this.i18n.currentLang();
    const total = this.filteredProjects().length;
    const currentLimit = this.displayLimit();

    const t = (en: string, pt: string, es: string) => {
      if (lang === 'en') return en;
      if (lang === 'es') return es;
      return pt;
    };

    let expandText = '';
    let expandLabel = '';

    if (currentLimit <= 7) {
      expandText = t('View more projects (9)', 'Ver mais projetos (9)', 'Ver más proyectos (9)');
      expandLabel = t(
        'View more projects (9) - Featured portfolio projects',
        'Ver mais projetos (9) de destaque do portfólio',
        'Ver más proyectos (9) destacados del portafolio',
      );
    } else if (currentLimit < total) {
      expandText = t(`View all projects (${total})`, `Ver todos os projetos (${total})`, `Ver todos los proyectos (${total})`);
      expandLabel = t(
        `View all projects (${total}) in portfolio`,
        `Ver todos os projetos (${total}) do portfólio`,
        `Ver todos los proyectos (${total}) del portafolio`,
      );
    } else {
      expandText = t('Collapse projects', 'Recolher projetos', 'Contraer proyectos');
      expandLabel = t('Collapse projects list', 'Recolher projetos do portfólio', 'Contraer proyectos del portafolio');
    }

    return {
      eyebrow: t('01 // CASE STUDIES & ENGINEERING', '01 // CASOS DE ESTUDO & ENGENHARIA', '01 // CASOS DE ESTUDIO & INGENIERÍA'),
      title: t('Featured Projects & Case Studies', 'Projetos & Casos de Estudo', 'Proyectos & Casos de Estudio'),
      subtitle: t(
        'Selected production systems, distributed backends, and mobile apps engineered with Clean Architecture, automated testing, and measurable performance.',
        'Seleção curada de sistemas em produção, backends distribuídos e apps mobile construídos com Clean Architecture, testes automatizados e métricas reais.',
        'Selección curada de sistemas en producción, backends distribuidos y apps móviles construidos con Clean Architecture, pruebas automatizadas y métricas reales.',
      ),
      ariaLabel: t('Featured projects', 'Projetos em destaque', 'Proyectos destacados'),
      filterAriaLabel: t('Filter projects by engineering track', 'Filtrar projetos por especialidade', 'Filtrar proyectos por especialidad'),
      filterAll: t('All', 'Todos', 'Todos'),
      filterFullstack: t('Full-Stack', 'Full-Stack', 'Full-Stack'),
      filterBackend: t('Back-End', 'Back-End', 'Back-End'),
      filterFrontend: t('Front-End & Mobile', 'Front-End & Mobile', 'Front-End & Mobile'),
      challenge: t('Challenge', 'Desafio', 'Desafío'),
      solution: t('Solution', 'Solução', 'Solución'),
      archDecisions: t('Architecture', 'Arquitetura', 'Arquitectura'),
      archDecisionsBadge: t('Architecture', 'Arquitetura', 'Arquitectura'),
      results: t('Results', 'Resultados', 'Resultados'),
      techStack: t('Core Stack', 'Stack Principal', 'Stack Principal'),
      confidential: t('Confidential', 'Confidencial', 'Confidencial'),
      caseStudyTitle: t('Case Study', 'Estudo de Caso', 'Estudio de Caso'),
      openCaseStudy: t('View Full Case', 'Ver Estudo Completo', 'Ver Caso Completo'),
      ndaFooter: t(
        'Serratec TIC/Software Residency • Source code restricted by NDA',
        'Residência Serratec TIC/Software • Código fonte restrito por NDA',
        'Residencia Serratec TIC/Software • Código fuente restringido por NDA',
      ),
      viewArchitecture: t('Architecture Diagram', 'Diagrama de Arquitetura', 'Diagrama de Arquitectura'),
      viewArchitectureAria: t(
        'Architecture Diagram - ZEISS project',
        'Diagrama de Arquitetura - Projeto ZEISS',
        'Diagrama de Arquitectura - Proyecto ZEISS',
      ),
      viewFleetOpsDossier: t('Dossier & Architecture', 'Dossiê & Arquitetura', 'Dossier & Arquitectura'),
      viewFleetOpsAria: t(
        'Dossier & Architecture - FleetOps API',
        'Dossiê & Arquitetura - FleetOps API',
        'Dossier & Arquitectura - FleetOps API',
      ),
      viewFarmFlowDossier: t('Dossier & Architecture', 'Dossiê & Arquitetura', 'Dossier & Arquitectura'),
      viewFarmFlowAria: t(
        'Dossier & Architecture - FarmFlow Ecosystem',
        'Dossiê & Arquitetura - FarmFlow Ecosystem',
        'Dossier & Arquitectura - FarmFlow Ecosystem',
      ),
      techAriaLabel: t('Technologies used in the project', 'Tecnologias utilizadas no projeto', 'Tecnologías utilizadas en el proyecto'),
      impactMetricsAria: t('Key impact metrics', 'Métricas de impacto do projeto', 'Métricas de impacto del proyecto'),
      collapseLabel: t('Collapse projects list', 'Recolher projetos do portfólio', 'Contraer proyectos del portafolio'),
      expandLabel: (_count?: number) => expandLabel,
      collapseText: t('Collapse projects', 'Recolher projetos', 'Contraer proyectos'),
      expandText: (_count?: number) => expandText,
      loadingDossier: t(
        'Loading technical dossier...',
        'Carregando dossiê técnico...',
        'Cargando dossier técnico...',
      ),
    };
  });

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const projectIdFromRoute =
      this.route?.snapshot.paramMap.get('projectId') ??
      this.route?.snapshot.queryParamMap.get('project') ??
      this.readProjectParamFromWindow();

    if (projectIdFromRoute) {
      const match = this.allRawProjects().find((p) => p.id === projectIdFromRoute);
      if (match) {
        this.selectedCaseStudyId.set(match.id);
        if (getCachedProjectsData(this.i18n.currentLang())) {
          this.applyProjectSeo(match);
        }
      }
    }
  }

  @HostListener('window:popstate')
  onPopState(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const projectId = this.readProjectParamFromWindow();
    if (projectId) {
      const match = this.allRawProjects().find((p) => p.id === projectId);
      if (match) {
        this.architectureModalOpen.set(false);
        this.fleetOpsModalOpen.set(false);
        this.farmFlowModalOpen.set(false);
        this.selectedCaseStudyId.set(match.id);
        this.applyProjectSeo(match);
        return;
      }
    }

    this.selectedCaseStudyId.set(null);
    this.architectureModalOpen.set(false);
    this.fleetOpsModalOpen.set(false);
    this.farmFlowModalOpen.set(false);
    this.seoService.updateSeo();
  }

  @HostListener('window:portfolio:open-case', ['$event'])
  onExternalOpenCase(event: Event): void {
    const detail = (event as CustomEvent<{ projectId?: string }>).detail;
    const projectId = detail?.projectId;
    if (!projectId) return;
    const match = this.allRawProjects().find((p) => p.id === projectId);
    if (match) {
      this.openCaseStudyModal(match);
    }
  }

  setFilter(track: ProjectFilterTrack): void {
    this.activeFilter.set(track);
    if (track === 'all') {
      this.displayLimit.set(7);
    }
  }

  openCaseStudyModal(project: Project): void {
    this.selectedCaseStudyId.set(project.id);
    this.telemetry.trackCaseStudyOpen(project.id, this.i18n.currentLang());
    this.syncProjectUrl(project.id);
    this.applyProjectSeo(project);
  }

  navigateCaseOffset(offset: -1 | 1): void {
    const target = offset < 0 ? this.prevCaseProject() : this.nextCaseProject();
    if (target) {
      this.openCaseStudyModal(target);
    }
  }

  closeCaseStudyModal(): void {
    this.selectedCaseStudyId.set(null);
    this.syncProjectUrl(null);
    this.seoService.updateSeo();
  }

  openArchitectureModal(): void {
    this.selectedCaseStudyId.set(null);
    this.architectureModalOpen.set(true);
  }

  closeArchitectureModal(): void {
    this.architectureModalOpen.set(false);
    this.syncProjectUrl(null);
    this.seoService.updateSeo();
  }

  openFleetOpsModal(): void {
    this.selectedCaseStudyId.set(null);
    this.fleetOpsModalOpen.set(true);
  }

  closeFleetOpsModal(): void {
    this.fleetOpsModalOpen.set(false);
    this.syncProjectUrl(null);
    this.seoService.updateSeo();
  }

  openFarmFlowModal(): void {
    this.selectedCaseStudyId.set(null);
    this.farmFlowModalOpen.set(true);
  }

  closeFarmFlowModal(): void {
    this.farmFlowModalOpen.set(false);
    this.syncProjectUrl(null);
    this.seoService.updateSeo();
  }

  toggleShowAll(): void {
    const currentLimit = this.displayLimit();
    const total = this.filteredProjects().length;

    if (currentLimit <= 7) {
      this.displayLimit.set(Math.min(9, total));
    } else if (currentLimit < total) {
      this.displayLimit.set(total);
    } else {
      const projectsElement = document.getElementById('projects');
      if (projectsElement && typeof projectsElement.scrollIntoView === 'function') {
        projectsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      this.displayLimit.set(7);
    }
  }

  private applyProjectSeo(project: Project): void {
    this.seoService.updateSeo({
      title: `${project.title} | Yuri Vieira`,
      description: project.description,
      url: `https://devyurivieira.vercel.app/projects/${encodeURIComponent(project.id)}`,
    });
  }

  private readProjectParamFromWindow(): string | null {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = params.get('project');
      if (fromQuery) return fromQuery;

      const match = window.location.pathname.match(/^\/projects\/([^/]+)/);
      return match ? decodeURIComponent(match[1]) : null;
    } catch {
      return null;
    }
  }

  private syncProjectUrl(projectId: string | null): void {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      if (typeof history === 'undefined' || !history.replaceState) return;
      const search = window.location.search;
      if (projectId) {
        const targetPath = `/projects/${encodeURIComponent(projectId)}`;
        const targetUrl = `${targetPath}${search}`;
        if (window.location.pathname !== targetPath) {
          if (typeof history.pushState === 'function') {
            history.pushState({ projectId }, '', targetUrl);
          } else {
            history.replaceState({ projectId }, '', targetUrl);
          }
        }
      } else if (window.location.pathname.startsWith('/projects/')) {
        history.replaceState(null, '', `/${search}`);
      }
    } catch {}
  }
}
