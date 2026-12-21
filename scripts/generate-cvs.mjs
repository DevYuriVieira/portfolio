import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(path.resolve(process.cwd(), 'package.json'));
const { chromium } = require('@playwright/test');

const ASSETS_DIR = path.resolve(process.cwd(), 'src/assets');
const FONTS_DIR = path.join(ASSETS_DIR, 'fonts');

function loadFontDataUri(filename) {
  const buf = fs.readFileSync(path.join(FONTS_DIR, filename));
  return `data:font/woff2;base64,${buf.toString('base64')}`;
}

const GEIST_FONT_FACES = `
  @font-face {
    font-family: 'Geist';
    src: url('${loadFontDataUri('Geist-Regular.woff2')}') format('woff2');
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: 'Geist';
    src: url('${loadFontDataUri('Geist-Medium.woff2')}') format('woff2');
    font-weight: 500;
    font-style: normal;
  }
  @font-face {
    font-family: 'Geist';
    src: url('${loadFontDataUri('Geist-SemiBold.woff2')}') format('woff2');
    font-weight: 600;
    font-style: normal;
  }
  @font-face {
    font-family: 'Geist';
    src: url('${loadFontDataUri('Geist-Bold.woff2')}') format('woff2');
    font-weight: 700;
    font-style: normal;
  }
  @font-face {
    font-family: 'Geist Mono';
    src: url('${loadFontDataUri('GeistMono-Regular.woff2')}') format('woff2');
    font-weight: 400;
    font-style: normal;
  }
`;

const EDITORIAL_TWO_PAGE_STYLES = `
  ${GEIST_FONT_FACES}
  @page {
    size: A4;
    margin: 26px 0 34px 0;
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
    font-family: 'Geist', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
    color: #1e293b;
    background: #ffffff;
    font-size: 9.25pt;
    line-height: 1.4;
    font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
    font-variant-numeric: tabular-nums;
  }
  a {
    color: inherit;
    text-decoration: none;
  }
  strong {
    font-weight: 600;
    color: #09090b;
  }
  code {
    font-family: 'Geist Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 8.3pt;
    color: #0f172a;
    background: #f1f5f9;
    padding: 0.5px 3.5px;
    border-radius: 3px;
  }
  .header {
    background-color: #ffffff;
    color: #09090b;
    padding: 20px 38px 13px 38px;
    border-top: 4px solid #005ce6;
    border-bottom: 1px solid #e2e8f0;
    margin-bottom: 14px;
  }
  .header__name {
    font-size: 21.5pt;
    font-weight: 700;
    color: #09090b;
    margin-bottom: 3px;
    letter-spacing: -0.035em;
    line-height: 1.08;
  }
  .header__subtitle {
    font-size: 9.7pt;
    color: #005ce6;
    font-weight: 600;
    letter-spacing: -0.01em;
    margin-bottom: 7px;
  }
  .header__contact {
    font-size: 8.3pt;
    color: #475569;
    margin-bottom: 3px;
    font-weight: 400;
  }
  .header__links {
    font-size: 8.3pt;
    font-weight: 500;
    color: #005ce6;
  }
  .header__sep {
    margin: 0 5.5px;
    color: #cbd5e1;
  }
  .container {
    padding: 0 38px;
  }
  .section {
    margin-bottom: 13.5px;
  }
  .section-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 8.35pt;
    font-weight: 700;
    text-transform: uppercase;
    color: #005ce6;
    border-left: 3px solid #005ce6;
    padding-left: 8px;
    margin-bottom: 8.5px;
    letter-spacing: 0.1em;
    line-height: 1.2;
    break-after: avoid;
    page-break-after: avoid;
  }
  .section-title::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #e2e8f0;
  }
  .page-break {
    break-before: page;
    page-break-before: always;
  }
  .summary {
    font-size: 8.95pt;
    color: #334155;
    line-height: 1.46;
  }
  .skills-list {
    display: block;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .sk-row {
    display: grid;
    grid-template-columns: 156px 1fr;
    column-gap: 12px;
    align-items: baseline;
    padding: 3.2px 0;
    border-bottom: 0.5px solid #f1f5f9;
    font-size: 8.6pt;
    line-height: 1.4;
    color: #334155;
  }
  .sk-row:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
  .sk-label {
    font-size: 8.2pt;
    font-weight: 600;
    color: #09090b;
    letter-spacing: -0.01em;
  }
  .sk-items {
    color: #334155;
  }
  .entry {
    margin-bottom: 11px;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .entry:last-child {
    margin-bottom: 0;
  }
  .entry-title {
    font-size: 9.95pt;
    font-weight: 700;
    color: #09090b;
    letter-spacing: -0.015em;
    line-height: 1.25;
    break-after: avoid;
    page-break-after: avoid;
  }
  .entry-title__sub {
    font-size: 9pt;
    font-weight: 400;
    color: #475569;
    letter-spacing: 0;
  }
  .entry-title a {
    font-size: 8.4pt;
    color: #005ce6;
    font-weight: 500;
    white-space: nowrap;
  }
  .entry-links {
    font-size: 8pt;
    font-weight: 500;
    color: #005ce6;
    margin-top: 2px;
    margin-bottom: 1.5px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .entry-links a {
    color: #005ce6;
    white-space: nowrap;
  }
  .entry-links__sep {
    color: #cbd5e1;
    margin: 0 5px;
    font-weight: 400;
  }
  .entry-meta {
    font-size: 7.95pt;
    font-weight: 500;
    color: #64748b;
    font-style: normal;
    margin-top: 1.5px;
    margin-bottom: 4.5px;
    break-after: avoid;
    page-break-after: avoid;
  }
  .entry-meta--split {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 14px;
    font-size: 8.25pt;
    color: #64748b;
    margin-top: 2px;
    margin-bottom: 5px;
  }
  .entry-meta__org {
    font-weight: 500;
    color: #64748b;
  }
  .entry-meta__when {
    font-size: 8.1pt;
    font-weight: 600;
    color: #334155;
    text-align: right;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .bullets {
    list-style-type: disc;
    padding-left: 16px;
    margin: 0;
  }
  .bullets li {
    margin-bottom: 2.8px;
    font-size: 8.7pt;
    line-height: 1.42;
    color: #334155;
  }
  .bullets li::marker {
    color: #005ce6;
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
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 12px;
    font-size: 8.95pt;
    color: #09090b;
  }
  .edu-title__left {
    color: #09090b;
    font-weight: 600;
  }
  .edu-title__inst {
    color: #64748b;
    font-weight: 400;
  }
  .edu-meta {
    font-size: 8.1pt;
    color: #334155;
    font-weight: 600;
    text-align: right;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .cert-list {
    list-style-type: disc;
    padding-left: 16px;
    margin-top: 6.5px;
  }
  .cert-list li {
    font-size: 8.55pt;
    line-height: 1.4;
    margin-bottom: 2.6px;
    color: #334155;
  }
  .cert-list li::marker {
    color: #005ce6;
  }
  .languages {
    font-size: 8.75pt;
    line-height: 1.4;
    color: #334155;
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
        Engenheiro de Software Full-Stack (aberto a oportunidades <strong>Júnior e Pleno</strong>) com Pós-Graduação em Engenharia de Software, Bacharelado em Engenharia de Produção (visão sistêmica, Lean e melhoria de processos) e mais de <strong>910 horas</strong> de residência prática. Experiência real em entregas comerciais, corporativas e docência técnica (<strong>Carl Zeiss Vision, Work-Fitness e SENAI/FAETEC</strong>), desenvolvendo soluções de ponta a ponta com <strong>Java 17/21 (Spring Boot, JPA/Hibernate)</strong>, <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, <strong>TypeScript (React, Angular, React Native)</strong>, <strong>PostgreSQL</strong> e nuvem <strong>AWS (Docker, Terraform, CI/CD)</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Back-End &amp; Arquitetura:</span> Java 17/21 | Spring Boot (Security, WebFlux, Data JPA / Hibernate) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | Node.js | RESTful APIs | Microservices | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
        <div class="sk-row"><span class="sk-label">Front-End &amp; Mobile:</span> TypeScript | JavaScript (ES6+) | React | Angular (Signals, Zoneless, RxJS, PWA) | React Native (Expo) | Three.js / WebGL | HTML5 | CSS3 / SCSS | TanStack Query | Acessibilidade WCAG 2.1 AA</div>
        <div class="sk-row"><span class="sk-label">Dados &amp; Mensageria:</span> PostgreSQL (Modelagem 3FN, Row-Level Security, Otimização SQL) | MySQL | SQLite | Redis (Cache &amp; Locks) | RabbitMQ | AWS SQS / DLQ | Transactional Outbox | WebSockets / SSE / SignalR</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; QA:</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | Git &amp; GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | Vitest | Playwright (E2E) | OpenAPI / Swagger</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Desenvolvedor de Software Full-Stack (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness (viniciusantos.vercel.app)</a></div>
        <div class="entry-meta">Plataforma Comercial em Produção | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li>Desenvolvimento ponta a ponta de plataforma web comercial para consultoria esportiva, isolando cálculos clínicos (IMC OMS, Deurenberg e Mifflin-St Jeor) sob <strong>Clean Architecture (TypeScript / Vite)</strong> sem dependência de servidor pesado.</li>
          <li>Integração do fluxo comercial de captação via WhatsApp/UTM com eventos analíticos em <strong>GA4, Google Tag Manager e Meta Pixel</strong>, empacotamento em contêiner <strong>Docker multi-stage + Nginx</strong> e esteira CI/CD no GitHub Actions.</li>
          <li>Aplicação em produção com bundle enxuto de <strong>32 kB</strong>, nota máxima <strong>100/100 nas 4 métricas do Google Lighthouse</strong>, recursos assistivos <strong>WCAG 2.1 AA + VLibras</strong> e <strong>217 testes automatizados</strong> (Vitest e Playwright).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação &amp; Tecnologia da Informação - Firjan SENAI / FAETEC</div>
        <div class="entry-meta">Firjan SENAI / FAETEC | Ago 2026 - Atual (Noturno · Remoto) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Condução de formação técnica em lógica de programação (JavaScript), modelagem relacional (<strong>PostgreSQL / DBeaver</strong>), POO em <strong>Java</strong> e <strong>APIs RESTful com Spring Boot</strong>, com autoria integral de apostilas, laboratórios e code reviews até o projeto integrador.</li>
          <li>Atuação remota noturna na <strong>Firjan SENAI</strong> na turma de Sistemas Computacionais em Rede, ministrando <strong>Sistemas Operacionais, Virtualização (VirtualBox), Segurança da Informação e Fundamentos de Redes (topologias e Cisco Packet Tracer)</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor de Software Full-Stack - MVP Corporativo Carl Zeiss Vision</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li>Trabalho colaborativo em squad Scrum de 11 desenvolvedores sob demanda corporativa da <strong>Carl Zeiss Vision</strong>, entregando plataforma web que substituiu a triagem manual de receitas oftálmicas na recomendação comercial de lentes.</li>
          <li>Construção do cliente web em <strong>React + TypeScript (Styled Components, ApexCharts)</strong> com conferência clínica assistida (Human-in-the-Loop), consumindo API <strong>Java 17 / Spring Boot + PostgreSQL</strong> integrada via <strong>Spring WebFlux</strong> a pipeline OCR/RAG (n8n).</li>
          <li>Configuração de controle de acesso <strong>RBAC stateless via JWT em 3 perfis</strong>, auditoria de sessão por IP, máquina de estados de pedidos, documentação OpenAPI/Swagger e fluxo contínuo de Pull Requests em Git Flow.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS AUTORAIS &amp; ESTUDOS DE CASO EM ENGENHARIA FULL-STACK</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Plataforma Full-Stack 3D de Aviação &amp; Reservas</div>
        <div class="entry-links"><a href="https://github.com/DevYuriVieira/skybook-frontend">github.com/DevYuriVieira/skybook-frontend</a> <span class="entry-links__sep">|</span> <a href="https://github.com/DevYuriVieira/skybook-backend">github.com/DevYuriVieira/skybook-backend</a></div>
        <div class="entry-meta">React | TypeScript | Three.js / R3F | Java 21 (Virtual Threads) | Spring Boot | Redis | PostgreSQL | JUnit 5</div>
        <ul class="bullets">
          <li>Ecossistema bilíngue (PT/EN) de reserva aérea unindo SPA em <strong>React + Three.js</strong> (cabines 3D procedurais A380/B777 com 98,7 kB gzip, mapa 2D acessível via teclado WCAG 2.1 AA e sincronização em tempo real por <strong>SSE</strong>) a backend modular em <strong>Java 21</strong>.</li>
          <li>Prevenção de reservas duplicadas sob concorrência através de 13 módulos em Arquitetura Hexagonal, locks ordenados em <strong>Redis Lua + PostgreSQL FOR UPDATE</strong>, Saga de Pagamento em 3 etapas fora da transação JDBC e Transactional Outbox.</li>
          <li>Proteção de dados sensíveis com criptografia AES-256-GCM, cartões de embarque assinados via HMAC-SHA256 e cobertura de <strong>258+ testes automatizados</strong> (<strong>95,5% JaCoCo</strong> e <strong>92% em mutação PITest</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Plataforma Full-Stack Agritech (Mobile Offline-First &amp; Back-End Distribuído)</div>
        <div class="entry-links"><a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a> <span class="entry-links__sep">|</span> <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">React Native (Expo) | TypeScript | Java 21 | Spring Boot | PostgreSQL RLS | RabbitMQ | Keycloak OIDC</div>
        <ul class="bullets">
          <li>Arquitetura integrada para operação rural sem sinal de internet, conectando aplicativo <strong>React Native Offline-First</strong> (fila transacional FIFO em AsyncStorage e assinatura regulatória em canvas com hash <strong>SHA-256</strong>) a API distribuída em Java 21.</li>
          <li>Sincronização assíncrona resiliente via <strong>RabbitMQ + Transactional Outbox</strong>, isolamento multi-tenant com <strong>PostgreSQL Row-Level Security (RLS)</strong> e login Keycloak OIDC, aferidos por bateria de carga no k6 e <strong>583 testes automatizados</strong> (445 API + 138 mobile).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Motor Assíncrono de Conciliação Financeira na AWS - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | GitHub Actions OIDC | PostgreSQL | Testcontainers</div>
        <ul class="bullets">
          <li>Processamento assíncrono de remessas financeiras utilizando o padrão <strong>Claim-Check</strong> (upload direto via S3 Presigned PUT disparando eventos para <strong>Amazon SQS + DLQ</strong>) e leitura CSV em streaming O(1) com idempotência SHA-256 contra duplicidades.</li>
          <li>Infraestrutura como código dividida em <strong>5 módulos Terraform na AWS</strong> com autenticação keyless GitHub OIDC, emissão de laudos auditáveis em PDF/CSV e testes de integração reais com <strong>LocalStack e Testcontainers</strong> (<strong>92,8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Sistema Distribuído de Logística &amp; Frotas em .NET - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li>API RESTful composta por 28 endpoints distribuídos em 5 contextos DDD, eliminando inconsistências de dual-write entre PostgreSQL e broker através de <strong>Transactional Outbox no RabbitMQ</strong>, consumidores idempotentes e concorrência otimista (<code>xmin</code>).</li>
          <li>Observabilidade ponta a ponta com tracing <strong>OpenTelemetry / Jaeger</strong>, segurança OAuth2/OIDC via Keycloak, <strong>300 testes automatizados no xUnit</strong> (166 unitários + 134 integração com Testcontainers) e <strong>278 req/s ACID</strong> sustentados no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Portfólio Pessoal de Engenharia em Angular - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">github.com/DevYuriVieira/portfolio</a></div>
        <div class="entry-meta">Angular (Signals &amp; Zoneless) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li>Aplicação PWA trilíngue (PT/EN/ES) construída sem Zone.js sobre Signals reativos, carregamento sob demanda (<code>@defer</code>), pré-renderização estática de rotas Open Graph, suíte completa de acessibilidade, nota <strong>100/100 no Lighthouse</strong> e <strong>258 testes automatizados</strong>.</li>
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
        <div class="edu-title">Residência em TIC 12 - Java &amp; Banco de Dados (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio de Sá | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Containers na Prática (Docker &amp; CI/CD)</strong> - Mackenzie &nbsp;|&nbsp; <strong>Agentes Inteligentes com IA (LangGraph &amp; MCP)</strong> - PUC-Rio &nbsp;|&nbsp; <strong>Cloud Aplicada</strong> - Venturus</li>
        <li><strong>Fundamentos em Teste de Software</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>SQL Avançado</strong> - Matera &nbsp;|&nbsp; <strong>PO &amp; Scrum Master</strong> - FEST / T2M &nbsp;|&nbsp; <strong>Python &amp; Django</strong> e <strong>Front-End com IA</strong> - Senac</li>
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
        Full-Stack Software Engineer (open to <strong>Junior and Mid-Level</strong> roles) holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering (systems thinking, Lean process optimization), and <strong>910+ hours</strong> of hands-on software residency. Practical commercial, corporate, and teaching background (<strong>Carl Zeiss Vision MVP, Work-Fitness, and SENAI/FAETEC</strong>), delivering end-to-end applications across <strong>Java 17/21 (Spring Boot, JPA/Hibernate)</strong>, <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, <strong>TypeScript (React, Angular, React Native)</strong>, <strong>PostgreSQL</strong>, and <strong>AWS (Docker, Terraform, CI/CD)</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Back-End &amp; Architecture:</span> Java 17/21 | Spring Boot (Security, WebFlux, Data JPA / Hibernate) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | Node.js | RESTful APIs | Microservices | Clean &amp; Hexagonal Architecture | DDD | SOLID</div>
        <div class="sk-row"><span class="sk-label">Front-End &amp; Mobile:</span> TypeScript | JavaScript (ES6+) | React | Angular (Signals, Zoneless, RxJS, PWA) | React Native (Expo) | Three.js / WebGL | HTML5 | CSS3 / SCSS | TanStack Query | WCAG 2.1 AA Accessibility</div>
        <div class="sk-row"><span class="sk-label">Databases &amp; Messaging:</span> PostgreSQL (3NF Modeling, Row-Level Security, Query Optimization) | MySQL | SQLite | Redis (Caching &amp; Distributed Locks) | RabbitMQ | AWS SQS / DLQ | Transactional Outbox | WebSockets / SSE / SignalR</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; QA:</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | Git &amp; GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | Vitest | Playwright (E2E) | OpenAPI / Swagger</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Developer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness (viniciusantos.vercel.app)</a></div>
        <div class="entry-meta">Live Commercial Platform | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li>End-to-end delivery of a commercial biomechanical assessment platform for a sports consultancy, decoupling clinical formulas (WHO BMI, Deurenberg, Mifflin-St Jeor) under <strong>Clean Architecture (TypeScript / Vite)</strong> for zero-latency execution.</li>
          <li>Connected a UTM-tracked WhatsApp client-intake funnel with <strong>GA4, Google Tag Manager, and Meta Pixel</strong> attribution events, packaged in multi-stage <strong>Docker + Nginx</strong> containers with GitHub Actions CI/CD.</li>
          <li>Production release shipping a <strong>32 kB</strong> bundle, a <strong>100/100 score across all 4 Google Lighthouse categories</strong>, full <strong>WCAG 2.1 AA</strong> accessibility, and <strong>217 automated tests</strong> (Vitest unit and Playwright E2E).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Programming &amp; IT Instructor - Firjan SENAI / FAETEC</div>
        <div class="entry-meta">Firjan SENAI / FAETEC | Aug 2026 - Present (Part-Time Evening · Remote) | Brazil</div>
        <ul class="bullets">
          <li>Delivered technical instruction in programming logic (JavaScript), relational database design (<strong>PostgreSQL / DBeaver</strong>), <strong>Java</strong> OOP, and <strong>Spring Boot RESTful APIs</strong>, authoring all courseware, hands-on labs, and individual code reviews through capstone delivery.</li>
          <li>Remote evening instruction at <strong>Firjan SENAI</strong> for the Networked Computing Systems cohort, teaching <strong>Operating Systems, Virtualization (VirtualBox), Information Security, and Networking Fundamentals (topologies and Cisco Packet Tracer)</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Full-Stack Software Developer - Carl Zeiss Vision Corporate MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li>Worked within an 11-developer agile Scrum squad under corporate demand for <strong>Carl Zeiss Vision</strong>, building a full-stack web platform that replaced manual prescription entry in commercial optical lens recommendations.</li>
          <li>Developed the <strong>React + TypeScript (Styled Components, ApexCharts)</strong> UI with Human-in-the-Loop clinical review backed by a <strong>Java 17 / Spring Boot + PostgreSQL</strong> REST API streaming asynchronously via <strong>Spring WebFlux</strong> to an n8n OCR/RAG pipeline.</li>
          <li>Configured 3-role stateless <strong>JWT RBAC</strong> security, IP session auditing, commercial order state transitions, OpenAPI/Swagger contracts, and peer-reviewed Git Flow pull requests.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">AUTHORIAL ENGINEERING PROJECTS &amp; FULL-STACK CASE STUDIES</h2>

      <div class="entry">
        <div class="entry-title">Skybook - Full-Stack 3D Aviation &amp; Reservation Platform</div>
        <div class="entry-links"><a href="https://github.com/DevYuriVieira/skybook-frontend">github.com/DevYuriVieira/skybook-frontend</a> <span class="entry-links__sep">|</span> <a href="https://github.com/DevYuriVieira/skybook-backend">github.com/DevYuriVieira/skybook-backend</a></div>
        <div class="entry-meta">React | TypeScript | Three.js / R3F | Java 21 (Virtual Threads) | Spring Boot | Redis | PostgreSQL | JUnit 5</div>
        <ul class="bullets">
          <li>Bilingual (EN/PT-BR) airline booking ecosystem pairing a <strong>React + Three.js</strong> SPA (procedural A380/B777 3D cabins in a 98.7 kB gzip main chunk, WCAG 2.1 AA 2D seat map fallback, and real-time <strong>SSE</strong> updates) with a modular <strong>Java 21</strong> API.</li>
          <li>Eliminated concurrent seat double-booking across 13 Hexagonal modules via ordered <strong>Redis Lua + PostgreSQL FOR UPDATE</strong> locks, a decoupled 3-step Payment Saga outside JDBC transactions, and a Transactional Outbox.</li>
          <li>Protected passenger PII with AES-256-GCM encryption, HMAC-SHA256 signed boarding passes, and <strong>258+ automated tests</strong> (<strong>95.5% JaCoCo coverage</strong> and <strong>92% PITest mutation score</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow - Full-Stack Agritech Platform (Offline-First Mobile &amp; Distributed Back-End)</div>
        <div class="entry-links"><a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a> <span class="entry-links__sep">|</span> <a href="https://github.com/DevYuriVieira/farmflow-backend">github.com/DevYuriVieira/farmflow-backend</a></div>
        <div class="entry-meta">React Native (Expo) | TypeScript | Java 21 | Spring Boot | PostgreSQL RLS | RabbitMQ | Keycloak OIDC</div>
        <ul class="bullets">
          <li>End-to-end rural field system uniting an <strong>Offline-First React Native</strong> mobile app (local FIFO AsyncStorage queue and <strong>SHA-256</strong> digital canvas signatures for regulatory compliance) with a distributed Java 21 backend.</li>
          <li>Resilient event synchronization via <strong>RabbitMQ + Transactional Outbox</strong>, multi-tenant isolation using <strong>PostgreSQL Row-Level Security (RLS)</strong>, and Keycloak OIDC auth, backed by k6 load benchmarks and <strong>583 automated tests</strong> (445 API + 138 mobile).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Asynchronous AWS Financial Reconciliation Service - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | GitHub Actions OIDC | PostgreSQL | Testcontainers</div>
        <ul class="bullets">
          <li>Asynchronous batch reconciliation service applying the <strong>Claim-Check pattern</strong> (direct S3 Presigned PUT uploads triggering <strong>Amazon SQS + DLQ</strong> events) and an O(1) streaming CSV parser with SHA-256 idempotency against duplicate imports.</li>
          <li>Cloud infrastructure defined across <strong>5 modular AWS Terraform modules</strong> with keyless GitHub OIDC CI/CD, tamper-evident PDF/CSV audit reports, and real integration tests via <strong>LocalStack and Testcontainers</strong> (<strong>92.8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed .NET Logistics &amp; Fleet Management API - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit</div>
        <ul class="bullets">
          <li>RESTful backend exposing 28 endpoints across 5 DDD bounded contexts, preventing dual-write drift between PostgreSQL and message brokers via a <strong>RabbitMQ Transactional Outbox</strong>, idempotent consumers, and optimistic concurrency (<code>xmin</code>).</li>
          <li>End-to-end distributed tracing with <strong>OpenTelemetry / Jaeger</strong>, Keycloak OAuth2/OIDC security, <strong>300 xUnit automated tests</strong> (166 unit + 134 Testcontainers integration), and <strong>278 sustained ACID req/s</strong> in k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Personal Angular Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">github.com/DevYuriVieira/portfolio</a></div>
        <div class="entry-meta">Angular (Signals &amp; Zoneless) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li>Trilingual (EN/PT/ES) zoneless PWA powered by reactive Angular Signals, <code>@defer</code> lazy hydration, build-time static Open Graph route pre-rendering, 21 assistive accessibility controls, a <strong>100/100 Lighthouse score</strong>, and <strong>258 automated tests</strong>.</li>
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
        <li><strong>Containers in Practice (Docker &amp; CI/CD)</strong> - Mackenzie &nbsp;|&nbsp; <strong>Building Intelligent AI Agents (LangGraph &amp; MCP)</strong> - PUC-Rio &nbsp;|&nbsp; <strong>Applied Cloud Computing</strong> - Venturus</li>
        <li><strong>Software Testing Fundamentals</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>Advanced SQL</strong> - Matera &nbsp;|&nbsp; <strong>PO &amp; Scrum Master</strong> - FEST / T2M &nbsp;|&nbsp; <strong>Python &amp; Django</strong> and <strong>Front-End with AI</strong> - Senac</li>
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
        Desenvolvedor / Engenheiro de Software Front-End e Mobile (aberto a vagas <strong>Júnior e Pleno</strong>) com Pós-Graduação em Engenharia de Software, graduação em Engenharia de Produção e mais de <strong>910 horas</strong> de residência prática. Vivência comprovada em entregas comerciais e corporativas (<strong>Work-Fitness, Carl Zeiss Vision e docência no SENAI/FAETEC</strong>), criando interfaces responsivas em <strong>TypeScript, React, Angular (Signals, Zoneless, RxJS) e React Native</strong> com nota <strong>100/100 no Google Lighthouse</strong>, WebGL/Three.js, Offline-First e acessibilidade <strong>WCAG 2.1 AA/AAA</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; UI Core:</span> TypeScript | JavaScript (ES6+) | HTML5 Semântico | CSS3 / SCSS | CSS Modules | Styled Components | Responsive Design | Design Systems</div>
        <div class="sk-row"><span class="sk-label">Frameworks &amp; Mobile:</span> React | Angular (Signals, Zoneless, OnPush, RxJS, PWA) | React Native (Expo) | Three.js / React Three Fiber | TanStack Query | Zustand | React Hook Form &amp; Zod | Vite</div>
        <div class="sk-row"><span class="sk-label">QA, Performance &amp; A11y:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Core Web Vitals (RUM) | Google Lighthouse | SSR / Prerendering</div>
        <div class="sk-row"><span class="sk-label">APIs, DevOps &amp; Back-End:</span> Consumo de APIs RESTful | Server-Sent Events (SSE) | WebSockets / SignalR | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Git &amp; GitHub Actions (CI/CD) | Docker | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Front-End (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness (viniciusantos.vercel.app)</a></div>
        <div class="entry-meta">Plataforma Comercial em Produção | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li>Criação e publicação de aplicação web comercial de avaliação biomecânica para consultoria esportiva em <strong>TypeScript e Vite (Clean Architecture)</strong>, isolando fórmulas clínicas (IMC OMS, Deurenberg e Mifflin-St Jeor) para cálculo instantâneo no cliente.</li>
          <li>Rastreamento completo do funil comercial via WhatsApp/UTM integrado a eventos de conversão em <strong>GA4, Google Tag Manager e Meta Pixel</strong>, com entrega contínua em <strong>Docker + Nginx</strong> via GitHub Actions.</li>
          <li>Performance mobile com bundle final de <strong>32 kB</strong>, pontuação <strong>100/100 nas 4 categorias do Google Lighthouse</strong>, suporte assistivo <strong>WCAG 2.1 AA + VLibras</strong> e <strong>217 testes automatizados</strong> (170 Vitest e 47 Playwright em 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação &amp; Tecnologia da Informação - Firjan SENAI / FAETEC</div>
        <div class="entry-meta">Firjan SENAI / FAETEC | Ago 2026 - Atual (Noturno · Remoto) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Ensino prático de lógica com <strong>JavaScript</strong>, integração com <strong>APIs RESTful (Spring Boot)</strong> e PostgreSQL para turma técnica, com autoria de apostilas, laboratórios e revisões individuais de código até o projeto integrador.</li>
          <li>Atuação remota noturna na <strong>Firjan SENAI</strong> na turma de Sistemas Computacionais em Rede, ministrando <strong>Sistemas Operacionais, Virtualização (VirtualBox), Segurança da Informação e Fundamentos de Redes (Cisco Packet Tracer)</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Front-End &amp; Full-Stack - MVP Corporativo Carl Zeiss Vision</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li>Desenvolvimento da aplicação web em <strong>React, TypeScript e Styled Components</strong> dentro de squad Scrum de 11 integrantes sob demanda da <strong>Carl Zeiss Vision</strong>, agilizando a leitura de receitas oftálmicas para consultores técnicos.</li>
          <li>Entrega do fluxo visual de conferência assistida (Human-in-the-Loop) alimentado por IA (OCR/RAG), painéis analíticos em <strong>ApexCharts</strong>, proteção de rotas por RBAC JWT em 3 perfis e revisões de código em Git Flow.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS AUTORAIS &amp; ESTUDOS DE CASO EM FRONT-END &amp; MOBILE</h2>

      <div class="entry">
        <div class="entry-title">Portfólio Pessoal de Engenharia em Angular - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">github.com/DevYuriVieira/portfolio</a></div>
        <div class="entry-meta">Angular (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li>PWA trilíngue (PT/EN/ES) combinando cenas interativas em <strong>Three.js / WebGL</strong> e 21 ferramentas de acessibilidade (WCAG AAA + VLibras) sem penalizar Core Web Vitals graças a blocos <code>@defer</code>, sprites pré-renderizados e chunks i18n sob demanda (-45% de payload).</li>
          <li>Pré-renderização estática de metadados Open Graph por rota no build, telemetria RUM nativa via <code>PerformanceObserver</code>, transfer inicial de <strong>90 kB (100/100 Lighthouse)</strong> e <strong>258 testes automatizados</strong> (Vitest, Playwright/Axe e Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Exploração de Cabines &amp; Reserva Aérea - <a href="https://github.com/DevYuriVieira/skybook-frontend">github.com/DevYuriVieira/skybook-frontend</a></div>
        <div class="entry-meta">React | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | WCAG 2.1 AA | Vitest | Playwright</div>
        <ul class="bullets">
          <li>SPA bilíngue (PT/EN) de reservas aéreas com cabines <strong>3D procedurais (Airbus A380 e Boeing 777)</strong> em React Three Fiber, acompanhada de mapa 2D 100% navegável por teclado (WCAG 2.1 AA) e sincronização ao vivo de assentos via <strong>SSE</strong>.</li>
          <li>Chunk inicial mantido em <strong>98,7 kB gzip</strong> por meio de code-splitting assíncrono da camada 3D, gerenciamento de estado previsível em TanStack Query + Zustand e <strong>74 testes unitários Vitest</strong> + E2E Playwright em 5 viewports.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Aplicativo Agritech Offline-First - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | Offline-First | AsyncStorage | Keycloak OIDC | Jest</div>
        <ul class="bullets">
          <li>Aplicativo mobile voltado a propriedades rurais sem sinal, operando com fila transacional FIFO em AsyncStorage para sincronização determinística e assinatura digital de receituário em canvas com hash <strong>SHA-256</strong>.</li>
          <li>Autenticação biométrica OAuth2/OIDC integrada ao Keycloak, modo visual de alto contraste para uso sob sol intenso e bateria de <strong>138 testes automatizados em 26 suítes Jest</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Aurora Growth Platform - Aplicativo Mobile Multiplataforma - <a href="https://github.com/DevYuriVieira/aurora-growth-platform">github.com/DevYuriVieira/aurora-growth-platform</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | React Hook Form | Zod | Expo Camera, Location &amp; SecureStore</div>
        <ul class="bullets">
          <li>Aplicativo mobile com navegação híbrida em 3 camadas (Drawer, Stack e Bottom Tabs), validação estrita de formulários via <strong>Zod + React Hook Form</strong> e integração nativa com Câmera (check-in QR Code), GPS e armazenamento criptografado SecureStore.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - Linha do Tempo Interativa - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a> | <a href="https://github.com/DevYuriVieira/playstation-evolution-timeline">GitHub</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer API</div>
        <ul class="bullets">
          <li>Experiência editorial fluida a 60 FPS utilizando a <strong>Intersection Observer API</strong> no lugar de listeners pesados de scroll, animações declarativas em Framer Motion, CSS Modules estrito e deploy contínuo na Vercel.</li>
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
        <li><strong>Agentes Inteligentes com IA (LangGraph &amp; MCP)</strong> - PUC-Rio &nbsp;|&nbsp; <strong>Containers na Prática (Docker &amp; CI/CD)</strong> - Mackenzie &nbsp;|&nbsp; <strong>Cloud Aplicada</strong> - Venturus</li>
        <li><strong>Fundamentos em Teste de Software</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>PO &amp; Scrum Master (Scrum)</strong> - FEST / T2M &nbsp;|&nbsp; <strong>Front-End com IA (80 h)</strong> - Senac</li>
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
        Front-End &amp; Mobile Software Engineer (open to <strong>Junior and Mid-Level</strong> roles) holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering, and <strong>910+ hours</strong> of practical software residency. Proven commercial and corporate experience (<strong>Work-Fitness, Carl Zeiss Vision MVP, and SENAI/FAETEC</strong>), crafting fast, accessible interfaces in <strong>TypeScript, React, Angular (Signals, Zoneless, RxJS), and React Native</strong> with <strong>100/100 Google Lighthouse</strong> scores, Three.js/WebGL visuals, Offline-First mobile sync, and <strong>WCAG 2.1 AA/AAA</strong> compliance.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">TECHNICAL SKILLS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Languages &amp; UI Core:</span> TypeScript | JavaScript (ES6+) | Semantic HTML5 | CSS3 / SCSS | CSS Modules | Styled Components | Responsive Design | Design Systems</div>
        <div class="sk-row"><span class="sk-label">Frameworks &amp; Mobile:</span> React | Angular (Signals, Zoneless, OnPush, RxJS, PWA) | React Native (Expo) | Three.js / React Three Fiber | TanStack Query | Zustand | React Hook Form &amp; Zod | Vite</div>
        <div class="sk-row"><span class="sk-label">QA, Performance &amp; A11y:</span> Vitest | Jest | Playwright (E2E) | Cypress | Axe-Core | WCAG 2.1 AA/AAA | VLibras | Core Web Vitals (RUM) | Google Lighthouse | SSR / Prerendering</div>
        <div class="sk-row"><span class="sk-label">APIs, DevOps &amp; Back-End:</span> RESTful API Integration | Server-Sent Events (SSE) | WebSockets / SignalR | OAuth 2.0 / OIDC | Java (Spring Boot) | C# (.NET) | Git &amp; GitHub Actions (CI/CD) | Docker | Clean Architecture</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">PROFESSIONAL EXPERIENCE</h2>

      <div class="entry">
        <div class="entry-title">Front-End Software Developer (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness (viniciusantos.vercel.app)</a></div>
        <div class="entry-meta">Live Commercial Platform | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li>Built and shipped a live biomechanical assessment web application for a sports consultancy in <strong>TypeScript and Vite (Clean Architecture)</strong>, isolating clinical equations (WHO BMI, Deurenberg, Mifflin-St Jeor) for instant client-side feedback.</li>
          <li>Wired a UTM-tracked WhatsApp conversion funnel into <strong>GA4, Google Tag Manager, and Meta Pixel</strong> analytics, deployed via multi-stage <strong>Docker + Nginx</strong> containers and GitHub Actions CI/CD.</li>
          <li>Production footprint of <strong>32 kB</strong> scoring <strong>100/100 across all 4 Google Lighthouse categories</strong>, full <strong>WCAG 2.1 AA</strong> accessibility, and <strong>217 automated tests</strong> (170 Vitest, 47 Playwright across 26 viewports).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Programming &amp; IT Instructor - Firjan SENAI / FAETEC</div>
        <div class="entry-meta">Firjan SENAI / FAETEC | Aug 2026 - Present (Part-Time Evening · Remote) | Brazil</div>
        <ul class="bullets">
          <li>Led hands-on classes in <strong>JavaScript</strong> logic, <strong>Spring Boot RESTful APIs</strong>, and PostgreSQL for a technical cohort, authoring all courseware, lab exercises, and pull-request code reviews through capstone delivery.</li>
          <li>Remote evening instruction at <strong>Firjan SENAI</strong> for the Networked Computing Systems cohort, teaching <strong>Operating Systems, Virtualization (VirtualBox), Information Security, and Networking Fundamentals (Cisco Packet Tracer)</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Front-End &amp; Full-Stack Developer - Carl Zeiss Vision Corporate MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li>Built the <strong>React, TypeScript, and Styled Components</strong> web interface within an 11-developer agile Scrum squad under corporate demand for <strong>Carl Zeiss Vision</strong>, streamlining optical prescription intake for sales consultants.</li>
          <li>Delivered a Human-in-the-Loop clinical verification screen fed by an n8n OCR/RAG pipeline, interactive <strong>ApexCharts</strong> commercial dashboards, 3-role JWT RBAC route protection, and Git Flow pull-request reviews.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">AUTHORIAL FRONT-END &amp; MOBILE ENGINEERING CASE STUDIES</h2>

      <div class="entry">
        <div class="entry-title">Personal Angular Engineering Portfolio - <a href="https://devyurivieira.vercel.app">devyurivieira.vercel.app</a> | <a href="https://github.com/DevYuriVieira/portfolio">github.com/DevYuriVieira/portfolio</a></div>
        <div class="entry-meta">Angular (Zoneless &amp; Signals) | RxJS | Three.js WebGL | SCSS | WCAG AAA + VLibras | RUM | PWA | Vitest | Playwright</div>
        <ul class="bullets">
          <li>Trilingual (EN/PT/ES) zoneless Angular PWA pairing interactive <strong>Three.js / WebGL</strong> particle scenes with 21 assistive accessibility controls (WCAG AAA) while protecting Core Web Vitals via <code>@defer</code> hydration, pre-rendered sprites, and lazy i18n chunks (-45% payload).</li>
          <li>Build-time static Open Graph route pre-rendering, native <code>PerformanceObserver</code> RUM telemetry, a <strong>90 kB initial transfer (100/100 Lighthouse)</strong>, and <strong>258 automated tests</strong> (Vitest, Playwright/Axe, Cypress).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook 3D - Cabin Explorer &amp; Airline Reservation SPA - <a href="https://github.com/DevYuriVieira/skybook-frontend">github.com/DevYuriVieira/skybook-frontend</a></div>
        <div class="entry-meta">React | TypeScript Strict | Three.js / R3F | TanStack Query | Zustand | SSE | WCAG 2.1 AA | Vitest | Playwright</div>
        <ul class="bullets">
          <li>Bilingual (EN/PT-BR) reservation SPA featuring procedural <strong>Three.js/R3F 3D aircraft cabins (Airbus A380 &amp; Boeing 777)</strong> alongside a keyboard-accessible WCAG 2.1 AA 2D seat map fallback and real-time <strong>SSE</strong> seat status updates.</li>
          <li>Lean <strong>98.7 kB gzip</strong> main bundle achieved through asynchronous 3D code-splitting, predictable state management in TanStack Query + Zustand, and <strong>74 Vitest unit tests</strong> plus 5-viewport Playwright E2E specs.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FarmFlow Mobile - Offline-First Agritech App - <a href="https://github.com/DevYuriVieira/farmflow-mobile">github.com/DevYuriVieira/farmflow-mobile</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | Offline-First | AsyncStorage | Keycloak OIDC | Jest</div>
        <ul class="bullets">
          <li>Offline-resilient mobile app built for zero-connectivity farms, using a deterministic FIFO mutation queue in AsyncStorage and cryptographic <strong>SHA-256</strong> canvas signatures for regulatory compliance.</li>
          <li>Biometric Keycloak OIDC authentication, high-contrast outdoor cabin display mode, and <strong>138 automated Jest tests across 26 suites</strong> covering offline-to-online sync invariants.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Aurora Growth Platform - Cross-Platform Mobile Application - <a href="https://github.com/DevYuriVieira/aurora-growth-platform">github.com/DevYuriVieira/aurora-growth-platform</a></div>
        <div class="entry-meta">React Native | Expo | TypeScript | React Hook Form | Zod | Expo Camera, Location &amp; SecureStore</div>
        <ul class="bullets">
          <li>Cross-platform React Native app combining 3-tier hybrid navigation (Drawer, Stack, Bottom Tabs), schema-validated forms via <strong>Zod + React Hook Form</strong>, and native device APIs (QR Camera check-in, GPS location, encrypted SecureStore).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">PlayStation Evolution Timeline - Interactive Motion Web App - <a href="https://playstation-evolution-timeline.vercel.app">playstation-evolution-timeline.vercel.app</a> | <a href="https://github.com/DevYuriVieira/playstation-evolution-timeline">GitHub</a></div>
        <div class="entry-meta">React | TypeScript | Vite | Framer Motion | CSS Modules | Intersection Observer API</div>
        <ul class="bullets">
          <li>Smooth 60 FPS interactive timeline using the native <strong>Intersection Observer API</strong> in place of blocking scroll listeners, paired with scoped CSS Modules, Framer Motion transitions, and continuous deployment on Vercel.</li>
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
        <li><strong>Building Intelligent AI Agents (LangGraph &amp; MCP)</strong> - PUC-Rio &nbsp;|&nbsp; <strong>Containers in Practice (Docker &amp; CI/CD)</strong> - Mackenzie &nbsp;|&nbsp; <strong>Applied Cloud Computing</strong> - Venturus</li>
        <li><strong>Software Testing Fundamentals</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>PO &amp; Scrum Master (Scrum)</strong> - FEST / T2M &nbsp;|&nbsp; <strong>Front-End with AI (80 h)</strong> - Senac</li>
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
        Engenheiro de Software Back-End (aberto a vagas <strong>Júnior e Pleno</strong>) com Pós-Graduação em Engenharia de Software, graduação em Engenharia de Produção e mais de <strong>910 horas</strong> de residência prática. Experiência concreta na construção de APIs corporativas e docência técnica (<strong>MVP Carl Zeiss Vision, SENAI/FAETEC e Work-Fitness</strong>), focado em <strong>Java 17/21 (Spring Boot, JPA/Hibernate, WebFlux)</strong> e <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, modelagem e tuning em <strong>PostgreSQL</strong>, mensageria (<strong>RabbitMQ, AWS SQS, Redis</strong>) e nuvem <strong>AWS (Docker, Terraform, CI/CD)</strong>.
      </p>
    </section>

    <section class="section">
      <h2 class="section-title">HABILIDADES TÉCNICAS</h2>
      <div class="skills-list">
        <div class="sk-row"><span class="sk-label">Linguagens &amp; Frameworks:</span> Java 17/21 (Virtual Threads) | Spring Boot (Security, Data JPA / Hibernate, WebFlux, Validation) | C# (.NET, ASP.NET Core, EF Core) | Python (Django) | SQL | TypeScript</div>
        <div class="sk-row"><span class="sk-label">Arquitetura &amp; Segurança:</span> RESTful APIs | Microservices &amp; Monólitos Modulares | Clean &amp; Hexagonal Architecture | DDD | SOLID | Padrões Saga &amp; Outbox | OAuth 2.0 / Keycloak OIDC | JWT RBAC | OpenAPI / Swagger</div>
        <div class="sk-row"><span class="sk-label">Dados &amp; Mensageria:</span> PostgreSQL (Modelagem 3FN, Row-Level Security, Particionamento, SKIP LOCKED) | MySQL | SQLite (WAL) | Redis (Cache &amp; Distributed Locks) | RabbitMQ | AWS SQS / DLQ | MQTT</div>
        <div class="sk-row"><span class="sk-label">Cloud, DevOps &amp; Qualidade:</span> AWS (S3, SQS, ECS, RDS, IAM OIDC) | Terraform (IaC) | Docker | Nginx | Git &amp; GitHub Actions (CI/CD) | Maven | JUnit 5 | xUnit | Testcontainers | PITest | ArchUnit | k6 | OpenTelemetry</div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-title">EXPERIÊNCIA PROFISSIONAL</h2>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Full-Stack / Domínio &amp; DevOps (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness (viniciusantos.vercel.app)</a></div>
        <div class="entry-meta">Plataforma Comercial em Produção | Out 2026 - Atual | Remoto</div>
        <ul class="bullets">
          <li>Modelagem do motor de regras clínicas de consultoria esportiva 100% desacoplado de UI sob <strong>Clean Architecture (TypeScript)</strong>, validando invariantes determinísticas com <strong>217 testes automatizados</strong>.</li>
          <li>Padronização do deploy em contêineres <strong>Docker multi-stage + Nginx</strong> com cabeçalhos rígidos de segurança HTTP (CSP/HSTS), compressão estática e pipeline de integração contínua (CI/CD) no GitHub Actions.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Instrutor de Programação Back-End &amp; TI - Firjan SENAI / FAETEC</div>
        <div class="entry-meta">Firjan SENAI / FAETEC | Ago 2026 - Atual (Noturno · Remoto) | Nova Friburgo, RJ</div>
        <ul class="bullets">
          <li>Docência prática em POO com <strong>Java</strong>, <strong>APIs RESTful em Spring Boot</strong>, modelagem relacional 3FN em <strong>PostgreSQL / DBeaver</strong> e lógica de programação, incluindo autoria de apostilas, laboratórios SQL e code reviews individuais.</li>
          <li>Atuação remota noturna na <strong>Firjan SENAI</strong> na turma de Sistemas Computacionais em Rede, ministrando <strong>Sistemas Operacionais, Virtualização (VirtualBox), Segurança da Informação e Fundamentos de Redes (topologias e Cisco Packet Tracer)</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Desenvolvedor Back-End &amp; Full-Stack - MVP Corporativo Carl Zeiss Vision</div>
        <div class="entry-meta">Serratec (Residência em TIC / Engenharia de Software - 790 h) | Fev 2026 - Jul 2026 | Petrópolis, RJ</div>
        <ul class="bullets">
          <li>Construção de API REST corporativa em <strong>Java 17, Spring Boot e PostgreSQL</strong> em squad Scrum de 11 desenvolvedores sob demanda da <strong>Carl Zeiss Vision</strong> para automatizar a leitura de receitas oftálmicas e recomendação de lentes.</li>
          <li>Integração assíncrona não-bloqueante via <strong>Spring WebFlux (WebClient)</strong> com pipeline OCR/RAG (n8n), autenticação stateless <strong>JWT com RBAC em 3 perfis</strong>, auditoria de sessão por IP, máquina de estados comercial e documentação OpenAPI/Swagger.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">PROJETOS AUTORAIS &amp; ESTUDOS DE CASO EM BACK-END &amp; CLOUD</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Serviço Cloud-Native de Conciliação Financeira na AWS - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | PostgreSQL | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li>Ingestão assíncrona de lotes financeiros via padrão <strong>Claim-Check</strong> (uploads S3 Presigned PUT acionando filas <strong>Amazon SQS + DLQ</strong>) e parser CSV em streaming O(1) com chave idempotente SHA-256 sob Arquitetura Hexagonal (10 regras ArchUnit).</li>
          <li>Infraestrutura provisionada em <strong>5 módulos Terraform AWS</strong> com deploy keyless via GitHub OIDC, relatórios auditáveis OpenPDF/CSV e <strong>47 testes de integração</strong> em LocalStack + PostgreSQL Testcontainers (<strong>92,8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Motor Distribuído de Reservas Aéreas &amp; Saga de Pagamentos - <a href="https://github.com/DevYuriVieira/skybook-backend">github.com/DevYuriVieira/skybook-backend</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | Arquitetura Hexagonal (ArchUnit) | Redis Lua | PostgreSQL | PITest | JaCoCo</div>
        <ul class="bullets">
          <li>Eliminação de double-booking e de conexões JDBC retidas em chamadas externas ao longo de 13 módulos Hexagonais usando locks ordenados em <strong>Redis Lua + PostgreSQL FOR UPDATE</strong>, <strong>Saga de Pagamento em 3 etapas</strong> e Outbox CloudEvents.</li>
          <li>Criptografia PII AES-256-GCM e passes assinados via HMAC-SHA256, apoiados por suíte de <strong>258+ testes automatizados</strong> com <strong>95,5% de cobertura JaCoCo</strong> e <strong>92% em testes de mutação PITest</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Sistema Distribuído de Logística &amp; Transactional Outbox - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit | k6</div>
        <ul class="bullets">
          <li>Consistência transacional entre banco e mensageria em 28 endpoints DDD por meio de <strong>Transactional Outbox no RabbitMQ</strong> (Publisher Confirms, Retry TTL e DLQ), consumidores idempotentes, concorrência <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code> e Keycloak OIDC.</li>
          <li>Rastreamento distribuído W3C Jaeger, <strong>300 testes automatizados no xUnit</strong> (166 unitários + 134 integração com Testcontainers) e vazão sustentada de <strong>278 req/s ACID</strong> aferida no k6.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Motor Edge ANPR/LPR de Baixa Latência &amp; Offline-First - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# | .NET | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li>Reconhecimento local de placas veiculares com <strong>ONNX Runtime</strong>, caminhos críticos zero-allocation baseados em <code>Span&lt;T&gt;</code>, cache em memória lock-free via <code>FrozenDictionary</code> e persistência durável em <strong>SQLite WAL + Outbox</strong>.</li>
          <li>Normalização Mercosul aferida em <strong>22,05 ns (0 B alocados)</strong> no BenchmarkDotNet, latência P95 ponta a ponta de <strong>1,135 ms</strong> e cobertura de <strong>180 testes automatizados</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Coordenação Distribuída de Vagas &amp; Multi-Tenancy - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# | .NET | Redis Lua | PostgreSQL Row-Level Security (RLS) | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li>Controle concorrente de alocação espacial via algoritmo A* (120 vagas em 3 pisos), <strong>leases atômicos no Redis Lua com fencing tokens</strong>, telemetria IoT MQTT e isolamento multi-tenant <strong>PostgreSQL FORCE RLS</strong>, alcançando <strong>6.847 req/s (P95 5,33 ms)</strong> e 106 testes.</li>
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
        <div class="edu-title">Residência em TIC 12 - Java &amp; Banco de Dados (120 h) - <span class="edu-meta">Universidade Estadual do Ceará (UECE) | Out 2025 - Dez 2025</span></div>
      </div>
      <div class="edu-item">
        <div class="edu-title">Bacharelado em Engenharia de Produção - <span class="edu-meta">Universidade Estácio de Sá | 2017 - 2022</span></div>
      </div>
      <ul class="cert-list">
        <li><strong>Containers na Prática (Docker &amp; CI/CD)</strong> - Mackenzie &nbsp;|&nbsp; <strong>Agentes Inteligentes com IA (LangGraph &amp; MCP)</strong> - PUC-Rio &nbsp;|&nbsp; <strong>Cloud Aplicada</strong> - Venturus</li>
        <li><strong>Fundamentos em Teste de Software</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>SQL Avançado</strong> - Matera &nbsp;|&nbsp; <strong>PO &amp; Scrum Master</strong> - FEST / T2M &nbsp;|&nbsp; <strong>Python &amp; Django (168 h)</strong> - Senac</li>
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
        Back-End Software Engineer (open to <strong>Junior and Mid-Level</strong> roles) holding a Postgraduate degree in Software Engineering, a B.S. in Industrial Engineering, and <strong>910+ hours</strong> of practical software residency. Hands-on corporate API and technical teaching experience (<strong>Carl Zeiss Vision MVP, SENAI/FAETEC, and Work-Fitness</strong>), focused on <strong>Java 17/21 (Spring Boot, JPA/Hibernate, WebFlux)</strong> and <strong>C# / .NET (ASP.NET Core, EF Core)</strong>, relational modeling in <strong>PostgreSQL</strong>, resilient messaging (<strong>RabbitMQ, AWS SQS, Redis</strong>), and <strong>AWS infrastructure (Docker, Terraform, CI/CD)</strong>.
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
        <div class="entry-title">Full-Stack Developer / Domain &amp; DevOps (Freelance) - <a href="https://viniciusantos.vercel.app">Work-Fitness (viniciusantos.vercel.app)</a></div>
        <div class="entry-meta">Live Commercial Platform | Oct 2026 - Present | Remote</div>
        <ul class="bullets">
          <li>Domain modeling of a framework-independent clinical calculation engine under <strong>Clean Architecture (TypeScript)</strong>, enforcing deterministic business rules verified by <strong>217 automated unit and E2E tests</strong>.</li>
          <li>Production deployment standardized on multi-stage <strong>Docker + Nginx</strong> containers with hardened HTTP security headers (CSP/HSTS), static asset compression, and GitHub Actions CI/CD gates.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End Programming &amp; IT Instructor - Firjan SENAI / FAETEC</div>
        <div class="entry-meta">Firjan SENAI / FAETEC | Aug 2026 - Present (Part-Time Evening · Remote) | Brazil</div>
        <ul class="bullets">
          <li>Practical instruction in <strong>Java</strong> OOP, layered <strong>Spring Boot RESTful APIs</strong>, 3NF relational modeling in <strong>PostgreSQL / DBeaver</strong>, and programming logic, authoring study guides, SQL labs, and individual code reviews.</li>
          <li>Remote evening instruction at <strong>Firjan SENAI</strong> for the Networked Computing Systems cohort, teaching <strong>Operating Systems, Virtualization (VirtualBox), Information Security, and Networking Fundamentals (topologies and Cisco Packet Tracer)</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Back-End &amp; Full-Stack Developer - Carl Zeiss Vision Corporate MVP</div>
        <div class="entry-meta">Serratec (ICT / Software Engineering Residency - 790 h) | Feb 2026 - Jul 2026 | Petrópolis, Brazil</div>
        <ul class="bullets">
          <li>Developed a corporate REST API in <strong>Java 17, Spring Boot, and PostgreSQL</strong> within an 11-developer agile Scrum squad under demand for <strong>Carl Zeiss Vision</strong> to automate optical prescription intake and lens recommendations.</li>
          <li>Asynchronous non-blocking integration via <strong>Spring WebFlux (WebClient)</strong> to an n8n OCR/RAG pipeline, 3-role stateless <strong>JWT RBAC</strong>, IP session auditing, commercial order state transitions, and OpenAPI/Swagger contracts.</li>
        </ul>
      </div>
    </section>

    <section class="section page-break">
      <h2 class="section-title">AUTHORIAL BACK-END &amp; CLOUD ENGINEERING CASE STUDIES</h2>

      <div class="entry">
        <div class="entry-title">LedgerPulse - Cloud-Native AWS Financial Reconciliation Service - <a href="https://github.com/DevYuriVieira/LedgerPulse">github.com/DevYuriVieira/LedgerPulse</a></div>
        <div class="entry-meta">Java 21 | Spring Boot | AWS (S3, SQS, DLQ) | Terraform (IaC) | PostgreSQL | Testcontainers | OpenTelemetry</div>
        <ul class="bullets">
          <li>Asynchronous financial batch processing using a <strong>Claim-Check pipeline</strong> (S3 Presigned PUT uploads triggering <strong>Amazon SQS + DLQ</strong> events) and an O(1) streaming CSV parser with SHA-256 idempotency guarded by 10 ArchUnit rules.</li>
          <li>AWS infrastructure codified across <strong>5 modular Terraform modules</strong> with keyless GitHub OIDC CI/CD, tamper-evident OpenPDF/CSV reports, and <strong>47 integration tests</strong> on LocalStack + PostgreSQL Testcontainers (<strong>92.8% JaCoCo</strong>).</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">Skybook - Distributed Airline Reservation &amp; Payment Saga API - <a href="https://github.com/DevYuriVieira/skybook-backend">github.com/DevYuriVieira/skybook-backend</a></div>
        <div class="entry-meta">Java 21 (Virtual Threads) | Spring Boot | Hexagonal Architecture (ArchUnit) | Redis Lua | PostgreSQL | PITest | JaCoCo</div>
        <ul class="bullets">
          <li>Eliminated seat double-booking and held JDBC locks during external payment calls across 13 Hexagonal modules via ordered <strong>Redis Lua + PostgreSQL FOR UPDATE</strong> locks, a <strong>3-step Payment Saga</strong>, and a CloudEvents Outbox.</li>
          <li>AES-256-GCM PII encryption and HMAC-SHA256 signed boarding passes backed by <strong>258+ automated tests</strong> achieving <strong>95.5% JaCoCo coverage</strong> and a <strong>92% PITest mutation score</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">FleetOps API - Distributed Logistics &amp; Transactional Outbox API - <a href="https://github.com/DevYuriVieira/fleetops-api">github.com/DevYuriVieira/fleetops-api</a></div>
        <div class="entry-meta">C# | .NET (ASP.NET Core) | EF Core | PostgreSQL | RabbitMQ | Keycloak OIDC | OpenTelemetry | xUnit | k6</div>
        <ul class="bullets">
          <li>Transactional consistency across 28 DDD endpoints using a <strong>RabbitMQ Transactional Outbox</strong> (Publisher Confirms, TTL retries, DLQ), idempotent consumers, <code>xmin</code> + <code>FOR UPDATE SKIP LOCKED</code> concurrency, and Keycloak OIDC.</li>
          <li>Distributed W3C Jaeger tracing, <strong>300 xUnit automated tests</strong> (166 unit + 134 Testcontainers integration), and <strong>278 sustained ACID req/s</strong> verified under k6 load testing.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">GateSight - Low-Latency Offline-First Edge ANPR/LPR Engine - <a href="https://github.com/DevYuriVieira/GateSight">github.com/DevYuriVieira/GateSight</a></div>
        <div class="entry-meta">C# | .NET | ONNX Runtime | SQLite WAL | FrozenDictionary | Span&lt;T&gt; | BenchmarkDotNet | xUnit</div>
        <ul class="bullets">
          <li>Embedded vehicle license-plate inference engine built on <strong>ONNX Runtime</strong>, zero-allocation <code>Span&lt;T&gt;</code> hot paths, lock-free <code>FrozenDictionary</code> policy caching, and durable local <strong>SQLite WAL + Outbox</strong> storage.</li>
          <li>Plate normalization measured at <strong>22.05 ns (0 B allocated)</strong> in BenchmarkDotNet, <strong>1.135 ms P95</strong> end-to-end latency, and <strong>180 automated xUnit tests</strong>.</li>
        </ul>
      </div>

      <div class="entry">
        <div class="entry-title">ParkMesh - Distributed Bay Lease Coordination &amp; Multi-Tenant API - <a href="https://github.com/DevYuriVieira/parkmesh">github.com/DevYuriVieira/parkmesh</a></div>
        <div class="entry-meta">C# | .NET | Redis Lua | PostgreSQL Row-Level Security (RLS) | MQTT | SignalR | Testcontainers | xUnit</div>
        <ul class="bullets">
          <li>Concurrent parking allocation engine combining a 3-floor A* spatial graph, atomic <strong>Redis Lua fencing-token leases</strong>, MQTT IoT telemetry, and <strong>PostgreSQL FORCE RLS</strong> multi-tenancy, reaching <strong>6,847 req/s (5.33 ms P95)</strong> across 106 tests.</li>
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
        <li><strong>Containers in Practice (Docker &amp; CI/CD)</strong> - Mackenzie &nbsp;|&nbsp; <strong>Building Intelligent AI Agents (LangGraph &amp; MCP)</strong> - PUC-Rio &nbsp;|&nbsp; <strong>Applied Cloud Computing</strong> - Venturus</li>
        <li><strong>Software Testing Fundamentals</strong> - Instituto Eldorado &nbsp;|&nbsp; <strong>Advanced SQL</strong> - Matera &nbsp;|&nbsp; <strong>PO &amp; Scrum Master</strong> - FEST / T2M &nbsp;|&nbsp; <strong>Python &amp; Django (168 h)</strong> - Senac</li>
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

function enhanceEditorialHtml(html) {
  // 1. Technical skills: convert inline rows into crisp 2-column label/value grid (linear DOM = 100% ATS-safe)
  let out = html.replace(
    /<div class="sk-row"><span class="sk-label">([^<]+?):<\/span>\s*([\s\S]*?)<\/div>/g,
    (_, label, items) => {
      const cleanItems = items.trim().replace(/\s*\|\s*/g, ' · ');
      return `<div class="sk-row"><span class="sk-label">${label.trim()}</span><span class="sk-items">${cleanItems}</span></div>`;
    }
  );

  // 2. Entry titles: emphasize short primary title in bold black and lighten secondary subtitle/link for clear visual hierarchy
  out = out.replace(/<div class="entry-title">([\s\S]*?)<\/div>/g, (full, inner) => {
    const trimmed = inner.trim();
    const sepIdx = trimmed.indexOf(' - ');
    if (sepIdx === -1) return full;
    const primary = trimmed.slice(0, sepIdx).trim();
    const rest = trimmed.slice(sepIdx + 3).trim();
    return `<div class="entry-title">${primary} <span class="entry-title__sub">· ${rest}</span></div>`;
  });

  // 3. Experience lines ("Org | Period [(Modality)] | Location"):
  //    Keep Org + Location (+ optional evening/remote tag) on left; ONLY clean date range aligned on right for crisp vertical symmetry.
  out = out.replace(/<div class="entry-meta">([^<]+)<\/div>/g, (full, inner) => {
    const parts = inner.split(' | ').map((p) => p.trim());
    const looksLikeDateLine =
      parts.length === 3 &&
      /\b202\d\b|Atual|Present/i.test(parts[1]);
    if (looksLikeDateLine) {
      const parenMatch = parts[1].match(/^(.+?)\s*(\([^)]+\))$/);
      const pureDate = parenMatch ? parenMatch[1].trim() : parts[1];
      const extraTag = parenMatch ? ` ${parenMatch[2]}` : '';
      return `<div class="entry-meta--split"><span class="entry-meta__org">${parts[0]} · ${parts[2]}${extraTag}</span><span class="entry-meta__when">${pureDate}</span></div>`;
    }
    return `<div class="entry-meta">${inner.replace(/\s*\|\s*/g, ' · ')}</div>`;
  });

  // 4. Education rows ("Degree - <span class='edu-meta'>Institution | Period</span>"):
  //    Keep Degree (bold) + Institution (regular slate) on left; ONLY date range aligned on right for clean symmetry.
  out = out.replace(
    /<div class="edu-title">([^<]+?)\s*-\s*<span class="edu-meta">([^<]+)<\/span><\/div>/g,
    (_, degree, meta) => {
      const metaParts = meta.split(' | ').map((p) => p.trim());
      if (metaParts.length === 2) {
        return `<div class="edu-title"><span class="edu-title__left">${degree.trim()} <span class="edu-title__inst">· ${metaParts[0]}</span></span><span class="edu-meta">${metaParts[1]}</span></div>`;
      }
      return `<div class="edu-title"><span class="edu-title__left">${degree.trim()}</span><span class="edu-meta">${meta.replace(/\s*\|\s*/g, ' · ')}</span></div>`;
    }
  );

  return out;
}

const PDF_FOOTER_TEMPLATE = `
  <div style="width:100%; padding:0 38px 6px 38px; display:flex; justify-content:space-between; align-items:center; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif; font-size:7.2pt; color:#94a3b8; border-top:0.5px solid #f1f5f9;">
    <span>Yuri Vieira Teixeira · devyurivieira.vercel.app</span>
    <span><span class="pageNumber"></span> / <span class="totalPages"></span></span>
  </div>
`;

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
      await page.setContent(enhanceEditorialHtml(t.html), { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const outPath = path.join(ASSETS_DIR, t.filename);
      await page.pdf({
        path: outPath,
        format: 'A4',
        printBackground: true,
        displayHeaderFooter: true,
        headerTemplate: '<div></div>',
        footerTemplate: PDF_FOOTER_TEMPLATE,
      });
      await page.close();
      const sizeKb = (fs.statSync(outPath).size / 1024).toFixed(1);
      console.log(`Generated: ${outPath} (${sizeKb} kB)`);
    }
  } finally {
    await browser.close();
  }
}

generateAllSixCvs().catch((err) => {
  console.error(err);
  process.exit(1);
});
