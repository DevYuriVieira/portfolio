import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { AboutSection } from './about';
import { ENGINEERING_PRINCIPLES } from './about.data';

describe('AboutSection', () => {
  let component: AboutSection;
  let fixture: ComponentFixture<AboutSection>;

  beforeEach(async () => {
    localStorage.setItem('portfolio-lang', 'pt-BR');
    await TestBed.configureTestingModule({
      imports: [AboutSection],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should render all 3 visual blocks (Header, Journey, Philosophy)', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.about__header')).toBeTruthy();
    expect(compiled.querySelector('.about__journey')).toBeTruthy();
    expect(compiled.querySelector('.about__philosophy')).toBeTruthy();
  });

  it('should render all engineering principles cards', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const cards = compiled.querySelectorAll('.about__principle-card');
    expect(cards.length).toBe(ENGINEERING_PRINCIPLES.length);
  });

  it('should display correct principle titles', () => {
    expect(component.principles()[0].title).toBe('Contrato de API e DTOs');
    expect(component.principles()[1].title).toBe('Integridade Transacional');
  });

  it('should render editorial portrait showcase with lazy loading and Remote/Hybrid/On-site status', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const card = compiled.querySelector('.about__portrait-card');
    const avatar = compiled.querySelector('.about__avatar') as HTMLImageElement;
    expect(card).toBeTruthy();
    expect(avatar).toBeTruthy();
    expect(avatar.getAttribute('src')).toBe('/assets/profile/yuri-vieira.webp');
    expect(avatar.getAttribute('loading')).toBe('lazy');
    expect(compiled.querySelector('.about__identity-status')?.textContent).toContain(
      '100% Remoto · Híbrido · Presencial',
    );
  });
});
