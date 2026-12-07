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
    eyebrow: 'TECNOLOGIAS PRINCIPAIS',
    ariaLabel: 'Principais tecnologias e indicadores de engenharia',
    items: [
      { label: 'Java 17/21 · Spring Boot' },
      { label: 'C# 14 · .NET 10' },
      { label: 'TypeScript' },
      { label: 'React 19 · React Native' },
      { label: 'Angular 22' },
      { label: 'Python · Django' },
      { label: 'AWS (S3 · SQS · ECS) · Terraform', accent: true },
      { label: 'PostgreSQL 16/17/18 (RLS)' },
      { label: 'Redis 7 · RabbitMQ · MQTT' },
      { label: 'Docker · GitHub Actions' },
      { label: 'Keycloak OIDC · OAuth 2.0' },
      { label: 'ONNX Runtime · Three.js' },
      { label: 'OpenTelemetry · Jaeger' },
      { label: 'Vitest · Playwright · xUnit · JUnit 5' },
      { label: '2.100+ Testes Automatizados', accent: true },
    ],
  },
  en: {
    eyebrow: 'CORE TECHNOLOGIES',
    ariaLabel: 'Core production technologies and engineering metrics',
    items: [
      { label: 'Java 17/21 · Spring Boot' },
      { label: 'C# 14 · .NET 10' },
      { label: 'TypeScript' },
      { label: 'React 19 · React Native' },
      { label: 'Angular 22' },
      { label: 'Python · Django' },
      { label: 'AWS (S3 · SQS · ECS) · Terraform', accent: true },
      { label: 'PostgreSQL 16/17/18 (RLS)' },
      { label: 'Redis 7 · RabbitMQ · MQTT' },
      { label: 'Docker · GitHub Actions' },
      { label: 'Keycloak OIDC · OAuth 2.0' },
      { label: 'ONNX Runtime · Three.js' },
      { label: 'OpenTelemetry · Jaeger' },
      { label: 'Vitest · Playwright · xUnit · JUnit 5' },
      { label: '2,100+ Automated Tests', accent: true },
    ],
  },
  es: {
    eyebrow: 'TECNOLOGÍAS PRINCIPALES',
    ariaLabel: 'Tecnologías principales e indicadores de ingeniería',
    items: [
      { label: 'Java 17/21 · Spring Boot' },
      { label: 'C# 14 · .NET 10' },
      { label: 'TypeScript' },
      { label: 'React 19 · React Native' },
      { label: 'Angular 22' },
      { label: 'Python · Django' },
      { label: 'AWS (S3 · SQS · ECS) · Terraform', accent: true },
      { label: 'PostgreSQL 16/17/18 (RLS)' },
      { label: 'Redis 7 · RabbitMQ · MQTT' },
      { label: 'Docker · GitHub Actions' },
      { label: 'Keycloak OIDC · OAuth 2.0' },
      { label: 'ONNX Runtime · Three.js' },
      { label: 'OpenTelemetry · Jaeger' },
      { label: 'Vitest · Playwright · xUnit · JUnit 5' },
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
