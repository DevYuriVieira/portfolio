import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { ExperienceSection } from './experience';
import { EXPERIENCE_MILESTONES, EXPERIENCE_SECTION_DATA } from './experience.data';

describe('ExperienceSection', () => {
  let component: ExperienceSection;
  let fixture: ComponentFixture<ExperienceSection>;

  beforeEach(async () => {
    localStorage.setItem('portfolio-lang', 'pt-BR');
    await TestBed.configureTestingModule({
      imports: [ExperienceSection],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ExperienceSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should expose section data and milestones correctly', () => {
    expect(component.data().title).toBe(EXPERIENCE_SECTION_DATA.title);
    expect(component.data().eyebrow).toBe(EXPERIENCE_SECTION_DATA.eyebrow);
    expect(component.milestones().length).toBe(EXPERIENCE_MILESTONES.length);
  });

  it('should render highlighted timeline items initially and all items when expanded', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const highlightedCount = EXPERIENCE_MILESTONES.filter((m) => m.highlighted).length;
    let items = compiled.querySelectorAll('.experience__item');

    expect(items.length).toBe(highlightedCount);

    component.toggleMilestones();
    fixture.detectChanges();

    items = compiled.querySelectorAll('.experience__item');
    expect(items.length).toBe(EXPERIENCE_MILESTONES.length);
  });

  it('should expose milestones in reverse chronological order (most recent first)', () => {
    expect(component.milestones()[0].id).toBe('personal-projects');
    expect(component.milestones()[0].year).toBe('2026 – Presente');
    const lastIndex = EXPERIENCE_MILESTONES.length - 1;
    expect(component.milestones()[lastIndex].id).toBe('production-engineering-degree');
    expect(component.milestones()[lastIndex].year).toBe('2017 – 2022');
  });

  it('should expose and render current focus active learning cards with top light trail', () => {
    expect(component.currentFocus()).toBeTruthy();
    expect(component.currentFocus().items.length).toBe(5);
    const compiled = fixture.nativeElement as HTMLElement;
    const focusCards = compiled.querySelectorAll('.experience__focus-card');
    expect(focusCards.length).toBe(5);
    const lightTrails = compiled.querySelectorAll('.experience__focus-trail');
    expect(lightTrails.length).toBe(5);

    expect(component.activeFocusIndex()).toBe(0);
    component.nextFocus();
    expect(component.activeFocusIndex()).toBeGreaterThan(0);
    component.prevFocus();
    expect(component.activeFocusIndex()).toBe(0);
    component.selectFocus(3);
    expect(component.activeFocusIndex()).toBe(3);
  });

  it('should render milestone tags and highlight prominent milestones in the DOM', () => {
    component.toggleMilestones();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const highlightedItems = compiled.querySelectorAll('.experience__item--highlighted');
    expect(highlightedItems.length).toBeGreaterThan(0);

    const tags = compiled.querySelectorAll('.experience__tag');
    expect(tags.length).toBe(EXPERIENCE_MILESTONES.length);

    const highlightedTags = compiled.querySelectorAll('.experience__tag--highlighted');
    expect(highlightedTags.length).toBe(highlightedItems.length);
  });

  it('should filter milestones by career vs academic tracks and render verified certifications strip', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('IA em Ação: RAG');
    expect(compiled.textContent).toContain('Agentes Inteligentes com IA');
    expect(compiled.textContent).toContain('PUC-Rio');
    expect(compiled.textContent).toContain('Containers na Prática');
    expect(compiled.textContent).toContain('Mackenzie');
    expect(compiled.textContent).toContain('Cloud Aplicada');
    expect(compiled.textContent).toContain('Venturus');
    expect(compiled.textContent).toContain('Lean Six Sigma White Belt');
    expect(compiled.querySelectorAll('.experience__cert-card').length).toBe(9);
    expect(compiled.querySelectorAll('.experience__cert-badge').length).toBe(9);
    expect(compiled.querySelectorAll('a.experience__cert-card--verified').length).toBe(5);

    component.setTrackFilter('career');
    fixture.detectChanges();
    expect(component.displayedMilestones().every((m) => m.categoryType === 'career')).toBe(true);
    expect(component.displayedMilestones().length).toBe(3);

    component.setTrackFilter('academic');
    fixture.detectChanges();
    expect(component.displayedMilestones().every((m) => m.categoryType === 'academic')).toBe(true);
    expect(component.displayedMilestones().length).toBe(2);
  });
});
