import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { I18nService } from '@core';
import { BootLoader } from './boot-loader';

describe('BootLoader', () => {
  let fixture: ComponentFixture<BootLoader>;
  let component: BootLoader;
  let i18n: I18nService;

  beforeEach(async () => {
    sessionStorage.removeItem('portfolio:boot-shown');
    document.documentElement.classList.remove('a11y-reduced-motion');

    await TestBed.configureTestingModule({
      imports: [BootLoader],
    }).compileComponents();

    i18n = TestBed.inject(I18nService);
    i18n.setLang('pt-BR');
  });

  afterEach(() => {
    sessionStorage.removeItem('portfolio:boot-shown');
    document.documentElement.classList.remove('a11y-reduced-motion');
    vi.useRealTimers();
  });

  it('should render on first visit and localize copy', () => {
    fixture = TestBed.createComponent(BootLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.visible()).toBe(true);
    expect(sessionStorage.getItem('portfolio:boot-shown')).toBe('1');
    expect(component.activePhase()).toBe('Carregando portfólio');

    i18n.setLang('en');
    fixture.detectChanges();
    expect(component.labels().role).toBe('Software Engineer');
    expect(component.activePhase()).toBe('Loading portfolio');
  });

  it('should skip boot animation when already shown in current session', () => {
    sessionStorage.setItem('portfolio:boot-shown', '1');

    fixture = TestBed.createComponent(BootLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.visible()).toBe(false);
  });

  it('should skip boot animation when reduced motion class is active', () => {
    document.documentElement.classList.add('a11y-reduced-motion');

    fixture = TestBed.createComponent(BootLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.visible()).toBe(false);
  });

  it('should dismiss cleanly when Escape is pressed', () => {
    vi.useFakeTimers();

    fixture = TestBed.createComponent(BootLoader);
    component = fixture.componentInstance;
    fixture.detectChanges();

    expect(component.visible()).toBe(true);

    component.onEscape();
    expect(component.exiting()).toBe(true);
    expect(component.progress()).toBe(100);

    vi.advanceTimersByTime(400);
    expect(component.visible()).toBe(false);
  });
});
