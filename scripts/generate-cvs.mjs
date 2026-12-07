import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.resolve(process.cwd(), 'package.json'));
const { chromium } = require('@playwright/test');

const ASSETS_DIR = path.resolve(process.cwd(), 'src/assets');

const EXACT_ORIGINAL_STYLES = `
  @page {
    size: A4;
    margin: 18px 0 18px 0;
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
    font-size: 9.6pt;
    line-height: 1.31;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  .header {
    background-color: #163050;
    color: #ffffff;
    padding: 16px 32px 13px 32px;
    border-bottom: 3.5px solid #2b6cb0;
    margin-bottom: 10px;
  }
  .header__name {
    font-size: 21pt;
    font-weight: 700;
    color: #ffffff;
    margin-bottom: 3px;
    letter-spacing: -0.2px;
  }
  .header__subtitle {
    font-size: 10.4pt;
    color: #bfd4ea;
    font-weight: 400;
    margin-bottom: 6px;
  }
  .header__contact {
    font-size: 8.95pt;
    color: #d1e2f3;
    margin-bottom: 2.5px;
  }
  .header__links {
    font-size: 8.95pt;
    color: #9ec5eb;
  }
  .header__sep {
    margin: 0 5px;
    color: #7b9ebd;
  }
  .container {
    padding: 0 32px;
  }
  .section {
    margin-bottom: 8.5px;
  }
  .section-title {
    font-size: 9.8pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #16697a;
    border-bottom: 1px solid #cbd5e1;
    padding-bottom: 2px;
    margin-bottom: 5px;
    letter-spacing: 0.35px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .page-break {
    break-before: page;
    page-break-before: always;
  }
  .summary {
    font-size: 9.45pt;
    color: #222222;
    line-height: 1.32;
  }
  .skills-list {
    display: block;
  }
  .sk-row {
    padding: 1.4px 0;
    font-size: 9.25pt;
    line-height: 1.30;
    color: #222222;
  }
  .sk-label {
    font-weight: 700;
    color: #1a202c;
  }
  .entry {
    margin-bottom: 6px;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-title {
    font-size: 9.6pt;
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
    font-size: 8.7pt;
    color: #555555;
    font-style: italic;
    margin-bottom: 2px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .bullets {
    list-style-type: disc;
    padding-left: 16px;
    margin: 0;
  }
  .bullets li {
    margin-bottom: 2px;
    font-size: 9.25pt;
    line-height: 1.30;
    color: #222222;
  }
  .edu-item {
    margin-bottom: 2.5px;
    page-break-inside: avoid;
  }
  .edu-title {
    font-size: 9.25pt;
    font-weight: 700;
    color: #111827;
  }
  .edu-meta {
    font-size: 8.8pt;
    color: #555555;
    font-weight: 400;
  }
  .cert-list {
    list-style-type: disc;
    padding-left: 16px;
    margin: 0;
  }
  .cert-list li {
    font-size: 9.1pt;
    line-height: 1.28;
    margin-bottom: 1.5px;
    color: #222222;
  }
  .languages {
    font-size: 9.25pt;
    line-height: 1.30;
    color: #222222;
    padding-top: 1px;
  }
`;

// 1. FRONTEND CV - PORTUGUESE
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
        Engenheiro de Software Front-End e Mobile especializado em <strong>TypeScript</strong>, <strong>React 19</strong> e <strong>Angular 22 (Signals, Zoneless)</strong>, com experiência prática em plataformas comerciais em produção (100/100 no Lighthouse), interfaces 3D em Three.js, arquitetura Offline-First e acessibilidade WCAG 2.1 AA/AAA. Pós-graduado em Engenharia de Software com 910h+ de residência técnica e vivência como instrutor no SENAI/FAETEC.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Cliente precisava de avaliação corporal sem dependência de backend pesado; isolei fórmulas clínicas (IMC OMS, Deurenberg e Mifflin-St Jeor) em <strong>Clean Architecture (TypeScript/Vite)</strong> com funil WhatsApp + UTM/GA4/GTM/Meta Pixel e deploy Docker + Nginx.</li>
          <li><strong>Impacto:</strong> Bundle final de <strong>32 kB</strong>, nota <strong>100/100 nas 4 métricas do Google Lighthouse</strong>, suíte assistiva <strong>WCAG 2.1 AA + VLibras</strong> e <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright em 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Entrega:</strong> Ministrei programação em <strong>JavaScript</strong>, modelagem relacional com PostgreSQL/DBeaver, POO em Java e APIs RESTful com <strong>Spring Boot</strong> para turma técnica de 10 alunos até o projeto integrador final.</li>
          <li><strong>Impacto:</strong> Elaborei 100% do material didático (apostilas, roteiros práticos e revisões de código) alinhado à ementa oficial com mentoria individualizada.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Front-End &amp; Full-Stack - MVP Corporativo ZEISS</div>
        <div class="entry-meta">Serratec (Residência TIC/Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Equipe de vendas perdia tempo digitando receitas oftálmicas manualmente; em squad ágil de 11 devs sob contrato para a <strong>ZEISS</strong>, construí interface web em <strong>React 19, TypeScript e Styled Components</strong> com revisão assistida Human-in-the-Loop ligada a pipeline OCR/RAG (n8n) e dashboards ApexCharts.</li>
          <li><strong>Impacto:</strong> MVP corporativo entregue em produção com proteção RBAC JWT em 3 níveis, máquina de estados comercial e fluxo completo em Scrum/Git Flow.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS SELECIONADOS</h2>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Exploração de Cabines &amp; Reserva Aérea - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Mapas estáticos de assentos não traduziam cabines complexas; implementei SPA bilíngue (EN/PT-BR) com cabines <strong>3D procedurais (A380-800 e B777-300ER)</strong> em Three.js/R3F, mapa 2D acessível via teclado (WCAG 2.1 AA) e stream em tempo real via <strong>SSE</strong>.</li>
          <li><strong>Impacto:</strong> Chunk principal enxuto de <strong>98,7 kB gzip</strong> via code-splitting dos modelos 3D, estado previsível com TanStack Query/Zustand e <strong>74 testes Vitest</strong> + Playwright em 5 viewports.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Aplicativo Agro Offline-First - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | TypeScript | Offline-First | Keycloak OIDC | Jest | Spring Boot</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Operação agrícola em área sem sinal exige zero perda de dados; projetei fila transacional FIFO em AsyncStorage com reconciliação determinística e caderno MAPA assinado em canvas com hash <strong>SHA-256</strong> + biometria Keycloak OIDC.</li>
          <li><strong>Impacto:</strong> Sincronia confiável em campo offline e <strong>138 testes automatizados em 26 suítes Jest</strong> (593 testes ponta a ponta na plataforma).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Portfólio de Engenharia - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">github.com/DevYuriVieira/portfolio</a></div>
        <div class="entry-meta">Angular 22 (Zoneless) | Signals | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Unir WebGL interativo e 21 ferramentas assistivas sem degradar Core Web Vitals; adotei <strong>Angular 22 zoneless com Signals</strong>, blocos <code>@defer</code>, chunks i18n sob demanda (-45% no catálogo) e HTML Open Graph pré-renderizado por rota no build.</li>
          <li><strong>Impacto:</strong> Bundle inicial de <strong>90 kB transfer</strong>, 100/100 no Lighthouse, telemetria RUM via <code>PerformanceObserver</code> e <strong>254 testes automatizados</strong> (200 Vitest, 37 Playwright/Axe e 17 Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a> | <a href="https://github.com/DevYuriVieira/playstation-evolution-timeline">GitHub</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão -> Impacto:</strong> Substituí listeners pesados de scroll pela <strong>Intersection Observer API</strong> e animações Framer Motion em CSS Modules estrito, garantindo rolagem fluida a 60 FPS e deploy contínuo na Vercel.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; Core:</span> TypeScript | JavaScript (ES6+) | HTML5 | CSS3 / SCSS | SQL</div>
        <div class="sk-row"><span class="sk-label">Frontend &amp; Mobile:</span> React 19 | Angular 22 (Signals, Zoneless, OnPush, PWA) | React Native (Expo) | Three.js / R3F | TanStack Query | Zustand | Vite</div>
        <div class="sk-row"><span class="sk-label">Qualidade &amp; A11y:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Google Lighthouse | Core Web Vitals (RUM)</div>
        <div class="sk-row"><span class="sk-label">APIs, DevOps &amp; Arquitetura:</span> RESTful APIs | SSE | SignalR | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Docker | Nginx | GitHub Actions | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO &amp; CERTIFICAÇÕES</h2>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação em Engenharia de Software - <span class="edu-meta">Universidade Estácio | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio | 2017 - 2022</span></div>
      </div>
      <div class="edu-item" style="margin-bottom: 4px;">
        <div class="edu-title">Residência em TIC 12 (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Front-End com Inteligência Artificial (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack (132 h)</strong> - DIO</li>
        <li><strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>White Belt Lean Six Sigma</strong> - Frons</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Profissional Avançado (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 2. FRONTEND CV - ENGLISH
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
        Front-End &amp; Mobile Software Engineer specializing in <strong>TypeScript</strong>, <strong>React 19</strong>, and <strong>Angular 22 (Signals, Zoneless)</strong>, with proven delivery of production web apps (100/100 Google Lighthouse), Three.js/WebGL interfaces, Offline-First mobile apps, and WCAG 2.1 AA/AAA accessibility. Postgraduate in Software Engineering with 910h+ of technical residency and SENAI/FAETEC teaching background.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Needed fast client-side biomechanical assessment without backend latency; decoupled clinical calculations (WHO BMI, Deurenberg, Mifflin-St Jeor) using <strong>Clean Architecture (TypeScript/Vite)</strong>, UTM WhatsApp funnel, GA4/GTM/Meta Pixel telemetry, and Docker + Nginx hosting.</li>
          <li><strong>Impact:</strong> Shipped a <strong>32 kB</strong> bundle scoring <strong>100/100 across all 4 Google Lighthouse categories</strong>, accessible under <strong>WCAG 2.1 AA + VLibras</strong> and backed by <strong>217 automated tests</strong> (170 Vitest, 47 Playwright across 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Delivery:</strong> Taught programming logic (<strong>JavaScript</strong>), relational modeling with PostgreSQL/DBeaver, Java OOP, and <strong>Spring Boot REST APIs</strong> to a 10-student technical cohort through their capstone integration project.</li>
          <li><strong>Impact:</strong> Authored all official courseware, lab exercises, and technical code reviews tailored to production standards.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Front-End &amp; Full-Stack Developer - ZEISS Enterprise MVP</div>
        <div class="entry-meta">Serratec (ICT/Software Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Manual optical prescription intake slowed ZEISS sales workflows; within an 11-developer agile squad under contract for <strong>Carl Zeiss Vision</strong>, engineered the <strong>React 19 + TypeScript</strong> UI with Human-in-the-Loop review fed by an n8n OCR/RAG pipeline and ApexCharts dashboards.</li>
          <li><strong>Impact:</strong> Delivered a contracted corporate MVP featuring 3-tier RBAC JWT routing, order state machine, and Scrum/Git Flow code reviews.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">SELECTED PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Cabin Explorer &amp; Airline Reservation UI - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Static seat maps failed to convey multi-deck cabins; engineered a bilingual (EN/PT-BR) SPA with procedural <strong>Three.js/R3F 3D cabins (A380-800 &amp; B777-300ER)</strong>, a keyboard-accessible WCAG 2.1 AA 2D seat map, and live <strong>SSE</strong> seat synchronization.</li>
          <li><strong>Impact:</strong> Maintained a <strong>98.7 kB gzip</strong> main bundle via lazy 3D chunking, predictable state in TanStack Query/Zustand, and <strong>74 Vitest tests</strong> plus 5-viewport Playwright E2E coverage.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Offline-First Agritech App - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | TypeScript | Offline-First | Keycloak OIDC | Jest | Spring Boot</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Zero-connectivity fields risked data loss; designed an <strong>AsyncStorage FIFO transactional queue</strong> with deterministic sync, canvas chemical sign-off hashed via <strong>SHA-256</strong>, and biometric Keycloak OIDC auth.</li>
          <li><strong>Impact:</strong> Reliable field operations offline and <strong>138 automated Jest tests across 26 suites</strong> (part of 593 end-to-end platform tests).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Interactive Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">github.com/DevYuriVieira/portfolio</a></div>
        <div class="entry-meta">Angular 22 (Zoneless) | Signals | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Combine interactive WebGL and 21 assistive tools without hurting Core Web Vitals; built on <strong>zoneless Angular 22 Signals</strong>, <code>@defer</code> hydration, on-demand locale chunk splitting (-45% catalog payload), and static per-route Open Graph pre-rendering.</li>
          <li><strong>Impact:</strong> <strong>90 kB initial transfer</strong>, 100/100 Lighthouse score, browser-native <code>PerformanceObserver</code> RUM telemetry, and <strong>254 automated tests</strong> (200 Vitest, 37 Playwright/Axe, 17 Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a> | <a href="https://github.com/DevYuriVieira/playstation-evolution-timeline">GitHub</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision -> Impact:</strong> Replaced blocking scroll listeners with the <strong>Intersection Observer API</strong> and strictly scoped CSS Modules + Framer Motion, delivering 60 FPS timeline transitions on Vercel.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages &amp; Core:</span> TypeScript | JavaScript (ES6+) | HTML5 | CSS3 / SCSS | SQL</div>
        <div class="sk-row"><span class="sk-label">Frontend &amp; Mobile:</span> React 19 | Angular 22 (Signals, Zoneless, OnPush, PWA) | React Native (Expo) | Three.js / R3F | TanStack Query | Zustand | Vite</div>
        <div class="sk-row"><span class="sk-label">Testing &amp; Accessibility:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Google Lighthouse | Core Web Vitals (RUM)</div>
        <div class="sk-row"><span class="sk-label">APIs, DevOps &amp; Architecture:</span> RESTful APIs | SSE | SignalR | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Docker | Nginx | GitHub Actions | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION &amp; CERTIFICATIONS</h2>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estácio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">B.S. in Industrial / Production Engineering - <span class="edu-meta">Estácio University | 2017 - 2022</span></div>
      </div>
      <div class="edu-item" style="margin-bottom: 4px;">
        <div class="edu-title">ICT Residency 12 (120 h) - <span class="edu-meta">State University of Ceará (UECE) | Oct 2025 - Dec 2025</span></div>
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

// 3. BACKEND CV - PORTUGUESE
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
    <div class="header__subtitle">Engenheiro de Software Back-End | Java 17/21 (Spring Boot) | C# 14 (.NET 10) | AWS &amp; PostgreSQL</div>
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
        Engenheiro de Software Back-End com foco em <strong>Java 17/21 (Spring Boot)</strong> e <strong>C# 14 / .NET 10 (ASP.NET Core)</strong>, atuando em sistemas distribuídos, arquiteturas Clean/Hexagonal, mensageria resiliente (SQS, RabbitMQ, Redis Lua), PostgreSQL avançado e nuvem <strong>AWS com Terraform</strong>. Pós-graduado em Engenharia de Software com 910h+ de residência técnica e vivência como instrutor no SENAI/FAETEC.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Entrega:</strong> Lecionei lógica (JavaScript), modelagem relacional com <strong>PostgreSQL/DBeaver</strong>, POO em Java e desenvolvimento de <strong>APIs RESTful com Spring Boot</strong> para turma técnica de 10 alunos até a entrega do projeto integrador.</li>
          <li><strong>Impacto:</strong> Produzi todo o material didático oficial (apostilas, exercícios práticos e code reviews individuais) com foco em boas práticas e arquitetura limpa.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Back-End &amp; Full-Stack - MVP Corporativo ZEISS</div>
        <div class="entry-meta">Serratec (Residência TIC/Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Processamento manual de receitas oftálmicas travava a operação da <strong>ZEISS</strong>; em squad ágil de 11 devs sob contrato, desenvolvi API REST em <strong>Java 17, Spring Boot 4.1 e PostgreSQL 18</strong> usando <strong>Spring WebFlux <code>WebClient</code></strong> para streaming assíncrono ao pipeline OCR/RAG (n8n).</li>
          <li><strong>Impacto:</strong> MVP entregue em produção com autenticação stateless JWT e RBAC em 3 níveis, auditoria de sessões por IP, máquina de estados comercial e contratos OpenAPI/Swagger.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão -> Impacto:</strong> Desenvolvi o domínio de cálculo clínico sob <strong>Clean Architecture (TypeScript)</strong> desacoplada da UI, com deploy em contêiner <strong>Docker multi-stage + Nginx</strong>, esteira CI/CD, <strong>217 testes automatizados</strong> e nota 100/100 no Google Lighthouse.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS SELECIONADOS</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Motor Cloud-Native de Conciliação Financeira - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | PostgreSQL 16 | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Uploads financeiros pesados sobrecarregavam a API e geravam conciliações duplicadas; implementei padrão <strong>Claim-Check</strong> (S3 Presigned PUT -&gt; <code>s3:ObjectCreated:*</code> -&gt; SQS/DLQ), parser CSV streaming O(1) com hash <strong>SHA-256</strong> idempotente e arquitetura Clean/Hexagonal com 10 regras ArchUnit.</li>
          <li><strong>Impacto:</strong> Provisionamento completo em <strong>5 módulos Terraform AWS</strong> com GitHub OIDC keyless, relatórios assinados OpenPDF/CSV, <strong>92,8% JaCoCo</strong> e <strong>47 testes</strong> em LocalStack 4.0 + PG16 Testcontainers.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Motor de Reservas Aéreas &amp; Saga de Pagamentos - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot 4.1 | Hexagonal (ArchUnit) | Redis 7 Lua | PostgreSQL 16 | PITest | JaCoCo</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Evitar double-booking e transações JDBC presas durante chamadas externas; estruturei 13 módulos Hexagonais (14 regras ArchUnit) com locks ordenados em <strong>Redis 7 Lua + <code>FOR UPDATE</code></strong> e <strong>Saga em 3 fases</strong> isolando I/O externo + Outbox CloudEvents v1.0.</li>
          <li><strong>Impacto:</strong> Criptografia PII AES-256-GCM, embarque HMAC-SHA256, <strong>95,5% JaCoCo</strong> e <strong>92% de mutação no PITest</strong> (258+ testes).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Logística Distribuída &amp; Outbox - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | xUnit | k6</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Eliminar inconsistências dual-write entre PostgreSQL e mensageria; construí 28 endpoints DDD com <strong>Transactional Outbox</strong> em RabbitMQ (Publisher Confirms, retry TTL, DLQ), consumidor idempotente, concorrência <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code> e Keycloak OIDC RS256.</li>
          <li><strong>Impacto:</strong> Cobertura de <strong>300 testes xUnit</strong> (166 unitários + 134 integração) e <strong>278 req/s sustentados</strong> em escritas ACID no k6 com tracing Jaeger W3C.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Motor Edge ANPR/LPR Offline-First - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Portarias veiculares exigem latência sub-milissegundo mesmo offline; implementei <strong>ONNX Runtime</strong> embarcado com hot-path zero-allocation (<code>Span&lt;Detection&gt;</code>, <code>ReadOnlySpan&lt;char&gt;</code>), cache L1 lock-free via <code>FrozenDictionary</code> e <strong>SQLite WAL + Outbox</strong>.</li>
          <li><strong>Impacto:</strong> Normalização a <strong>22,05 ns | 0 B</strong> no BenchmarkDotNet, P95 end-to-end de <strong>1,135 ms</strong> e <strong>180 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Coordenação Distribuída &amp; Multi-Tenancy - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 FORCE RLS | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão -> Impacto:</strong> Resolvi corrida de alocação de vagas com grafo A* (120 vagas/3 pisos), <strong>leases atômicos Redis 7.4 Lua com fencing tokens</strong>, MQTT e <strong>PG17 FORCE RLS</strong>, atingindo <strong>6.847 req/s (P95 5,33 ms)</strong> e 106 testes com Testcontainers.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; Frameworks:</span> Java (17/21, Spring Boot, WebFlux, Security) | C# 14 (.NET 10, ASP.NET Core, EF Core) | SQL | Python (Django) | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Mensageria &amp; Dados:</span> AWS SQS/DLQ | RabbitMQ | Redis 7 Lua | MQTT | Outbox | PostgreSQL (RLS, Particionamento, SKIP LOCKED) | SQLite WAL | MySQL</div>
        <div class="sk-row"><span class="sk-label">Cloud, Testes &amp; Observabilidade:</span> AWS (S3, SQS, ECS, RDS, OIDC) | Terraform | Docker | JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO &amp; CERTIFICAÇÕES</h2>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação em Engenharia de Software - <span class="edu-meta">Universidade Estácio | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio | 2017 - 2022</span></div>
      </div>
      <div class="edu-item" style="margin-bottom: 4px;">
        <div class="edu-title">Residência em TIC 12 (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Cloud Aplicada (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>Python / Django (168 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>SQL Avançado</strong> - Matera</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Profissional Avançado (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 4. BACKEND CV - ENGLISH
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
    <div class="header__subtitle">Back-End Software Engineer | Java 17/21 (Spring Boot) | C# 14 (.NET 10) | AWS &amp; PostgreSQL</div>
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
        Back-End Software Engineer specializing in <strong>Java 17/21 (Spring Boot)</strong> and <strong>C# 14 / .NET 10 (ASP.NET Core)</strong>, experienced in distributed systems, Clean/Hexagonal Architecture, resilient messaging (SQS, RabbitMQ, Redis Lua), advanced PostgreSQL, and <strong>AWS cloud infrastructure via Terraform</strong>. Postgraduate in Software Engineering with 910h+ of technical residency and SENAI/FAETEC teaching experience.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Delivery:</strong> Taught programming logic (JavaScript), relational database design with <strong>PostgreSQL/DBeaver</strong>, Java OOP, and <strong>Spring Boot REST APIs</strong> to a 10-student technical cohort through capstone completion.</li>
          <li><strong>Impact:</strong> Authored custom technical courseware, hands-on labs, and individual code reviews aligned with clean layered architecture.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End &amp; Full-Stack Developer - ZEISS Enterprise MVP</div>
        <div class="entry-meta">Serratec (ICT/Software Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Manual optical prescription handling created sales bottlenecks at <strong>Carl Zeiss Vision</strong>; inside an 11-developer agile squad under corporate contract, built a <strong>Java 17, Spring Boot 4.1, and PostgreSQL 18</strong> REST API streaming via <strong>Spring WebFlux <code>WebClient</code></strong> to an OCR/RAG (n8n) pipeline.</li>
          <li><strong>Impact:</strong> Delivered a contracted corporate MVP featuring 3-tier stateless JWT RBAC, IP session auditing, commercial state machine, and OpenAPI/Swagger specs.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision -> Impact:</strong> Engineered a DOM-free <strong>Clean Architecture (TypeScript)</strong> domain engine packaged in multi-stage <strong>Docker + Nginx</strong> with CI/CD, <strong>217 automated tests</strong>, and a 100/100 Google Lighthouse score.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">SELECTED PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native Financial Reconciliation Engine - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | PostgreSQL 16 | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Heavy CSV financial batches overloaded API servers and risked duplicate processing; designed a <strong>Claim-Check</strong> pipeline (S3 Presigned PUT -&gt; <code>s3:ObjectCreated:*</code> -&gt; SQS/DLQ), O(1) streaming parser with <strong>SHA-256 idempotency</strong>, and Clean/Hexagonal modules guarded by 10 ArchUnit rules.</li>
          <li><strong>Impact:</strong> Automated provisioning via <strong>5 AWS Terraform modules</strong> with keyless GitHub OIDC, signed OpenPDF/CSV reports, <strong>92.8% JaCoCo coverage</strong>, and <strong>47 tests</strong> across LocalStack 4.0 + PG16 Testcontainers.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Distributed Airline Reservation &amp; Payment Saga - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot 4.1 | Hexagonal (ArchUnit) | Redis 7 Lua | PostgreSQL 16 | PITest | JaCoCo</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Prevent seat double-booking and held JDBC locks during payment I/O; built 13 Hexagonal modules (14 ArchUnit rules) with ordered <strong>Redis 7 Lua + PostgreSQL <code>FOR UPDATE</code></strong> locks and a <strong>3-phase Payment Saga</strong> + CloudEvents v1.0 Outbox.</li>
          <li><strong>Impact:</strong> AES-256-GCM PII encryption, HMAC-SHA256 boarding passes, <strong>95.5% JaCoCo</strong>, and <strong>92% PITest mutation score</strong> across 258+ tests.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed Logistics &amp; Outbox Engine - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | xUnit | k6</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Eliminate dual-write drift between PostgreSQL and message brokers; implemented 28 DDD endpoints using <strong>Transactional Outbox</strong> on RabbitMQ (Publisher Confirms, TTL retries, DLQ), idempotent consumers, <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code>, and Keycloak OIDC RS256.</li>
          <li><strong>Impact:</strong> Verified by <strong>300 xUnit tests</strong> (166 unit, 134 integration) and <strong>278 sustained ACID req/s</strong> under k6 load with W3C Jaeger tracing.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Offline-First Edge ANPR/LPR Engine - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Vehicle gates demand sub-millisecond inference during WAN outages; embedded <strong>ONNX Runtime</strong> with zero-allocation hot paths (<code>Span&lt;Detection&gt;</code>, <code>ReadOnlySpan&lt;char&gt;</code>), lock-free <code>FrozenDictionary</code> policy cache, and <strong>SQLite WAL + Outbox</strong>.</li>
          <li><strong>Impact:</strong> <strong>22.05 ns | 0 B</strong> normalization in BenchmarkDotNet, <strong>1.135 ms P95</strong> end-to-end latency, and <strong>180 automated tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Distributed Lease &amp; Multi-Tenant Routing - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | Redis 7.4 Lua | PostgreSQL 17 FORCE RLS | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision -> Impact:</strong> Solved concurrent bay contention via a 3-floor A* spatial graph, atomic <strong>Redis 7.4 Lua fencing-token leases</strong>, MQTT debounce, and <strong>PG17 FORCE RLS</strong>, achieving <strong>6,847 req/s (5.33 ms P95)</strong> and 106 Testcontainers tests.</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages &amp; Frameworks:</span> Java (17/21, Spring Boot, WebFlux, Security) | C# 14 (.NET 10, ASP.NET Core, EF Core) | SQL | Python (Django) | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Messaging &amp; Persistence:</span> AWS SQS/DLQ | RabbitMQ | Redis 7 Lua | MQTT | Outbox | PostgreSQL (RLS, Partitioning, SKIP LOCKED) | SQLite WAL | MySQL</div>
        <div class="sk-row"><span class="sk-label">Cloud, Testing &amp; Observability:</span> AWS (S3, SQS, ECS, RDS, OIDC) | Terraform | Docker | JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION &amp; CERTIFICATIONS</h2>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estácio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">B.S. in Industrial / Production Engineering - <span class="edu-meta">Estácio University | 2017 - 2022</span></div>
      </div>
      <div class="edu-item" style="margin-bottom: 4px;">
        <div class="edu-title">ICT Residency 12 (120 h) - <span class="edu-meta">State University of Ceará (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Applied Cloud (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>Python / Django (168 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>Advanced SQL</strong> - Matera</li>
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

// 5. FULL-STACK CV - PORTUGUESE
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
    <div class="header__subtitle">Engenheiro de Software Full-Stack | Java 21 (Spring Boot) | C# 14 (.NET 10) | TypeScript (React 19 &amp; Angular 22)</div>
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
        Engenheiro de Software Full-Stack especializado em <strong>Java 17/21 (Spring Boot)</strong>, <strong>C# 14 / .NET 10</strong> e <strong>TypeScript (React 19, Angular 22 e React Native)</strong>, com foco em sistemas distribuídos, arquitetura limpa, AWS com Terraform e interfaces acessíveis de alta performance. Pós-graduado em Engenharia de Software com 910h+ de residência técnica e experiência como instrutor no SENAI/FAETEC.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Engenheiro de Software Full-Stack (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Plataforma Comercial em Produção) | 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Cliente precisava de plataforma rápida de avaliação biomecânica com captação de leads; isolei cálculos clínicos (OMS/Deurenberg/Mifflin) em <strong>Clean Architecture (TypeScript/Vite)</strong> integrada a WhatsApp/UTM, GA4/GTM/Meta Pixel e Docker + Nginx.</li>
          <li><strong>Impacto:</strong> Bundle de <strong>32 kB</strong>, nota <strong>100/100 no Google Lighthouse</strong>, conformidade <strong>WCAG 2.1 AA + VLibras</strong> e <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Ago 2026 - Out 2026 (Contrato) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li><strong>Entrega:</strong> Ministrei lógica (JavaScript), bancos relacionais (PostgreSQL/DBeaver), POO em Java e <strong>APIs RESTful com Spring Boot</strong> para turma de 10 alunos até a entrega de projeto integrador.</li>
          <li><strong>Impacto:</strong> Autoria completa do material didático oficial (apostilas, labs práticos e code reviews individuais).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Full-Stack - MVP Corporativo ZEISS</div>
        <div class="entry-meta">Serratec (Residência TIC/Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Automatizar leitura e recomendação de lentes sobre receitas oftálmicas para a <strong>ZEISS</strong>; em squad ágil de 11 devs, construí SPA <strong>React 19 + TypeScript (ApexCharts)</strong> e API <strong>Java/Spring Boot 4.1 + PostgreSQL 18</strong> conectada a OCR/RAG (n8n) via WebFlux.</li>
          <li><strong>Impacto:</strong> MVP corporativo entregue sob contrato com revisão clínica Human-in-the-Loop, RBAC JWT em 3 níveis e auditoria por IP.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS SELECIONADOS</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Plataforma 3D &amp; Reservas Aéreas - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript Strict | Three.js / R3F | Java 21 | Spring Boot 4.1 | Redis 7 Lua | PostgreSQL 16 | PITest</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Unir visualização 3D interativa com reservas livres de double-booking; criei SPA bilíngue em <strong>React 19 + Three.js</strong> (98,7 kB gzip + SSE + mapa 2D WCAG) ligada a backend de 13 módulos Hexagonais (14 regras ArchUnit) com <strong>Redis 7 Lua + PG16 <code>FOR UPDATE</code></strong> e Saga de Pagamento em 3 fases.</li>
          <li><strong>Impacto:</strong> Criptografia PII AES-256-GCM, <strong>95,5% JaCoCo</strong> e <strong>92% de mutação no PITest</strong> em 258+ testes automatizados.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Mobile Offline-First &amp; Backend Agro - <a href="https://github.com/DevYuriVieira/farmflow-mobile">Mobile</a> | <a href="https://github.com/DevYuriVieira/farmflow-backend">Backend</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | Java 21 (Virtual Threads) | Spring Boot 4 | PostgreSQL 17 RLS | RabbitMQ | Keycloak</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão:</strong> Garantir operação agrícola sem internet com rastreabilidade legal MAPA; desenvolvi app mobile offline-first (fila FIFO + assinatura canvas <strong>SHA-256</strong>) conectado a backend Java 21 com Outbox RabbitMQ e <strong>PG17 particionado + RLS fail-closed</strong>.</li>
          <li><strong>Impacto:</strong> Sustenta <strong>~845 req/s in-memory / ~293 req/s ACID</strong> no k6 (zero 5xx) com <strong>593 testes</strong> (455 backend + 138 mobile).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Conciliação Financeira AWS - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | GitHub OIDC | PostgreSQL 16 | Testcontainers</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão -> Impacto:</strong> Evitei gargalos e duplicidade em conciliações com padrão <strong>Claim-Check</strong> (S3 Presigned PUT -&gt; SQS/DLQ), streaming CSV O(1) + SHA-256 e <strong>5 módulos Terraform AWS</strong> + OIDC keyless (<strong>92,8% JaCoCo</strong>, 47 testes em LocalStack + PG16).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Motor Distribuído em .NET 10 - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão -> Impacto:</strong> Eliminei dual-write em frotas (5 contextos DDD) via <strong>RabbitMQ Outbox</strong>, concorrência <code>xmin</code> + <code>SKIP LOCKED</code> e Keycloak OIDC RS256, atingindo <strong>300 testes xUnit</strong> e <strong>278 req/s ACID</strong> no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Portfólio de Engenharia Angular 22 - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">GitHub</a></div>
        <div class="entry-meta">Angular 22 (Zoneless) | Signals | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Problema -> Decisão -> Impacto:</strong> SPA zoneless com lazy chunks i18n, WebGL sem alocação por frame, OG estático por rota e telemetria RUM nativa atingindo <strong>100/100 Lighthouse</strong> e <strong>254 testes</strong> (200 Vitest, 37 Playwright/Axe, 17 Cypress).</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Backend &amp; Dados:</span> Java (17/21, Spring Boot, Security, WebFlux) | C# 14 (.NET 10, ASP.NET Core, EF Core) | Python (Django) | PostgreSQL (RLS, SKIP LOCKED) | Redis Lua | RabbitMQ | SQS</div>
        <div class="sk-row"><span class="sk-label">Frontend &amp; Mobile:</span> TypeScript | React 19 | Angular 22 (Signals, Zoneless, OnPush, PWA) | React Native (Expo) | Three.js / R3F | SCSS | WCAG 2.1 AA/AAA | VLibras</div>
        <div class="sk-row"><span class="sk-label">Cloud, QA &amp; Arquitetura:</span> AWS (S3, SQS, ECS, OIDC) | Terraform (IaC) | Docker | GitHub Actions | JUnit 5 | xUnit | Testcontainers | PITest | Vitest | Playwright | Clean &amp; Hexagonal Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">FORMAÇÃO &amp; CERTIFICAÇÕES</h2>
      <div class="edu-item">
        <div class="edu-title">Pós-Graduação em Engenharia de Software - <span class="edu-meta">Universidade Estácio | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio | 2017 - 2022</span></div>
      </div>
      <div class="edu-item" style="margin-bottom: 4px;">
        <div class="edu-title">Residência em TIC 12 (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Cloud Aplicada (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Fundamentos em Teste de Software (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>Python / Django (168 h)</strong> &amp; <strong>Front-End com IA (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Bootcamp Philips Full-Stack (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>SQL Avançado</strong> - Matera</li>
      </ul>
    </section>

    <section class="section" style="margin-bottom: 0;">
      <h2 class="section-title">IDIOMAS</h2>
      <div class="languages">
        <strong>Português:</strong> Nativo &nbsp;|&nbsp; <strong>Inglês:</strong> Profissional Avançado (B2+) &nbsp;|&nbsp; <strong>Espanhol:</strong> Intermediário Avançado (B2+)
      </div>
    </section>
  </div>
</body>
</html>`;

// 6. FULL-STACK CV - ENGLISH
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
    <div class="header__subtitle">Full-Stack Software Engineer | Java 21 (Spring Boot) | C# 14 (.NET 10) | TypeScript (React 19 &amp; Angular 22)</div>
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
        Full-Stack Software Engineer specializing in <strong>Java 17/21 (Spring Boot)</strong>, <strong>C# 14 / .NET 10</strong>, and <strong>TypeScript (React 19, Angular 22, React Native)</strong>, building distributed backends, AWS Terraform infrastructure, and accessible 100/100 Lighthouse web apps. Postgraduate in Software Engineering with 910h+ of technical residency and SENAI/FAETEC teaching experience.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Engineer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness</a></div>
        <div class="entry-meta">Work-Fitness (Live Commercial Platform) | 2026 - Present | Remote</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Needed fast client-side biomechanical assessment and conversion tracking; decoupled clinical logic (WHO/Deurenberg/Mifflin) in <strong>Clean Architecture (TypeScript/Vite)</strong> with UTM WhatsApp lead capture, GA4/GTM/Meta Pixel telemetry, and Docker + Nginx hosting.</li>
          <li><strong>Impact:</strong> Delivered a <strong>32 kB</strong> bundle scoring <strong>100/100 on Google Lighthouse</strong>, WCAG 2.1 AA + VLibras accessibility, and <strong>217 automated tests</strong> (170 Vitest, 47 Playwright).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming Instructor (Java) - SENAI / FAETEC</div>
        <div class="entry-meta">SENAI / FAETEC | Aug 2026 - Oct 2026 (Contract) | Nova Friburgo, Brazil</div>
        <ul class="bullets">
          <li><strong>Delivery:</strong> Taught programming logic (JavaScript), relational databases (PostgreSQL/DBeaver), Java OOP, and <strong>Spring Boot REST APIs</strong> to a 10-student technical cohort through capstone completion.</li>
          <li><strong>Impact:</strong> Authored custom technical courseware, hands-on labs, and individual code reviews.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Developer - ZEISS Enterprise MVP</div>
        <div class="entry-meta">Serratec (ICT/Software Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Streamlined optical prescription reading and lens recommendations for <strong>Carl Zeiss Vision</strong>; within an 11-developer agile squad, built the <strong>React 19 + TypeScript (ApexCharts)</strong> client and <strong>Java/Spring Boot 4.1 + PostgreSQL 18</strong> API streaming via WebFlux to OCR/RAG (n8n).</li>
          <li><strong>Impact:</strong> Delivered a contracted corporate MVP featuring Human-in-the-Loop clinical review, 3-tier JWT RBAC, and IP session auditing.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">SELECTED PROJECTS</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Full-Stack 3D Aviation &amp; Reservation Platform - <a href="https://devyurivieira.vercel.app/projects/skybook">devyurivieira.vercel.app/projects/skybook</a></div>
        <div class="entry-meta">React 19 | TypeScript Strict | Three.js / R3F | Java 21 | Spring Boot 4.1 | Redis 7 Lua | PostgreSQL 16 | PITest</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Pair immersive 3D cabins with zero double-booking guarantees; built a bilingual <strong>React 19 + Three.js</strong> SPA (98.7 kB gzip + SSE + WCAG 2D fallback) backed by 13 Hexagonal Java 21 modules (14 ArchUnit rules), <strong>Redis 7 Lua + PG16 <code>FOR UPDATE</code></strong>, and a 3-phase Payment Saga.</li>
          <li><strong>Impact:</strong> AES-256-GCM PII encryption, <strong>95.5% JaCoCo coverage</strong>, and <strong>92% PITest mutation score</strong> across 258+ automated tests.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Offline-First Agritech Platform - <a href="https://github.com/DevYuriVieira/farmflow-mobile">Mobile</a> | <a href="https://github.com/DevYuriVieira/farmflow-backend">Backend</a></div>
        <div class="entry-meta">React Native | Expo SDK 54 | Java 21 (Virtual Threads) | Spring Boot 4 | PostgreSQL 17 RLS | RabbitMQ | Keycloak</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision:</strong> Enable offline field logging with cryptographic regulatory compliance; built a React Native FIFO queue app with <strong>SHA-256 canvas signatures</strong> synced to a Java 21 backend with RabbitMQ Outbox and <strong>partitioned PG17 + fail-closed RLS</strong>.</li>
          <li><strong>Impact:</strong> Sustained <strong>~845 in-memory / ~293 ACID req/s</strong> in k6 (zero 5xx) with <strong>593 tests</strong> (455 backend, 138 mobile).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native AWS Reconciliation Engine - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot 4.2 | AWS S3 &amp; SQS/DLQ | Terraform (IaC) | GitHub OIDC | PostgreSQL 16 | Testcontainers</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision -> Impact:</strong> Prevented API timeouts and duplicate financial imports using <strong>Claim-Check</strong> (S3 Presigned PUT -&gt; SQS/DLQ), O(1) CSV streaming + SHA-256 idempotency, and <strong>5 AWS Terraform modules</strong> + keyless OIDC (<strong>92.8% JaCoCo</strong>, 47 LocalStack + PG16 tests).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed .NET 10 Logistics Engine - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# 14 | .NET 10 | ASP.NET Core | PostgreSQL 18 | EF Core | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision -> Impact:</strong> Eliminated dual-write drift across 5 DDD contexts via <strong>RabbitMQ Outbox</strong>, <code>xmin</code> + <code>SKIP LOCKED</code> concurrency, and Keycloak OIDC RS256, verified by <strong>300 xUnit tests</strong> and <strong>278 ACID req/s</strong> in k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Interactive Angular 22 Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">GitHub</a></div>
        <div class="entry-meta">Angular 22 (Zoneless) | Signals | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li><strong>Problem -> Decision -> Impact:</strong> Zoneless SPA with on-demand locale chunks, zero-alloc WebGL raycasting, static route Open Graph pre-rendering, and native RUM achieving <strong>100/100 Lighthouse</strong> and <strong>254 automated tests</strong> (200 Vitest, 37 Playwright/Axe, 17 Cypress).</li>
        </ul>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Backend &amp; Data:</span> Java (17/21, Spring Boot, Security, WebFlux) | C# 14 (.NET 10, ASP.NET Core, EF Core) | Python (Django) | PostgreSQL (RLS, SKIP LOCKED) | Redis Lua | RabbitMQ | SQS</div>
        <div class="sk-row"><span class="sk-label">Frontend &amp; Mobile:</span> TypeScript | React 19 | Angular 22 (Signals, Zoneless, OnPush, PWA) | React Native (Expo) | Three.js / R3F | SCSS | WCAG 2.1 AA/AAA | VLibras</div>
        <div class="sk-row"><span class="sk-label">Cloud, QA &amp; Architecture:</span> AWS (S3, SQS, ECS, OIDC) | Terraform (IaC) | Docker | GitHub Actions | JUnit 5 | xUnit | Testcontainers | PITest | Vitest | Playwright | Clean &amp; Hexagonal Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EDUCATION &amp; CERTIFICATIONS</h2>
      <div class="edu-item">
        <div class="edu-title">Postgraduate Degree in Software Engineering - <span class="edu-meta">Estácio University | 2024 - 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">B.S. in Industrial / Production Engineering - <span class="edu-meta">Estácio University | 2017 - 2022</span></div>
      </div>
      <div class="edu-item" style="margin-bottom: 4px;">
        <div class="edu-title">ICT Residency 12 (120 h) - <span class="edu-meta">State University of Ceará (UECE) | Oct 2025 - Dec 2025</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Applied Cloud (30 h)</strong> - Venturus &nbsp;|&nbsp; <strong>Software Testing Fundamentals (24 h)</strong> - Instituto Eldorado</li>
        <li><strong>Python / Django (168 h)</strong> &amp; <strong>Front-End with AI (80 h)</strong> - Senac &nbsp;|&nbsp; <strong>Philips Full-Stack Bootcamp (132 h)</strong> - DIO &nbsp;|&nbsp; <strong>Advanced SQL</strong> - Matera</li>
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
