import { SupportedLang } from '@core';
import { SkillCategory, SkillsSectionData } from './skills.model';

interface SkillsI18n {
  sectionData: SkillsSectionData;
  categories: readonly SkillCategory[];
}

const SKILLS_I18N: Record<SupportedLang, SkillsI18n> = {
  'pt-BR': {
    sectionData: {
      id: 'skills',
      eyebrow: 'Competências',
      title: 'Habilidades & Engenharia',
      description:
        'Visão consolidada de competências técnicas, fundamentos de engenharia e práticas utilizadas no desenvolvimento de software.',
      ariaLabel: 'Seção de habilidades e engenharia',
    },
    categories: [
      {
        id: 'frontend-engineering',
        title: 'Frontend & Mobile Engineering',
        description:
          'Construção de aplicações web e mobile modernas, performáticas, acessíveis e guiadas por design systems.',
        skills: [
          'React',
          'React Native (Expo)',
          'TypeScript',
          'Angular',
          'Three.js / WebGL',
          'Framer Motion',
          'HTML5 & CSS/SCSS',
          'WCAG 2.1 AA/AAA',
          'Componentização',
          'Design Systems',
        ],
      },
      {
        id: 'backend-apis',
        title: 'Backend & APIs RESTful',
        description:
          'Desenvolvimento de serviços backend seguros, escaláveis e orientados a regras de negócio.',
        skills: [
          'Java (Spring Boot & WebFlux)',
          'C# 14 / .NET 10',
          'ASP.NET Core & EF Core',
          'Python (Django)',
          'ONNX Runtime & Edge AI',
          'Agentes de IA (LangGraph & MCP)',
          'Spring Security & JWT',
          'Keycloak OIDC (RS256)',
          'RabbitMQ, MQTT & SignalR',
          'Webhooks, SSE & OCR',
          'JPA / Hibernate',
          'Arquitetura em Camadas',
        ],
      },
      {
        id: 'data-architecture',
        title: 'Data & Software Architecture',
        description:
          'Modelagem relacional, persistência de dados, otimização de consultas e princípios de engenharia.',
        skills: [
          'PostgreSQL (RLS & MVCC)',
          'Redis (Lua) & SQLite WAL',
          'Otimização N+1 Queries',
          'Modelagem Relacional',
          'Clean Architecture & DDD',
          'SOLID & Design Patterns',
          'Transactional Outbox',
          'Swagger / OpenAPI',
        ],
      },
      {
        id: 'quality-practices',
        title: 'Quality & Agile Practices',
        description:
          'Práticas de engenharia focadas em qualidade, controle de versão, agilidade e entrega contínua.',
        skills: [
          'xUnit, JUnit 5 & Testcontainers',
          'Cypress & Playwright',
          'Vitest, k6 & BenchmarkDotNet',
          'OpenTelemetry & Prometheus',
          'Git / GitHub & Actions',
          'Docker, Compose & Trivy',
          'AWS & Terraform (IaC)',
          'Agile / Scrum (Sprints)',
          'Code Review & ADRs',
        ],
      },
    ],
  },
  en: {
    sectionData: {
      id: 'skills',
      eyebrow: 'Competencies',
      title: 'Skills & Engineering',
      description:
        'Consolidated view of technical competencies, engineering fundamentals, and practices used in software development.',
      ariaLabel: 'Skills and engineering section',
    },
    categories: [
      {
        id: 'frontend-engineering',
        title: 'Frontend & Mobile Engineering',
        description:
          'Building modern, performant, accessible web and mobile applications driven by design systems.',
        skills: [
          'React',
          'React Native (Expo)',
          'TypeScript',
          'Angular',
          'Three.js / WebGL',
          'Framer Motion',
          'HTML5 & CSS/SCSS',
          'WCAG 2.1 AA/AAA',
          'Componentization',
          'Design Systems',
        ],
      },
      {
        id: 'backend-apis',
        title: 'Backend & RESTful APIs',
        description:
          'Building secure, scalable backend services driven by business rules.',
        skills: [
          'Java (Spring Boot & WebFlux)',
          'C# 14 / .NET 10',
          'ASP.NET Core & EF Core',
          'Python (Django)',
          'ONNX Runtime & Edge AI',
          'AI Agents (LangGraph & MCP)',
          'Spring Security & JWT',
          'Keycloak OIDC (RS256)',
          'RabbitMQ, MQTT & SignalR',
          'Webhooks, SSE & OCR',
          'JPA / Hibernate',
          'Layered Architecture',
        ],
      },
      {
        id: 'data-architecture',
        title: 'Data & Software Architecture',
        description:
          'Relational modeling, data persistence, query optimization, and engineering principles.',
        skills: [
          'PostgreSQL (RLS & MVCC)',
          'Redis (Lua) & SQLite WAL',
          'N+1 Query Optimization',
          'Relational Modeling',
          'Clean Architecture & DDD',
          'SOLID & Design Patterns',
          'Transactional Outbox',
          'Swagger / OpenAPI',
        ],
      },
      {
        id: 'quality-practices',
        title: 'Quality & Agile Practices',
        description:
          'Engineering practices focused on quality, version control, agility, and continuous delivery.',
        skills: [
          'xUnit, JUnit 5 & Testcontainers',
          'Cypress & Playwright',
          'Vitest, k6 & BenchmarkDotNet',
          'OpenTelemetry & Prometheus',
          'Git / GitHub & Actions',
          'Docker, Compose & Trivy',
          'AWS & Terraform (IaC)',
          'Agile / Scrum (Sprints)',
          'Code Review & ADRs',
        ],
      },
    ],
  },
  es: {
    sectionData: {
      id: 'skills',
      eyebrow: 'Competencias',
      title: 'Habilidades & Ingeniería',
      description:
        'Visión consolidada de competencias técnicas, fundamentos de ingeniería y prácticas utilizadas en el desarrollo de software.',
      ariaLabel: 'Sección de habilidades e ingeniería',
    },
    categories: [
      {
        id: 'frontend-engineering',
        title: 'Frontend & Mobile Engineering',
        description:
          'Construcción de aplicaciones web y mobile modernas, de alto rendimiento, accesibles y guiadas por design systems.',
        skills: [
          'React',
          'React Native (Expo)',
          'TypeScript',
          'Angular',
          'Three.js / WebGL',
          'Framer Motion',
          'HTML5 & CSS/SCSS',
          'WCAG 2.1 AA/AAA',
          'Componentización',
          'Design Systems',
        ],
      },
      {
        id: 'backend-apis',
        title: 'Backend & APIs RESTful',
        description:
          'Desarrollo de servicios backend seguros, escalables y orientados a reglas de negocio.',
        skills: [
          'Java (Spring Boot & WebFlux)',
          'C# 14 / .NET 10',
          'ASP.NET Core & EF Core',
          'Python (Django)',
          'ONNX Runtime & Edge AI',
          'Agentes de IA (LangGraph & MCP)',
          'Spring Security & JWT',
          'Keycloak OIDC (RS256)',
          'RabbitMQ, MQTT & SignalR',
          'Webhooks, SSE & OCR',
          'JPA / Hibernate',
          'Arquitectura en Capas',
        ],
      },
      {
        id: 'data-architecture',
        title: 'Data & Software Architecture',
        description:
          'Modelado relacional, persistencia de datos, optimización de consultas y principios de ingeniería.',
        skills: [
          'PostgreSQL (RLS & MVCC)',
          'Redis (Lua) & SQLite WAL',
          'Optimización N+1 Queries',
          'Modelado Relacional',
          'Clean Architecture & DDD',
          'SOLID & Design Patterns',
          'Transactional Outbox',
          'Swagger / OpenAPI',
        ],
      },
      {
        id: 'quality-practices',
        title: 'Quality & Agile Practices',
        description:
          'Prácticas de ingeniería enfocadas en calidad, control de versiones, agilidad y entrega continua.',
        skills: [
          'xUnit, JUnit 5 & Testcontainers',
          'Cypress & Playwright',
          'Vitest, k6 & BenchmarkDotNet',
          'OpenTelemetry & Prometheus',
          'Git / GitHub & Actions',
          'Docker, Compose & Trivy',
          'AWS & Terraform (IaC)',
          'Agile / Scrum (Sprints)',
          'Code Review & ADRs',
        ],
      },
    ],
  },
};
export const SKILLS_SECTION_DATA: SkillsSectionData = SKILLS_I18N['pt-BR'].sectionData;
export const SKILLS_CATEGORIES: readonly SkillCategory[] = SKILLS_I18N['pt-BR'].categories;

export function getSkillsData(lang: SupportedLang): SkillsI18n {
  return SKILLS_I18N[lang];
}
