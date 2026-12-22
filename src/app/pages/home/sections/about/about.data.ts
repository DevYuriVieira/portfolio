import { SupportedLang } from '@core';
import { AboutBlock, AboutHighlightItem, AboutProfileCard, EngineeringPrinciple } from './about.model';

interface AboutI18n {
  eyebrow: string;
  title: string;
  intro: string;
  highlights: readonly AboutHighlightItem[];
  journeyTitle: string;
  howIWorkTitle: string;
  howIWorkDescription: string;
  profile: AboutProfileCard;
  blocks: readonly AboutBlock[];
  principles: readonly EngineeringPrinciple[];
}

const ABOUT_I18N: Record<SupportedLang, AboutI18n> = {
  'pt-BR': {
    eyebrow: 'Sobre mim',
    title: 'Engenharia de Software & Visão Sistêmica',
    intro:
      'Minha trajetória na tecnologia une a visão analítica da Engenharia de Produção ao rigor prático do desenvolvimento de software full-stack.',
    highlights: [
      { label: 'Formação', value: 'Eng. de Produção · Pós Eng. Software' },
      { label: 'Trajetória', value: '910h+ Residência · Instrutor SENAI' },
      { label: 'Stack Core', value: 'Java · .NET · TypeScript · AWS' },
    ],
    journeyTitle: 'Trajetória & Foco',
    howIWorkTitle: 'Como Trabalho',
    howIWorkDescription:
      'Decisões e práticas de engenharia que guiam meu desenvolvimento no dia a dia.',
    profile: {
      imageSrc: '/assets/profile/yuri-vieira.webp',
      imageAlt: 'Retrato profissional de Yuri Vieira Teixeira',
      statusLine: 'Disponível (Horário Comercial) · CLT / PJ / B2B · Remoto, Híbrido ou Mudança · Nova Friburgo, RJ',
    },
    blocks: [
      {
        id: 'how-i-build',
        label: 'Visão de Engenharia de Produção',
        text: 'Minha base em Engenharia de Produção moldou minha abordagem técnica: antes de escrever código, mapeio o fluxo real de ponta a ponta com Lean, PDCA e análise de causa raiz para atacar o gargalo certo e evitar retrabalho.',
      },
      {
        id: 'who-i-am',
        label: 'Mentalidade de Produção & Produto',
        text: 'Projeto software pensando no dia seguinte ao deploy: contratos de API explícitos, integridade transacional sob concorrência, observabilidade nativa e código modular fácil de evoluir em equipe.',
      },
      {
        id: 'systemic-differentiator',
        label: 'Didática & Alinhamento Técnico',
        text: 'A vivência como instrutor técnico e em entregas corporativas me deu clareza para traduzir decisões de arquitetura entre negócio, produto e engenharia por meio de ADRs, code reviews objetivos e comunicação direta.',
      },
    ],
    principles: [
      {
        id: 'clean-architecture',
        title: 'Contrato de API e DTOs',
        description:
          'Especificação explícita de contratos REST, DTOs imutáveis, validação de entrada e códigos de erro RFC 9457 antes de expor endpoints.',
      },
      {
        id: 'communication-first',
        title: 'Integridade Transacional',
        description:
          'Consistência sob concorrência com transações ACID, Transactional Outbox, locks distribuídos em Redis Lua, FOR UPDATE SKIP LOCKED e consumidores idempotentes.',
      },
      {
        id: 'systems-thinking',
        title: 'Arquitetura Modular',
        description:
          'Isolamento de domínio com Clean e Hexagonal Architecture, fronteiras de módulos validadas em build (ArchUnit) e infraestrutura desacoplada por portas e adaptadores.',
      },
      {
        id: 'maintainability',
        title: 'Qualidade e Observabilidade',
        description:
          'Testes automatizados em camadas (unitários, mutação PITest, integração com Testcontainers e E2E com Playwright/Axe) combinados com rastreamento OpenTelemetry.',
      },
      {
        id: 'value-delivery',
        title: 'Alinhamento de Equipe',
        description:
          'Documentação de decisões técnicas (ADRs), code reviews objetivos e comunicação direta para evitar abstrações prematuras.',
      },
      {
        id: 'simplicity-scalability',
        title: 'Análise de Causa Raiz',
        description:
          'Uso de Lean, PDCA e benchmarks empíricos (k6, BenchmarkDotNet) para atacar gargalos reais antes de otimizar.',
      },
    ],
  },
  en: {
    eyebrow: 'About me',
    title: 'Software Engineering & Systems Thinking',
    intro:
      'My journey in technology combines the analytical mindset of Production Engineering with the practical rigor of full-stack software development.',
    highlights: [
      { label: 'Education', value: 'B.S. Industrial Eng. · Postgrad SWE' },
      { label: 'Background', value: '910h+ Tech Residency · SENAI Instructor' },
      { label: 'Core Stack', value: 'Java · .NET · TypeScript · AWS' },
    ],
    journeyTitle: 'Journey & Focus',
    howIWorkTitle: 'How I Work',
    howIWorkDescription:
      'Engineering practices and principles that guide my daily software development.',
    profile: {
      imageSrc: '/assets/profile/yuri-vieira.webp',
      imageAlt: 'Portrait of Yuri Vieira Teixeira, Software Engineer',
      statusLine: 'Available (Business Hours) · B2B / EOR · Remote, Hybrid or Relocation · Rio de Janeiro (UTC-3)',
    },
    blocks: [
      {
        id: 'how-i-build',
        label: 'Systems Engineering Lens',
        text: 'My Industrial Engineering background shaped how I solve technical problems: before writing code, I map end-to-end workflows with Lean, PDCA, and root cause analysis to tackle the real bottleneck and eliminate rework.',
      },
      {
        id: 'who-i-am',
        label: 'Production & Ownership Mindset',
        text: 'I design software for day-two operations: explicit API contracts, concurrency-safe transactions, practical observability, and modular architectures that teams can evolve confidently.',
      },
      {
        id: 'systemic-differentiator',
        label: 'Clarity & Team Alignment',
        text: 'My background as a technical instructor and enterprise delivery engineer translates dense architectural trade-offs into crisp ADRs, focused code reviews, and smooth collaboration with product teams.',
      },
    ],
    principles: [
      {
        id: 'clean-architecture',
        title: 'API Contracts & DTOs',
        description:
          'Explicit REST contracts, immutable DTOs, strict input validation, and RFC 9457 error semantics defined before writing controllers.',
      },
      {
        id: 'communication-first',
        title: 'Transactional Integrity',
        description:
          'Consistency under concurrency via ACID boundaries, Transactional Outbox, Redis Lua leases, FOR UPDATE SKIP LOCKED, and idempotent consumers.',
      },
      {
        id: 'systems-thinking',
        title: 'Modular Architecture',
        description:
          'Domain isolation with Clean and Hexagonal Architecture, build-time module rules (ArchUnit), and infrastructure decoupled behind explicit ports and adapters.',
      },
      {
        id: 'maintainability',
        title: 'Quality & Observability',
        description:
          'Layered test gates (unit, PITest mutation, Testcontainers integration, and Playwright/Axe E2E) paired with OpenTelemetry distributed tracing.',
      },
      {
        id: 'value-delivery',
        title: 'Team Alignment',
        description:
          'Clear Architecture Decision Records (ADRs), focused code reviews, and direct communication to avoid premature complexity.',
      },
      {
        id: 'simplicity-scalability',
        title: 'Root Cause Analysis',
        description:
          'Applying Lean, PDCA, and empirical benchmarks (k6, BenchmarkDotNet) to fix real bottlenecks instead of guessing.',
      },
    ],
  },
  es: {
    eyebrow: 'Sobre mí',
    title: 'Ingeniería de Software & Visión Sistémica',
    intro:
      'Mi trayectoria en tecnología une la visión analítica de la Ingeniería de Producción con el rigor práctico del desarrollo de software full-stack.',
    highlights: [
      { label: 'Formación', value: 'Ing. Producción · Posgrado Ing. Software' },
      { label: 'Trayectoria', value: '910h+ Residencia · Instructor SENAI' },
      { label: 'Stack Core', value: 'Java · .NET · TypeScript · AWS' },
    ],
    journeyTitle: 'Trayectoria & Enfoque',
    howIWorkTitle: 'Cómo Trabajo',
    howIWorkDescription:
      'Decisiones y prácticas de ingeniería que guían mi desarrollo en el día a día.',
    profile: {
      imageSrc: '/assets/profile/yuri-vieira.webp',
      imageAlt: 'Retrato profesional de Yuri Vieira Teixeira',
      statusLine: 'Disponible (Horario Comercial) · B2B · Remoto, Híbrido o Reubicación · Río de Janeiro (UTC-3)',
    },
    blocks: [
      {
        id: 'how-i-build',
        label: 'Visión de Ingeniería de Producción',
        text: 'Mi formación en Ingeniería de Producción moldeó mi enfoque técnico: antes de escribir código, mapeo el flujo real de punta a punta con Lean, PDCA y análisis de causa raíz para atacar el cuello de botella correcto.',
      },
      {
        id: 'who-i-am',
        label: 'Mentalidad de Producción & Producto',
        text: 'Diseño software pensando en la operación real tras el despliegue: contratos REST explícitos, integridad transaccional bajo concurrencia, observabilidad práctica y código modular fácil de evolucionar.',
      },
      {
        id: 'systemic-differentiator',
        label: 'Claridad & Alineación Técnica',
        text: 'Mi experiencia como instructor técnico y en entregas corporativas aporta claridad para alinear decisiones de arquitectura entre producto y desarrollo mediante ADRs, code reviews objetivos y comunicación directa.',
      },
    ],
    principles: [
      {
        id: 'clean-architecture',
        title: 'Contratos de API & DTOs',
        description:
          'Contratos REST explícitos, DTOs inmutables, validación estricta de entrada y errores RFC 9457 definidos antes de implementar controladores.',
      },
      {
        id: 'communication-first',
        title: 'Integridad Transaccional',
        description:
          'Consistencia bajo concurrencia con transacciones ACID, Transactional Outbox, leases en Redis Lua, FOR UPDATE SKIP LOCKED y consumidores idempotentes.',
      },
      {
        id: 'systems-thinking',
        title: 'Arquitectura Modular',
        description:
          'Aislamiento de dominio con Clean y Hexagonal Architecture, reglas de módulos verificadas en build (ArchUnit) e infraestructura desacoplada por puertos y adaptadores.',
      },
      {
        id: 'maintainability',
        title: 'Calidad y Observabilidad',
        description:
          'Pruebas automatizadas en capas (unitarias, mutación PITest, integración con Testcontainers y E2E con Playwright/Axe) junto con trazabilidad OpenTelemetry.',
      },
      {
        id: 'value-delivery',
        title: 'Alineación de Equipo',
        description:
          'Decisiones técnicas documentadas en ADRs, revisiones de código directas y comunicación clara para evitar complejidad prematura.',
      },
      {
        id: 'simplicity-scalability',
        title: 'Análisis de Causa Raíz',
        description:
          'Aplicación de Lean, PDCA y benchmarks empíricos (k6, BenchmarkDotNet) para resolver cuellos de botella reales.',
      },
    ],
  },
};

export const ABOUT_PARAGRAPHS: readonly string[] = ABOUT_I18N['pt-BR'].blocks.map(
  (b) => b.text
) as readonly string[];

export const ABOUT_BLOCKS: readonly AboutBlock[] = ABOUT_I18N['pt-BR'].blocks;

export const ENGINEERING_PRINCIPLES: readonly EngineeringPrinciple[] =
  ABOUT_I18N['pt-BR'].principles;

export function getAboutData(lang: SupportedLang): AboutI18n {
  return ABOUT_I18N[lang];
}
