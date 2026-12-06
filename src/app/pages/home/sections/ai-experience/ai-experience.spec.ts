import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AiExperienceSection } from './ai-experience';
import { AI_MANIFESTO_DATA } from './ai-experience.data';

describe('AiExperienceSection', () => {
  let component: AiExperienceSection;
  let fixture: ComponentFixture<AiExperienceSection>;

  beforeEach(async () => {
    localStorage.setItem('portfolio-lang', 'pt-BR');
    await TestBed.configureTestingModule({
      imports: [AiExperienceSection],
    }).compileComponents();

    fixture = TestBed.createComponent(AiExperienceSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
    document.getElementById('projects')?.remove();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the badge', () => {
    const badge = fixture.nativeElement.querySelector('.ai__badge');
    expect(badge?.textContent?.trim()).toBe(AI_MANIFESTO_DATA.badge);
  });

  it('should render the title', () => {
    const title = fixture.nativeElement.querySelector('.ai__title');
    expect(title?.textContent).toContain(AI_MANIFESTO_DATA.title);
  });

  it('should render the manifesto text', () => {
    const manifesto = fixture.nativeElement.querySelector('.ai__manifesto');
    expect(manifesto?.textContent).toContain('automação');
  });

  it('should render the closing statement', () => {
    const closing = fixture.nativeElement.querySelector('.ai__closing-text');
    expect(closing?.textContent).toContain('pragmática');
  });

  it('should have the neural canvas component', () => {
    const canvas = fixture.nativeElement.querySelector('app-neural-canvas');
    expect(canvas).toBeTruthy();
  });

  it('should hydrate deferred projects placeholder before dispatching open-case event', () => {
    vi.useFakeTimers();

    const placeholder = document.createElement('div');
    placeholder.id = 'projects';
    placeholder.className = 'home__section-placeholder';
    document.body.appendChild(placeholder);

    let hydrated = false;
    let openedId: string | null = null;
    const onHydrate = () => {
      hydrated = true;
    };
    const onOpen = (event: Event) => {
      openedId = (event as CustomEvent<{ projectId?: string }>).detail?.projectId ?? null;
    };

    window.addEventListener('portfolio:hydrate-sections', onHydrate);
    window.addEventListener('portfolio:open-case', onOpen);

    component.openProjectCase('gatesight');
    expect(hydrated).toBe(true);
    expect(openedId).toBeNull();

    vi.advanceTimersByTime(80);
    expect(openedId).toBe('gatesight');

    window.removeEventListener('portfolio:hydrate-sections', onHydrate);
    window.removeEventListener('portfolio:open-case', onOpen);
  });

  it('should dispatch open-case immediately when projects section is already hydrated', () => {
    const hydratedEl = document.createElement('div');
    hydratedEl.id = 'projects';
    document.body.appendChild(hydratedEl);

    let openedId: string | null = null;
    const onOpen = (event: Event) => {
      openedId = (event as CustomEvent<{ projectId?: string }>).detail?.projectId ?? null;
    };
    window.addEventListener('portfolio:open-case', onOpen);

    component.openProjectCase('zeiss-recommendation-assistant');
    expect(openedId).toBe('zeiss-recommendation-assistant');

    window.removeEventListener('portfolio:open-case', onOpen);
  });
});
