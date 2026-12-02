import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { ScrollProgress } from './scroll-progress';

describe('ScrollProgress', () => {
  let fixture: ComponentFixture<ScrollProgress>;
  let component: ScrollProgress;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrollProgress],
    }).compileComponents();

    fixture = TestBed.createComponent(ScrollProgress);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with zero progress at top', () => {
    expect(component).toBeTruthy();
    expect(component.progress()).toBe(0);
  });

  it('should clamp scroll progress between 0 and 1', () => {
    Object.defineProperty(document.documentElement, 'scrollHeight', {
      configurable: true,
      value: 2000,
    });
    Object.defineProperty(window, 'innerHeight', {
      configurable: true,
      value: 1000,
    });
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 500,
    });

    component.onScroll();
    expect(component.progress()).toBe(0.5);

    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 1500,
    });

    component.onScroll();
    expect(component.progress()).toBe(1);
  });
});
