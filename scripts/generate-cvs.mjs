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
    font-size: 9.8pt;
    line-height: 1.38;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  .header {
    background-color: #163050;
    color: #ffffff;
    padding: 19px 36px 15px 36px;
    border-bottom: 4px solid #2b6cb0;
    margin-bottom: 13px;
  }
  .header__name {
    font-size: 21.5pt;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 3.5px;
    letter-spacing: -0.2px;
  }
  .header__subtitle {
    font-size: 10.3pt;
    color: #d1e5f7;
    font-weight: 600;
    margin-bottom: 6.5px;
  }
  .header__contact {
    font-size: 9.05pt;
    color: #dbeafe;
    margin-bottom: 3px;
  }
  .header__links {
    font-size: 9.05pt;
    color: #a5cdf2;
  }
  .header__sep {
    margin: 0 5.5px;
    color: #7b9ebd;
  }
  .container {
    padding: 0 36px;
  }
  .section {
    margin-bottom: 12.5px;
  }
  .section-title {
    font-size: 10.1pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #16697a;
    border-bottom: 1.5px solid #cbd5e1;
    padding-bottom: 3px;
    margin-bottom: 7.5px;
    letter-spacing: 0.45px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .page-break {
    break-before: page;
    page-break-before: always;
  }
  .summary {
    font-size: 9.7pt;
    color: #1f2937;
    line-height: 1.41;
  }
  .skills-list {
    display: block;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .sk-row {
    padding: 2.3px 0;
    font-size: 9.45pt;
    line-height: 1.37;
    color: #1f2937;
  }
  .sk-label {
    font-weight: 700;
    color: #0f172a;
  }
  .entry {
    margin-bottom: 9.5px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-title {
    font-size: 9.95pt;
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
    font-size: 8.95pt;
    color: #4b5563;
    font-style: italic;
    margin-bottom: 3.5px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .bullets {
    list-style-type: disc;
    padding-left: 17px;
    margin: 0;
  }
  .bullets li {
    margin-bottom: 3.2px;
    font-size: 9.5pt;
    line-height: 1.37;
    color: #1f2937;
  }
  .bullets li:last-child {
    margin-bottom: 0;
  }
  .edu-item {
    margin-bottom: 4px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .edu-title {
    font-size: 9.55pt;
    font-weight: 700;
    color: #0f172a;
  }
  .edu-meta {
    font-size: 9.15pt;
    color: #4b5563;
    font-weight: 400;
  }
  .cert-list {
    list-style-type: disc;
    padding-left: 17px;
    margin-top: 5.5px;
  }
  .cert-list li {
    font-size: 9.35pt;
    line-height: 1.35;
    margin-bottom: 2.8px;
    color: #1f2937;
  }
  .languages {
    font-size: 9.5pt;
    line-height: 1.37;
    color: #1f2937;
    padding-top: 2px;
  }
`;

// 1. FULL-STACK CV - PORTUGUESE (PRIMARY FLAGSHIP - JUNIOR & PLENO)
const FULLSTACK_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Desenvolvedor / Engenheiro de Software Full-Stack (Júnior / Pleno)</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Full-Stack (Júnior / Pleno) | Java (Spring Boot) &amp; C# (.NET) | React &amp; Angular</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> Remoto · Híbrido · Disponível para Mudança <span class="header__sep">|</span> CLT / PJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Full-Stack (aberto a oportunidades <strong>Júnior e Pleno</strong>) com Pós-Graduação em Engenharia de Software, Bacharelado em Engenharia de Produção (visão analítica, Lean e melhoria de processos) e mais de <strong>910 horas</strong> de residência prática. Vivência real em entregas comerciais e corporativas (<strong>Carl Zeiss Vision, Work-Fitness e docência no SENAI/FAETEC</strong>), atuando de ponta a ponta com <strong>Java 17/21 (Spring Boot, JPA/Hibernate)</strong>, <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, <strong>TypeScript (React, Angular, React Native)</strong>, <strong>PostgreSQL</strong> e nuvem <strong>AWS (Docker, Terraform, CI/CD)</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Back-End &amp; Arquitetura:</span> Java 17/21 | Spring Boot (Security, WebFlux, Data JPA / Hibernate) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | Node.js | RESTful APIs | Microservices | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
        <div class="sk-row"><span class="sk-label">Front-End &amp; Mobile:</span> TypeScript | JavaScript (ES6+) | React | Angular (Signals, Zoneless, RxJS, PWA) | React Native (Expo) | Three.js / WebGL | HTML5 | CSS3 / SCSS | TanStack Query | Acessibilidade WCAG 2.1 AA</div>
        <div class="sk-row"><span class="sk-label">Bancos de Dados &amp; Mensageria:</span> PostgreSQL (Modelagem 3FN, Row-Level Security, Otimização SQL) | MySQL | SQLite | Redis (Cache &amp; Locks) | RabbitMQ | AWS SQS / DLQ | Transactional Outbox | WebSockets / SSE / SignalR</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Qualidade (QA):</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | Git &amp; GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | Vitest | Playwright (E2E) | OpenAPI / Swagger</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Desenvolvedor de Software Full-Stack (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Concebi e coloquei em produção</strong> plataforma comercial de avaliação biomecânica e triagem de alunos para consultoria esportiva, automatizando protocolos clínicos (IMC OMS, Deurenberg e Mifflin-St Jeor) sob <strong>Clean Architecture (TypeScript / Vite)</strong>.</li>
          <li><strong>Estruturei</strong> o funil comercial de conversão via WhatsApp/UTM integrado a eventos de atribuição em <strong>GA4, Google Tag Manager e Meta Pixel</strong>, com deploy padronizado em contêiner <strong>Docker multi-stage + Nginx</strong> e CI/CD no GitHub Actions.</li>
          <li><strong>Garanti</strong> carregamento instantâneo em dispositivos móveis (bundle de <strong>32 kB</strong> e nota <strong>100/100 nas 4 categorias do Google Lighthouse</strong>), inclusão digital <strong>WCAG 2.1 AA + VLibras</strong> e estabilidade validada por <strong>217 testes automatizados</strong> (Vitest e Playwright).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java, Spring Boot &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato Determinado) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Ministrei</strong> disciplinas técnicas de lógica de programação (JavaScript), modelagem relacional (<strong>PostgreSQL / DBeaver</strong>), Programação Orientada a Objetos em <strong>Java</strong> e construção de <strong>APIs RESTful com Spring Boot</strong>.</li>
          <li><strong>Elaborei</strong> 100% do material didático oficial (apostilas, roteiros de laboratório e code reviews individuais), orientando 10 alunos desde os fundamentos de engenharia e Git até a entrega do projeto integrador full-stack.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor de Software Full-Stack - MVP Corporativo Carl Zeiss Vision</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Atuei</strong> em squad ágil (Scrum) de 11 desenvolvedores sob demanda corporativa da <strong>Carl Zeiss Vision</strong>, construindo solução full-stack que eliminou a digitação manual de receitas oftálmicas no fluxo de recomendação comercial de lentes.</li>
          <li><strong>Desenvolvi</strong> a interface web em <strong>React + TypeScript (Styled Components, ApexCharts)</strong> com tela de conferência clínica (Human-in-the-Loop) integrada a uma API <strong>Java 17 / Spring Boot + PostgreSQL</strong> conectada via <strong>Spring WebFlux</strong> a pipeline OCR/RAG (n8n).</li>
          <li><strong>Implementei</strong> autenticação e autorização <strong>RBAC stateless via JWT em 3 perfis</strong>, trilha de auditoria de sessão por IP, máquina de estados comercial, contratos OpenAPI/Swagger e revisões de Pull Request em Git Flow.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS AUTORAIS &amp; ESTUDOS DE CASO EM ENGENHARIA FULL-STACK</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Plataforma Full-Stack 3D de Aviação &amp; Reservas - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React | TypeScript | Three.js / R3F | Java 21 (Virtual Threads) | Spring Boot | Redis | PostgreSQL | JUnit 5</div>
        <ul class="bullets">
          <li><strong>Construí</strong> plataforma bilíngue (PT/EN) de reserva aérea combinando SPA em <strong>React + Three.js</strong> (cabines 3D interativas A380/B777 com 98,7 kB gzip, mapa 2D acessível por teclado WCAG 2.1 AA e atualização em tempo real via <strong>SSE</strong>) com API modular em <strong>Java 21</strong>.</li>
          <li><strong>Preveni</strong> reservas duplicadas de assentos sob alta concorrência usando arquitetura Hexagonal, locks distribuídos em <strong>Redis Lua + PostgreSQL FOR UPDATE</strong>, Saga de Pagamento em 3 etapas desacoplada do banco e padrão Transactional Outbox.</li>
          <li><strong>Apliquei</strong> criptografia AES-256-GCM para dados sensíveis, cartões de embarque assinados com HMAC-SHA256 e suíte de <strong>258+ testes automatizados</strong> (95,5% de cobertura JaCoCo e 92% em testes de mutação PITest).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Plataforma Agritech Mobile Offline-First &amp; Back-End - <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">React Native (Expo) | TypeScript | Java 21 | Spring Boot | PostgreSQL RLS | RabbitMQ | Keycloak OIDC</div>
        <ul class="bullets">
          <li><strong>Projetei</strong> solução ponta a ponta para registro de manejo agrícola em campo sem internet, integrando aplicativo <strong>React Native Offline-First</strong> (fila transacional FIFO local e assinatura digital em canvas com hash <strong>SHA-256</strong>) a backend em Java 21.</li>
          <li><strong>Estruturei</strong> sincronização assíncrona resiliente com <strong>RabbitMQ + Transactional Outbox</strong>, isolamento multi-tenant via <strong>PostgreSQL Row-Level Security (RLS)</strong> e autenticação Keycloak OIDC, validados por testes de carga k6 e <strong>593 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Motor Assíncrono de Conciliação Financeira na AWS - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | GitHub Actions OIDC | PostgreSQL | Testcontainers</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> serviço de conciliação de lotes financeiros aplicando o padrão <strong>Claim-Check</strong> (upload direto via S3 Presigned PUT acionando filas <strong>Amazon SQS + DLQ</strong>) e leitura de CSV em streaming O(1) com chave idempotente SHA-256 para evitar reprocessamentos.</li>
          <li><strong>Provisionei</strong> a infraestrutura cloud em <strong>5 módulos Terraform na AWS</strong> com deploy seguro via GitHub OIDC, geração de relatórios auditáveis em PDF/CSV e testes de integração automatizados com <strong>LocalStack e Testcontainers</strong> (92,8% JaCoCo).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Sistema Distribuído de Logística &amp; Frotas em .NET - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li><strong>Implementei</strong> API RESTful corporativa com 28 endpoints organizados em 5 contextos DDD, garantindo consistência entre PostgreSQL e mensageria via <strong>Transactional Outbox no RabbitMQ</strong>, consumidores idempotentes e controle de concorrência otimista.</li>
          <li><strong>Instrumentei</strong> rastreabilidade ponta a ponta com <strong>OpenTelemetry / Jaeger</strong>, autenticação OAuth2/OIDC no Keycloak e suíte de <strong>300 testes automatizados no xUnit</strong> (166 unitários + 134 integração com Testcontainers) e bateria de carga no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Portfólio Interativo de Engenharia em Angular - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular (Signals &amp; Zoneless) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> aplicação web PWA trilíngue (PT/EN/ES) com renderização zoneless baseada em Signals, hidratação preguiçosa (<code>@defer</code>), pré-renderização estática de rotas Open Graph, suíte completa de acessibilidade, nota <strong>100/100 no Lighthouse</strong> e <strong>254 testes automatizados</strong>.</li>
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
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Intermediário Avançado / Profissional Técnico (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 2. FULL-STACK CV - ENGLISH (PRIMARY FLAGSHIP - JUNIOR & MID-LEVEL)
const FULLSTACK_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Full-Stack Software Engineer (Junior / Mid-Level)</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Full-Stack Software Engineer (Junior / Mid-Level) | Java (Spring Boot) &amp; C# (.NET) | React &amp; Angular</div>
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
        Full-Stack Software Engineer (open to <strong>Junior and Mid-Level</strong> roles) holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering (systems thinking, Lean process optimization), and <strong>910+ hours</strong> of practical software residency. Proven commercial, corporate, and teaching track record (<strong>Carl Zeiss Vision MVP, Work-Fitness, and SENAI/FAETEC</strong>), delivering end-to-end features across <strong>Java 17/21 (Spring Boot, JPA/Hibernate)</strong>, <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, <strong>TypeScript (React, Angular, React Native)</strong>, <strong>PostgreSQL</strong>, and <strong>AWS (Docker, Terraform, CI/CD)</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Back-End &amp; Architecture:</span> Java 17/21 | Spring Boot (Security, WebFlux, Data JPA / Hibernate) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | Node.js | RESTful APIs | Microservices | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
        <div class="sk-row"><span class="sk-label">Front-End &amp; Mobile:</span> TypeScript | JavaScript (ES6+) | React | Angular (Signals, Zoneless, RxJS, PWA) | React Native (Expo) | Three.js / WebGL | HTML5 | CSS3 / SCSS | TanStack Query | WCAG 2.1 AA Accessibility</div>
        <div class="sk-row"><span class="sk-label">Databases &amp; Messaging:</span> PostgreSQL (3NF Modeling, Row-Level Security, Query Optimization) | MySQL | SQLite | Redis (Caching &amp; Distributed Locks) | RabbitMQ | AWS SQS / DLQ | Transactional Outbox | WebSockets / SSE / SignalR</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Quality (QA):</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | Git &amp; GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | Vitest | Playwright (E2E) | OpenAPI / Swagger</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Developer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Designed and launched</strong> a live commercial biomechanical assessment and client-intake platform for a sports consultancy, automating clinical protocols (WHO BMI, Deurenberg, Mifflin-St Jeor) under <strong>Clean Architecture (TypeScript / Vite)</strong>.</li>
          <li><strong>Engineered</strong> a UTM-tracked WhatsApp lead-acquisition funnel integrated with <strong>GA4, Google Tag Manager, and Meta Pixel</strong> analytics, deployed via multi-stage <strong>Docker + Nginx</strong> containers and GitHub Actions CI/CD.</li>
          <li><strong>Delivered</strong> instant mobile load performance (<strong>32 kB</strong> bundle scoring <strong>100/100 across all 4 Google Lighthouse categories</strong>), full <strong>WCAG 2.1 AA</strong> accessibility, and <strong>217 automated tests</strong> (Vitest unit + Playwright E2E).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java, Spring Boot &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Fixed-Term Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Taught</strong> programming fundamentals (JavaScript), relational database design (<strong>PostgreSQL / DBeaver</strong>), Object-Oriented Programming in <strong>Java</strong>, and <strong>Spring Boot RESTful API</strong> development to a 10-student technical cohort.</li>
          <li><strong>Authored</strong> 100% of the official courseware, hands-on coding labs, and individual pull-request code reviews, mentoring students from Git and layered architecture fundamentals through their full-stack capstone project.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Developer - Carl Zeiss Vision Corporate MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Collaborated</strong> in an 11-developer agile Scrum squad under corporate demand for <strong>Carl Zeiss Vision</strong>, delivering a full-stack web platform that eliminated manual prescription entry in commercial optical lens recommendations.</li>
          <li><strong>Built</strong> the <strong>React + TypeScript (Styled Components, ApexCharts)</strong> client featuring Human-in-the-Loop clinical verification connected to a <strong>Java 17 / Spring Boot + PostgreSQL</strong> REST API streaming asynchronously via <strong>Spring WebFlux</strong> to an n8n OCR/RAG pipeline.</li>
          <li><strong>Implemented</strong> 3-role stateless <strong>JWT RBAC</strong> security, IP session auditing, commercial order state transitions, OpenAPI/Swagger documentation, and peer-reviewed Git Flow pull requests.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">AUTHORIAL ENGINEERING PROJECTS &amp; FULL-STACK CASE STUDIES</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Full-Stack 3D Aviation &amp; Reservation Platform - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React | TypeScript | Three.js / R3F | Java 21 (Virtual Threads) | Spring Boot | Redis | PostgreSQL | JUnit 5</div>
        <ul class="bullets">
          <li><strong>Built</strong> a bilingual (EN/PT-BR) airline booking ecosystem pairing a <strong>React + Three.js</strong> SPA (interactive A380/B777 3D cabins in a 98.7 kB gzip main bundle, WCAG 2.1 AA 2D seat map fallback, and real-time <strong>SSE</strong> updates) with a modular <strong>Java 21</strong> API.</li>
          <li><strong>Prevented</strong> concurrent seat double-booking across Hexagonal modules using distributed <strong>Redis Lua + PostgreSQL FOR UPDATE</strong> locks, a decoupled 3-step Payment Saga, and the Transactional Outbox pattern.</li>
          <li><strong>Secured</strong> sensitive passenger data with AES-256-GCM encryption, HMAC-SHA256 signed boarding passes, and <strong>258+ automated tests</strong> (95.5% JaCoCo line coverage and 92% PITest mutation score).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Offline-First Agritech Mobile &amp; Back-End Platform - <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">React Native (Expo) | TypeScript | Java 21 | Spring Boot | PostgreSQL RLS | RabbitMQ | Keycloak OIDC</div>
        <ul class="bullets">
          <li><strong>Designed</strong> an end-to-end rural operations system uniting an <strong>Offline-First React Native</strong> mobile app (local FIFO AsyncStorage queue and <strong>SHA-256</strong> digital canvas signatures for regulatory traceability) with a Java 21 backend.</li>
          <li><strong>Implemented</strong> fault-tolerant event sync via <strong>RabbitMQ + Transactional Outbox</strong>, multi-tenant data isolation using <strong>PostgreSQL Row-Level Security (RLS)</strong>, and Keycloak OIDC auth, verified by k6 load tests and <strong>593 automated tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Asynchronous AWS Financial Reconciliation Service - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | GitHub Actions OIDC | PostgreSQL | Testcontainers</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> a batch reconciliation backend using the <strong>Claim-Check pattern</strong> (direct S3 Presigned PUT uploads triggering <strong>Amazon SQS + DLQ</strong> events) and an O(1) memory streaming CSV parser with SHA-256 idempotency to prevent duplicate imports.</li>
          <li><strong>Provisioned</strong> cloud resources via <strong>5 modular AWS Terraform modules</strong> with keyless GitHub OIDC CI/CD, signed PDF/CSV audit reports, and automated integration tests using <strong>LocalStack and Testcontainers</strong> (92.8% JaCoCo coverage).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed .NET Logistics &amp; Fleet Management API - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li><strong>Developed</strong> 28 RESTful endpoints across 5 DDD bounded contexts, eliminating dual-write bugs between PostgreSQL and message brokers via a <strong>RabbitMQ Transactional Outbox</strong>, idempotent consumers, and optimistic concurrency control.</li>
          <li><strong>Instrumented</strong> end-to-end observability with <strong>OpenTelemetry / Jaeger</strong> distributed tracing, Keycloak OAuth2/OIDC security, <strong>300 xUnit automated tests</strong> (166 unit + 134 Testcontainers integration), and k6 throughput benchmarks.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Interactive Angular Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular (Signals &amp; Zoneless) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Built</strong> a trilingual (EN/PT/ES) zoneless PWA utilizing Angular Signals, <code>@defer</code> lazy hydration, build-time static Open Graph route pre-rendering, comprehensive assistive accessibility tooling, a <strong>100/100 Lighthouse score</strong>, and <strong>254 automated tests</strong>.</li>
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
        <strong>Portuguese:</strong> Native &nbsp;|&nbsp; <strong>English:</strong> Upper-Intermediate / Professional Working Proficiency (B2+) &nbsp;|&nbsp; <strong>Spanish:</strong> Upper-Intermediate (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 3. FRONTEND CV - PORTUGUESE (JUNIOR & PLENO)
const FRONTEND_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Desenvolvedor Front-End &amp; Mobile (Júnior / Pleno)</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Desenvolvedor Front-End &amp; Mobile (Júnior / Pleno) | TypeScript | React | Angular | React Native</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> Remoto · Híbrido · Disponível para Mudança <span class="header__sep">|</span> CLT / PJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Desenvolvedor / Engenheiro de Software Front-End e Mobile (aberto a vagas <strong>Júnior e Pleno</strong>) com Pós-Graduação em Engenharia de Software, graduação em Engenharia de Produção e mais de <strong>910 horas</strong> de residência prática. Experiência comprovada em aplicações comerciais e corporativas (<strong>Work-Fitness, Carl Zeiss Vision e docência no SENAI/FAETEC</strong>), construindo interfaces escaláveis em <strong>TypeScript, React, Angular (Signals, Zoneless, RxJS) e React Native</strong> com performance <strong>100/100 no Google Lighthouse</strong>, WebGL/Three.js, Offline-First e acessibilidade <strong>WCAG 2.1 AA/AAA</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; UI Core:</span> TypeScript | JavaScript (ES6+) | HTML5 Semântico | CSS3 / SCSS | CSS Modules | Styled Components | Responsive Design | Design Systems</div>
        <div class="sk-row"><span class="sk-label">Frameworks &amp; Mobile:</span> React | Angular (Signals, Zoneless, OnPush, RxJS, PWA) | React Native (Expo) | Three.js / React Three Fiber | TanStack Query | Zustand | React Hook Form &amp; Zod | Vite</div>
        <div class="sk-row"><span class="sk-label">Qualidade, Performance &amp; A11y:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Core Web Vitals (RUM) | Google Lighthouse | SSR / Prerendering</div>
        <div class="sk-row"><span class="sk-label">Integração, DevOps &amp; Back-End:</span> Consumo de APIs RESTful | Server-Sent Events (SSE) | WebSockets / SignalR | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Git &amp; GitHub Actions (CI/CD) | Docker | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Front-End (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Concebi e lancei</strong> aplicação comercial de avaliação biomecânica em <strong>TypeScript e Vite sob Clean Architecture</strong>, isolando cálculos clínicos (IMC OMS, Deurenberg e Mifflin-St Jeor) para feedback visual instantâneo no navegador.</li>
          <li><strong>Implementei</strong> funil de aquisição de leads via WhatsApp/UTM integrado a <strong>GA4, Google Tag Manager e Meta Pixel</strong>, com deploy automatizado em <strong>Docker + Nginx</strong> e pipeline CI/CD.</li>
          <li><strong>Atingi</strong> bundle final enxuto de <strong>32 kB</strong>, nota máxima <strong>100/100 nas 4 métricas do Google Lighthouse</strong>, conformidade <strong>WCAG 2.1 AA + VLibras</strong> e <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright em 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação (JavaScript, SQL &amp; APIs REST) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato Determinado) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Lecionei</strong> lógica de programação com <strong>JavaScript</strong>, integração com <strong>APIs RESTful (Spring Boot)</strong> e bancos relacionais (PostgreSQL) para turma técnica de 10 alunos até a entrega do projeto integrador.</li>
          <li><strong>Elaborei</strong> todo o material didático autoral, laboratórios práticos e revisões de código (Code Reviews) com foco em legibilidade, componentização e boas práticas de mercado.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Front-End &amp; Full-Stack - MVP Corporativo Carl Zeiss Vision</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong>, em squad Scrum de 11 pessoas sob demanda da <strong>Carl Zeiss Vision</strong>, a SPA em <strong>React, TypeScript e Styled Components</strong> que automatizou a conferência de receitas oftálmicas para vendedores técnicos.</li>
          <li><strong>Construí</strong> interface de revisão assistida (Human-in-the-Loop) conectada a pipeline de IA (OCR/RAG), dashboards comerciais interativos em <strong>ApexCharts</strong>, rotas autenticadas por RBAC JWT em 3 níveis e entregas em Git Flow.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS AUTORAIS &amp; ESTUDOS DE CASO EM FRONT-END &amp; MOBILE</h2>

      <div class="entry">
        <div class="entry-title">Portfólio Interativo de Engenharia em Angular - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> PWA trilíngue (PT/EN/ES) combinando partículas <strong>Three.js / WebGL</strong> interativas e 21 ferramentas assistivas de acessibilidade (WCAG AAA + VLibras) sem penalizar Core Web Vitals via blocos <code>@defer</code> e chunks i18n sob demanda (-45% de payload).</li>
          <li><strong>Implementei</strong> pré-renderização estática de rotas Open Graph no build, telemetria RUM nativa via <code>PerformanceObserver</code>, transfer inicial de <strong>90 kB (100/100 Lighthouse)</strong> e <strong>254 testes automatizados</strong> (Vitest, Playwright/Axe e Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Exploração de Cabines &amp; Reserva Aérea - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | WCAG 2.1 AA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Construí</strong> SPA bilíngue (PT/EN) de reservas com cabines <strong>3D procedurais (Airbus A380 e Boeing 777)</strong> em React Three Fiber, fallback de mapa 2D 100% operável por teclado (WCAG 2.1 AA) e sincronização de assentos ao vivo via <strong>SSE</strong>.</li>
          <li><strong>Otimizei</strong> o chunk principal para <strong>98,7 kB gzip</strong> com lazy-loading da engine 3D, estado previsível em TanStack Query + Zustand e cobertura de <strong>74 testes unitários Vitest</strong> + E2E Playwright em 5 viewports.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Aplicativo Agritech Offline-First - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | Offline-First | AsyncStorage | Keycloak OIDC | Jest</div>
        <ul class="bullets">
          <li><strong>Projetei</strong> aplicativo mobile preparado para fazendas sem conectividade, estruturando fila transacional FIFO em AsyncStorage com reconciliação automática e coleta de assinatura digital em canvas com hash <strong>SHA-256</strong>.</li>
          <li><strong>Integrei</strong> login biométrico OAuth2/OIDC via Keycloak e validei cenários críticos de perda de rede com <strong>138 testes automatizados em 26 suítes Jest</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Aurora Growth Platform - Aplicativo Mobile Multiplataforma - <a href="https://github.com/DevYuriVieira/aurora-growth-platform">github.com/DevYuriVieira/aurora-growth-platform</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | React Hook Form | Zod | Expo Camera, Location &amp; SecureStore</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong> app mobile com arquitetura de navegação híbrida em 3 camadas (Drawer, Stack e Tabs), validação estrita de formulários com <strong>Zod + React Hook Form</strong> e recursos nativos (leitura de QR Code via Câmera, geolocalização GPS e SecureStore).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - Linha do Tempo Interativa - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer API</div>
        <ul class="bullets">
          <li><strong>Substituí</strong> eventos pesados de scroll pela <strong>Intersection Observer API</strong> nativa aliada a Framer Motion e CSS Modules escopados, entregando animações fluidas a 60 FPS com deploy contínuo na Vercel.</li>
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
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Intermediário Avançado / Profissional Técnico (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 4. FRONTEND CV - ENGLISH (JUNIOR & MID-LEVEL)
const FRONTEND_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Front-End &amp; Mobile Software Engineer (Junior / Mid-Level)</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Front-End &amp; Mobile Engineer (Junior / Mid-Level) | TypeScript | React | Angular | React Native</div>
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
        Front-End &amp; Mobile Software Engineer (open to <strong>Junior and Mid-Level</strong> roles) holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering, and <strong>910+ hours</strong> of practical software residency. Proven commercial and corporate delivery (<strong>Work-Fitness, Carl Zeiss Vision MVP, and SENAI/FAETEC</strong>), building responsive, accessible interfaces in <strong>TypeScript, React, Angular (Signals, Zoneless, RxJS), and React Native</strong> with <strong>100/100 Google Lighthouse</strong> scores, Three.js/WebGL visuals, Offline-First mobile sync, and <strong>WCAG 2.1 AA/AAA</strong> compliance.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages &amp; UI Core:</span> TypeScript | JavaScript (ES6+) | Semantic HTML5 | CSS3 / SCSS | CSS Modules | Styled Components | Responsive Design | Design Systems</div>
        <div class="sk-row"><span class="sk-label">Frameworks &amp; Mobile:</span> React | Angular (Signals, Zoneless, OnPush, RxJS, PWA) | React Native (Expo) | Three.js / React Three Fiber | TanStack Query | Zustand | React Hook Form &amp; Zod | Vite</div>
        <div class="sk-row"><span class="sk-label">Quality, Performance &amp; A11y:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Core Web Vitals (RUM) | Google Lighthouse | SSR / Prerendering</div>
        <div class="sk-row"><span class="sk-label">APIs, DevOps &amp; Back-End:</span> RESTful API Integration | Server-Sent Events (SSE) | WebSockets / SignalR | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Git &amp; GitHub Actions (CI/CD) | Docker | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Front-End Software Developer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Designed and launched</strong> a production biomechanical assessment platform for a sports consultancy in <strong>TypeScript and Vite under Clean Architecture</strong>, isolating clinical formulas (WHO BMI, Deurenberg, Mifflin-St Jeor) for instant client-side feedback.</li>
          <li><strong>Integrated</strong> a UTM-tracked WhatsApp lead funnel with <strong>GA4, Google Tag Manager, and Meta Pixel</strong> conversion events, deployed via multi-stage <strong>Docker + Nginx</strong> and automated CI/CD checks.</li>
          <li><strong>Delivered</strong> a lean <strong>32 kB</strong> production bundle scoring <strong>100/100 across all 4 Google Lighthouse categories</strong>, full <strong>WCAG 2.1 AA</strong> compliance, and <strong>217 automated tests</strong> (170 Vitest, 47 Playwright across 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Programming Instructor (JavaScript, SQL &amp; REST APIs) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Fixed-Term Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Taught</strong> programming logic in <strong>JavaScript</strong>, RESTful API integration and development (<strong>Spring Boot</strong>), and PostgreSQL database modeling to a 10-student technical cohort through capstone completion.</li>
          <li><strong>Authored</strong> 100% of the official courseware, practical coding labs, and individual code reviews emphasizing clean code, maintainability, and industry standards.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Front-End &amp; Full-Stack Developer - Carl Zeiss Vision Corporate MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> the <strong>React, TypeScript, and Styled Components</strong> web client within an 11-developer agile Scrum squad under corporate demand for <strong>Carl Zeiss Vision</strong> to automate optical prescription workflows.</li>
          <li><strong>Built</strong> a Human-in-the-Loop clinical verification interface fed by an n8n OCR/RAG pipeline, interactive <strong>ApexCharts</strong> sales dashboards, 3-role JWT RBAC route guards, and Git Flow pull-request reviews.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">AUTHORIAL FRONT-END &amp; MOBILE ENGINEERING CASE STUDIES</h2>

      <div class="entry">
        <div class="entry-title">Interactive Angular Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a></div>
        <div class="entry-meta">Angular (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Built</strong> a trilingual (EN/PT/ES) zoneless Angular PWA combining interactive <strong>Three.js / WebGL</strong> particle shaders with 21 assistive accessibility tools (WCAG AAA) while preserving Core Web Vitals via <code>@defer</code> hydration and lazy i18n chunks (-45% payload).</li>
          <li><strong>Implemented</strong> build-time per-route Open Graph static pre-rendering, native <code>PerformanceObserver</code> RUM telemetry, a <strong>90 kB initial transfer (100/100 Lighthouse)</strong>, and <strong>254 automated tests</strong> (Vitest, Playwright/Axe, Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Cabin Explorer &amp; Airline Reservation SPA - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | WCAG 2.1 AA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Developed</strong> a bilingual (EN/PT-BR) reservation SPA featuring procedural <strong>Three.js/R3F 3D aircraft cabins (Airbus A380 &amp; Boeing 777)</strong>, a keyboard-accessible WCAG 2.1 AA 2D seat map fallback, and live <strong>SSE</strong> seat status updates.</li>
          <li><strong>Maintained</strong> a lean <strong>98.7 kB gzip</strong> main bundle via asynchronous 3D code-splitting, predictable state in TanStack Query + Zustand, and <strong>74 Vitest unit tests</strong> plus 5-viewport Playwright E2E coverage.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Offline-First Agritech App - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | Offline-First | AsyncStorage | Keycloak OIDC | Jest</div>
        <ul class="bullets">
          <li><strong>Designed</strong> an offline-resilient mobile app for zero-connectivity farms using a deterministic FIFO transactional queue in AsyncStorage and cryptographic <strong>SHA-256</strong> canvas signatures for regulatory compliance.</li>
          <li><strong>Integrated</strong> biometric Keycloak OIDC authentication and validated offline-to-online sync edge cases across <strong>138 automated Jest tests in 26 suites</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Aurora Growth Platform - Cross-Platform Mobile Application - <a href="https://github.com/DevYuriVieira/aurora-growth-platform">github.com/DevYuriVieira/aurora-growth-platform</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | React Hook Form | Zod | Expo Camera, Location &amp; SecureStore</div>
        <ul class="bullets">
          <li><strong>Engineered</strong> a React Native mobile app featuring 3-tier hybrid navigation (Drawer, Stack, Bottom Tabs), strict schema-validated forms via <strong>Zod + React Hook Form</strong>, and native hardware access (QR Camera check-in, GPS location, encrypted SecureStore).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - Interactive Motion Web App - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer API</div>
        <ul class="bullets">
          <li><strong>Replaced</strong> main-thread blocking scroll listeners with the native <strong>Intersection Observer API</strong>, scoped CSS Modules, and Framer Motion transitions to deliver smooth 60 FPS animations deployed continuously on Vercel.</li>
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
        <strong>Portuguese:</strong> Native &nbsp;|&nbsp; <strong>English:</strong> Upper-Intermediate / Professional Working Proficiency (B2+) &nbsp;|&nbsp; <strong>Spanish:</strong> Upper-Intermediate (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 5. BACKEND CV - PORTUGUESE (JUNIOR & PLENO)
const BACKEND_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Desenvolvedor / Engenheiro Back-End (Júnior / Pleno)</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Back-End (Júnior / Pleno) | Java (Spring Boot) &amp; C# (.NET) | AWS &amp; SQL</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> Remoto · Híbrido · Disponível para Mudança <span class="header__sep">|</span> CLT / PJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Back-End (aberto a vagas <strong>Júnior e Pleno</strong>) com Pós-Graduação em Engenharia de Software, graduação em Engenharia de Produção e mais de <strong>910 horas</strong> de residência prática. Experiência real no desenvolvimento de APIs corporativas e docência técnica (<strong>MVP Carl Zeiss Vision, SENAI/FAETEC e Work-Fitness</strong>), especializado em <strong>Java 17/21 (Spring Boot, JPA/Hibernate, WebFlux)</strong> e <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, modelagem e otimização em <strong>PostgreSQL</strong>, mensageria (<strong>RabbitMQ, AWS SQS, Redis</strong>) e nuvem <strong>AWS (Docker, Terraform, CI/CD)</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; Frameworks:</span> Java 17/21 (Virtual Threads) | Spring Boot (Security, Data JPA / Hibernate, WebFlux, Validation) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | SQL | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Arquitetura &amp; Segurança:</span> RESTful APIs | Microservices &amp; Monólitos Modulares | Clean &amp; Hexagonal Architecture | DDD | SOLID | Padrões Saga &amp; Outbox | OAuth 2.0 / Keycloak OIDC | JWT RBAC | OpenAPI / Swagger</div>
        <div class="sk-row"><span class="sk-label">Bancos de Dados &amp; Mensageria:</span> PostgreSQL (Modelagem 3FN, Row-Level Security, Particionamento, SKIP LOCKED) | MySQL | SQLite (WAL) | Redis (Cache &amp; Distributed Locks) | RabbitMQ | AWS SQS / DLQ | MQTT</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Qualidade:</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | Git &amp; GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Full-Stack / Domínio &amp; DevOps (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Modelei</strong> motor de cálculo clínico 100% isolado de infraestrutura externa sob <strong>Clean Architecture (TypeScript)</strong>, garantindo regras determinísticas de negócio cobertas por <strong>217 testes automatizados</strong>.</li>
          <li><strong>Padronizei</strong> o ambiente de produção com contêineres <strong>Docker multi-stage + Nginx</strong>, políticas rígidas de segurança HTTP (CSP/HSTS), compressão estática e esteira de integração contínua (CI/CD) no GitHub Actions.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java, Spring Boot &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato Determinado) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Ministrei</strong> aulas práticas de Programação Orientada a Objetos em <strong>Java</strong>, arquitetura em camadas de <strong>APIs RESTful com Spring Boot</strong>, modelagem relacional 3FN em <strong>PostgreSQL / DBeaver</strong> e lógica de programação para turma técnica.</li>
          <li><strong>Produzi</strong> apostilas oficiais, exercícios de banco de dados e revisões individuais de código (Code Reviews), guiando os alunos até a publicação do projeto integrador final.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Back-End &amp; Full-Stack - MVP Corporativo Carl Zeiss Vision</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Desenvolvi</strong>, em squad Scrum de 11 desenvolvedores sob demanda corporativa da <strong>Carl Zeiss Vision</strong>, API REST em <strong>Java 17, Spring Boot e PostgreSQL</strong> para automação de leitura de receitas oftálmicas e recomendação de lentes.</li>
          <li><strong>Implementei</strong> comunicação assíncrona não-bloqueante via <strong>Spring WebFlux (WebClient)</strong> com pipeline OCR/RAG (n8n), segurança stateless <strong>JWT com RBAC em 3 perfis</strong>, auditoria de sessões por IP, máquina de estados comercial e contratos Swagger.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS AUTORAIS &amp; ESTUDOS DE CASO EM BACK-END &amp; CLOUD</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Serviço Cloud-Native de Conciliação Financeira na AWS - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | PostgreSQL | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li><strong>Evitei</strong> sobrecarga de memória em uploads financeiros aplicando o padrão <strong>Claim-Check</strong> (S3 Presigned PUT disparando eventos para <strong>Amazon SQS + DLQ</strong>) e parser CSV em streaming O(1) com idempotência SHA-256 em arquitetura Hexagonal (10 regras ArchUnit).</li>
          <li><strong>Automatizei</strong> o provisionamento em <strong>5 módulos Terraform AWS</strong> com deploy keyless GitHub OIDC, relatórios auditáveis OpenPDF/CSV e <strong>47 testes de integração</strong> em LocalStack + PostgreSQL Testcontainers (<strong>92,8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Motor Distribuído de Reservas Aéreas &amp; Saga de Pagamentos - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | Arquitetura Hexagonal (ArchUnit) | Redis Lua | PostgreSQL | PITest | JaCoCo</div>
        <ul class="bullets">
          <li><strong>Preveni</strong> conflitos de double-booking e retenção de conexões JDBC durante I/O externo em 13 módulos Hexagonais usando locks ordenados em <strong>Redis Lua + PostgreSQL FOR UPDATE</strong>, <strong>Saga de Pagamento em 3 etapas</strong> e Outbox CloudEvents.</li>
          <li><strong>Apliquei</strong> criptografia PII AES-256-GCM e passes assinados com HMAC-SHA256, validados por <strong>258+ testes automatizados</strong> atingindo <strong>95,5% de cobertura JaCoCo</strong> e <strong>92% em testes de mutação PITest</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Sistema Distribuído de Logística &amp; Transactional Outbox - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit | k6</div>
        <ul class="bullets">
          <li><strong>Eliminei</strong> inconsistências de dual-write em 28 endpoints DDD implementando <strong>Transactional Outbox no RabbitMQ</strong> (Publisher Confirms, Retry TTL e DLQ), consumidores idempotentes, concorrência <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code> e Keycloak OIDC.</li>
          <li><strong>Validei</strong> observabilidade e performance com tracing distribuído W3C Jaeger, <strong>300 testes xUnit</strong> (166 unitários + 134 integração com Testcontainers) e vazão sustentada de <strong>278 req/s ACID</strong> no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Motor Edge ANPR/LPR de Baixa Latência &amp; Offline-First - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# | .NET | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li><strong>Construí</strong> motor local de reconhecimento de placas com <strong>ONNX Runtime</strong>, processamento zero-allocation com <code>Span&lt;T&gt;</code>, cache em memória lock-free via <code>FrozenDictionary</code> e persistência resiliente em <strong>SQLite WAL + Outbox</strong>.</li>
          <li><strong>Alcancei</strong> normalização em <strong>22,05 ns (0 B alocados)</strong> no BenchmarkDotNet, latência P95 ponta a ponta de <strong>1,135 ms</strong> e cobertura de <strong>180 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Coordenação Distribuída de Vagas &amp; Multi-Tenancy - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# | .NET | Redis Lua | PostgreSQL Row-Level Security (RLS) | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li><strong>Resolvi</strong> concorrência simultânea de alocação usando grafo espacial A*, <strong>leases atômicos no Redis Lua com fencing tokens</strong>, ingestão IoT MQTT e isolamento multi-tenant via <strong>PostgreSQL FORCE RLS</strong>, atingindo <strong>6.847 req/s (P95 5,33 ms)</strong> e 106 testes.</li>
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
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Intermediário Avançado / Profissional Técnico (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 6. BACKEND CV - ENGLISH (JUNIOR & MID-LEVEL)
const BACKEND_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Back-End Software Engineer (Junior / Mid-Level)</title>
  <style>${EDITORIAL_TWO_PAGE_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Back-End Software Engineer (Junior / Mid-Level) | Java (Spring Boot) &amp; C# (.NET) | AWS &amp; SQL</div>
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
        Back-End Software Engineer (open to <strong>Junior and Mid-Level</strong> roles) holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering, and <strong>910+ hours</strong> of practical software residency. Hands-on corporate API and teaching background (<strong>Carl Zeiss Vision MVP, SENAI/FAETEC, and Work-Fitness</strong>), specializing in <strong>Java 17/21 (Spring Boot, JPA/Hibernate, WebFlux)</strong> and <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, relational modeling in <strong>PostgreSQL</strong>, resilient messaging (<strong>RabbitMQ, AWS SQS, Redis</strong>), and <strong>AWS infrastructure (Docker, Terraform, CI/CD)</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages &amp; Frameworks:</span> Java 17/21 (Virtual Threads) | Spring Boot (Security, Data JPA / Hibernate, WebFlux, Validation) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | SQL | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Architecture &amp; Security:</span> RESTful APIs | Microservices &amp; Modular Monoliths | Clean &amp; Hexagonal Architecture | DDD | SOLID | Saga &amp; Outbox Patterns | OAuth 2.0 / Keycloak OIDC | JWT RBAC | OpenAPI / Swagger</div>
        <div class="sk-row"><span class="sk-label">Databases &amp; Messaging:</span> PostgreSQL (3NF Modeling, Row-Level Security, Partitioning, SKIP LOCKED) | MySQL | SQLite (WAL) | Redis (Caching &amp; Distributed Locks) | RabbitMQ | AWS SQS / DLQ | MQTT</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Quality:</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | Git &amp; GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Developer / Domain &amp; DevOps (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Modeled</strong> a framework-independent clinical calculation domain engine under <strong>Clean Architecture (TypeScript)</strong>, enforcing strict business invariants verified by <strong>217 automated unit and E2E tests</strong>.</li>
          <li><strong>Standardized</strong> production hosting using multi-stage <strong>Docker + Nginx</strong> containers, hardened HTTP security headers (CSP/HSTS), static asset compression, and automated GitHub Actions CI/CD pipelines.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java, Spring Boot &amp; SQL) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Fixed-Term Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Taught</strong> Object-Oriented Programming in <strong>Java</strong>, layered <strong>Spring Boot RESTful API</strong> development, 3NF relational database modeling in <strong>PostgreSQL / DBeaver</strong>, and programming logic to a technical student cohort.</li>
          <li><strong>Authored</strong> official study guides, SQL lab exercises, and individual pull-request code reviews guiding students through clean code principles and capstone API delivery.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End &amp; Full-Stack Developer - Carl Zeiss Vision Corporate MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Developed</strong> a corporate REST API in <strong>Java 17, Spring Boot, and PostgreSQL</strong> within an 11-developer agile Scrum squad under demand for <strong>Carl Zeiss Vision</strong> to automate optical prescription processing.</li>
          <li><strong>Implemented</strong> non-blocking asynchronous streaming via <strong>Spring WebFlux (WebClient)</strong> to an n8n OCR/RAG pipeline, 3-role stateless <strong>JWT RBAC</strong>, IP session auditing, commercial order state transitions, and OpenAPI/Swagger specs.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">AUTHORIAL BACK-END &amp; CLOUD ENGINEERING CASE STUDIES</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native AWS Financial Reconciliation Service - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | PostgreSQL | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li><strong>Prevented</strong> API memory exhaustion on large financial batches using a <strong>Claim-Check pipeline</strong> (S3 Presigned PUT uploads triggering <strong>Amazon SQS + DLQ</strong> events) and an O(1) streaming CSV parser with SHA-256 idempotency guarded by 10 ArchUnit rules.</li>
          <li><strong>Automated</strong> AWS infrastructure across <strong>5 modular Terraform modules</strong> with keyless GitHub OIDC CI/CD, tamper-evident OpenPDF/CSV reports, and <strong>47 integration tests</strong> on LocalStack + PostgreSQL Testcontainers (<strong>92.8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Distributed Airline Reservation &amp; Payment Saga API - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | Hexagonal Architecture (ArchUnit) | Redis Lua | PostgreSQL | PITest | JaCoCo</div>
        <ul class="bullets">
          <li><strong>Eliminated</strong> seat double-booking and held JDBC locks during external payment calls across 13 Hexagonal modules using ordered <strong>Redis Lua + PostgreSQL FOR UPDATE</strong> locks, a <strong>3-step Payment Saga</strong>, and a CloudEvents Outbox.</li>
          <li><strong>Enforced</strong> data security with AES-256-GCM PII encryption and HMAC-SHA256 boarding passes, backed by <strong>258+ automated tests</strong> achieving <strong>95.5% JaCoCo coverage</strong> and a <strong>92% PITest mutation score</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed Logistics &amp; Transactional Outbox API - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit | k6</div>
        <ul class="bullets">
          <li><strong>Resolved</strong> dual-write inconsistencies across 28 DDD endpoints using a <strong>RabbitMQ Transactional Outbox</strong> (Publisher Confirms, TTL retries, DLQ), idempotent consumers, <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code> concurrency, and Keycloak OIDC.</li>
          <li><strong>Verified</strong> observability and throughput with W3C Jaeger tracing, <strong>300 xUnit automated tests</strong> (166 unit + 134 Testcontainers integration), and <strong>278 sustained ACID req/s</strong> under k6 load testing.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Low-Latency Offline-First Edge ANPR/LPR Engine - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# | .NET | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li><strong>Built</strong> an embedded vehicle license-plate engine using <strong>ONNX Runtime</strong>, zero-allocation <code>Span&lt;T&gt;</code> hot paths, lock-free <code>FrozenDictionary</code> policy caching, and resilient local <strong>SQLite WAL + Outbox</strong> persistence.</li>
          <li><strong>Achieved</strong> <strong>22.05 ns (0 B allocated)</strong> plate normalization in BenchmarkDotNet, <strong>1.135 ms P95</strong> end-to-end latency, and <strong>180 automated xUnit tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Distributed Bay Lease Coordination &amp; Multi-Tenant API - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# | .NET | Redis Lua | PostgreSQL Row-Level Security (RLS) | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li><strong>Solved</strong> concurrent parking allocation races via an A* spatial graph, atomic <strong>Redis Lua fencing-token leases</strong>, MQTT IoT ingestion, and <strong>PostgreSQL FORCE RLS</strong> multi-tenancy, reaching <strong>6,847 req/s (5.33 ms P95)</strong> across 106 tests.</li>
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
        <strong>Portuguese:</strong> Native &nbsp;|&nbsp; <strong>English:</strong> Upper-Intermediate / Professional Working Proficiency (B2+) &nbsp;|&nbsp; <strong>Spanish:</strong> Upper-Intermediate (B2+)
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
