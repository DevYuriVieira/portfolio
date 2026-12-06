import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nService } from '@core';
import { TechMarquee } from './tech-marquee';

describe('TechMarquee', () => {
  beforeEach(async () => {
    localStorage.setItem('portfolio-lang', 'pt-BR');
    await TestBed.configureTestingModule({
      imports: [TechMarquee],
    }).compileComponents();
  });

  it('should render localized stack signals across pt-BR, en, and es', () => {
    const i18n = TestBed.inject(I18nService);
    const fixture = TestBed.createComponent(TechMarquee);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('2.100+ Testes Automatizados');
    expect(el.textContent).toContain('AWS S3 · SQS · Terraform OIDC');

    i18n.setLang('en');
    fixture.detectChanges();
    expect(el.textContent).toContain('2,100+ Automated Tests');

    i18n.setLang('es');
    fixture.detectChanges();
    expect(el.textContent).toContain('2.100+ Pruebas Automatizadas');
  });
});
