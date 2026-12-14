import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.resolve(process.cwd(), 'package.json'));
const { chromium } = require('@playwright/test');

const ASSETS_DIR = path.resolve(process.cwd(), 'src/assets');

const EDITORIAL_TWO_PAGE_STYLES = `
  @page {
    size: A4;
    margin: 26px 0 24px 0;
  }
  @page :first {
    margin-top: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    font-family: Arial, Helvetica, 'Liberation Sans', sans-serif;
    color: #1f2937;
    background: #ffffff;
    font-size: 9.85pt;
    line-height: 1.38;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  .header {
    background-color: #163050;
    color: #ffffff;
    padding: 20px 36px 16px 36px;
    border-bottom: 4px solid #2b6cb0;
    margin-bottom: 14px;
  }
  .header__name {
    font-size: 22pt;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 4px;
    letter-spacing: -0.2px;
  }
  .header__subtitle {
    font-size: 10.6pt;
    color: #c8ddf0;
    font-weight: 600;
    margin-bottom: 7px;
  }
  .header__contact {
    font-size: 9.15pt;
    color: #dbeafe;
    margin-bottom: 3.5px;
  }
  .header__links {
    font-size: 9.15pt;
    color: #a5cdf2;
  }
  .header__sep {
    margin: 0 6px;
    color: #7b9ebd;
  }
  .container {
    padding: 0 36px;
  }
  .section {
    margin-bottom: 13px;
  }
  .section-title {
    font-size: 10.2pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #16697a;
    border-bottom: 1.5px solid #cbd5e1;
    padding-bottom: 3px;
    margin-bottom: 8px;
    letter-spacing: 0.45px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .page-break {
    break-before: page;
    page-break-before: always;
  }
  .summary {
    font-size: 9.8pt;
    color: #1f2937;
    line-height: 1.42;
  }
  .skills-list {
    display: block;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .sk-row {
    padding: 2.5px 0;
    font-size: 9.5pt;
    line-height: 1.38;
    color: #1f2937;
  }
  .sk-label {
    font-weight: 700;
    color: #0f172a;
  }
  .entry {
    margin-bottom: 10px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-title {
    font-size: 10pt;
    font-weight: 700;
    color: #0f172a;
    break-after: avoid;
    page-break-after: avoid;
  }
  .entry-title a {
    color: #16697a;
    font-weight: 700;
    white-space: nowrap;
  }
  .entry-meta {
    font-size: 9pt;
    color: #4b5563;
    font-style: italic;
    margin-bottom: 4px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .bullets {
    list-style-type: disc;
    padding-left: 17px;
    margin: 0;
  }
  .bullets li {
    margin-bottom: 3.5px;
    font-size: 9.55pt;
    line-height: 1.38;
    color: #1f2937;
  }
  .bullets li:last-child {
    margin-bottom: 0;
  }
  .edu-item {
    margin-bottom: 4.5px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .edu-title {
    font-size: 9.6pt;
    font-weight: 700;
    color: #0f172a;
  }
  .edu-meta {
    font-size: 9.2pt;
    color: #4b5563;
    font-weight: 400;
  }
  .cert-list {
    list-style-type: disc;
    padding-left: 17px;
    margin-top: 6px;
  }
  .cert-list li {
    font-size: 9.4pt;
    line-height: 1.36;
    margin-bottom: 3px;
    color: #1f2937;
  }
  .languages {
    font-size: 9.55pt;
    line-height: 1.38;
    color: #1f2937;
    padding-top: 2px;
  }
`;

// 1. FULL-STACK CV - PORTUGUESE (PRIMARY FLAGSHIP)
const FULLSTACK_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Engenheiro de Software Full-Stack</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Full-Stack | Java (Spring Boot) &amp; C# (.NET) | TypeScript (React &amp; Angular) | AWS</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> Remoto · Híbrido · Presencial <span class="header__sep">|</span> CLT / PJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Full-Stack com pós-graduação em Engenharia de Software, graduação em Engenharia de Produção (visão sistêmica, Lean e análise de processos) e mais de <strong>910 horas</strong> de residência técnica imersiva. Atuo de ponta a ponta no desenvolvimento de APIs e sistemas distribuídos em <strong>Java 17/21 (Spring Boot, JPA/Hibernate)</strong> e <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, integrados a interfaces modernas, acessíveis e de alta performance em <strong>TypeScript, React 19, Angular 22 e React Native</strong>, com infraestrutura em nuvem <strong>AWS (Terraform, Docker, CI/CD)</strong> e experiência docente no SENAI/FAETEC.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Back-End &amp; Arquitetura:</span> Java 17/21 | Spring Boot (Security, WebFlux, Data JPA / Hibernate) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | RESTful APIs | Microservices | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
        <div class="sk-row"><span class="sk-label">Front-End &amp; Mobile:</span> TypeScript | JavaScript (ES6+) | React 19 | Angular 22 (Signals, Zoneless, RxJS, PWA) | React Native (Expo) | Three.js / WebGL | HTML5 | CSS3 / SCSS | TanStack Query | WCAG 2.1 AA/AAA</div>
        <div class="sk-row"><span class="sk-label">Bancos de Dados &amp; Mensageria:</span> PostgreSQL (Row-Level Security, Particionamento, Otimização SQL) | MySQL | SQLite | Redis (Locks &amp; Lua) | RabbitMQ | AWS SQS / DLQ | Transactional Outbox | SSE &amp; SignalR</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Qualidade (QA):</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | Vitest | Playwright (E2E) | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Arquitetei e entreguei</strong> uma plataforma comercial de avaliação biomecânica e captação de clientes sob <strong>Clean Architecture (TypeScript / Vite)</strong>, isolando protocolos clínicos (IMC OMS, Deurenberg e Mifflin-St Jeor) sem latência de servidor.</li>
          <li><strong>Implementei</strong> funil de aquisição rastreado via WhatsApp/UTM integrado a telemetria <strong>GA4, Google Tag Manager e Meta Pixel</strong>, com empacotamento em contêiner <strong>Docker multi-stage + Nginx</strong> e pipeline CI/CD automatizado.</li>
          <li><strong>Alcancei</strong> bundle final de <strong>32 kB</strong>, nota máxima <strong>100/100 nas 4 categorias do Google Lighthouse</strong>, acessibilidade <strong>WCAG 2.1 AA + VLibras</strong> e cobertura de <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright em 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato Determinado) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Ministrei</strong> formação técnica em lógica de programação (JavaScript), modelagem de bancos de dados relacionais (<strong>PostgreSQL / DBeaver</strong>), Programação Orientada a Objetos em <strong>Java</strong> e construção de <strong>APIs RESTful com Spring Boot</strong>.</li>
          <li><strong>Elaborei</strong> 100% das apostilas, laboratórios práticos e revisões individuais de código (Code Reviews), conduzindo a turma de 10 alunos desde os fundamentos de engenharia até a entrega do projeto integrador full-stack.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor de Software Full-Stack - MVP Corporativo ZEISS</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong>, em squad ágil de 11 engenheiros sob contrato corporativo para a <strong>Carl Zeiss Vision</strong>, uma plataforma full-stack para automatizar a leitura de receitas oftálmicas e recomendação comercial de lentes.</li>
          <li><strong>Construí</strong> a SPA em <strong>React 19 + TypeScript (Styled Components, ApexCharts)</strong> com fluxo de revisão assistida (Human-in-the-Loop) integrada a uma API <strong>Java 17 / Spring Boot + PostgreSQL</strong> conectada via <strong>Spring WebFlux</strong> a pipeline OCR/RAG (n8n).</li>
          <li><strong>Estruturei</strong> controle de acesso <strong>RBAC stateless via JWT em 3 níveis</strong>, auditoria de sessões por IP, máquina de estados de pedidos, documentação OpenAPI/Swagger e entregas iterativas sob Scrum e Git Flow.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS DE ENGENHARIA FULL-STACK &amp; SISTEMAS DISTRIBUÍDOS</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Plataforma Full-Stack 3D de Aviação &amp; Reservas - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript | Three.js / R3F | Java 21 (Virtual Threads) | Spring Boot | Redis Lua | PostgreSQL | PITest</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> ecossistema bilíngue (PT/EN) combinando SPA em <strong>React 19 + Three.js</strong> (cabines 3D procedurais A380/B777, chunk principal de 98,7 kB gzip, mapa 2D acessível WCAG 2.1 AA e sincronia em tempo real via <strong>SSE</strong>) com backend modular em <strong>Java 21</strong>.</li>
          <li><strong>Eliminei</strong> condições de corrida (double-booking) e bloqueios JDBC em 13 módulos Hexagonais (14 regras ArchUnit) usando locks ordenados em <strong>Redis 7 Lua + PostgreSQL FOR UPDATE</strong>, Saga de Pagamento em 3 fases e Outbox CloudEvents.</li>
          <li><strong>Garanti</strong> segurança de dados com criptografia PII AES-256-GCM, cartões de embarque assinados via HMAC-SHA256 e <strong>258+ testes automatizados</strong> (95,5% de cobertura JaCoCo e 92% de score de mutação no PITest).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Plataforma Agritech Mobile Offline-First &amp; Back-End Distribuído - <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">React Native (Expo) | TypeScript | Java 21 (Virtual Threads) | Spring Boot | PostgreSQL RLS | RabbitMQ | Keycloak OIDC</div>
        <ul class="bullets">
          <li><strong>Projetei</strong> solução completa para operação agrícola sem conectividade, unindo app <strong>React Native Offline-First</strong> (fila transacional FIFO em AsyncStorage e assinatura digital em canvas com hash <strong>SHA-256</strong> padrão MAPA) a backend Java 21.</li>
          <li><strong>Implementei</strong> mensageria confiável via <strong>Transactional Outbox + RabbitMQ</strong>, isolamento multi-tenant com <strong>PostgreSQL particionado + Row-Level Security (RLS)</strong> e autenticação Keycloak OIDC, sustentando <strong>~293 req/s ACID</strong> no k6 com <strong>593 testes</strong> (455 backend + 138 mobile).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Motor Cloud-Native de Conciliação Financeira na AWS - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | GitHub Actions OIDC | PostgreSQL | Testcontainers</div>
        <ul class="bullets">
          <li><strong>Implementei</strong> arquitetura assíncrona baseada no padrão <strong>Claim-Check</strong> (uploads via S3 Presigned PUT disparando eventos para filas <strong>Amazon SQS + DLQ</strong>) e parser CSV em streaming O(1) com idempotência criptográfica SHA-256.</li>
          <li><strong>Automatizei</strong> a infraestrutura em <strong>5 módulos Terraform na AWS</strong> com deploy keyless via GitHub OIDC, emissão de laudos auditáveis OpenPDF/CSV e validação em <strong>LocalStack + Testcontainers</strong> (92,8% de cobertura JaCoCo).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Motor Corporativo de Logística &amp; Frotas em .NET - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li><strong>Construí</strong> 28 endpoints REST distribuídos em 5 contextos DDD aplicando <strong>Transactional Outbox em RabbitMQ</strong> (Publisher Confirms, Retry TTL e DLQ), consumidores idempotentes e controle de concorrência otimista/pessimista no PostgreSQL.</li>
          <li><strong>Validei</strong> resiliência e observabilidade ponta a ponta com tracing distribuído <strong>OpenTelemetry / Jaeger</strong>, <strong>300 testes automatizados no xUnit</strong> (166 unitários + 134 integração) e throughput sustentado de <strong>278 req/s ACID</strong> sob carga no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Portfólio Interativo de Engenharia em Angular 22 - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular 22 (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> SPA zoneless de alta performance com carregamento sob demanda (<code>@defer</code> e chunks i18n reduzindo 45% do payload), shaders WebGL sem alocação por frame, pré-renderização estática de rotas Open Graph, telemetria RUM nativa (Core Web Vitals), nota <strong>100/100 no Lighthouse</strong> e <strong>254 testes automatizados</strong>.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO ACADÊMICA &amp; CERTIFICAÇÕES</h2>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação Lato Sensu em Engenharia de Software - <span class="edu-meta">Universidade Estácio de Sá | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC / Software Full-Stack (790 h) - <span class="edu-meta">Serratec - Parque Tecnológico da Região Serrana | Fev 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC 12 - Desenvolvimento Java &amp; Banco de Dados (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio de Sá | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Cloud Aplicada (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>SQL Avançado</strong> - Matera</li>
        <li><strong>Python &amp; Django Full-Stack (168 h)</strong> e <strong>Front-End com IA (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack Developer (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>Lean Six Sigma White Belt</strong></li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Profissional para Leitura Técnica, Escrita e Conversação (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 2. FULL-STACK CV - ENGLISH (PRIMARY FLAGSHIP)
const FULLSTACK_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Full-Stack Software Engineer</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Full-Stack Software Engineer | Java (Spring Boot) &amp; C# (.NET) | TypeScript (React &amp; Angular) | AWS</div>
    <div class="header__contact">
      Brazil (UTC-3 · EST/CET Overlap) <span class="header__sep">|</span> Remote (B2B / EOR) · Hybrid · Relocation <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
      <p class="summary">
        Full-Stack Software Engineer holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering (systems thinking, Lean process optimization), and <strong>910+ hours</strong> of intensive software engineering residency. Experienced in end-to-end delivery of distributed APIs using <strong>Java 17/21 (Spring Boot, JPA/Hibernate)</strong> and <strong>C# / .NET (ASP.NET Core, EF Core)</strong> paired with accessible, high-performance frontends in <strong>TypeScript, React 19, Angular 22, and React Native</strong>, backed by <strong>AWS infrastructure (Terraform, Docker, CI/CD)</strong> and technical teaching experience at SENAI/FAETEC.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Back-End &amp; Architecture:</span> Java 17/21 | Spring Boot (Security, WebFlux, Data JPA / Hibernate) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | RESTful APIs | Microservices | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
        <div class="sk-row"><span class="sk-label">Front-End &amp; Mobile:</span> TypeScript | JavaScript (ES6+) | React 19 | Angular 22 (Signals, Zoneless, RxJS, PWA) | React Native (Expo) | Three.js / WebGL | HTML5 | CSS3 / SCSS | TanStack Query | WCAG 2.1 AA/AAA</div>
        <div class="sk-row"><span class="sk-label">Databases &amp; Messaging:</span> PostgreSQL (Row-Level Security, Partitioning, Query Optimization) | MySQL | SQLite | Redis (Distributed Locks &amp; Lua) | RabbitMQ | AWS SQS / DLQ | Transactional Outbox | SSE &amp; SignalR</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Quality (QA):</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | Vitest | Playwright (E2E) | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Architected and shipped</strong> a production biomechanical assessment and client-acquisition platform using <strong>Clean Architecture (TypeScript / Vite)</strong>, isolating clinical protocols (WHO BMI, Deurenberg, Mifflin-St Jeor) with zero server latency.</li>
          <li><strong>Engineered</strong> a UTM-tracked WhatsApp conversion funnel integrated with <strong>GA4, Google Tag Manager, and Meta Pixel</strong> attribution, containerized via multi-stage <strong>Docker + Nginx</strong> with automated CI/CD checks.</li>
          <li><strong>Achieved</strong> a <strong>32 kB</strong> production bundle, a perfect <strong>100/100 score across all 4 Google Lighthouse categories</strong>, full <strong>WCAG 2.1 AA + VLibras</strong> accessibility, and <strong>217 automated tests</strong> (170 Vitest, 47 Playwright across 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Fixed-Term Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Taught</strong> programming fundamentals (JavaScript), relational database modeling (<strong>PostgreSQL / DBeaver</strong>), Object-Oriented Programming in <strong>Java</strong>, and <strong>Spring Boot RESTful API</strong> development to a 10-student technical cohort.</li>
          <li><strong>Authored</strong> 100% of the official courseware, hands-on coding labs, and individual pull-request code reviews, mentoring students from core software engineering principles through their full-stack capstone delivery.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Developer - ZEISS Enterprise MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Collaborated</strong> within an 11-developer agile squad under corporate contract for <strong>Carl Zeiss Vision</strong> to build a full-stack platform automating ophthalmic prescription intake and commercial lens recommendations.</li>
          <li><strong>Built</strong> the <strong>React 19 + TypeScript (Styled Components, ApexCharts)</strong> SPA featuring Human-in-the-Loop clinical review paired with a <strong>Java 17 / Spring Boot + PostgreSQL</strong> API streaming asynchronously via <strong>Spring WebFlux</strong> to an n8n OCR/RAG pipeline.</li>
          <li><strong>Implemented</strong> 3-tier stateless <strong>JWT RBAC</strong> authorization, IP-level session auditing, commercial order state machines, and OpenAPI/Swagger contracts under Scrum and Git Flow workflows.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">FULL-STACK &amp; DISTRIBUTED SYSTEMS PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Full-Stack 3D Aviation &amp; Reservation Platform - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript | Three.js / R3F | Java 21 (Virtual Threads) | Spring Boot | Redis Lua | PostgreSQL | PITest</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> a bilingual (EN/PT-BR) reservation ecosystem pairing a <strong>React 19 + Three.js</strong> SPA (procedural A380/B777 3D cabins, 98.7 kB gzip main chunk, WCAG 2.1 AA 2D seat map fallback, and live <strong>SSE</strong> updates) with a modular <strong>Java 21</strong> backend.</li>
          <li><strong>Eliminated</strong> seat double-booking and held JDBC transactions across 13 Hexagonal modules (14 ArchUnit rules) via ordered <strong>Redis 7 Lua + PostgreSQL FOR UPDATE</strong> locks, a 3-phase Payment Saga, and a CloudEvents Outbox.</li>
          <li><strong>Enforced</strong> data protection with AES-256-GCM PII encryption, HMAC-SHA256 signed boarding passes, and <strong>258+ automated tests</strong> achieving <strong>95.5% JaCoCo coverage</strong> and a <strong>92% PITest mutation score</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Offline-First Agritech Mobile &amp; Distributed Back-End - <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">React Native (Expo) | TypeScript | Java 21 (Virtual Threads) | Spring Boot | PostgreSQL RLS | RabbitMQ | Keycloak OIDC</div>
        <ul class="bullets">
          <li><strong>Designed</strong> an end-to-end field operations platform uniting an <strong>Offline-First React Native</strong> mobile app (FIFO AsyncStorage mutation queue and <strong>SHA-256</strong> cryptographic canvas signatures for regulatory compliance) with a Java 21 backend.</li>
          <li><strong>Delivered</strong> resilient event publishing via <strong>Transactional Outbox + RabbitMQ</strong>, multi-tenant isolation using <strong>partitioned PostgreSQL + Row-Level Security (RLS)</strong>, and Keycloak OIDC auth, sustaining <strong>~293 ACID req/s</strong> in k6 across <strong>593 automated tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native AWS Financial Reconciliation Engine - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | GitHub Actions OIDC | PostgreSQL | Testcontainers</div>
        <ul class="bullets">
          <li><strong>Built</strong> an asynchronous financial ingestion pipeline using the <strong>Claim-Check pattern</strong> (S3 Presigned PUT uploads triggering native <strong>Amazon SQS + DLQ</strong> events) and an O(1) memory streaming CSV parser with SHA-256 idempotency.</li>
          <li><strong>Provisioned</strong> cloud infrastructure across <strong>5 modular AWS Terraform modules</strong> with keyless GitHub OIDC deployment, tamper-evident OpenPDF/CSV audit exports, and <strong>LocalStack + Testcontainers</strong> verification (92.8% JaCoCo coverage).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed .NET Logistics &amp; Outbox Engine - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li><strong>Developed</strong> 28 REST endpoints across 5 DDD bounded contexts featuring a <strong>RabbitMQ Transactional Outbox</strong> (Publisher Confirms, TTL retries, DLQ), idempotent consumers, and PostgreSQL optimistic/pessimistic concurrency control.</li>
          <li><strong>Verified</strong> system reliability with end-to-end <strong>OpenTelemetry / Jaeger</strong> distributed tracing, <strong>300 xUnit automated tests</strong> (166 unit, 134 integration), and <strong>278 sustained ACID req/s</strong> under k6 load testing.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Interactive Angular 22 Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular 22 (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> a high-performance zoneless SPA featuring <code>@defer</code> hydration, on-demand i18n chunk splitting (-45% catalog payload), zero-allocation WebGL shaders, static per-route Open Graph pre-rendering, native browser RUM telemetry, a <strong>100/100 Lighthouse score</strong>, and <strong>254 automated tests</strong>.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION &amp; CERTIFICATIONS</h2>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estácio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Full-Stack Software Engineering Residency (790 h) - <span class="edu-meta">Serratec Technology Park | Feb 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">ICT Software Residency 12 - Java &amp; Relational Databases (120 h) - <span class="edu-meta">State University of Ceará (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bachelor of Science in Industrial / Production Engineering - <span class="edu-meta">Estácio University | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Applied Cloud Computing (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>Advanced SQL</strong> - Matera</li>
        <li><strong>Python &amp; Django Full-Stack (168 h)</strong> and <strong>Front-End with AI (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>Lean Six Sigma White Belt</strong></li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">LANGUAGES</h2>
      <div class="languages">
        <strong>Portuguese:</strong> Native &nbsp;|&nbsp; <strong>English:</strong> Professional Working Proficiency (B2+) &nbsp;|&nbsp; <strong>Spanish:</strong> Upper-Intermediate (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 3. FRONTEND CV - PORTUGUESE
const FRONTEND_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Engenheiro de Software Front-End &amp; Mobile</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Front-End &amp; Mobile | TypeScript | React 19 | Angular 22 | React Native</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> Remoto · Híbrido · Presencial <span class="header__sep">|</span> CLT / PJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Front-End e Mobile com pós-graduação em Engenharia de Software, graduação em Engenharia de Produção e mais de <strong>910 horas</strong> de residência técnica. Especializado em <strong>TypeScript, React 19, Angular 22 (Signals, Zoneless, RxJS) e React Native</strong>, com entrega comprovada de aplicações comerciais em produção (<strong>100/100 no Google Lighthouse</strong>), visualização 3D interativa em Three.js/WebGL, arquitetura mobile Offline-First, Design Systems responsivos e acessibilidade rigorosa <strong>WCAG 2.1 AA/AAA</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; UI Core:</span> TypeScript | JavaScript (ES6+) | HTML5 Semântico | CSS3 / SCSS | CSS Modules | Styled Components | Responsive Design | Design Systems</div>
        <div class="sk-row"><span class="sk-label">Frameworks &amp; Mobile:</span> React 19 | Angular 22 (Signals, Zoneless, OnPush, RxJS, PWA) | React Native (Expo SDK 54) | Three.js / React Three Fiber | TanStack Query | Zustand | Vite</div>
        <div class="sk-row"><span class="sk-label">Qualidade, Performance &amp; A11y:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Core Web Vitals (RUM) | Google Lighthouse | SSR / Prerendering</div>
        <div class="sk-row"><span class="sk-label">Integração, DevOps &amp; Back-End:</span> RESTful APIs | Server-Sent Events (SSE) | SignalR / WebSockets | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Docker | Nginx | GitHub Actions (CI/CD) | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Front-End (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Arquitetei e lancei</strong> plataforma comercial de avaliação biomecânica em <strong>TypeScript e Vite sob Clean Architecture</strong>, desacoplando fórmulas clínicas (IMC OMS, Deurenberg e Mifflin-St Jeor) da camada visual para resposta instantânea no cliente.</li>
          <li><strong>Integrei</strong> funil de aquisição via WhatsApp/UTM com rastreamento de eventos em <strong>GA4, Google Tag Manager e Meta Pixel</strong>, empacotando a entrega em <strong>Docker + Nginx</strong> com esteira de CI/CD.</li>
          <li><strong>Atingi</strong> bundle enxuto de <strong>32 kB</strong>, pontuação <strong>100/100 nas 4 métricas do Google Lighthouse</strong>, conformidade <strong>WCAG 2.1 AA + VLibras</strong> e <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright em 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação (JavaScript, SQL &amp; APIs) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato Determinado) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Lecionei</strong> lógica de programação com <strong>JavaScript</strong>, consumo e construção de <strong>APIs RESTful (Java / Spring Boot)</strong> e modelagem relacional com PostgreSQL para turma técnica de 10 alunos até o projeto integrador final.</li>
          <li><strong>Desenvolvi</strong> todo o material didático oficial, exercícios práticos e revisões de código individuais focadas em código limpo, semântica e padrões de mercado.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Front-End &amp; Full-Stack - MVP Corporativo ZEISS</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Construí</strong>, em squad ágil de 11 desenvolvedores sob contrato para a <strong>Carl Zeiss Vision</strong>, a interface web em <strong>React 19, TypeScript e Styled Components</strong> para automação de leitura de receitas oftálmicas.</li>
          <li><strong>Implementei</strong> tela de revisão clínica assistida (Human-in-the-Loop) alimentada por pipeline OCR/RAG, dashboards analíticos interativos em <strong>ApexCharts</strong>, rotas protegidas por RBAC JWT em 3 níveis e fluxo ágil Scrum/Git Flow.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS SELECIONADOS DE FRONT-END &amp; MOBILE</h2>

      <div class="entry">
        <div class="entry-title">Portfólio Interativo de Engenharia em Angular 22 - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular 22 (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> SPA zoneless combinando shaders <strong>Three.js / WebGL</strong> interativos e suíte com 21 recursos assistivos (WCAG AAA + VLibras) sem degradar Core Web Vitals, utilizando blocos <code>@defer</code> e chunks i18n sob demanda (-45% no catálogo).</li>
          <li><strong>Estruturei</strong> pré-renderização estática de metadados Open Graph por rota no build, telemetria RUM nativa via <code>PerformanceObserver</code>, transfer inicial de <strong>90 kB (100/100 Lighthouse)</strong> e <strong>254 testes automatizados</strong> (200 Vitest, 37 Playwright/Axe, 17 Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Exploração de Cabines &amp; Reserva Aérea - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | WCAG 2.1 AA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Implementei</strong> SPA bilíngue (PT/EN) com cabines <strong>3D procedurais (Airbus A380-800 e Boeing 777-300ER)</strong> em React Three Fiber, acompanhada de mapa 2D 100% navegável por teclado (WCAG 2.1 AA) e sincronia de assentos ao vivo via <strong>SSE</strong>.</li>
          <li><strong>Otimizei</strong> o bundle principal para <strong>98,7 kB gzip</strong> através de code-splitting assíncrono da engine 3D, gerenciamento de estado previsível em TanStack Query + Zustand e cobertura de <strong>74 testes Vitest</strong> + E2E Playwright em 5 viewports.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Aplicativo Agritech Offline-First - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | TypeScript | Offline-First | AsyncStorage | Keycloak OIDC | Jest</div>
        <ul class="bullets">
          <li><strong>Projetei</strong> aplicativo mobile resiliente para áreas rurais sem internet, implementando fila transacional FIFO em AsyncStorage com reconciliação determinística e assinatura regulatória em canvas HTML/SVG com hash <strong>SHA-256</strong>.</li>
          <li><strong>Integrei</strong> autenticação biométrica OAuth2/OIDC via Keycloak e validei fluxos críticos de sincronização com <strong>138 testes automatizados em 26 suítes Jest</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Aurora Growth Platform - Aplicativo Mobile com Recursos Nativos - <a href="https://github.com/DevYuriVieira/aurora-growth-platform">github.com/DevYuriVieira/aurora-growth-platform</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | TypeScript | React Hook Form | Zod | Expo Camera, Location &amp; SecureStore</div>
        <ul class="bullets">
          <li><strong>Construí</strong> aplicativo mobile multiplataforma com navegação híbrida em 3 níveis (Drawer, Stack e Bottom Tabs), formulários tipados com validação <strong>Zod + React Hook Form</strong> e integração direta com hardware nativo (Câmera/QR Code, GPS e armazenamento criptografado SecureStore).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - Experiência Editorial Interativa - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer API</div>
        <ul class="bullets">
          <li><strong>Substituí</strong> listeners bloqueantes de scroll pela <strong>Intersection Observer API</strong> combinada a animações declarativas em Framer Motion e CSS Modules estrito, garantindo transições fluidas a 60 FPS e deploy contínuo na Vercel.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO ACADÊMICA &amp; CERTIFICAÇÕES</h2>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação Lato Sensu em Engenharia de Software - <span class="edu-meta">Universidade Estácio de Sá | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC / Software Full-Stack (790 h) - <span class="edu-meta">Serratec - Parque Tecnológico da Região Serrana | Fev 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC 12 (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio de Sá | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Front-End com Inteligência Artificial (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack Developer (132 h)</strong> - DIO</li>
        <li><strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>Lean Six Sigma White Belt</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Profissional para Leitura Técnica, Escrita e Conversação (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 4. FRONTEND CV - ENGLISH
const FRONTEND_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Front-End &amp; Mobile Software Engineer</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Front-End &amp; Mobile Software Engineer | TypeScript | React 19 | Angular 22 | React Native</div>
    <div class="header__contact">
      Brazil (UTC-3 · EST/CET Overlap) <span class="header__sep">|</span> Remote (B2B / EOR) · Hybrid · Relocation <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
      <p class="summary">
        Front-End &amp; Mobile Software Engineer holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering, and <strong>910+ hours</strong> of technical software residency. Specialized in <strong>TypeScript, React 19, Angular 22 (Signals, Zoneless, RxJS), and React Native</strong>, with proven delivery of live commercial web applications (<strong>100/100 Google Lighthouse</strong>), interactive Three.js/WebGL interfaces, Offline-First mobile architectures, responsive Design Systems, and strict <strong>WCAG 2.1 AA/AAA</strong> accessibility.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages &amp; UI Core:</span> TypeScript | JavaScript (ES6+) | Semantic HTML5 | CSS3 / SCSS | CSS Modules | Styled Components | Responsive Design | Design Systems</div>
        <div class="sk-row"><span class="sk-label">Frameworks &amp; Mobile:</span> React 19 | Angular 22 (Signals, Zoneless, OnPush, RxJS, PWA) | React Native (Expo SDK 54) | Three.js / React Three Fiber | TanStack Query | Zustand | Vite</div>
        <div class="sk-row"><span class="sk-label">Quality, Performance &amp; A11y:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Core Web Vitals (RUM) | Google Lighthouse | SSR / Prerendering</div>
        <div class="sk-row"><span class="sk-label">APIs, DevOps &amp; Architecture:</span> RESTful APIs | Server-Sent Events (SSE) | SignalR / WebSockets | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Docker | Nginx | GitHub Actions (CI/CD) | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Front-End Software Engineer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Architected and launched</strong> a production biomechanical assessment web platform in <strong>TypeScript and Vite under Clean Architecture</strong>, decoupling clinical formulas (WHO BMI, Deurenberg, Mifflin-St Jeor) from UI rendering for zero-latency feedback.</li>
          <li><strong>Integrated</strong> a UTM-tracked WhatsApp lead funnel with <strong>GA4, Google Tag Manager, and Meta Pixel</strong> conversion telemetry, packaged in multi-stage <strong>Docker + Nginx</strong> with automated CI/CD gates.</li>
          <li><strong>Delivered</strong> a <strong>32 kB</strong> production bundle scoring <strong>100/100 across all 4 Google Lighthouse categories</strong>, full <strong>WCAG 2.1 AA + VLibras</strong> compliance, and <strong>217 automated tests</strong> (170 Vitest, 47 Playwright across 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Programming Instructor (JavaScript, SQL &amp; REST APIs) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Fixed-Term Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Taught</strong> programming logic in <strong>JavaScript</strong>, RESTful API integration and development (<strong>Java / Spring Boot</strong>), and PostgreSQL relational modeling to a 10-student technical cohort through capstone completion.</li>
          <li><strong>Authored</strong> 100% of the official courseware, practical labs, and individual code reviews emphasizing clean code, maintainability, and production standards.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Front-End &amp; Full-Stack Developer - ZEISS Enterprise MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> the <strong>React 19, TypeScript, and Styled Components</strong> web client within an 11-developer agile squad under corporate contract for <strong>Carl Zeiss Vision</strong> to automate optical prescription workflows.</li>
          <li><strong>Built</strong> a Human-in-the-Loop clinical validation UI fed by an n8n OCR/RAG pipeline, interactive <strong>ApexCharts</strong> sales dashboards, 3-tier JWT RBAC route protection, and Scrum/Git Flow pull-request workflows.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">SELECTED FRONT-END &amp; MOBILE PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">Interactive Angular 22 Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular 22 (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Built</strong> a zoneless Angular 22 SPA combining interactive <strong>Three.js / WebGL</strong> particle shaders with 21 assistive accessibility tools (WCAG AAA + VLibras) while preserving Core Web Vitals via <code>@defer</code> hydration and on-demand i18n locale chunks (-45% payload).</li>
          <li><strong>Implemented</strong> build-time per-route Open Graph static pre-rendering, native <code>PerformanceObserver</code> RUM telemetry, a <strong>90 kB initial transfer (100/100 Lighthouse)</strong>, and <strong>254 automated tests</strong> (200 Vitest, 37 Playwright/Axe, 17 Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Cabin Explorer &amp; Airline Reservation SPA - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | WCAG 2.1 AA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Developed</strong> a bilingual (EN/PT-BR) reservation SPA featuring procedural <strong>Three.js/R3F 3D aircraft cabins (A380-800 &amp; B777-300ER)</strong>, a keyboard-accessible WCAG 2.1 AA 2D seat map fallback, and real-time <strong>SSE</strong> seat status streaming.</li>
          <li><strong>Maintained</strong> a lean <strong>98.7 kB gzip</strong> main bundle via asynchronous 3D chunk splitting, predictable client/server state in TanStack Query + Zustand, and <strong>74 Vitest unit tests</strong> plus 5-viewport Playwright E2E coverage.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Offline-First Agritech App - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | TypeScript | Offline-First | AsyncStorage | Keycloak OIDC | Jest</div>
        <ul class="bullets">
          <li><strong>Designed</strong> an offline-resilient mobile application for zero-connectivity rural fields using a deterministic FIFO transactional queue in AsyncStorage and cryptographic <strong>SHA-256</strong> canvas chemical sign-offs.</li>
          <li><strong>Integrated</strong> biometric Keycloak OIDC authentication and verified offline-to-online sync invariants across <strong>138 automated Jest tests in 26 suites</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Aurora Growth Platform - Native-Hardware Mobile Application - <a href="https://github.com/DevYuriVieira/aurora-growth-platform">github.com/DevYuriVieira/aurora-growth-platform</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | TypeScript | React Hook Form | Zod | Expo Camera, Location &amp; SecureStore</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> a cross-platform React Native app featuring 3-tier hybrid navigation (Drawer, Stack, Bottom Tabs), schema-validated forms via <strong>Zod + React Hook Form</strong>, and native hardware integration (QR Camera check-in, GPS location, encrypted SecureStore).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - Interactive Motion Experience - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer API</div>
        <ul class="bullets">
          <li><strong>Replaced</strong> main-thread blocking scroll listeners with the native <strong>Intersection Observer API</strong>, strictly scoped CSS Modules, and Framer Motion transitions to deliver smooth 60 FPS animations deployed continuously on Vercel.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION &amp; CERTIFICATIONS</h2>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estácio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Full-Stack Software Engineering Residency (790 h) - <span class="edu-meta">Serratec Technology Park | Feb 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">ICT Software Residency 12 (120 h) - <span class="edu-meta">State University of Ceará (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bachelor of Science in Industrial / Production Engineering - <span class="edu-meta">Estácio University | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Front-End Development with AI (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO</li>
        <li><strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>Lean Six Sigma White Belt</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">LANGUAGES</h2>
      <div class="languages">
        <strong>Portuguese:</strong> Native &nbsp;|&nbsp; <strong>English:</strong> Professional Working Proficiency (B2+) &nbsp;|&nbsp; <strong>Spanish:</strong> Upper-Intermediate (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 5. BACKEND CV - PORTUGUESE
const BACKEND_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Engenheiro de Software Back-End</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Back-End | Java 17/21 (Spring Boot) | C# (.NET) | AWS &amp; PostgreSQL</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> Remoto · Híbrido · Presencial <span class="header__sep">|</span> CLT / PJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Back-End com pós-graduação em Engenharia de Software, graduação em Engenharia de Produção e mais de <strong>910 horas</strong> de residência técnica. Especializado em <strong>Java 17/21 (Spring Boot, JPA/Hibernate, WebFlux)</strong> e <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, com foco em sistemas distribuídos, Microservices, arquiteturas Clean e Hexagonal, mensageria resiliente (<strong>RabbitMQ, AWS SQS, Redis Lua, Outbox</strong>), <strong>PostgreSQL</strong> avançado e infraestrutura <strong>AWS provisionada com Terraform</strong>. Experiência docente em Java/Spring Boot pelo SENAI/FAETEC.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; Frameworks:</span> Java 17/21 (Virtual Threads) | Spring Boot (Security, Data JPA / Hibernate, WebFlux) | C# 14 (.NET 10, ASP.NET Core, EF Core) | Python (Django) | SQL | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Arquitetura &amp; Segurança:</span> RESTful APIs | Microservices &amp; Monólitos Modulares | Clean &amp; Hexagonal Architecture | DDD | SOLID | Saga &amp; Transactional Outbox | OAuth 2.0 / Keycloak OIDC | JWT RBAC</div>
        <div class="sk-row"><span class="sk-label">Bancos de Dados &amp; Mensageria:</span> PostgreSQL (Row-Level Security, Particionamento, SKIP LOCKED, Tuning SQL) | MySQL | SQLite (WAL) | Redis 7 (Distributed Locks &amp; Lua) | RabbitMQ | AWS SQS / DLQ | MQTT</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Qualidade:</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack / Arquitetura &amp; DevOps (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Projetei</strong> motor de domínio clínico 100% desacoplado de UI sob <strong>Clean Architecture (TypeScript)</strong>, aplicando invariantes estritas de negócio e cobertura automatizada de <strong>217 testes</strong> (unitários e E2E).</li>
          <li><strong>Estruturei</strong> infraestrutura de produção enxuta em contêiner <strong>Docker multi-stage + Nginx</strong> com cabeçalhos de segurança HTTP, compressão otimizada e pipeline de integração contínua (CI/CD).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java, Spring Boot &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato Determinado) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Ministrei</strong> aulas técnicas de Programação Orientada a Objetos em <strong>Java</strong>, desenvolvimento de <strong>APIs RESTful com Spring Boot</strong>, modelagem relacional 3FN em <strong>PostgreSQL / DBeaver</strong> e lógica em JavaScript para turma de 10 alunos.</li>
          <li><strong>Elaborei</strong> apostilas autorais, roteiros práticos de laboratório e revisões individuais de código (Code Reviews), orientando a arquitetura em camadas e boas práticas até a entrega do projeto integrador.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Back-End &amp; Full-Stack - MVP Corporativo ZEISS</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong>, em squad ágil de 11 engenheiros sob contrato para a <strong>Carl Zeiss Vision</strong>, API REST corporativa em <strong>Java 17, Spring Boot e PostgreSQL</strong> para processamento automatizado de receitas oftálmicas.</li>
          <li><strong>Implementei</strong> integração não-bloqueante via <strong>Spring WebFlux (WebClient)</strong> com pipeline externo de IA (OCR/RAG em n8n), autenticação stateless <strong>JWT com RBAC em 3 níveis</strong>, auditoria de sessão por IP, máquina de estados comercial e documentação OpenAPI/Swagger.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS SELECIONADOS DE ENGENHARIA BACK-END &amp; CLOUD</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Motor Cloud-Native de Conciliação Financeira na AWS - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | PostgreSQL 16 | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li><strong>Eliminei</strong> gargalos de memória em lotes financeiros aplicando o padrão <strong>Claim-Check</strong> (uploads S3 Presigned PUT acionando eventos para <strong>Amazon SQS + DLQ</strong>) e parser CSV em streaming O(1) com idempotência SHA-256 em arquitetura Hexagonal (10 regras ArchUnit).</li>
          <li><strong>Provisionei</strong> toda a nuvem em <strong>5 módulos Terraform AWS</strong> com autenticação keyless GitHub OIDC, relatórios OpenPDF/CSV com cadeia de custódia e <strong>47 testes de integração</strong> em LocalStack 4.0 + PostgreSQL Testcontainers (<strong>92,8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Motor Distribuído de Reservas Aéreas &amp; Saga de Pagamentos - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | Arquitetura Hexagonal (ArchUnit) | Redis 7 Lua | PostgreSQL 16 | PITest | JaCoCo</div>
        <ul class="bullets">
          <li><strong>Resolvi</strong> concorrência de assentos (double-booking) e retenção de conexões JDBC em 13 módulos Hexagonais (14 regras ArchUnit) usando locks distribuídos ordenados em <strong>Redis 7 Lua + PostgreSQL FOR UPDATE</strong> e <strong>Saga em 3 fases</strong> + Outbox CloudEvents v1.0.</li>
          <li><strong>Implementei</strong> criptografia PII AES-256-GCM e passes assinados com HMAC-SHA256, validados por <strong>258+ testes automatizados</strong> atingindo <strong>95,5% de cobertura JaCoCo</strong> e <strong>92% em testes de mutação PITest</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Logística Distribuída &amp; Transactional Outbox - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | EF Core | PostgreSQL 18 | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit | k6</div>
        <ul class="bullets">
          <li><strong>Eliminei</strong> falhas de dual-write em 28 endpoints DDD implementando <strong>Transactional Outbox no RabbitMQ</strong> (Publisher Confirms, Retry TTL e DLQ), consumidores idempotentes, concorrência <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code> e Keycloak OIDC RS256.</li>
          <li><strong>Comprovei</strong> estabilidade com tracing distribuído W3C Jaeger, <strong>300 testes xUnit</strong> (166 unitários + 134 integração) e throughput sustentado de <strong>278 req/s em escritas ACID</strong> sob teste de carga no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Motor Edge ANPR/LPR de Baixa Latência &amp; Offline-First - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> motor embarcado de leitura veicular com <strong>ONNX Runtime</strong>, caminhos críticos sem alocação em heap (<code>Span&lt;Detection&gt;</code> e <code>ReadOnlySpan&lt;char&gt;</code>), cache lock-free via <code>FrozenDictionary</code> e persistência ACID em <strong>SQLite WAL + Outbox</strong>.</li>
          <li><strong>Atingi</strong> normalização de placas em <strong>22,05 ns (0 B alocados)</strong> no BenchmarkDotNet, latência P95 ponta a ponta de <strong>1,135 ms</strong> e cobertura de <strong>180 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Coordenação Distribuída de Leases &amp; Multi-Tenancy - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 FORCE RLS | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li><strong>Solucionei</strong> disputa simultânea de vagas com roteamento espacial A* (120 vagas em 3 pisos), <strong>leases atômicos em Redis 7.4 Lua com fencing tokens</strong>, telemetria IoT MQTT e isolamento <strong>PostgreSQL 17 FORCE RLS</strong>, alcançando <strong>6.847 req/s (P95 5,33 ms)</strong> e 106 testes com Testcontainers.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO ACADÊMICA &amp; CERTIFICAÇÕES</h2>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação Lato Sensu em Engenharia de Software - <span class="edu-meta">Universidade Estácio de Sá | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC / Software Full-Stack (790 h) - <span class="edu-meta">Serratec - Parque Tecnológico da Região Serrana | Fev 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC 12 - Java &amp; Banco de Dados Relacional (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio de Sá | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Cloud Aplicada (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>SQL Avançado</strong> - Matera</li>
        <li><strong>Python &amp; Django (168 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack Developer (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>Lean Six Sigma White Belt</strong></li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Profissional para Leitura Técnica, Escrita e Conversação (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 6. BACKEND CV - ENGLISH
const BACKEND_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Back-End Software Engineer</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Back-End Software Engineer | Java 17/21 (Spring Boot) | C# (.NET / ASP.NET Core) | AWS &amp; PostgreSQL</div>
    <div class="header__contact">
      Brazil (UTC-3 · EST/CET Overlap) <span class="header__sep">|</span> Remote (B2B / EOR) · Hybrid · Relocation <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
      <p class="summary">
        Back-End Software Engineer holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering, and <strong>910+ hours</strong> of intensive software residency. Specialized in <strong>Java 17/21 (Spring Boot, JPA/Hibernate, WebFlux)</strong> and <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, designing distributed systems, Microservices, Clean &amp; Hexagonal Architectures, fault-tolerant messaging (<strong>RabbitMQ, AWS SQS, Redis Lua, Outbox</strong>), advanced <strong>PostgreSQL</strong>, and <strong>AWS cloud infrastructure via Terraform</strong>. Former Java/Spring Boot Instructor at SENAI/FAETEC.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages &amp; Frameworks:</span> Java 17/21 (Virtual Threads) | Spring Boot (Security, Data JPA / Hibernate, WebFlux) | C# 14 (.NET 10, ASP.NET Core, EF Core) | Python (Django) | SQL | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Architecture &amp; Security:</span> RESTful APIs | Microservices &amp; Modular Monoliths | Clean &amp; Hexagonal Architecture | DDD | SOLID | Saga &amp; Transactional Outbox | OAuth 2.0 / Keycloak OIDC | JWT RBAC</div>
        <div class="sk-row"><span class="sk-label">Databases &amp; Messaging:</span> PostgreSQL (Row-Level Security, Partitioning, SKIP LOCKED, Query Tuning) | MySQL | SQLite (WAL) | Redis 7 (Distributed Locks &amp; Lua) | RabbitMQ | AWS SQS / DLQ | MQTT</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Quality:</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer / Domain &amp; DevOps (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> a DOM-free clinical calculation domain engine under strict <strong>Clean Architecture (TypeScript)</strong>, enforcing domain invariants backed by <strong>217 automated unit and E2E tests</strong>.</li>
          <li><strong>Containerized</strong> production delivery using multi-stage <strong>Docker + Nginx</strong> with hardened HTTP security headers, asset compression, and automated GitHub Actions CI/CD verification.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java, Spring Boot &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Fixed-Term Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Taught</strong> Object-Oriented Programming in <strong>Java</strong>, <strong>Spring Boot RESTful API</strong> architecture, 3NF relational database design in <strong>PostgreSQL / DBeaver</strong>, and JavaScript logic to a 10-student technical cohort.</li>
          <li><strong>Authored</strong> custom technical courseware, hands-on backend labs, and individual code reviews guiding students through layered architecture and capstone API deployment.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End &amp; Full-Stack Developer - ZEISS Enterprise MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Developed</strong> a corporate REST API in <strong>Java 17, Spring Boot, and PostgreSQL</strong> within an 11-developer agile squad under contract for <strong>Carl Zeiss Vision</strong> to automate optical prescription processing.</li>
          <li><strong>Implemented</strong> non-blocking asynchronous streaming via <strong>Spring WebFlux (WebClient)</strong> to an n8n OCR/RAG AI pipeline, 3-tier stateless <strong>JWT RBAC</strong>, IP session auditing, commercial order state machines, and OpenAPI/Swagger specs.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">SELECTED BACK-END &amp; CLOUD ENGINEERING PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native AWS Financial Reconciliation Engine - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | PostgreSQL 16 | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li><strong>Eliminated</strong> API memory bottlenecks on heavy financial batches via a <strong>Claim-Check pipeline</strong> (S3 Presigned PUT uploads triggering <strong>Amazon SQS + DLQ</strong> events) and an O(1) streaming CSV parser with SHA-256 idempotency guarded by 10 ArchUnit rules.</li>
          <li><strong>Automated</strong> cloud provisioning across <strong>5 modular AWS Terraform modules</strong> with keyless GitHub OIDC, signed OpenPDF/CSV audit reports, and <strong>47 integration tests</strong> on LocalStack 4.0 + PostgreSQL Testcontainers (<strong>92.8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Distributed Airline Reservation &amp; Payment Saga Engine - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | Hexagonal Architecture (ArchUnit) | Redis 7 Lua | PostgreSQL 16 | PITest | JaCoCo</div>
        <ul class="bullets">
          <li><strong>Prevented</strong> seat double-booking and held JDBC locks during external payment I/O across 13 Hexagonal modules (14 ArchUnit rules) using ordered <strong>Redis 7 Lua + PostgreSQL FOR UPDATE</strong> locks, a <strong>3-phase Payment Saga</strong>, and a CloudEvents v1.0 Outbox.</li>
          <li><strong>Enforced</strong> security with AES-256-GCM PII encryption and HMAC-SHA256 boarding passes, verified by <strong>258+ automated tests</strong> achieving <strong>95.5% JaCoCo coverage</strong> and a <strong>92% PITest mutation score</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed Logistics &amp; Transactional Outbox Engine - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | EF Core | PostgreSQL 18 | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit | k6</div>
        <ul class="bullets">
          <li><strong>Eliminated</strong> dual-write inconsistencies across 28 DDD endpoints using a <strong>RabbitMQ Transactional Outbox</strong> (Publisher Confirms, TTL retries, DLQ), idempotent consumers, <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code> concurrency, and Keycloak OIDC RS256.</li>
          <li><strong>Validated</strong> throughput and observability with W3C Jaeger tracing, <strong>300 xUnit automated tests</strong> (166 unit, 134 integration), and <strong>278 sustained ACID req/s</strong> under k6 load.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Low-Latency Offline-First Edge ANPR/LPR Engine - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> an embedded vehicle gate inference engine using <strong>ONNX Runtime</strong>, zero-allocation hot paths (<code>Span&lt;Detection&gt;</code>, <code>ReadOnlySpan&lt;char&gt;</code>), lock-free <code>FrozenDictionary</code> L1 policy caching, and ACID <strong>SQLite WAL + Outbox</strong> storage.</li>
          <li><strong>Achieved</strong> <strong>22.05 ns (0 B allocated)</strong> plate normalization in BenchmarkDotNet, <strong>1.135 ms P95</strong> end-to-end latency, and <strong>180 automated tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Distributed Lease Coordination &amp; Multi-Tenant Routing - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 FORCE RLS | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li><strong>Resolved</strong> concurrent bay contention via a 3-floor A* spatial graph, atomic <strong>Redis 7.4 Lua fencing-token leases</strong>, MQTT sensor debounce, and <strong>PostgreSQL 17 FORCE RLS</strong>, reaching <strong>6,847 req/s (5.33 ms P95)</strong> across 106 Testcontainers tests.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION &amp; CERTIFICATIONS</h2>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estácio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Full-Stack Software Engineering Residency (790 h) - <span class="edu-meta">Serratec Technology Park | Feb 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">ICT Software Residency 12 - Java &amp; Relational Databases (120 h) - <span class="edu-meta">State University of Ceará (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bachelor of Science in Industrial / Production Engineering - <span class="edu-meta">Estácio University | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Applied Cloud Computing (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>Advanced SQL</strong> - Matera</li>
        <li><strong>Python &amp; Django (168 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>Lean Six Sigma White Belt</strong></li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">LANGUAGES</h2>
      <div class="languages">
        <strong>Portuguese:</strong> Native &nbsp;|&nbsp; <strong>English:</strong> Professional Working Proficiency (B2+) &nbsp;|&nbsp; <strong>Spanish:</strong> Upper-Intermediate (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

async function generateAllSixCvs() {
  const browser = await chromium.launch();
  try {
    const targets = [
      { html: FULLSTACK_PT, filename: 'cv-yuri-vieira-teixeira-pt.pdf' },
      { html: FULLSTACK_EN, filename: 'cv-yuri-vieira-teixeira-en.pdf' },
      { html: FRONTEND_PT, filename: 'cv-yuri-vieira-teixeira-frontend-pt.pdf' },
      { html: FRONTEND_EN, filename: 'cv-yuri-vieira-teixeira-frontend-en.pdf' },
      { html: BACKEND_PT, filename: 'cv-yuri-vieira-teixeira-backend-pt.pdf' },
      { html: BACKEND_EN, filename: 'cv-yuri-vieira-teixeira-backend-en.pdf' },
    ];

    for (const t of targets) {
      const page = await browser.newPage();
      await page.setContent(t.html, { waitUntil: 'networkidle' });
      const outPath = path.join(ASSETS_DIR, t.filename);
      await page.pdf({
        path: outPath,
        format: 'A4',
        printBackground: true,
      });
      await page.close();
      console.log('Generated:', outPath);
    }
  } finally {
    await browser.close();
  }
}

generateAllSixCvs().catch((err) => {
  console.error(err);
  process.exit(1);
});
