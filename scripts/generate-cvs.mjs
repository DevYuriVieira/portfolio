import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.resolve(process.cwd(), 'package.json'));
const { chromium } = require('@playwright/test');

const ASSETS_DIR = path.resolve(process.cwd(), 'src/assets');

const EXACT_ORIGINAL_STYLES = `
  @page {
    size: A4;
    margin: 14px 0 14px 0;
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
    color: #222222;
    background: #ffffff;
    font-size: 9.7pt;
    line-height: 1.24;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  .header {
    background-color: #163050;
    color: #ffffff;
    padding: 15px 30px 12px 30px;
    border-bottom: 3.5px solid #2b6cb0;
    margin-bottom: 7px;
  }
  .header__name {
    font-size: 21.5pt;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 2px;
    letter-spacing: -0.2px;
  }
  .header__subtitle {
    font-size: 10.6pt;
    color: #bfd4ea;
    font-weight: 400;
    margin-bottom: 5px;
  }
  .header__contact {
    font-size: 9.1pt;
    color: #d1e2f3;
    margin-bottom: 2px;
  }
  .header__links {
    font-size: 9.1pt;
    color: #9ec5eb;
  }
  .header__sep {
    margin: 0 5px;
    color: #7b9ebd;
  }
  .container {
    padding: 0 30px;
  }
  .section {
    margin-bottom: 5px;
  }
  .section-title {
    font-size: 10pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #16697a;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 1.5px;
    margin-bottom: 3.5px;
    letter-spacing: 0.3px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .page-break {
    break-before: page;
    page-break-before: always;
  }
  .summary {
    font-size: 9.5pt;
    color: #222222;
    line-height: 1.26;
  }
  /* Destaques / Key Achievements (Linear ATS-safe Block Layout) */
  .ach-box {
    background-color: #f4f7f9;
    border-top: 1px solid #e2e8f0;
    border-bottom: 1px solid #e2e8f0;
  }
  .ach-item {
    padding: 3px 8px;
    border-bottom: 1px solid #e2e8f0;
    font-size: 9.35pt;
    line-height: 1.23;
    color: #222222;
  }
  .ach-item:last-child {
    border-bottom: none;
  }
  .ach-label {
    font-weight: 700;
    color: #1a202c;
  }
  /* Technical Skills (Linear ATS-safe Block Layout) */
  .skills-list {
    display: block;
  }
  .sk-row {
    padding: 0.8px 0;
    font-size: 9.35pt;
    line-height: 1.23;
    color: #222222;
  }
  .sk-label {
    font-weight: 700;
    color: #1a202c;
  }
  /* Experience & Projects (Linear Single-Column ATS Flow) */
  .entry {
    margin-bottom: 3.5px;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-title {
    font-size: 9.7pt;
    font-weight: 700;
    color: #111827;
    break-after: avoid;
    page-break-after: avoid;
  }
  .entry-title a {
    color: #16697a;
    font-weight: 700;
  }
  .entry-meta {
    font-size: 8.8pt;
    color: #555555;
    font-style: italic;
    margin-bottom: 1px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .bullets {
    list-style-type: disc;
    padding-left: 15px;
    margin: 0;
  }
  .bullets li {
    margin-bottom: 0.8px;
    font-size: 9.25pt;
    line-height: 1.21;
    color: #222222;
  }
  /* Education */
  .edu-item {
    margin-bottom: 1.5px;
    page-break-inside: avoid;
  }
  .edu-title {
    font-size: 9.35pt;
    font-weight: 700;
    color: #111827;
  }
  .edu-meta {
    font-size: 8.85pt;
    color: #555555;
  }
  /* Certifications */
  .cert-list {
    list-style-type: disc;
    padding-left: 15px;
    margin: 0;
  }
  .cert-list li {
    font-size: 9.15pt;
    line-height: 1.21;
    margin-bottom: 0.6px;
    color: #222222;
  }
  .languages {
    font-size: 9.35pt;
    color: #222222;
    padding-top: 1px;
  }
`;

// ============================================================================
// 1. FRONTEND CV - PORTUGUESE
// ============================================================================
const FRONTEND_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Engenheiro de Software Front-End</title>
  <style>${EXACT_ORIGINAL_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Front-End &amp; Mobile | TypeScript | React | Angular | React Native</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Front-End e Mobile com foco em <strong>TypeScript</strong>, <strong>React 19</strong>, <strong>Angular 22 (Signals, Zoneless)</strong> e <strong>React Native (Expo)</strong>, com vivência prática na integração de <strong>APIs RESTful</strong>, <strong>Server-Sent Events (SSE)</strong>, <strong>Java (Spring Boot)</strong> e <strong>C#/.NET</strong>. Experiência em plataformas comerciais em produção, arquiteturas offline-first, interfaces 3D com Three.js/WebGL, acessibilidade WCAG 2.1 AA, performance web e testes automatizados (Vitest, Jest, Playwright e Axe-Core). Mais de 910 horas de residência técnica (Serratec e UECE) e pós-graduação em Engenharia de Software. Inglês Intermediário Avançado (B2+). Disponível para trabalho remoto no Brasil e exterior.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">DESTAQUES</h2>
      <div class="ach-box">
        <div class="ach-item">
          <span class="ach-label">ZEISS (MVP Corporativo):</span> Interface em React 19 e TypeScript desenvolvida em squad de 11 devs para revisão clínica assistida de receitas via OCR/RAG (n8n), recomendação de lentes e dashboards ApexCharts com RBAC JWT.
        </div>
        <div class="ach-item">
          <span class="ach-label">Work-Fitness (Freelance em Produção):</span> Plataforma comercial entregue e mantida em produção para cliente real (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) com Clean Architecture, bundle de 32 kB, nota 100/100 no Lighthouse e 217 testes automatizados.
        </div>
        <div class="ach-item">
          <span class="ach-label">Skybook 3D, FarmFlow Mobile &amp; Portfólio Angular 22:</span> Cabines 3D em React 19/Three.js com fallback 2D acessível e SSE; app React Native offline-first com assinatura SHA-256 (138 testes Jest); e SPA Angular 22 zoneless com telemetria RUM nativa.
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens:</span> TypeScript | JavaScript (ES6+) | HTML5 | CSS3 / SCSS | SQL</div>
        <div class="sk-row"><span class="sk-label">Frontend Web:</span> React 19 | Angular 22 (Signals, Zoneless, Standalone, OnPush, PWA) | TanStack Query | Zustand | Three.js / React Three Fiber | Framer Motion | Styled Components | CSS Modules | Vite</div>
        <div class="sk-row"><span class="sk-label">Mobile &amp; Acessibilidade:</span> React Native (Expo, Offline-First) | React Navigation | React Hook Form | Zod | WCAG 2.1 AA/AAA | VLibras</div>
        <div class="sk-row"><span class="sk-label">Testes &amp; Performance:</span> Vitest | Jest | Playwright (E2E) | Axe-Core | Core Web Vitals (RUM) | Google Lighthouse</div>
        <div class="sk-row"><span class="sk-label">APIs &amp; Integração:</span> RESTful APIs | Server-Sent Events (SSE) | SignalR | OAuth 2.0 / OIDC (Keycloak) &amp; JWT | Java (Spring Boot) | C# (.NET) | PostgreSQL</div>
        <div class="sk-row"><span class="sk-label">DevOps &amp; Arquitetura:</span> Docker | Nginx | CI/CD (GitHub Actions, Vercel) | Git | Clean Architecture | Scrum</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack (Freelance) - Plataforma Work-Fitness</div>
        <div class="entry-meta">Work-Fitness (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) | 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li>Desenvolvimento ponta a ponta e manutenção em produção da plataforma comercial <strong>Work-Fitness</strong>, conduzindo levantamento com o cliente, definição em Clean Architecture, implementação em <strong>TypeScript/Vite</strong> e deploy em <strong>Docker + Nginx</strong>.</li>
          <li>Construção do funil de captação de leads via WhatsApp com rastreamento UTM, telemetria (GA4, GTM, Meta Pixel), conformidade <strong>WCAG 2.1 AA + VLibras</strong> e esteira de <strong>217 testes automatizados</strong> (Vitest e Playwright).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Lecionei turma de 10 alunos cobrindo lógica com <strong>JavaScript</strong>, bancos relacionais (PostgreSQL e DBeaver), POO em Java e construção de <strong>APIs RESTful com Spring Boot</strong> até a entrega de um projeto integrador.</li>
          <li>Elaborei apostilas de exercícios, tutoriais e revisões técnicas alinhadas à ementa oficial, com mentoria individualizada aos alunos.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Front-End &amp; Full-Stack (Residência de Software)</div>
        <div class="entry-meta">Serratec - Residência TIC/Software | Fev 2026 - Jul 2026 | Petrópolis, RJ | 790 h</div>
        <ul class="bullets">
          <li>Residência prática de 790 h em <strong>React, TypeScript, React Native (Expo)</strong> e integração com APIs Spring Boot, culminando no MVP corporativo entregue sob contrato em parceria com a <strong>ZEISS</strong>.</li>
          <li>Entrega de interfaces responsivas e acessíveis ao fim de cada trilha com validação Zod, gerenciamento de estado, Git Flow e code reviews em Scrum.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Agente de Operações Logísticas</div>
        <div class="entry-meta">Fri On Line | Fev 2025 - Mai 2025 | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Coordenação de agendas de técnicos de campo com controle de SLAs, resolução de conflitos operacionais e atendimento Nível 1 a clientes corporativos.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS</h2>

      <div class="entry">
        <div class="entry-title">ZEISS - Plataforma de Recomendação com IA</div>
        <div class="entry-meta">Colaborativo (11 devs, 1 PO, 1 SM) | 2026 | React 19 | TypeScript | Styled Components | ApexCharts | Java | Spring Boot | n8n (OCR/RAG) - MVP Corporativo (Contrato)</div>
        <ul class="bullets">
          <li>Interface web em <strong>React 19, TypeScript e Styled Components</strong> integrada ao pipeline de OCR/RAG (n8n) com modal de validação clínica assistida (Human-in-the-Loop) e indicador de confiança por campo para recomendação de lentes ZEISS.</li>
          <li>Dashboards analíticos interativos em <strong>ApexCharts</strong> (conversão, tendências e ranking), proteção de rotas por RBAC JWT em 3 níveis e gestão completa de ciclo de atendimento (<code>RECOMMENDED</code>, <code>SOLD</code>, <code>CANCELLED</code>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Work-Fitness - Plataforma Comercial em Produção - <a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a></div>
        <div class="entry-meta">Freelance (Cliente Real em Produção) | 2026 | TypeScript | Vite | Clean Architecture | Vitest | Playwright | WCAG 2.1 AA | VLibras | Docker | Nginx</div>
        <ul class="bullets">
          <li>Motor de avaliação corporal (IMC OMS, gordura corporal Deurenberg e TMB Mifflin-St Jeor) isolado em <strong>Clean Architecture sem acoplamento ao DOM</strong>, com bundle de 32 kB e <strong>100/100 nas 4 categorias do Lighthouse</strong>.</li>
          <li>Acessibilidade nativa (WCAG 2.1 AA, VLibras sem layout shift, leitura biônica e filtros de daltonismo) validada por <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright em 26 viewports) e servida via Docker multi-stage com Nginx.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Exploração 3D de Cabines &amp; Reserva Aérea - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Pessoal (Full-Stack) | 2026 | React 19 | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | Vitest | Playwright</div>
        <ul class="bullets">
          <li>SPA bilíngue (EN/PT-BR) em <strong>React 19 e TypeScript Strict</strong> com cabines 3D procedurais (A380-800 e B777-300ER) em Three.js/R3F, mapa 2D acessível por teclado (WCAG 2.1 AA) e sincronização de assentos em tempo real via SSE.</li>
          <li>Chunk principal enxuto de <strong>98,7 kB gzip</strong> com code-splitting dos modelos 3D, estado servidor/cliente via TanStack Query e Zustand, e suíte de <strong>74 testes Vitest</strong> + Playwright E2E em 5 viewports.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Aplicativo Agro Offline-First - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">Pessoal | 2026 | React Native | Expo SDK 54 | TypeScript | Offline-First | Keycloak OIDC | Jest | API Spring Boot</div>
        <ul class="bullets">
          <li>Aplicativo para campo sem internet com <strong>fila transacional FIFO em AsyncStorage</strong> e reconciliação determinística ao reconectar, integrado ao caderno MAPA com <strong>assinatura em canvas e hash SHA-256</strong>.</li>
          <li>Autenticação biométrica via Keycloak OIDC e <strong>138 testes automatizados em 26 suítes Jest</strong>, compondo 593 testes ponta a ponta com o backend Java/Spring Boot.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Portfólio de Engenharia Interativo - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">GitHub</a></div>
        <div class="entry-meta">Pessoal | 2026 | Angular 22 (Zoneless) | Signals | Three.js / WebGL | SCSS | Vitest | Playwright | Axe-Core | PWA</div>
        <ul class="bullets">
          <li>SPA em <strong>Angular 22 nativamente zoneless</strong> com Signals, <code>OnPush</code>, lazy-loading via <code>@defer</code>, canvas WebGL/Three.js com zero alocação por frame no raycasting, telemetria RUM nativa (<code>PerformanceObserver</code>) e PWA offline-ready.</li>
          <li>Validado por <strong>178 testes unitários/propriedade no Vitest</strong> e suítes Playwright E2E com auditoria WCAG 2.1 AA (Axe-Core), segurança, performance e internacionalização trilíngue (PT/EN/ES).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a> | <a href="https://github.com/DevYuriVieira/playstation-evolution-timeline">GitHub</a></div>
        <div class="entry-meta">Pessoal | 2026 | React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer</div>
        <ul class="bullets">
          <li>Linha do tempo interativa em <strong>React, TypeScript e CSS Modules</strong> orquestrada via <strong>Intersection Observer API</strong> sem listeners bloqueantes de scroll, com transições fluidas a 60 FPS no Framer Motion e deploy contínuo na Vercel.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO ACADÊMICA</h2>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC/Software Full-Stack (790 h) - <span class="edu-meta">Serratec | Fev 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC 12 (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação em Engenharia de Software - <span class="edu-meta">Universidade Estácio | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio | 2017 - 2022</span></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">CERTIFICAÇÕES &amp; FORMAÇÃO COMPLEMENTAR</h2>
      <ul class="cert-list">
        <li><strong>Desenvolvimento Front-End com Inteligência Artificial (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack (132 h)</strong> - DIO</li>
        <li><strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>Inglês Completo</strong> - Wizard by Pearson &nbsp;|&nbsp; <strong>White Belt Lean Six Sigma</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português</strong> Nativo &nbsp;|&nbsp; <strong>Inglês</strong> Intermediário Avançado (B2+) &nbsp;|&nbsp; <strong>Espanhol</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// ============================================================================
// 2. FRONTEND CV - ENGLISH
// ============================================================================
const FRONTEND_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Front-End Software Engineer</title>
  <style>${EXACT_ORIGINAL_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Front-End &amp; Mobile Software Engineer | TypeScript | React | Angular | React Native</div>
    <div class="header__contact">
      Nova Friburgo, Brazil <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
      <p class="summary">
        Front-End and Mobile Software Engineer specializing in <strong>TypeScript</strong>, <strong>React 19</strong>, <strong>Angular 22 (Signals, Zoneless)</strong> and <strong>React Native (Expo)</strong>, with practical background integrating <strong>RESTful APIs</strong>, <strong>Server-Sent Events (SSE)</strong>, <strong>Java (Spring Boot)</strong> and <strong>C#/.NET</strong>. Experienced in shipping commercial production web apps, offline-first mobile architectures, interactive Three.js/WebGL views, WCAG 2.1 AA accessibility and automated test suites (Vitest, Jest, Playwright, Axe-Core). Over 910 hours of software engineering residency (Serratec and UECE) and Postgraduate degree in Software Engineering. Upper-Intermediate English (B2+). Open to remote roles in Brazil and internationally.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">KEY ACHIEVEMENTS</h2>
      <div class="ach-box">
        <div class="ach-item">
          <span class="ach-label">ZEISS (Corporate MVP):</span> Built the React 19 and TypeScript frontend in an 11-developer squad for assisted OCR/RAG prescription validation (n8n), automated lens recommendations and ApexCharts analytics backed by JWT RBAC.
        </div>
        <div class="ach-item">
          <span class="ach-label">Work-Fitness (Production Freelance):</span> Delivered and maintain a live commercial platform for a real client (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) with Clean Architecture, 32 kB bundle, 100/100 Lighthouse scores and 217 automated tests.
        </div>
        <div class="ach-item">
          <span class="ach-label">Skybook 3D, FarmFlow Mobile &amp; Angular 22 Portfolio:</span> React 19/Three.js procedural 3D cabins with accessible 2D fallback and SSE; offline-first React Native app with SHA-256 signatures (138 Jest tests); and zoneless Angular 22 Signals SPA with native RUM telemetry.
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages:</span> TypeScript | JavaScript (ES6+) | HTML5 | CSS3 / SCSS | SQL</div>
        <div class="sk-row"><span class="sk-label">Frontend Web:</span> React 19 | Angular 22 (Signals, Zoneless, Standalone, OnPush, PWA) | TanStack Query | Zustand | Three.js / React Three Fiber | Framer Motion | Styled Components | CSS Modules | Vite</div>
        <div class="sk-row"><span class="sk-label">Mobile &amp; Accessibility:</span> React Native (Expo, Offline-First) | React Navigation | React Hook Form | Zod | WCAG 2.1 AA/AAA | VLibras</div>
        <div class="sk-row"><span class="sk-label">Testing &amp; Performance:</span> Vitest | Jest | Playwright (E2E) | Axe-Core | Core Web Vitals (RUM) | Google Lighthouse</div>
        <div class="sk-row"><span class="sk-label">APIs &amp; Integration:</span> RESTful APIs | Server-Sent Events (SSE) | SignalR | OAuth 2.0 / OIDC (Keycloak) &amp; JWT | Java (Spring Boot) | C# (.NET) | PostgreSQL</div>
        <div class="sk-row"><span class="sk-label">DevOps &amp; Architecture:</span> Docker | Nginx | CI/CD (GitHub Actions, Vercel) | Git | Clean Architecture | Scrum</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer (Freelance) - Work-Fitness Platform</div>
        <div class="entry-meta">Work-Fitness (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) | 2026 - Present | Remote</div>
        <ul class="bullets">
          <li>End-to-end engineering and ongoing production maintenance of the commercial <strong>Work-Fitness</strong> platform, owning client requirements, Clean Architecture design, <strong>TypeScript/Vite</strong> implementation and <strong>Docker + Nginx</strong> deployment.</li>
          <li>Built a UTM-tracked WhatsApp lead qualification funnel, analytics telemetry (GA4, GTM, Meta Pixel), <strong>WCAG 2.1 AA + VLibras</strong> accessibility and a <strong>217-test automated quality gate</strong> (Vitest and Playwright).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li>Taught a 10-student cohort covering programming logic with <strong>JavaScript</strong>, relational databases (PostgreSQL and DBeaver), Java OOP and <strong>RESTful APIs with Spring Boot</strong>, leading up to an integrated capstone project.</li>
          <li>Authored exercise workbooks, guides and technical code reviews aligned with the official syllabus, providing individualized mentoring.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Front-End &amp; Full-Stack Developer (Software Residency)</div>
        <div class="entry-meta">Serratec - TIC/Software Residency | Feb 2026 - Jul 2026 | Petropolis, Brazil | 790 h</div>
        <ul class="bullets">
          <li>Completed a 790-hour intensive residency in <strong>React, TypeScript, React Native (Expo)</strong> and Spring Boot REST APIs, culminating in a corporate MVP delivered under contract in partnership with <strong>ZEISS</strong>.</li>
          <li>Delivered responsive, accessible interfaces at the end of each track using Zod validation, state management, Git Flow and Scrum code reviews.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Logistics Operations Agent</div>
        <div class="entry-meta">Fri On Line | Feb 2025 - May 2025 | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li>Coordinated field technician schedules with SLA tracking, operational conflict resolution and Tier-1 support for commercial clients.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">ZEISS - AI Recommendation Platform</div>
        <div class="entry-meta">Collaborative (11 devs, 1 PO, 1 SM) | 2026 | React 19 | TypeScript | Styled Components | ApexCharts | Java | Spring Boot | n8n (OCR/RAG) - Corporate MVP (Contract)</div>
        <ul class="bullets">
          <li>Web interface in <strong>React 19, TypeScript and Styled Components</strong> connected to an n8n OCR/RAG pipeline with a Human-in-the-Loop validation modal showing field-level confidence scores for ZEISS lens recommendations.</li>
          <li>Interactive analytics dashboards in <strong>ApexCharts</strong> (conversion rates, trends and seller rankings), three-tier JWT RBAC route protection and full consultation lifecycle management (<code>RECOMMENDED</code>, <code>SOLD</code>, <code>CANCELLED</code>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Work-Fitness - Commercial Platform in Production - <a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a></div>
        <div class="entry-meta">Freelance (Real Client in Production) | 2026 | TypeScript | Vite | Clean Architecture | Vitest | Playwright | WCAG 2.1 AA | VLibras | Docker | Nginx</div>
        <ul class="bullets">
          <li>Body assessment engine (WHO BMI, Deurenberg body fat and Mifflin-St Jeor BMR) isolated in a <strong>DOM-free Clean Architecture core</strong>, achieving a 32 kB bundle and <strong>100/100 across all 4 Lighthouse categories</strong>.</li>
          <li>Built-in accessibility (WCAG 2.1 AA, zero-shift VLibras, bionic reading and color-vision filters) verified by <strong>217 automated tests</strong> (170 Vitest and 47 Playwright across 26 viewports) deployed in multi-stage Docker + Nginx.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - 3D Cabin Exploration &amp; Airline Booking - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Personal (Full-Stack) | 2026 | React 19 | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | Vitest | Playwright</div>
        <ul class="bullets">
          <li>Bilingual (EN/PT-BR) <strong>React 19 and Strict TypeScript</strong> SPA featuring procedural 3D A380-800 and B777-300ER cabins in Three.js/R3F, a WCAG 2.1 AA keyboard 2D fallback map and real-time seat updates via SSE.</li>
          <li>Lean <strong>98.7 kB gzip</strong> entry bundle with lazy-loaded 3D chunks, TanStack Query + Zustand state management, and <strong>74 Vitest unit tests</strong> plus 5-viewport Playwright E2E coverage.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Offline-First Agri-Tech App - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">Personal | 2026 | React Native | Expo SDK 54 | TypeScript | Offline-First | Keycloak OIDC | Jest | Spring Boot API</div>
        <ul class="bullets">
          <li>Field operations app built for zero-connectivity areas with a <strong>transactional FIFO mutation queue in AsyncStorage</strong>, deterministic sync on reconnect and MAPA compliance records with <strong>canvas SHA-256 signatures</strong>.</li>
          <li>Biometric Keycloak OIDC login and <strong>138 automated tests across 26 Jest suites</strong>, part of a 593-test full-stack suite paired with a Java/Spring Boot backend.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Interactive Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">GitHub</a></div>
        <div class="entry-meta">Personal | 2026 | Angular 22 (Zoneless) | Signals | Three.js / WebGL | SCSS | Vitest | Playwright | Axe-Core | PWA</div>
        <ul class="bullets">
          <li>Natively <strong>zoneless Angular 22</strong> SPA built with Signals, <code>OnPush</code>, <code>@defer</code> code-splitting, zero-allocation per-frame WebGL/Three.js raycasting, native RUM telemetry (<code>PerformanceObserver</code>) and offline-ready PWA.</li>
          <li>Backed by <strong>178 Vitest unit/property tests</strong> plus Playwright E2E suites covering Axe-Core WCAG 2.1 AA audits, security, performance and trilingual i18n (PT/EN/ES).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a> | <a href="https://github.com/DevYuriVieira/playstation-evolution-timeline">GitHub</a></div>
        <div class="entry-meta">Personal | 2026 | React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer</div>
        <ul class="bullets">
          <li>Interactive hardware timeline in <strong>React, TypeScript and CSS Modules</strong> driven by the <strong>Intersection Observer API</strong> with zero blocking scroll listeners, 60 FPS Framer Motion transitions and Vercel CI/CD.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION</h2>
      <div class="edu-item">
        <div class="edu-title">Technology Residency - TIC/Software Full-Stack (790 h) - <span class="edu-meta">Serratec | Feb 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Technology Residency - TIC 12 (120 h) - <span class="edu-meta">State University of Ceara (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estacio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bachelor's Degree in Industrial Engineering - <span class="edu-meta">Estacio University | 2017 - 2022</span></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">CERTIFICATIONS &amp; ADDITIONAL TRAINING</h2>
      <ul class="cert-list">
        <li><strong>Front-End Development with AI (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO</li>
        <li><strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>English Program (Completed)</strong> - Wizard by Pearson &nbsp;|&nbsp; <strong>White Belt Lean Six Sigma</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">LANGUAGES</h2>
      <div class="languages">
        <strong>Portuguese</strong> Native &nbsp;|&nbsp; <strong>English</strong> Upper-Intermediate (B2+) &nbsp;|&nbsp; <strong>Spanish</strong> Upper-Intermediate (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// ============================================================================
// 3. BACKEND CV - PORTUGUESE
// ============================================================================
const BACKEND_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Engenheiro de Software Back-End</title>
  <style>${EXACT_ORIGINAL_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Back-End | Java (Spring Boot) | C# / .NET | AWS &amp; PostgreSQL</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Back-End com foco em <strong>Java 17/21 (Spring Boot)</strong> e <strong>C# 14 / .NET 10 (ASP.NET Core)</strong>, além de vivência prática com <strong>AWS (S3, SQS, ECS, Terraform)</strong>, <strong>PostgreSQL</strong>, <strong>Redis (Lua)</strong>, <strong>RabbitMQ</strong>, <strong>Python (Django)</strong> e <strong>TypeScript</strong>. Experiência em sistemas distribuídos, Clean e Hexagonal Architecture, Transactional Outbox, concorrência transacional, segurança de APIs (OAuth 2.0/OIDC, Keycloak, JWT/RBAC) e testes automatizados (JUnit 5, xUnit, Testcontainers, PITest e k6). Mais de 910 horas de residência técnica (Serratec e UECE) e pós-graduação em Engenharia de Software. Inglês Intermediário Avançado (B2+). Disponível para trabalho remoto no Brasil e exterior.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">DESTAQUES</h2>
      <div class="ach-box">
        <div class="ach-item">
          <span class="ach-label">ZEISS (MVP Corporativo):</span> API REST em Java, Spring Boot e PostgreSQL desenvolvida em squad de 11 devs para a ZEISS, integrando WebFlux a pipeline de OCR/RAG (n8n), RBAC JWT em 3 níveis e auditoria de acessos.
        </div>
        <div class="ach-item">
          <span class="ach-label">Java 21, Spring Boot 4 &amp; AWS (LedgerPulse, Skybook &amp; FarmFlow):</span> Conciliação cloud-native via S3 Presigned PUT, SQS/DLQ, Terraform e GitHub OIDC (LedgerPulse, 92,8% JaCoCo); monólito Hexagonal com Redis Lua e 92% PITest (Skybook); e Virtual Threads com PG17 RLS e 455 testes (FarmFlow).
        </div>
        <div class="ach-item">
          <span class="ach-label">C# 14 &amp; .NET 10 (FleetOps, ParkMesh &amp; GateSight):</span> Motores distribuídos e de baixa latência com RabbitMQ Outbox (300 testes), leases Redis 7.4 Lua a 6.847 req/s com Testcontainers e inferência ONNX Edge zero-allocation (22,05 ns | 0 B).
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens:</span> Java (17/21) | C# (.NET 10) | SQL | Python | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Frameworks Backend:</span> Spring Boot | Spring Security | Spring WebFlux | ASP.NET Core | JPA / Hibernate | Entity Framework Core | Django</div>
        <div class="sk-row"><span class="sk-label">Mensageria &amp; Coordenação:</span> Amazon SQS (DLQ) | RabbitMQ | Redis 7 (Lua, Pub/Sub) | MQTT | SignalR / SSE | Transactional Outbox | OAuth 2.0 / OIDC (Keycloak) &amp; JWT</div>
        <div class="sk-row"><span class="sk-label">Banco de Dados:</span> PostgreSQL (RLS, Particionamento, SKIP LOCKED, xmin) | SQLite (WAL) | MySQL | Modelagem 3FN | Transações ACID</div>
        <div class="sk-row"><span class="sk-label">Testes &amp; Observabilidade:</span> JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | BenchmarkDotNet | OpenTelemetry &amp; Jaeger</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Arquitetura:</span> AWS (S3, SQS, ECS, RDS, OIDC) | Terraform (IaC) | Docker | CI/CD (GitHub Actions) | OpenAPI | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack (Freelance) - Plataforma Work-Fitness</div>
        <div class="entry-meta">Work-Fitness (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) | 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li>Desenvolvimento e manutenção em produção da plataforma comercial <strong>Work-Fitness</strong>, estruturando regras de domínio em Clean Architecture (<strong>TypeScript</strong>), deploy em contêiner <strong>Docker multi-stage + Nginx</strong>, CI/CD e <strong>217 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Lecionei turma de 10 alunos em Programação Back-End cobrindo lógica, modelagem relacional com <strong>PostgreSQL e DBeaver</strong>, <strong>POO em Java</strong> e construção de <strong>APIs RESTful com Spring Boot</strong>.</li>
          <li>Elaborei todo o material didático (apostilas, exercícios e revisões técnicas) alinhado à ementa oficial, com mentoria individualizada.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Back-End &amp; Full-Stack (Residência de Software)</div>
        <div class="entry-meta">Serratec - Residência TIC/Software | Fev 2026 - Jul 2026 | Petrópolis, RJ | 790 h</div>
        <ul class="bullets">
          <li>Residência intensiva de 790 h com foco em <strong>PostgreSQL</strong>, <strong>POO em Java</strong> e <strong>APIs RESTful com Spring Boot e Spring Security</strong>, culminando no MVP corporativo entregue sob contrato para a <strong>ZEISS</strong>.</li>
          <li>Implementação de arquiteturas em camadas, modelagem relacional 3FN, DTOs, autenticação JWT/RBAC e integrações de serviços sob Scrum e code reviews.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Agente de Operações Logísticas</div>
        <div class="entry-meta">Fri On Line | Fev 2025 - Mai 2025 | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Gestão de agendas de técnicos de campo, controle de SLAs e suporte operacional Nível 1 para clientes corporativos.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS</h2>

      <div class="entry">
        <div class="entry-title">ZEISS - Plataforma de Recomendação com IA</div>
        <div class="entry-meta">Colaborativo (11 devs, 1 PO, 1 SM) | 2026 | Java 17 | Spring Boot 4.1 | Spring WebFlux | PostgreSQL 18 | JWT (RBAC) | n8n (OCR/RAG) - MVP Corporativo (Contrato)</div>
        <ul class="bullets">
          <li>API REST corporativa em <strong>Java, Spring Boot e PostgreSQL</strong> com streaming não-bloqueante via <strong>Spring WebFlux <code>WebClient</code></strong> para pipeline OCR/RAG (n8n), cálculo de confiança da prescrição e motor de recomendação de lentes ZEISS.</li>
          <li>Autenticação stateless JWT com RBAC em 3 níveis (admin ZEISS, gerente e vendedor), auditoria de sessões por IP, máquina de estados comercial (<code>RECOMMENDED</code>, <code>SOLD</code>, <code>CANCELLED</code>) e contratos OpenAPI/Swagger.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Motor Edge ANPR/LPR Offline-First - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">Pessoal | 2026 | C# 14 | .NET 10 | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | SSE | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li>Motor de controle de acesso veicular offline-first em <strong>C# 14 e .NET 10</strong> com <strong>ONNX Runtime</strong> embarcado, hot-path sem alocação (<code>Span&lt;Detection&gt;</code> NMS e normalização de placas Mercosul/Antiga a <strong>22,05 ns | 0 B</strong> no BenchmarkDotNet) e P95 de 1,135 ms.</li>
          <li>Cache L1 lock-free via <code>FrozenDictionary</code>, consenso multi-frame em janela de 450 ms, <strong>SQLite WAL + Transactional Outbox</strong> com sincronização idempotente para o ParkMesh e <strong>180 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Motor de Reservas Aéreas &amp; Pagamentos - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Pessoal | 2026 | Java 21 (Virtual Threads) | Spring Boot 4.1 | Hexagonal (ArchUnit) | Redis 7 Lua | PostgreSQL 16 | PITest | JaCoCo</div>
        <ul class="bullets">
          <li>Monólito modular de 13 módulos Hexagonais validados por <strong>14 regras ArchUnit</strong>, locks ordenados em <strong>Redis 7 Lua + PostgreSQL <code>FOR UPDATE</code></strong> contra double-booking e <strong>Saga de Pagamento em 3 fases</strong> mantendo I/O fora de transações JDBC.</li>
          <li>Transactional Outbox CloudEvents v1.0, criptografia PII <strong>AES-256-GCM</strong>, embarque assinado HMAC-SHA256, cobertura de <strong>95,5% JaCoCo</strong> e <strong>92% de mutação no PITest</strong> (258+ testes).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API (C# / .NET 10) - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">Pessoal | 2026 | C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li>Motor distribuído de frotas (28 endpoints em 5 contextos DDD) com Clean Architecture, <strong>Transactional Outbox</strong> sobre <strong>RabbitMQ</strong> (Publisher Confirms, filas TTL de retry, DLQ), consumidor idempotente e Keycloak OIDC (RS256/JWKS).</li>
          <li>Concorrência otimista via <code>xmin</code>, polling paralelo com <code>FOR UPDATE SKIP LOCKED</code>, tracing W3C no Jaeger, <strong>300 testes xUnit</strong> e <strong>278 req/s sustentados em escritas ACID</strong> no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Motor Cloud-Native de Conciliação Financeira - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Pessoal | 2026 | Java 21 (Virtual Threads) | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | PostgreSQL 16 | OpenTelemetry | Testcontainers</div>
        <ul class="bullets">
          <li>Arquitetura Clean/Hexagonal (<strong>10 regras ArchUnit</strong>) com padrão <strong>Claim-Check</strong> (S3 Presigned PUT -&gt; <code>s3:ObjectCreated:*</code> -&gt; SQS/DLQ Redrive), parser CSV em streaming O(1) com idempotência <strong>SHA-256</strong> e relatórios OpenPDF/CSV assinados.</li>
          <li><strong>5 módulos Terraform AWS</strong> (S3 com CORS, SQS/DLQ, RDS, ECS Fargate autoscaling e IAM <strong>GitHub OIDC</strong> keyless), Testcontainers (LocalStack 4.0 + PG16), <strong>92,8% JaCoCo</strong> e <strong>47 testes</strong> (0 warnings).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Roteamento &amp; Coordenação Distribuída - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">Pessoal | 2026 | C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 RLS | MQTT | SignalR | A* | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li>Engine multi-tenant com grafo A* (120 vagas em 3 pisos), <strong>leases Redis 7.4 Lua com fencing tokens</strong>, MQTT, <strong>PostgreSQL 17 FORCE RLS</strong>, <strong>106 testes (Testcontainers)</strong> e <strong>6.847 req/s (P95 5,33 ms)</strong> sem conflitos.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Plataforma Agro Distribuída - <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">Pessoal | 2026 | Java 21 | Spring Boot 4 | Virtual Threads | PostgreSQL 17 | RabbitMQ | Keycloak OIDC | OpenTelemetry | k6</div>
        <ul class="bullets">
          <li>Backend <strong>Java 21 Virtual Threads</strong> (~845 req/s in-memory e ~293 req/s ACID no k6, zero 5xx) com RabbitMQ Outbox, <code>FOR UPDATE SKIP LOCKED</code>, PG17 particionado com <strong>RLS fail-closed</strong> e <strong>455 testes</strong> no backend (593 na plataforma).</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO ACADÊMICA</h2>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC/Software Full-Stack (790 h) - <span class="edu-meta">Serratec | Fev 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC 12 (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação em Engenharia de Software - <span class="edu-meta">Universidade Estácio | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio | 2017 - 2022</span></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">CERTIFICAÇÕES &amp; FORMAÇÃO COMPLEMENTAR</h2>
      <ul class="cert-list">
        <li><strong>Programação em Python / Django (168 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack (132 h)</strong> - DIO</li>
        <li><strong>Cloud Aplicada (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>SQL Intermediário/Avançado</strong> - Matera &nbsp;|&nbsp; <strong>Inglês Completo</strong> - Wizard by Pearson &nbsp;|&nbsp; <strong>White Belt Lean Six Sigma</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português</strong> Nativo &nbsp;|&nbsp; <strong>Inglês</strong> Intermediário Avançado (B2+) &nbsp;|&nbsp; <strong>Espanhol</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// ============================================================================
// 4. BACKEND CV - ENGLISH
// ============================================================================
const BACKEND_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Back-End Software Engineer</title>
  <style>${EXACT_ORIGINAL_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Back-End Software Engineer | Java (Spring Boot) | C# / .NET | AWS &amp; PostgreSQL</div>
    <div class="header__contact">
      Nova Friburgo, Brazil <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
      <p class="summary">
        Back-End Software Engineer specializing in <strong>Java 17/21 (Spring Boot)</strong> and <strong>C# 14 / .NET 10 (ASP.NET Core)</strong>, with practical background in <strong>AWS (S3, SQS, ECS, Terraform)</strong>, <strong>PostgreSQL</strong>, <strong>Redis (Lua)</strong>, <strong>RabbitMQ</strong>, <strong>Python (Django)</strong> and <strong>TypeScript</strong>. Experienced in distributed systems, Clean and Hexagonal Architecture, Transactional Outbox, database concurrency, API security (OAuth 2.0/OIDC, Keycloak, JWT/RBAC) and automated testing (JUnit 5, xUnit, Testcontainers, PITest, k6). Over 910 hours of software engineering residency (Serratec and UECE) and Postgraduate degree in Software Engineering. Upper-Intermediate English (B2+). Open to remote roles in Brazil and internationally.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">KEY ACHIEVEMENTS</h2>
      <div class="ach-box">
        <div class="ach-item">
          <span class="ach-label">ZEISS (Corporate MVP):</span> Enterprise Java, Spring Boot and PostgreSQL REST API built in an 11-developer squad for ZEISS, streaming prescriptions via WebFlux to an OCR/RAG (n8n) pipeline with three-tier JWT RBAC and session auditing.
        </div>
        <div class="ach-item">
          <span class="ach-label">Java 21, Spring Boot 4 &amp; AWS (LedgerPulse, Skybook &amp; FarmFlow):</span> Cloud-native reconciliation via S3 Presigned PUT, SQS/DLQ, Terraform and GitHub OIDC (LedgerPulse, 92.8% JaCoCo); Hexagonal monolith with Redis Lua and 92% PITest (Skybook); and Virtual Threads with PG17 RLS and 455 tests (FarmFlow).
        </div>
        <div class="ach-item">
          <span class="ach-label">C# 14 &amp; .NET 10 (FleetOps, ParkMesh &amp; GateSight):</span> Distributed and low-latency engines featuring RabbitMQ Outbox (300 tests), Redis 7.4 Lua leases at 6,847 req/s with Testcontainers and zero-allocation ONNX Edge inference (22.05 ns | 0 B).
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages:</span> Java (17/21) | C# (.NET 10) | SQL | Python | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Backend Frameworks:</span> Spring Boot | Spring Security | Spring WebFlux | ASP.NET Core | JPA / Hibernate | Entity Framework Core | Django</div>
        <div class="sk-row"><span class="sk-label">Messaging &amp; Coordination:</span> Amazon SQS (DLQ) | RabbitMQ | Redis 7 (Lua, Pub/Sub) | MQTT | SignalR / SSE | Transactional Outbox | OAuth 2.0 / OIDC (Keycloak) &amp; JWT</div>
        <div class="sk-row"><span class="sk-label">Databases:</span> PostgreSQL (RLS, Partitioning, SKIP LOCKED, xmin) | SQLite (WAL) | MySQL | 3NF Modeling | ACID Transactions</div>
        <div class="sk-row"><span class="sk-label">Testing &amp; Observability:</span> JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | BenchmarkDotNet | OpenTelemetry &amp; Jaeger</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Architecture:</span> AWS (S3, SQS, ECS, RDS, OIDC) | Terraform (IaC) | Docker | CI/CD (GitHub Actions) | OpenAPI | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer (Freelance) - Work-Fitness Platform</div>
        <div class="entry-meta">Work-Fitness (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) | 2026 - Present | Remote</div>
        <ul class="bullets">
          <li>Built and maintain the live commercial <strong>Work-Fitness</strong> platform in production, designing Clean Architecture domain rules (<strong>TypeScript</strong>), multi-stage <strong>Docker + Nginx</strong> deployment, CI/CD and <strong>217 automated tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li>Taught a 10-student Back-End Programming cohort covering programming logic, relational modeling with <strong>PostgreSQL and DBeaver</strong>, <strong>Java OOP</strong> and <strong>RESTful APIs with Spring Boot</strong>.</li>
          <li>Authored all teaching materials (workbooks, exercises and technical code reviews) from the official syllabus with one-on-one mentoring.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End &amp; Full-Stack Developer (Software Residency)</div>
        <div class="entry-meta">Serratec - TIC/Software Residency | Feb 2026 - Jul 2026 | Petropolis, Brazil | 790 h</div>
        <ul class="bullets">
          <li>Completed a 790-hour intensive residency focused on <strong>PostgreSQL</strong>, <strong>Java OOP</strong> and <strong>RESTful APIs with Spring Boot and Spring Security</strong>, culminating in a corporate MVP delivered under contract for <strong>ZEISS</strong>.</li>
          <li>Designed layered backend architectures, 3NF relational schemas, DTOs, JWT/RBAC authentication and service integrations in Scrum teams with code reviews.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Logistics Operations Agent</div>
        <div class="entry-meta">Fri On Line | Feb 2025 - May 2025 | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li>Managed field technician schedules, SLA monitoring and Tier-1 operational support for commercial clients.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">ZEISS - AI Recommendation Platform</div>
        <div class="entry-meta">Collaborative (11 devs, 1 PO, 1 SM) | 2026 | Java 17 | Spring Boot 4.1 | Spring WebFlux | PostgreSQL 18 | JWT (RBAC) | n8n (OCR/RAG) - Corporate MVP (Contract)</div>
        <ul class="bullets">
          <li>Enterprise REST API in <strong>Java, Spring Boot and PostgreSQL</strong> using non-blocking <strong>Spring WebFlux <code>WebClient</code></strong> streaming to an OCR/RAG pipeline (n8n), extraction confidence scoring and automated ZEISS lens recommendations.</li>
          <li>Stateless JWT authentication with three-tier RBAC (ZEISS admin, store manager, employee), IP session auditing, commercial state machine (<code>RECOMMENDED</code>, <code>SOLD</code>, <code>CANCELLED</code>) and OpenAPI/Swagger contracts.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Offline-First Edge ANPR/LPR Engine - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">Personal | 2026 | C# 14 | .NET 10 | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | SSE | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li>Offline-first vehicle gate control engine in <strong>C# 14 and .NET 10</strong> with embedded <strong>ONNX Runtime</strong>, zero-allocation hot path (<code>Span&lt;Detection&gt;</code> NMS and Mercosul/Legacy plate normalization at <strong>22.05 ns | 0 B</strong> in BenchmarkDotNet) and 1.135 ms P95.</li>
          <li>Lock-free L1 policy cache via <code>FrozenDictionary</code>, 450 ms multi-frame consensus, <strong>SQLite WAL + Transactional Outbox</strong> with idempotent ParkMesh sync and <strong>180 automated tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Airline Reservation &amp; Payment Engine - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Personal | 2026 | Java 21 (Virtual Threads) | Spring Boot 4.1 | Hexagonal (ArchUnit) | Redis 7 Lua | PostgreSQL 16 | PITest | JaCoCo</div>
        <ul class="bullets">
          <li>13-module Hexagonal modular monolith enforced by <strong>14 ArchUnit rules</strong>, sorted <strong>Redis 7 Lua + PostgreSQL <code>FOR UPDATE</code></strong> seat locks preventing double-booking, and a <strong>3-phase Payment Saga</strong> keeping gateway I/O outside JDBC transactions.</li>
          <li>CloudEvents v1.0 Transactional Outbox, <strong>AES-256-GCM</strong> PII encryption at rest, HMAC-SHA256 boarding passes, <strong>95.5% JaCoCo coverage</strong> and <strong>92% PITest mutation score</strong> (258+ tests).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API (C# / .NET 10) - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">Personal | 2026 | C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li>Event-driven fleet engine (28 endpoints across 5 DDD contexts) with Clean Architecture, <strong>Transactional Outbox</strong> on <strong>RabbitMQ</strong> (Publisher Confirms, TTL retry queues, DLQ), idempotent consumer and Keycloak OIDC (RS256/JWKS).</li>
          <li>Optimistic concurrency via PostgreSQL <code>xmin</code>, concurrent polling via <code>FOR UPDATE SKIP LOCKED</code>, W3C tracing in Jaeger, <strong>300 xUnit tests</strong> and <strong>278 sustained ACID write req/s</strong> in k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native Financial Reconciliation Engine - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Personal | 2026 | Java 21 (Virtual Threads) | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | PostgreSQL 16 | OpenTelemetry | Testcontainers</div>
        <ul class="bullets">
          <li>Clean/Hexagonal architecture (<strong>10 ArchUnit rules</strong>) using <strong>Claim-Check</strong> (S3 Presigned PUT -&gt; <code>s3:ObjectCreated:*</code> -&gt; SQS/DLQ Redrive), O(1) streaming CSV parser with <strong>SHA-256</strong> idempotency and signed OpenPDF/CSV reports.</li>
          <li><strong>5 AWS Terraform modules</strong> (S3 CORS, SQS/DLQ, RDS, ECS Fargate autoscaling and keyless <strong>GitHub OIDC</strong> IAM), LocalStack 4.0 + PG16 Testcontainers, <strong>92.8% JaCoCo</strong> and <strong>47 tests</strong> (0 warnings).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Distributed Routing &amp; Lease Engine - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">Personal | 2026 | C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 RLS | MQTT | SignalR | A* | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li>Multi-tenant 3-floor A* pathfinder (120 bays) with <strong>atomic Redis 7.4 Lua fencing leases</strong>, MQTT debounce, <strong>PostgreSQL 17 FORCE RLS</strong>, <strong>106 tests (Testcontainers)</strong> and <strong>6,847 req/s (P95 5.33 ms)</strong> with zero conflicts.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Distributed Agri-Tech Platform - <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">Personal | 2026 | Java 21 | Spring Boot 4 | Virtual Threads | PostgreSQL 17 | RabbitMQ | Keycloak OIDC | OpenTelemetry | k6</div>
        <ul class="bullets">
          <li><strong>Java 21 Virtual Threads</strong> backend (~845 req/s in-memory and ~293 req/s ACID in k6, zero 5xx) with RabbitMQ Outbox, <code>FOR UPDATE SKIP LOCKED</code>, partitioned PG17 <strong>fail-closed RLS</strong> and <strong>455 backend tests</strong> (593 full-stack).</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION</h2>
      <div class="edu-item">
        <div class="edu-title">Technology Residency - TIC/Software Full-Stack (790 h) - <span class="edu-meta">Serratec | Feb 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Technology Residency - TIC 12 (120 h) - <span class="edu-meta">State University of Ceara (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estacio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bachelor's Degree in Industrial Engineering - <span class="edu-meta">Estacio University | 2017 - 2022</span></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">CERTIFICATIONS &amp; ADDITIONAL TRAINING</h2>
      <ul class="cert-list">
        <li><strong>Python / Django Programming (168 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO</li>
        <li><strong>Applied Cloud (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>SQL Intermediate/Advanced</strong> - Matera &nbsp;|&nbsp; <strong>English Program (Completed)</strong> - Wizard by Pearson</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">LANGUAGES</h2>
      <div class="languages">
        <strong>Portuguese</strong> Native &nbsp;|&nbsp; <strong>English</strong> Upper-Intermediate (B2+) &nbsp;|&nbsp; <strong>Spanish</strong> Upper-Intermediate (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// ============================================================================
// 5. FULL-STACK CV - PORTUGUESE
// ============================================================================
const FULLSTACK_PT = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Engenheiro de Software Full-Stack</title>
  <style>${EXACT_ORIGINAL_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Engenheiro de Software Full-Stack | Java (Spring Boot) | C# / .NET | TypeScript (React &amp; Angular)</div>
    <div class="header__contact">
      Nova Friburgo, RJ <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">RESUMO PROFISSIONAL</h2>
      <p class="summary">
        Engenheiro de Software Full-Stack com foco em <strong>Java 17/21 (Spring Boot)</strong>, <strong>C# 14 / .NET 10 (ASP.NET Core)</strong> e <strong>TypeScript (React 19, Angular 22 e React Native)</strong>, além de vivência prática com <strong>PostgreSQL</strong>, <strong>Redis (Lua)</strong>, <strong>RabbitMQ</strong> e <strong>Python (Django)</strong>. Experiência na entrega de plataformas comerciais em produção, sistemas distribuídos orientados a eventos, APIs seguras (OAuth 2.0/OIDC, Keycloak, JWT/RBAC), acessibilidade WCAG 2.1 AA e testes automatizados (JUnit 5, xUnit, Testcontainers, Vitest e Playwright). Mais de 910 horas de residência técnica (Serratec e UECE) e pós-graduação em Engenharia de Software. Inglês Intermediário Avançado (B2+). Disponível para trabalho remoto no Brasil e exterior.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">DESTAQUES</h2>
      <div class="ach-box">
        <div class="ach-item">
          <span class="ach-label">ZEISS (MVP Corporativo Full-Stack):</span> Plataforma web construída em squad de 11 devs para a ZEISS (React 19, TypeScript, Java/Spring Boot e PostgreSQL), automatizando leitura de receitas via OCR/RAG (n8n) e dashboards ApexCharts.
        </div>
        <div class="ach-item">
          <span class="ach-label">Work-Fitness (Freelance em Produção) &amp; Portfólio Angular 22:</span> Plataforma comercial ativa para cliente real (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>, 217 testes) e portfólio em Angular 22 zoneless com WebGL e RUM nativo, ambos 100/100 no Lighthouse.
        </div>
        <div class="ach-item">
          <span class="ach-label">Sistemas Full-Stack, Cloud &amp; Distribuídos (Java 21, .NET 10 &amp; AWS):</span> LedgerPulse (AWS S3/SQS + Terraform OIDC, 92,8% JaCoCo), Skybook (React 19 3D + Spring Boot 4, 92% PITest), FarmFlow (593 testes), FleetOps e ParkMesh (6.847 req/s).
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens:</span> Java (17/21) | C# (.NET 10) | TypeScript | JavaScript (ES6+) | Python | SQL</div>
        <div class="sk-row"><span class="sk-label">Frontend &amp; Mobile:</span> React 19 | Angular 22 (Signals, Zoneless, OnPush, PWA) | React Native (Expo) | TanStack Query | Zustand | Three.js / WebGL | SCSS | WCAG 2.1 AA</div>
        <div class="sk-row"><span class="sk-label">Backend &amp; Mensageria:</span> Spring Boot | Spring Security | ASP.NET Core | Django | RabbitMQ | Redis 7 (Lua) | SignalR / SSE | JPA / EF Core | OAuth 2.0 / OIDC (Keycloak) &amp; JWT</div>
        <div class="sk-row"><span class="sk-label">Banco de Dados:</span> PostgreSQL (RLS, Particionamento, SKIP LOCKED) | SQLite (WAL) | MySQL | Modelagem 3FN | Transações ACID</div>
        <div class="sk-row"><span class="sk-label">Testes &amp; Observabilidade:</span> JUnit 5 | xUnit | Testcontainers | PITest | Vitest | Jest | Playwright (E2E) | k6 | OpenTelemetry &amp; Jaeger</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Arquitetura:</span> AWS (S3, SQS, ECS, OIDC) | Terraform (IaC) | Docker | CI/CD (GitHub Actions, Vercel) | OpenAPI | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack (Freelance) - Plataforma Work-Fitness</div>
        <div class="entry-meta">Work-Fitness (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) | 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li>Desenvolvimento ponta a ponta e manutenção em produção da plataforma comercial <strong>Work-Fitness</strong>, conduzindo requisitos com o cliente, Clean Architecture em <strong>TypeScript</strong> e deploy em <strong>Docker + Nginx</strong>.</li>
          <li>Implementação de funil de qualificação de leads via WhatsApp com rastreamento UTM, telemetria (GA4, GTM, Meta Pixel), conformidade <strong>WCAG 2.1 AA + VLibras</strong> e suíte de <strong>217 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Lecionei turma de 10 alunos em lógica (JavaScript), bancos relacionais com PostgreSQL/DBeaver, <strong>POO em Java</strong> e <strong>APIs RESTful com Spring Boot</strong> até a entrega de um projeto integrador.</li>
          <li>Elaborei todo o material didático (apostilas, exercícios e revisões técnicas) alinhado à ementa oficial, com mentoria individualizada.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Full-Stack (Residência de Software)</div>
        <div class="entry-meta">Serratec - Residência TIC/Software | Fev 2026 - Jul 2026 | Petrópolis, RJ | 790 h</div>
        <ul class="bullets">
          <li>Residência prática de 790 h cobrindo PostgreSQL, <strong>POO em Java</strong>, <strong>Spring Boot</strong>, <strong>React e React Native</strong>, culminando no MVP corporativo full-stack entregue sob contrato para a <strong>ZEISS</strong>.</li>
          <li>Entregas em equipe sob Scrum, Git Flow e code reviews, da modelagem relacional 3FN a interfaces responsivas e integrações REST.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Agente de Operações Logísticas</div>
        <div class="entry-meta">Fri On Line | Fev 2025 - Mai 2025 | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Coordenação de agendas de técnicos de campo, acompanhamento de SLAs e suporte operacional Nível 1 a clientes corporativos.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS</h2>

      <div class="entry">
        <div class="entry-title">ZEISS - Plataforma de Recomendação com IA</div>
        <div class="entry-meta">Colaborativo (11 devs, 1 PO, 1 SM) | 2026 | React 19 | TypeScript | ApexCharts | Java 17 | Spring Boot 4.1 | PostgreSQL 18 | JWT | n8n (OCR/RAG) - MVP Corporativo (Contrato)</div>
        <ul class="bullets">
          <li>Plataforma full-stack (<strong>React 19 + TypeScript; Java + Spring Boot 4.1 + PostgreSQL 18</strong>) que transmite receitas via WebFlux para pipeline OCR/RAG (n8n) com revisão assistida Human-in-the-Loop e recomendação de lentes ZEISS.</li>
          <li>Dashboards gerenciais em <strong>ApexCharts</strong>, autenticação JWT com RBAC em 3 níveis (admin ZEISS, gerente e vendedor), máquina de estados comercial e auditoria de acessos por IP.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Work-Fitness - Plataforma Comercial em Produção - <a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a></div>
        <div class="entry-meta">Freelance (Cliente Real em Produção) | 2026 | TypeScript | Vite | Clean Architecture | Vitest | Playwright | WCAG 2.1 AA | VLibras | Docker | Nginx</div>
        <ul class="bullets">
          <li>Motor de avaliação corporal (IMC OMS, Deurenberg e Mifflin-St Jeor) isolado em <strong>Clean Architecture sem DOM</strong>, com bundle de 32 kB e <strong>100/100 nas 4 categorias do Google Lighthouse</strong>.</li>
          <li>Acessibilidade WCAG 2.1 AA + VLibras validada por <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright em 26 viewports), servida em contêiner Docker multi-stage com Nginx.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Plataforma Full-Stack 3D &amp; Reservas Aéreas - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Pessoal | 2026 | React 19 | TypeScript Strict | Three.js / R3F | Java 21 | Spring Boot 4.1 | Redis 7 Lua | PostgreSQL 16 | PITest</div>
        <ul class="bullets">
          <li>SPA bilíngue (EN/PT-BR) em <strong>React 19 e Three.js/R3F</strong> (cabines 3D A380/B777, mapa 2D acessível WCAG 2.1 AA, SSE tempo real, 98,7 kB gzip) integrada a backend <strong>Java 21 + Spring Boot 4.1</strong> de 13 módulos Hexagonais (14 regras ArchUnit).</li>
          <li>Locks de assento em <strong>Redis 7 Lua + PostgreSQL <code>FOR UPDATE</code></strong>, Saga de Pagamento em 3 fases, Outbox CloudEvents, criptografia PII AES-256-GCM, 95,5% JaCoCo e <strong>92% PITest</strong> (258+ testes).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Mobile Offline-First &amp; Backend Distribuído - <a href="https://github.com/DevYuriVieira/farmflow-mobile">Mobile</a> | <a href="https://github.com/DevYuriVieira/farmflow-backend">Backend</a></div>
        <div class="entry-meta">Pessoal | 2026 | React Native | Expo | Java 21 | Spring Boot 4 | PostgreSQL 17 | RabbitMQ | Keycloak OIDC | OpenTelemetry</div>
        <ul class="bullets">
          <li>App <strong>React Native offline-first</strong> com fila FIFO transacional e caderno MAPA assinado em canvas com hash <strong>SHA-256</strong>, integrado a backend <strong>Java 21 Virtual Threads</strong> (~845 req/s in-memory e ~293 req/s ACID no k6, zero 5xx).</li>
          <li>Transactional Outbox sobre RabbitMQ, PostgreSQL 17 particionado com <strong>RLS fail-closed</strong>, Keycloak OIDC com biometria e <strong>593 testes automatizados</strong> (455 backend e 138 mobile).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Conciliação Financeira Cloud-Native (AWS) - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Pessoal | 2026 | Java 21 | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | GitHub OIDC | PostgreSQL 16 | OpenTelemetry</div>
        <ul class="bullets">
          <li>Motor Clean/Hexagonal (<strong>10 regras ArchUnit</strong>) com <strong>Claim-Check</strong> (S3 Presigned PUT -&gt; SQS/DLQ Redrive), CSV streaming O(1) + idempotência SHA-256, OpenPDF/CSV, <strong>5 módulos Terraform AWS</strong>, <strong>92,8% JaCoCo</strong> e <strong>47 testes</strong> (LocalStack + PG16).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API (C# / .NET 10) - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">Pessoal | 2026 | C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li>Motor distribuído de frotas (5 contextos DDD) com Clean Architecture, <strong>RabbitMQ Outbox</strong> (TTL retry, DLQ), <code>xmin</code> + <code>SKIP LOCKED</code>, Keycloak OIDC RS256, <strong>300 testes xUnit</strong> e <strong>278 req/s ACID</strong> no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Smart Parking &amp; Gêmeo Digital 2D - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">Pessoal | 2026 | C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 RLS | MQTT | SignalR | Canvas 2D | Testcontainers</div>
        <ul class="bullets">
          <li>Plataforma multi-tenant com roteamento espacial A* (120 vagas em 3 pisos), <strong>leases Redis 7.4 Lua com fencing tokens</strong>, debounce MQTT, SignalR e simulador Canvas 2D CAD/BMS sob <strong>PostgreSQL 17 RLS</strong> (6.847 req/s e 106 testes com Testcontainers).</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO ACADÊMICA</h2>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC/Software Full-Stack (790 h) - <span class="edu-meta">Serratec | Fev 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Residência em TIC 12 (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação em Engenharia de Software - <span class="edu-meta">Universidade Estácio | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio | 2017 - 2022</span></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">CERTIFICAÇÕES &amp; FORMAÇÃO COMPLEMENTAR</h2>
      <ul class="cert-list">
        <li><strong>Python / Django (168 h)</strong> &amp; <strong>Front-End com IA (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack (132 h)</strong> - DIO</li>
        <li><strong>Cloud Aplicada (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>SQL Avançado</strong> - Matera &nbsp;|&nbsp; <strong>Inglês Completo</strong> - Wizard by Pearson &nbsp;|&nbsp; <strong>White Belt Lean Six Sigma</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português</strong> Nativo &nbsp;|&nbsp; <strong>Inglês</strong> Intermediário Avançado (B2+) &nbsp;|&nbsp; <strong>Espanhol</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// ============================================================================
// 6. FULL-STACK CV - ENGLISH
// ============================================================================
const FULLSTACK_EN = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Yuri Vieira Teixeira - Full-Stack Software Engineer</title>
  <style>${EXACT_ORIGINAL_STYLES}</style>
</head>
<body>
  <header class="header">
    <div class="header__name">Yuri Vieira Teixeira</div>
    <div class="header__subtitle">Full-Stack Software Engineer | Java (Spring Boot) | C# / .NET | TypeScript (React &amp; Angular)</div>
    <div class="header__contact">
      Nova Friburgo, Brazil <span class="header__sep">|</span> +55 22 99896-2216 <span class="header__sep">|</span> <a href="mailto:yurivieirateixeira98@gmail.com">yurivieirateixeira98@gmail.com</a>
    </div>
    <div class="header__links">
      <a href="https://linkedin.com/in/yuri-vieira-teixeira">linkedin.com/in/yuri-vieira-teixeira</a> <span class="header__sep">|</span> <a href="https://github.com/DevYuriVieira">github.com/DevYuriVieira</a> <span class="header__sep">|</span> <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a>
    </div>
  </header>

  <div class="container">
    <section class="section">
      <h2 class="section-title">PROFESSIONAL SUMMARY</h2>
      <p class="summary">
        Full-Stack Software Engineer specializing in <strong>Java 17/21 (Spring Boot)</strong>, <strong>C# 14 / .NET 10 (ASP.NET Core)</strong> and <strong>TypeScript (React 19, Angular 22, React Native)</strong>, with practical background in <strong>PostgreSQL</strong>, <strong>Redis (Lua)</strong>, <strong>RabbitMQ</strong> and <strong>Python (Django)</strong>. Experienced in delivering live commercial web platforms, event-driven distributed systems, secure APIs (OAuth 2.0/OIDC, Keycloak, JWT/RBAC), WCAG 2.1 AA accessibility and automated testing (JUnit 5, xUnit, Testcontainers, Vitest, Playwright). Over 910 hours of software engineering residency (Serratec and UECE) and Postgraduate degree in Software Engineering. Upper-Intermediate English (B2+). Open to remote roles in Brazil and internationally.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">KEY ACHIEVEMENTS</h2>
      <div class="ach-box">
        <div class="ach-item">
          <span class="ach-label">ZEISS (Corporate Full-Stack MVP):</span> Web platform built in an 11-developer squad for ZEISS (React 19, TypeScript, Java/Spring Boot and PostgreSQL), automating prescription parsing via OCR/RAG (n8n) and ApexCharts analytics.
        </div>
        <div class="ach-item">
          <span class="ach-label">Work-Fitness (Production Freelance) &amp; Angular 22 Portfolio:</span> Live commercial platform for a real client (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>, 217 tests) and zoneless Angular 22 portfolio with WebGL and native RUM, both scoring 100/100 on Lighthouse.
        </div>
        <div class="ach-item">
          <span class="ach-label">Full-Stack, Cloud &amp; Distributed Systems (Java 21, .NET 10 &amp; AWS):</span> LedgerPulse (AWS S3/SQS + Terraform OIDC, 92.8% JaCoCo), Skybook (React 19 3D + Spring Boot 4, 92% PITest), FarmFlow (593 tests), FleetOps and ParkMesh (6,847 req/s).
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages:</span> Java (17/21) | C# (.NET 10) | TypeScript | JavaScript (ES6+) | Python | SQL</div>
        <div class="sk-row"><span class="sk-label">Frontend &amp; Mobile:</span> React 19 | Angular 22 (Signals, Zoneless, OnPush, PWA) | React Native (Expo) | TanStack Query | Zustand | Three.js / WebGL | SCSS | WCAG 2.1 AA</div>
        <div class="sk-row"><span class="sk-label">Backend &amp; Messaging:</span> Spring Boot | Spring Security | ASP.NET Core | Django | RabbitMQ | Redis 7 (Lua) | SignalR / SSE | JPA / EF Core | OAuth 2.0 / OIDC (Keycloak) &amp; JWT</div>
        <div class="sk-row"><span class="sk-label">Databases:</span> PostgreSQL (RLS, Partitioning, SKIP LOCKED) | SQLite (WAL) | MySQL | 3NF Modeling | ACID Transactions</div>
        <div class="sk-row"><span class="sk-label">Testing &amp; Observability:</span> JUnit 5 | xUnit | Testcontainers | PITest | Vitest | Jest | Playwright (E2E) | k6 | OpenTelemetry &amp; Jaeger</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Architecture:</span> AWS (S3, SQS, ECS, OIDC) | Terraform (IaC) | Docker | CI/CD (GitHub Actions, Vercel) | OpenAPI | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer (Freelance) - Work-Fitness Platform</div>
        <div class="entry-meta">Work-Fitness (<a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a>) | 2026 - Present | Remote</div>
        <ul class="bullets">
          <li>End-to-end engineering and ongoing production maintenance of the commercial <strong>Work-Fitness</strong> platform, owning client requirements, Clean Architecture in <strong>TypeScript</strong> and <strong>Docker + Nginx</strong> deployment.</li>
          <li>Implemented a UTM-tracked WhatsApp lead qualification funnel, analytics telemetry (GA4, GTM, Meta Pixel), <strong>WCAG 2.1 AA + VLibras</strong> accessibility and a <strong>217-test automated suite</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li>Taught a 10-student cohort covering programming logic (JavaScript), relational databases with PostgreSQL/DBeaver, <strong>Java OOP</strong> and <strong>RESTful APIs with Spring Boot</strong> through an integrated capstone project.</li>
          <li>Authored all teaching materials (workbooks, exercises and technical code reviews) from the official syllabus with individualized mentoring.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Full-Stack Developer (Software Residency)</div>
        <div class="entry-meta">Serratec - TIC/Software Residency | Feb 2026 - Jul 2026 | Petropolis, Brazil | 790 h</div>
        <ul class="bullets">
          <li>Completed a 790-hour intensive residency covering PostgreSQL, <strong>Java OOP</strong>, <strong>Spring Boot</strong>, <strong>React and React Native</strong>, culminating in a full-stack corporate MVP delivered under contract for <strong>ZEISS</strong>.</li>
          <li>Delivered team projects under Scrum, Git Flow and code reviews, from 3NF relational modeling to responsive UIs and REST integrations.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Logistics Operations Agent</div>
        <div class="entry-meta">Fri On Line | Feb 2025 - May 2025 | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li>Coordinated field technician schedules, monitored SLAs and provided Tier-1 operational support for commercial clients.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">ZEISS - AI Recommendation Platform</div>
        <div class="entry-meta">Collaborative (11 devs, 1 PO, 1 SM) | 2026 | React 19 | TypeScript | ApexCharts | Java 17 | Spring Boot 4.1 | PostgreSQL 18 | JWT | n8n (OCR/RAG) - Corporate MVP (Contract)</div>
        <ul class="bullets">
          <li>Full-stack platform (<strong>React 19 + TypeScript; Java + Spring Boot 4.1 + PostgreSQL 18</strong>) streaming prescriptions via WebFlux to an n8n OCR/RAG pipeline with Human-in-the-Loop validation and ZEISS lens recommendations.</li>
          <li>Interactive <strong>ApexCharts</strong> analytics dashboards, stateless JWT authentication with three-tier RBAC (ZEISS admin, store manager, employee), sales state machine and IP session auditing.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Work-Fitness - Commercial Platform in Production - <a href="https://viniciusantos.vercel.app">viniciusantos.vercel.app</a></div>
        <div class="entry-meta">Freelance (Real Client in Production) | 2026 | TypeScript | Vite | Clean Architecture | Vitest | Playwright | WCAG 2.1 AA | VLibras | Docker | Nginx</div>
        <ul class="bullets">
          <li>Body assessment engine (WHO BMI, Deurenberg and Mifflin-St Jeor BMR) isolated in a <strong>DOM-free Clean Architecture core</strong>, achieving a 32 kB bundle and <strong>100/100 across all 4 Google Lighthouse categories</strong>.</li>
          <li>WCAG 2.1 AA + VLibras accessibility verified by <strong>217 automated tests</strong> (170 Vitest and 47 Playwright across 26 viewports), served via multi-stage Docker container with Nginx.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - 3D Aviation &amp; Booking Platform - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Personal | 2026 | React 19 | TypeScript Strict | Three.js / R3F | Java 21 | Spring Boot 4.1 | Redis 7 Lua | PostgreSQL 16 | PITest</div>
        <ul class="bullets">
          <li>Bilingual (EN/PT-BR) <strong>React 19 and Three.js/R3F</strong> SPA (procedural A380/B777 3D cabins, WCAG 2.1 AA 2D fallback, real-time SSE, 98.7 kB gzip) paired with a 13-module Hexagonal <strong>Java 21 + Spring Boot 4.1</strong> backend (14 ArchUnit rules).</li>
          <li><strong>Redis 7 Lua + PostgreSQL <code>FOR UPDATE</code></strong> seat locks, 3-phase Payment Saga, CloudEvents Outbox, AES-256-GCM PII encryption, 95.5% JaCoCo coverage and <strong>92% PITest mutation score</strong> (258+ tests).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Offline-First Mobile &amp; Distributed Backend - <a href="https://github.com/DevYuriVieira/farmflow-mobile">Mobile</a> | <a href="https://github.com/DevYuriVieira/farmflow-backend">Backend</a></div>
        <div class="entry-meta">Personal | 2026 | React Native | Expo | Java 21 | Spring Boot 4 | PostgreSQL 17 | RabbitMQ | Keycloak OIDC | OpenTelemetry</div>
        <ul class="bullets">
          <li><strong>Offline-first React Native</strong> app with a FIFO mutation queue and canvas <strong>SHA-256</strong> MAPA signatures integrated with a <strong>Java 21 Virtual Threads</strong> backend (~845 req/s in-memory and ~293 req/s ACID writes in k6, zero 5xx).</li>
          <li>Transactional Outbox over RabbitMQ, partitioned PostgreSQL 17 with <strong>fail-closed RLS</strong>, biometric Keycloak OIDC and <strong>593 automated tests</strong> (455 backend and 138 mobile).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native Financial Reconciliation (AWS) - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Personal | 2026 | Java 21 | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | GitHub OIDC | PostgreSQL 16 | OpenTelemetry</div>
        <ul class="bullets">
          <li>Clean/Hexagonal engine (<strong>10 ArchUnit rules</strong>) with <strong>Claim-Check</strong> (S3 Presigned PUT -&gt; SQS/DLQ Redrive), O(1) CSV streaming + SHA-256 idempotency, OpenPDF/CSV, <strong>5 AWS Terraform modules</strong>, <strong>92.8% JaCoCo</strong> and <strong>47 tests</strong> (LocalStack + PG16).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API (C# / .NET 10) - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">Personal | 2026 | C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li>Event-driven fleet engine (5 DDD contexts) with Clean Architecture, <strong>RabbitMQ Outbox</strong> (TTL retry, DLQ), <code>xmin</code> + <code>SKIP LOCKED</code>, Keycloak OIDC RS256, <strong>300 xUnit tests</strong> and <strong>278 ACID req/s</strong> in k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Smart Parking &amp; 2D Digital Twin - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">Personal | 2026 | C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 RLS | MQTT | SignalR | Canvas 2D | Testcontainers</div>
        <ul class="bullets">
          <li>Multi-tenant platform combining 3-floor A* routing (120 bays), <strong>Redis 7.4 Lua leases with fencing tokens</strong>, MQTT debounce, SignalR and a 2D CAD/BMS Canvas simulator under <strong>PostgreSQL 17 RLS</strong> (6,847 req/s and 106 Testcontainers/xUnit tests).</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION</h2>
      <div class="edu-item">
        <div class="edu-title">Technology Residency - TIC/Software Full-Stack (790 h) - <span class="edu-meta">Serratec | Feb 2026 - Jul 2026</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Technology Residency - TIC 12 (120 h) - <span class="edu-meta">State University of Ceara (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estacio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bachelor's Degree in Industrial Engineering - <span class="edu-meta">Estacio University | 2017 - 2022</span></div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">CERTIFICATIONS &amp; ADDITIONAL TRAINING</h2>
      <ul class="cert-list">
        <li><strong>Python / Django (168 h)</strong> &amp; <strong>Front-End with AI (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO</li>
        <li><strong>Applied Cloud (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>Advanced SQL</strong> - Matera &nbsp;|&nbsp; <strong>English Program (Completed)</strong> - Wizard by Pearson &nbsp;|&nbsp; <strong>White Belt Lean Six Sigma</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">LANGUAGES</h2>
      <div class="languages">
        <strong>Portuguese</strong> Native &nbsp;|&nbsp; <strong>English</strong> Upper-Intermediate (B2+) &nbsp;|&nbsp; <strong>Spanish</strong> Upper-Intermediate (B2+)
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
