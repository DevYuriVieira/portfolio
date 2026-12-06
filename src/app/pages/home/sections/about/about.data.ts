import { SupportedLang } from '@core';
import { AboutBlock, AboutProfileCard, EngineeringPrinciple } from './about.model';

interface AboutI18n {
  eyebrow: string;
  title: string;
  intro: string;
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
    journeyTitle: 'Trajetória & Foco',
    howIWorkTitle: 'Como Trabalho',
    howIWorkDescription:
      'Decisões e práticas de engenharia que guiam meu desenvolvimento no dia a dia.',
    profile: {
      name: 'Yuri Vieira Teixeira',
      imageSrc: '/assets/profile/yuri-vieira.webp',
      imageAlt: 'Retrato profissional de Yuri Vieira Teixeira',
      status: 'Disponível · Remoto BR & Exterior',
      role: 'Eng. de Produção · Pós Eng. Software',
      contractTag: 'PJ (CNPJ Ativo) · CLT',
      residencyTag: '910h+ Residência · SENAI/FAETEC',
      localTimeLabel: 'Horário Local',
      locationShort: 'Nova Friburgo · RJ',
      cvUrl: '/assets/cv-yuri-vieira-teixeira-pt.pdf',
      cvCta: 'Currículo (PT) ↗',
    },
    blocks: [
      {
        id: 'how-i-build',
        label: 'Diferencial Estratégico',
        text: 'Minha formação em Engenharia de Produção mudou minha forma de resolver problemas: antes de escrever código, mapeio o fluxo de trabalho real para identificar onde está o gargalo. Essa visão sistêmica, apoiada em Lean, PDCA e análise de causa raiz, elimina retrabalho e garante que eu entregue software que resolve o problema certo.',
      },
      {
        id: 'who-i-am',
        label: 'Atuação Profissional',
        text: 'Atuo como Engenheiro de Software Full-Stack e Freelancer no desenvolvimento de soluções e arquiteturas de alta performance com Java (Spring Boot), .NET/C#, TypeScript (React, Angular e React Native) e integrações com IA. Também atuei como Instrutor de Programação no SENAI/FAETEC, onde lecionei lógica de programação com JavaScript, POO em Java com Spring Boot, PostgreSQL e criação de APIs RESTful para turmas em formação técnica.',
      },
      {
        id: 'systemic-differentiator',
        label: 'Formação & Prática',
        text: 'Sou pós-graduado em Engenharia de Software e acumulo mais de 900 horas de residência técnica (Serratec e UECE), onde desenvolvi APIs REST de produção, aplicativos mobile com React Native e pipelines de integração com Spring Boot. No dia a dia, priorizo código limpo, tipagem estrita e testes automatizados.',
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
    journeyTitle: 'Journey & Focus',
    howIWorkTitle: 'How I Work',
    howIWorkDescription:
      'Engineering practices and principles that guide my daily software development.',
    profile: {
      name: 'Yuri Vieira Teixeira',
      imageSrc: '/assets/profile/yuri-vieira.webp',
      imageAlt: 'Portrait of Yuri Vieira Teixeira, Software Engineer',
      status: 'Available · Remote US · CA · EU · BR',
      role: 'B.S. Industrial Eng. · Postgrad SWE',
      contractTag: 'B2B Contractor · Deel / EOR Ready',
      residencyTag: '910h+ Tech Residency · Former Instructor',
      localTimeLabel: 'Local Time',
      locationShort: 'Rio · Brazil (UTC-3)',
      cvUrl: '/assets/cv-yuri-vieira-teixeira-en.pdf',
      cvCta: 'Resume (EN) ↗',
    },
    blocks: [
      {
        id: 'how-i-build',
        label: 'Strategic Differentiator',
        text: 'My Production Engineering background shaped how I solve problems: before writing code, I map out the real workflow to pinpoint the actual bottleneck. That systems-thinking mindset, grounded in Lean, PDCA, and root cause analysis, eliminates rework and ensures I deliver software that solves the right problem.',
      },
      {
        id: 'who-i-am',
        label: 'Professional Practice',
        text: 'I work as a Full-Stack Software Engineer and Freelancer building high-performance solutions and architectures with Java (Spring Boot), .NET/C#, TypeScript (React, Angular, and React Native), and AI integrations. I also served as a Programming Instructor at SENAI/FAETEC, where I taught programming logic with JavaScript, OOP in Java with Spring Boot, PostgreSQL, and RESTful APIs to technical training cohorts.',
      },
      {
        id: 'systemic-differentiator',
        label: 'Education & Practice',
        text: 'I hold a postgraduate degree in Software Engineering with 900+ hours of technical residency (Serratec & UECE), where I built and delivered production-grade REST APIs, React Native mobile apps, and Spring Boot integration pipelines. I prioritize clean code, strict typing, and automated testing.',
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
    journeyTitle: 'Trayectoria & Enfoque',
    howIWorkTitle: 'Cómo Trabajo',
    howIWorkDescription:
      'Decisiones y prácticas de ingeniería que guían mi desarrollo en el día a día.',
    profile: {
      name: 'Yuri Vieira Teixeira',
      imageSrc: '/assets/profile/yuri-vieira.webp',
      imageAlt: 'Retrato profesional de Yuri Vieira Teixeira',
      status: 'Disponible · Remoto UE · LATAM · EE.UU.',
      role: 'Ing. Producción · Posgrado Ing. Software',
      contractTag: 'Contractor B2B · Deel / Remoto',
      residencyTag: '910h+ Residencia · Ex-Instructor',
      localTimeLabel: 'Hora Local',
      locationShort: 'Rio · Brasil (UTC-3)',
      cvUrl: '/assets/cv-yuri-vieira-teixeira-en.pdf',
      cvCta: 'Currículum (EN) ↗',
    },
    blocks: [
      {
        id: 'how-i-build',
        label: 'Diferencial Estratégico',
        text: 'Mi formación en Ingeniería de Producción cambió mi forma de resolver problemas: antes de escribir código, mapeo el flujo de trabajo real para identificar dónde está el cuello de botella. Esa visión sistémica, basada en Lean, PDCA y análisis de causa raíz, elimina retrabajo y asegura que entregue software que resuelve el problema correcto.',
      },
      {
        id: 'who-i-am',
        label: 'Práctica Profesional',
        text: 'Me desempeño como Ingeniero de Software Full-Stack y Freelancer en el desarrollo de soluciones y arquitecturas de alto rendimiento con Java (Spring Boot), .NET/C#, TypeScript (React, Angular y React Native) e integraciones con IA. También actué como Instructor de Programación en SENAI/FAETEC, donde dicté clases de lógica de programación con JavaScript, POO en Java con Spring Boot, PostgreSQL y APIs RESTful para grupos de formación técnica.',
      },
      {
        id: 'systemic-differentiator',
        label: 'Formación & Práctica',
        text: 'Soy posgraduado en Ingeniería de Software y cuento con más de 900 horas de residencia técnica (Serratec y UECE), donde desarrollé APIs REST de producción, aplicaciones mobile con React Native y pipelines de integración con Spring Boot. Priorizo código limpio, tipado estricto y pruebas automatizadas.',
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
