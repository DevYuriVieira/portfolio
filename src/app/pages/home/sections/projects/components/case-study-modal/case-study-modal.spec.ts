import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nService } from '@core';
import { CaseStudyModal } from './case-study-modal';
import { Project } from '../../project.model';

const MOCK_PROJECT: Project = {
  id: 'fleetops-api',
  title: 'FleetOps API',
  category: 'Backend .NET',
  contextTag: 'Backend Distribuído',
  description: 'Motor backend para logística.',
  problem: 'Inconsistência dual-write entre banco relacional e mensageria.',
  solution: 'Transactional Outbox com RabbitMQ e lock otimista.',
  architectureDecisions: [
    'Clean Architecture + DDD em 5 bounded contexts',
    'Outbox Pattern no PostgreSQL 18',
  ],
  results: '300 testes aprovados e 278 RPS sustentados.',
  technologies: ['.NET 10', 'C# 14', 'PostgreSQL 18', 'RabbitMQ'],
  links: {
    github: 'https://github.com/DevYuriVieira/fleetops-api',
  },
};

describe('CaseStudyModal', () => {
  let component: CaseStudyModal;
  let fixture: ComponentFixture<CaseStudyModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CaseStudyModal],
    }).compileComponents();

    fixture = TestBed.createComponent(CaseStudyModal);
    component = fixture.componentInstance;
    component.project = MOCK_PROJECT;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render project title, context tag and all 4 case study sections', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.case-modal__title')?.textContent).toContain('FleetOps API');
    expect(compiled.querySelector('.case-modal__badge--accent')?.textContent).toContain('Backend Distribuído');

    expect(compiled.querySelector('.case-modal__section--challenge')?.textContent).toContain(MOCK_PROJECT.problem);
    expect(compiled.querySelector('.case-modal__section--solution')?.textContent).toContain(MOCK_PROJECT.solution);
    expect(compiled.querySelector('.case-modal__section--arch')?.textContent).toContain('Clean Architecture + DDD');
    expect(compiled.querySelector('.case-modal__section--results')?.textContent).toContain(MOCK_PROJECT.results);
  });

  it('should emit close when close button, backdrop, or ESC key is pressed', () => {
    let closed = false;
    component.close.subscribe(() => {
      closed = true;
    });

    component.closeModal();
    expect(closed).toBe(true);

    closed = false;
    component.onEscape();
    expect(closed).toBe(true);

    closed = false;
    const backdrop = fixture.nativeElement.querySelector('.case-modal-backdrop') as HTMLElement;
    backdrop.click();
    expect(closed).toBe(true);
  });

  it('should emit openFleetOps when deep dossier button is clicked', () => {
    let opened = false;
    component.openFleetOps.subscribe(() => {
      opened = true;
    });

    component.onOpenFleetOps();
    expect(opened).toBe(true);
  });

  it('should emit openFarmFlow when farmflow dossier button is clicked', () => {
    let opened = false;
    component.openFarmFlow.subscribe(() => {
      opened = true;
    });

    component.onOpenFarmFlow();
    expect(opened).toBe(true);
  });

  it('should emit openArchitecture when architecture diagram button is clicked', () => {
    let opened = false;
    component.openArchitecture.subscribe(() => {
      opened = true;
    });

    component.onOpenArchitecture();
    expect(opened).toBe(true);
  });

  it('should copy direct case study link and toggle linkCopied state', async () => {
    await component.copyCaseUrl();
    expect(component.linkCopied()).toBe(true);
  });

  it('should render lazy UI preview frame when previewImage is provided and close lightbox before modal on Escape', () => {
    fixture.componentRef.setInput('project', {
      ...MOCK_PROJECT,
      previewImage: '/assets/projects/ledgerpulse-console.webp',
      previewCaption: 'LedgerPulse Console',
    });
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const previewImg = compiled.querySelector('.case-modal__preview-img') as HTMLImageElement;
    expect(previewImg).toBeTruthy();
    expect(previewImg.getAttribute('loading')).toBe('lazy');

    let closed = false;
    component.close.subscribe(() => {
      closed = true;
    });

    component.togglePreviewZoom();
    fixture.detectChanges();
    expect(compiled.querySelector('.case-modal__lightbox')).toBeTruthy();

    component.onEscape();
    expect(component.previewZoomed()).toBe(false);
    expect(closed).toBe(false);

    component.onEscape();
    expect(closed).toBe(true);
  });

  it('should render top impact pills, append lang param to share URL when not pt-BR, and emit prev/next navigation', () => {
    const i18n = TestBed.inject(I18nService);
    fixture.componentRef.setInput('project', {
      ...MOCK_PROJECT,
      impactMetrics: ['300 tests', '278 RPS', 'Zero dual-writes'],
    });
    fixture.componentRef.setInput('prevProjectTitle', 'ZEISS Recommendation Assistant');
    fixture.componentRef.setInput('nextProjectTitle', 'FarmFlow');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const pills = compiled.querySelectorAll('.case-modal__impact-pill');
    expect(pills.length).toBe(3);

    i18n.setLang('pt-BR');
    expect(component.buildShareUrl()).toContain('/projects/fleetops-api');
    expect(component.buildShareUrl()).not.toContain('?lang=');

    i18n.setLang('en');
    expect(component.buildShareUrl()).toContain('/projects/fleetops-api?lang=en');

    let prevEmitted = false;
    let nextEmitted = false;
    component.navigatePrev.subscribe(() => {
      prevEmitted = true;
    });
    component.navigateNext.subscribe(() => {
      nextEmitted = true;
    });

    const navBtns = compiled.querySelectorAll('.case-modal__nav-btn') as NodeListOf<HTMLButtonElement>;
    navBtns[0].click();
    navBtns[1].click();
    expect(prevEmitted).toBe(true);
    expect(nextEmitted).toBe(true);

    prevEmitted = false;
    component.onArrowLeft(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    expect(prevEmitted).toBe(true);
  });
});

