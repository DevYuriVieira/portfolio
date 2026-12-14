import { ComponentFixture, DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nService } from '@core';
import { ProjectsSection } from './projects';

describe('ProjectsSection', () => {
  let component: ProjectsSection;
  let fixture: ComponentFixture<ProjectsSection>;

  beforeEach(async () => {
    localStorage.setItem('portfolio-lang', 'pt-BR');
    await TestBed.configureTestingModule({
      deferBlockBehavior: DeferBlockBehavior.Playthrough,
      imports: [ProjectsSection],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectsSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render 5 featured project cards initially, 8 on first expansion, and all on full expansion', () => {
    const totalCount = component.projects().length;

    const compiled = fixture.nativeElement as HTMLElement;
    let cards = compiled.querySelectorAll('.projects__card');
    expect(cards.length).toBe(5);
    expect(component.displayedProjects().length).toBe(5);

    component.toggleShowAll();
    fixture.detectChanges();

    cards = compiled.querySelectorAll('.projects__card');
    expect(cards.length).toBe(8);
    expect(component.displayedProjects().length).toBe(8);

    component.toggleShowAll();
    fixture.detectChanges();

    cards = compiled.querySelectorAll('.projects__card');
    expect(cards.length).toBe(totalCount);
    expect(component.displayedProjects().length).toBe(totalCount);
  });

  it('should render project titles in curated flagship order', () => {
    expect(component.projects()[0].title).toBe('ZEISS Recommendation Assistant');
    expect(component.projects()[1].title).toBe('FleetOps API');
    expect(component.projects()[2].id).toBe('farmflow');
    expect(component.projects()[3].id).toBe('work-fitness');
    expect(component.projects()[4].id).toBe('gatesight');
    expect(component.projects()[5].id).toBe('parkmesh');
    expect(component.projects()[6].id).toBe('skybook');
    expect(component.projects()[7].id).toBe('ledgerpulse');
  });

  it('should update canonical link and document title when opening and closing a case study', () => {
    const gateSight = component.projects().find((p) => p.id === 'gatesight')!;
    expect(gateSight).toBeTruthy();

    component.openCaseStudyModal(gateSight);
    expect(document.title).toContain('GateSight');
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://devyurivieira.vercel.app/projects/gatesight'
    );

    component.closeCaseStudyModal();
    expect(document.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://devyurivieira.vercel.app/'
    );
  });

  it('should filter projects by engineering track', () => {
    component.setFilter('backend');
    fixture.detectChanges();
    expect(component.displayedProjects().length).toBeGreaterThan(0);
    expect(component.displayedProjects().some((p) => p.id === 'fleetops-api')).toBe(true);

    component.setFilter('frontend');
    fixture.detectChanges();
    expect(component.displayedProjects().some((p) => p.id === 'work-fitness')).toBe(true);

    component.setFilter('all');
    fixture.detectChanges();
    expect(component.displayedProjects().length).toBe(5);
  });

  it('should render external project links securely with target _blank', () => {
    component.toggleShowAll();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const links = compiled.querySelectorAll('.projects__card-footer a');
    links.forEach((link) => {
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer');
    });
  });

  it('should render case study blocks (problem, solution, architectureDecisions, results) when present', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const firstCard = compiled.querySelector('.projects__card');
    expect(firstCard?.textContent).toContain('Desafio');
    expect(firstCard?.textContent).toContain('Solução');
    expect(firstCard?.textContent).toContain('Arquitetura');
    expect(firstCard?.textContent).toContain('Resultados');
  });

  it('should ensure all projects have complete case study fields populated', () => {
    component.projects().forEach((project) => {
      expect(project.problem).toBeTruthy();
      expect(project.solution).toBeTruthy();
      expect(project.architectureDecisions?.length).toBeGreaterThan(0);
      expect(project.results).toBeTruthy();
    });
  });

  it('should smooth scroll to top of projects section when collapsing', () => {
    component.toggleShowAll();
    expect(component.displayLimit()).toBe(8);

    component.toggleShowAll();
    expect(component.showAll()).toBe(true);

    const compiled = fixture.nativeElement as HTMLElement;
    const section = compiled.querySelector('app-section') || compiled;
    section.id = 'projects';

    let scrolled = false;
    section.scrollIntoView = ({ behavior, block }: ScrollIntoViewOptions = {}) => {
      if (behavior === 'smooth' && block === 'start') {
        scrolled = true;
      }
    };

    component.toggleShowAll();
    expect(component.showAll()).toBe(false);
    expect(component.displayLimit()).toBe(5);
    expect(scrolled).toBe(true);
  });

  it('should toggle architecture modal for confidential project', async () => {
    expect(component.architectureModalOpen()).toBe(false);

    const compiled = fixture.nativeElement as HTMLElement;
    const archBtn = compiled.querySelector('.projects__arch-btn') as HTMLButtonElement;
    expect(archBtn).toBeTruthy();

    archBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.architectureModalOpen()).toBe(true);

    const modal = compiled.querySelector('app-architecture-modal');
    expect(modal).toBeTruthy();

    component.closeArchitectureModal();
    fixture.detectChanges();
    expect(component.architectureModalOpen()).toBe(false);
  });

  it('should toggle FleetOps modal for fleetops-api project', async () => {
    expect(component.fleetOpsModalOpen()).toBe(false);

    const compiled = fixture.nativeElement as HTMLElement;
    const fleetOpsBtn = compiled.querySelector('.projects__fleetops-btn') as HTMLButtonElement;
    expect(fleetOpsBtn).toBeTruthy();

    fleetOpsBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.fleetOpsModalOpen()).toBe(true);

    const modal = compiled.querySelector('app-fleetops-modal');
    expect(modal).toBeTruthy();

    component.closeFleetOpsModal();
    fixture.detectChanges();
    expect(component.fleetOpsModalOpen()).toBe(false);
  });

  it('should toggle FarmFlow modal for farmflow project', async () => {
    expect(component.farmFlowModalOpen()).toBe(false);

    const compiled = fixture.nativeElement as HTMLElement;
    const farmFlowBtn = compiled.querySelector('.projects__farmflow-btn') as HTMLButtonElement;
    expect(farmFlowBtn).toBeTruthy();

    farmFlowBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(component.farmFlowModalOpen()).toBe(true);

    const modal = compiled.querySelector('app-farmflow-modal');
    expect(modal).toBeTruthy();

    component.closeFarmFlowModal();
    fixture.detectChanges();
    expect(component.farmFlowModalOpen()).toBe(false);
  });

  it('should toggle CaseStudyModal when case summary box is clicked', () => {
    expect(component.selectedCaseStudyProject()).toBeNull();

    const compiled = fixture.nativeElement as HTMLElement;
    const caseSummaryBtn = compiled.querySelector('.projects__case-summary') as HTMLButtonElement;
    expect(caseSummaryBtn).toBeTruthy();

    caseSummaryBtn.click();
    fixture.detectChanges();
    expect(component.selectedCaseStudyProject()).toBeTruthy();

    const modal = compiled.querySelector('app-case-study-modal');
    expect(modal).toBeTruthy();

    component.closeCaseStudyModal();
    fixture.detectChanges();
    expect(component.selectedCaseStudyProject()).toBeNull();
  });

  it('should dismiss active CaseStudyModal when opening deep dossier modals', () => {
    component.openCaseStudyModal(component.projects()[0]);
    expect(component.selectedCaseStudyProject()).toBeTruthy();

    component.openFleetOpsModal();
    expect(component.selectedCaseStudyProject()).toBeNull();
    expect(component.fleetOpsModalOpen()).toBe(true);

    component.openCaseStudyModal(component.projects()[0]);
    component.openFarmFlowModal();
    expect(component.selectedCaseStudyProject()).toBeNull();
    expect(component.farmFlowModalOpen()).toBe(true);

    component.openCaseStudyModal(component.projects()[0]);
    component.openArchitectureModal();
    expect(component.selectedCaseStudyProject()).toBeNull();
    expect(component.architectureModalOpen()).toBe(true);
  });

  it('should render impact pills and spotlight attributes on project cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const pillsList = compiled.querySelector('.projects__impact-pills');
    const pills = compiled.querySelectorAll('.projects__impact-pill');
    expect(pillsList?.getAttribute('aria-label')).toBe('Métricas de impacto do projeto');
    expect(pills.length).toBeGreaterThan(0);
    expect(compiled.querySelector('.projects__card')?.classList.contains('has-spotlight')).toBe(true);
  });

  it('should lazy-load English and Spanish project dictionaries on demand and localize aria labels', async () => {
    const i18n = TestBed.inject(I18nService);
    const compiled = fixture.nativeElement as HTMLElement;

    i18n.setLang('en');
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r, 20));
    fixture.detectChanges();

    expect(component.labels().impactMetricsAria).toBe('Key impact metrics');
    expect(compiled.querySelector('.projects__impact-pills')?.getAttribute('aria-label')).toBe('Key impact metrics');
    expect(component.projects()[0].title).toBe('ZEISS Recommendation Assistant');

    i18n.setLang('es');
    fixture.detectChanges();
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r, 20));
    fixture.detectChanges();

    expect(component.labels().impactMetricsAria).toBe('Métricas de impacto del proyecto');
    expect(compiled.querySelector('.projects__impact-pills')?.getAttribute('aria-label')).toBe('Métricas de impacto del proyecto');
  });

  it('should sync modal state reactively on browser popstate navigation', () => {
    const ledgerPulse = component.projects().find((p) => p.id === 'ledgerpulse')!;
    component.openCaseStudyModal(ledgerPulse);
    expect(component.selectedCaseStudyProject()?.id).toBe('ledgerpulse');
    expect(window.location.pathname).toBe('/projects/ledgerpulse');

    history.replaceState(null, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
    expect(component.selectedCaseStudyProject()).toBeNull();
  });
});

