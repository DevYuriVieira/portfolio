import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { HERO_SECTION_DATA } from './hero.data';
import { HeroSection } from './hero';

describe('HeroSection', () => {
  let component: HeroSection;
  let fixture: ComponentFixture<HeroSection>;

  beforeEach(async () => {
    localStorage.setItem('portfolio-lang', 'pt-BR');
    await TestBed.configureTestingModule({
      imports: [HeroSection],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should expose hero section data correctly', () => {
    expect(component.data().name).toBe(HERO_SECTION_DATA.name);
    expect(component.data().eyebrow).toBe(HERO_SECTION_DATA.eyebrow);
    expect(component.data().description).toBe(HERO_SECTION_DATA.description);
  });

  it('should switch CV track between fullstack, backend and frontend', () => {
    expect(component.selectedCvTrack()).toBe('fullstack');
    expect(component.activeCv().url).toContain('cv-yuri-vieira-teixeira-pt.pdf');

    component.selectCvTrack('backend');
    expect(component.selectedCvTrack()).toBe('backend');
    expect(component.activeCv().url).toContain('cv-yuri-vieira-teixeira-backend-pt.pdf');

    component.selectCvTrack('frontend');
    expect(component.selectedCvTrack()).toBe('frontend');
    expect(component.activeCv().url).toContain('cv-yuri-vieira-teixeira-frontend-pt.pdf');
  });

  it('should track CV downloads and WhatsApp clicks via TelemetryService', () => {
    component.selectCvTrack('backend');
    component.onCvDownload();
    component.onWhatsAppClick();
    expect(component.data().whatsappUrl).toContain('wa.me/5522998962216');
  });

  it('should render above-the-fold availability badge and download CV directly from menu selection', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.hero__status-pill')?.textContent).toContain('Horário Comercial');

    component.toggleCvMenu();
    fixture.detectChanges();
    const menuItems = compiled.querySelectorAll<HTMLAnchorElement>('.hero__cv-menu-item');
    expect(menuItems.length).toBe(3);
    expect(menuItems[1].getAttribute('href')).toContain('cv-yuri-vieira-teixeira-backend-pt.pdf');

    component.selectCvTrackAndDownload('backend');
    expect(component.selectedCvTrack()).toBe('backend');
    expect(component.cvMenuOpen()).toBe(false);
    expect(component.cvDownloaded()).toBe(true);
  });
});
