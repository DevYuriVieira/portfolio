import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { I18nService, SupportedLang } from '@core';

interface MarqueeItem {
  readonly label: string;
  readonly accent?: boolean;
}

interface MarqueeI18n {
  readonly eyebrow: string;
  readonly ariaLabel: string;
  readonly items: readonly MarqueeItem[];
}

const MARQUEE_I18N: Record<SupportedLang, MarqueeI18n> = {
  'pt-BR': {
    eyebrow: 'STACK DE PRODUÇÃO & ENGENHARIA',
    ariaLabel: 'Principais tecnologias e indicadores de produção',
    items: [
      { label: 'Java 21 Virtual Threads' },
      { label: 'Spring Boot 4.2' },
      { label: 'C# 14 · .NET 10' },
      { label: 'AWS S3 · SQS · Terraform OIDC', accent: true },
      { label: 'Angular 22 Zoneless Signals' },
      { label: 'React 19 · Three.js 3D' },
      { label: 'PostgreSQL 17/18 RLS' },
      { label: 'Redis 7.4 Lua Leases' },
      { label: 'ONNX Edge (22,05 ns · 0 B)' },
      { label: 'OpenTelemetry & Jaeger' },
      { label: '2.100+ Testes Automatizados', accent: true },
    ],
  },
  en: {
    eyebrow: 'PRODUCTION STACK & ENGINEERING SIGNALS',
    ariaLabel: 'Core production technologies and engineering metrics',
    items: [
      { label: 'Java 21 Virtual Threads' },
      { label: 'Spring Boot 4.2' },
      { label: 'C# 14 · .NET 10' },
      { label: 'AWS S3 · SQS · Terraform OIDC', accent: true },
      { label: 'Angular 22 Zoneless Signals' },
      { label: 'React 19 · Three.js 3D' },
      { label: 'PostgreSQL 17/18 RLS' },
      { label: 'Redis 7.4 Lua Leases' },
      { label: 'ONNX Edge (22.05 ns · 0 B)' },
      { label: 'OpenTelemetry & Jaeger' },
      { label: '2,100+ Automated Tests', accent: true },
    ],
  },
  es: {
    eyebrow: 'STACK DE PRODUCCIÓN & INGENIERÍA',
    ariaLabel: 'Tecnologías principales y métricas de producción',
    items: [
      { label: 'Java 21 Virtual Threads' },
      { label: 'Spring Boot 4.2' },
      { label: 'C# 14 · .NET 10' },
      { label: 'AWS S3 · SQS · Terraform OIDC', accent: true },
      { label: 'Angular 22 Zoneless Signals' },
      { label: 'React 19 · Three.js 3D' },
      { label: 'PostgreSQL 17/18 RLS' },
      { label: 'Redis 7.4 Lua Leases' },
      { label: 'ONNX Edge (22,05 ns · 0 B)' },
      { label: 'OpenTelemetry & Jaeger' },
      { label: '2.100+ Pruebas Automatizadas', accent: true },
    ],
  },
};

@Component({
  selector: 'app-tech-marquee',
  standalone: true,
  templateUrl: './tech-marquee.html',
  styleUrl: './tech-marquee.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TechMarquee {
  private readonly i18n = inject(I18nService);
  readonly data = computed(() => MARQUEE_I18N[this.i18n.currentLang()] ?? MARQUEE_I18N['pt-BR']);
}
