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

  it('should render editorial portrait with lazy loading, status line, and 3 metadata columns', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const portrait = compiled.querySelector('.about__portrait');
    const avatar = compiled.querySelector('.about__avatar') as HTMLImageElement;
    const metaItems = compiled.querySelectorAll('.about__meta-item');
    expect(portrait).toBeTruthy();
    expect(compiled.querySelector('.about__portrait-card')).toBeNull();
    expect(avatar).toBeTruthy();
    expect(avatar.getAttribute('src')).toBe('/assets/profile/yuri-vieira.webp');
    expect(avatar.getAttribute('loading')).toBe('lazy');
    expect(compiled.querySelector('.about__status-line')?.textContent).toContain(
      'Disponível (Horário Comercial) · CLT / PJ / B2B · Remoto, Híbrido ou Mudança · Nova Friburgo, RJ',
    );
    expect(metaItems.length).toBe(3);
  });
});
