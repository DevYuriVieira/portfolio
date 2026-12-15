import { SupportedLang } from '@core';

export interface AdrConsequences {
  readonly positive: readonly string[];
  readonly negative: readonly string[];
}

export interface AdrRecord {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly status: 'Accepted' | 'Superseded' | 'Proposed';
  readonly statusLabel: string;
  readonly date: string;
  readonly deciders: string;
  readonly category: string;
  readonly context: string;
  readonly decision: string;
  readonly consequences: AdrConsequences;
  readonly alternatives: readonly string[];
}

export interface AdrModalLabels {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly searchPlaceholder: string;
  readonly searchAriaLabel: string;
  readonly copyMarkdown: string;
  readonly copied: string;
  readonly copyAria: string;
  readonly copiedAria: string;
  readonly closeAria: string;
  readonly navListAria: string;
  readonly detailRegionAria: string;
  readonly emptySearch: string;
  readonly dateLabel: string;
  readonly categoryLabel: string;
  readonly decidersLabel: string;
  readonly section1Title: string;
  readonly section2Title: string;
  readonly section3Title: string;
  readonly positiveTitle: string;
  readonly negativeTitle: string;
  readonly section4Title: string;
}

export const ADR_MODAL_LABELS: Record<SupportedLang, AdrModalLabels> = {
  'pt-BR': {
    eyebrow: 'ARQUITETURA FRONT-END & PADRÕES DE QUALIDADE',
    title: 'Registros de Decisões Arquiteturais (ADRs)',
    subtitle:
      'RFCs formais de engenharia documentando trade-offs técnicos, invariantes de arquitetura e princípios inegociáveis de design deste portfólio.',
    searchPlaceholder: 'Filtrar ADRs por palavra-chave...',
    searchAriaLabel: 'Filtrar Registros de Decisões Arquiteturais',
    copyMarkdown: 'Copiar Markdown',
    copied: 'Copiado!',
    copyAria: 'Copiar ADR atual como Markdown',
    copiedAria: 'ADR copiado para a área de transferência',
    closeAria: 'Fechar modal de Registros de Decisões Arquiteturais',
    navListAria: 'Lista de Registros de Decisões Arquiteturais',
    detailRegionAria: 'Detalhes do Registro de Decisão Arquitetural',
    emptySearch: 'Nenhum registro arquitetural corresponde aos seus critérios de busca.',
    dateLabel: 'Data:',
    categoryLabel: 'Categoria:',
    decidersLabel: 'DECISORES & GOVERNANÇA:',
    section1Title: '1. Contexto & Definição do Problema',
    section2Title: '2. Decisão Arquitetural',
    section3Title: '3. Consequências & Trade-offs',
    positiveTitle: 'Invariantes Positivas (Ganhos)',
    negativeTitle: 'Trade-offs & Restrições',
    section4Title: '4. Alternativas Consideradas & Justificativa de Rejeição',
  },
  en: {
    eyebrow: 'FRONT-END ARCHITECTURE & QUALITY STANDARDS',
    title: 'Architectural Decision Records (ADRs)',
    subtitle:
      'Formal engineering RFCs documenting technical trade-offs, architecture invariants, and non-negotiable design principles of this portfolio.',
    searchPlaceholder: 'Filter ADRs by keyword...',
    searchAriaLabel: 'Filter Architectural Decision Records',
    copyMarkdown: 'Copy Markdown',
    copied: 'Copied!',
    copyAria: 'Copy current ADR as Markdown',
    copiedAria: 'ADR copied to clipboard',
    closeAria: 'Close Architectural Decision Records modal',
    navListAria: 'Architectural Decision Records list',
    detailRegionAria: 'ADR detail view',
    emptySearch: 'No architectural records match your filter criteria.',
    dateLabel: 'Date:',
    categoryLabel: 'Category:',
    decidersLabel: 'DECIDERS & GOVERNANCE:',
    section1Title: '1. Context & Problem Statement',
    section2Title: '2. Architectural Decision',
    section3Title: '3. Consequences & Trade-offs',
    positiveTitle: 'Positive Invariants (Gains)',
    negativeTitle: 'Trade-offs & Constraints',
    section4Title: '4. Alternatives Considered & Rejection Rationale',
  },
  es: {
    eyebrow: 'ARQUITECTURA FRONT-END & ESTÁNDARES DE CALIDAD',
    title: 'Registros de Decisiones Arquitectónicas (ADRs)',
    subtitle:
      'RFCs formales de ingeniería que documentan trade-offs técnicos, invariantes de arquitectura y principios innegociables de diseño de este portafolio.',
    searchPlaceholder: 'Filtrar ADRs por palabra clave...',
    searchAriaLabel: 'Filtrar Registros de Decisiones Arquitectónicas',
    copyMarkdown: 'Copiar Markdown',
    copied: '¡Copiado!',
    copyAria: 'Copiar ADR actual como Markdown',
    copiedAria: 'ADR copiado al portapapeles',
    closeAria: 'Cerrar modal de Registros de Decisiones Arquitectónicas',
    navListAria: 'Lista de Registros de Decisiones Arquitectónicas',
    detailRegionAria: 'Vista detallada del Registro de Decisión Arquitectónica',
    emptySearch: 'Ningún registro arquitectónico coincide con los criterios de búsqueda.',
    dateLabel: 'Fecha:',
    categoryLabel: 'Categoría:',
    decidersLabel: 'DECISORES & GOBERNANZA:',
    section1Title: '1. Contexto & Definición del Problema',
    section2Title: '2. Decisión Arquitectónica',
    section3Title: '3. Consecuencias & Trade-offs',
    positiveTitle: 'Invariantes Positivas (Ganancias)',
    negativeTitle: 'Trade-offs & Restricciones',
    section4Title: '4. Alternativas Consideradas & Justificación de Rechazo',
  },
};

export const PORTFOLIO_ADRS_I18N: Record<SupportedLang, readonly AdrRecord[]> = {
  'pt-BR': [
    {
      id: 'adr-001',
      code: 'ADR-001',
      title: 'Arquitetura de Estado Reativo Puro via Angular Signals e Estratégia OnPush',
      status: 'Accepted',
      statusLabel: 'Aceito',
      date: '2026-02',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Arquitetura',
      context:
        'Aplicações Angular historicamente dependiam do Zone.js para interceptar APIs assíncronas e disparar ciclos de detecção de mudanças top-down na árvore de componentes. Em interfaces interativas em tempo real com cenas WebGL Three.js e interações rápidas, a reavaliação top-down consome tempo de frame precioso e gera microtravamentos.',
      decision:
        'Executar o Angular 22 em modo nativamente zoneless (sem zone.js no bundle nem nos polyfills), padronizando o estado em Angular Signals (signal, computed, effect) combinados com ChangeDetectionStrategy.OnPush em 100% dos componentes.',
      consequences: {
        positive: [
          'Zero ciclos desnecessários de detecção de mudanças durante quadros de animação',
          'Fluxo unidirecional determinístico sem erros de change-after-checked',
          'Remoção completa do overhead de monkey-patching e tamanho de bundle do zone.js',
          'Memoização automática de derivações computacionais via computed()',
        ],
        negative: [
          'Exige disciplina rigorosa para evitar mutação de estado fora das fronteiras de signals',
          'Descarta data bindings legados bidirecionais (banana-in-a-box) em formulários compostos',
        ],
      },
      alternatives: [
        'NgRx Store / ComponentStore: Rejeitado devido ao boilerplate excessivo e peso adicional de bundle para uma SPA.',
        'Serviços baseados em RxJS Subject: Rejeitado em favor dos Signals pelo menor custo cognitivo e melhor ergonomia nos templates.',
      ],
    },
    {
      id: 'adr-002',
      code: 'ADR-002',
      title: 'Design Tokens CSS Zero-Runtime e Encapsulamento Modular BEM',
      status: 'Accepted',
      statusLabel: 'Aceito',
      date: '2026-02',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Estilização',
      context:
        'Soluções CSS-in-JS e abstrações utilitárias pesadas adicionam custo de parsing em runtime, injeção dinâmica de tags style e acoplamento a ferramentas. O portfólio precisa de troca imediata de tokens visuais, filtros de acessibilidade combináveis e conformidade com contraste WCAG 2.1 AA/AAA sem custo de execução em JavaScript.',
      decision:
        'Adotar uma arquitetura de design tokens em duas camadas: mapas de tokens SCSS em tempo de compilação gerando variáveis CSS nativas (--bg-*, --text-*, --space-*), aplicadas sob metodologia BEM (Block Element Modifier) e filtros raiz compostos no elemento html.',
      consequences: {
        positive: [
          'Zero penalidade de runtime JavaScript para resolução de estilos e layout',
          'Troca instantânea de contraste e daltonismo via variáveis CSS nativas sem re-renderizar componentes',
          'Composição limpa de filtros de acessibilidade no elemento raiz sem sobrescrever preferências',
          'Manutenibilidade direta sem lock-in em bibliotecas CSS-in-JS',
        ],
        negative: [
          'Exige higiene rigorosa na nomenclatura de classes para evitar divergência semântica',
          'Mapeamento inicial de design tokens requer curadoria arquitetural cuidadosa',
        ],
      },
      alternatives: [
        'Tailwind CSS: Rejeitado para garantir controle total sobre tokens CSS puros e zero dependência de abstrações utilitárias.',
        'Emotion / Styled-Components: Rejeitado pela latência de injeção dinâmica de estilos no DOM e custo no bundle.',
      ],
    },
    {
      id: 'adr-003',
      code: 'ADR-003',
      title: 'Engenharia de Qualidade Determinística com Vitest e Testes Baseados em Propriedades',
      status: 'Accepted',
      statusLabel: 'Aceito',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Qualidade',
      context:
        'Testes unitários tradicionais frequentemente validam detalhes triviais de implementação em vez de invariantes matemáticas, limites de erro e contratos de acessibilidade. Isso gera estatísticas enganosas de cobertura enquanto deixa fluxos reais vulneráveis a regressões.',
      decision:
        'Adotar o Vitest com execução ESM pura, cobrindo lógica de domínio, grafos de signals reativos, interações de acessibilidade (foco, regiões ARIA live) e catálogos de internacionalização com zero testes instáveis (flaky).',
      consequences: {
        positive: [
          'Feedback rápido em 38 suítes unitárias e baseadas em propriedades no Vitest (202 testes)',
          'Suítes E2E no Playwright cobrindo fluxos reais, auditoria Axe-core WCAG 2.1 AA, segurança, PWA e regressão visual',
          'Isolamento estrito de APIs de navegador (PerformanceObserver, WebGL, ServiceWorker)',
          'Validação determinística executada no CI (GitHub Actions) antes de qualquer merge',
        ],
        negative: [
          'Demanda disciplina em mocks de globais de navegador no ambiente de testes Node',
          'Exige maior rigor inicial de autoria em comparação a testes rasos de renderização',
        ],
      },
      alternatives: [
        'Jest com ts-jest: Rejeitado devido ao tempo lento de compilação ESM e fragilidade com polyfills.',
        'Cypress Component Runner: Rejeitado para testes unitários devido ao overhead desnecessário de subir instâncias do navegador.',
      ],
    },
    {
      id: 'adr-004',
      code: 'ADR-004',
      title: 'Pipeline de Renderização WebGL Desacoplado com Gating por IntersectionObserver e Orçamento de Frames',
      status: 'Accepted',
      statusLabel: 'Aceito',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Performance',
      context:
        'Integrar telas 3D interativas (Neural Canvas Three.js) com seções densas de conteúdo pode saturar a thread principal e drenar bateria de dispositivos móveis se o loop de requestAnimationFrame continuar rodando fora do campo de visão.',
      decision:
        'Aproveitar o runtime zoneless do Angular 22 para que requestAnimationFrame não dispare detecção de mudanças, reutilizar vetores pré-alocados no raycasting (zero alocações por frame), suspender o loop via IntersectionObserver e evento portfolio:a11y-motion quando oculto ou em movimento reduzido, e omitir WebGL em viewports menores que 768px.',
      consequences: {
        positive: [
          'Zero alocações de heap por frame no loop de raycasting, evitando pausas de Garbage Collector',
          'Zero consumo de GPU quando o canvas sai da viewport ou quando o usuário ativa movimento reduzido',
          'Carregamento mais leve em dispositivos móveis ao dispensar inicialização WebGL abaixo de 768px',
          'Descarte explícito de geometria, materiais e renderer no OnDestroy prevenindo vazamento de VRAM',
        ],
        negative: [
          'Requer manter duas camadas visuais distintas (WebGL 3D versus fallback estático)',
          'Exige gerenciamento manual na destruição do ciclo de vida dos componentes',
        ],
      },
      alternatives: [
        'CSS 3D Transforms: Rejeitado pela impossibilidade de renderizar redes de partículas matemáticas dinâmicas.',
        'Canvas 2D HTML5: Rejeitado pela incapacidade de utilizar shaders de GPU para efeitos de profundidade.',
      ],
    },
    {
      id: 'adr-005',
      code: 'ADR-005',
      title: 'Arquitetura Web Progressiva Offline-First com Orçamento de Bytes e Atualizações Silenciosas',
      status: 'Accepted',
      statusLabel: 'Aceito',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Resiliência',
      context:
        'Aplicações web modernas precisam oferecer carregamento instantâneo e resiliência total contra falhas de rede, conexões móveis instáveis e latências de CDN.',
      decision:
        'Implementar o Service Worker nativo do Angular (@angular/service-worker) com estratégia dual de cache: Cache-First para ativos imutáveis com hash e Network-First para manifestos dinâmicos, com polling silencioso de atualizações a cada 5 minutos.',
      consequences: {
        positive: [
          'Visitas recorrentes em menos de 100ms servidas diretamente pelo cache do service worker',
          'Atualizações de versão do cliente sem downtime e de forma transparente ao usuário',
          'Instalabilidade PWA completa em sistemas operacionais desktop e mobile',
          'Navegação e consulta de cases totalmente funcionais sem conexão com a internet',
        ],
        negative: [
          'Invalidação de cache exige hashes estritos nos nomes de arquivos em produção',
          'Ciclos de vida de service worker introduzem etapas assíncronas de upgrade',
        ],
      },
      alternatives: [
        'Script customizado com Workbox: Rejeitado para evitar dependências externas e usar a integração nativa do Angular CLI.',
        'Apenas headers HTTP de cache: Rejeitado pela incapacidade de funcionar offline ou permitir instalação como PWA.',
      ],
    },
    {
      id: 'adr-006',
      code: 'ADR-006',
      title: 'Code-Splitting de Dicionários i18n Sob Demanda, Pilha de Foco LIFO e Pré-Renderização Estática de Open Graph',
      status: 'Accepted',
      statusLabel: 'Aceito',
      date: '2026-12',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Arquitetura & SEO',
      context:
        'Carregar estaticamente todos os dicionários de estudos de caso (PT-BR, EN e ES) inflava o chunk de Projetos (~378 kB brutos), modais empilhados (CaseStudyModal + Lightbox) exigiam isolamento estrito de Tab/Shift+Tab, cabeçalhos CSP precisavam eliminar unsafe-eval sem quebrar WebAssembly e links /projects/:id precisavam de metadados Open Graph legíveis por crawlers sem executar JavaScript.',
      decision:
        'Dividir projects.data.en e projects.data.es via dynamic import() sob demanda mantendo PT-BR síncrono (~45% menos peso bruto no chunk de Projetos), adicionar pilha LIFO activeModalStack em ModalA11yDirective, endurecer script-src no Vercel para wasm-unsafe-eval e pré-renderizar HTML estático por rota /projects/<id> no pós-build (preservando o index.html raiz intacto para o ngsw.json do PWA).',
      consequences: {
        positive: [
          'Redução de ~170 kB brutos no carregamento inicial da seção de Projetos (~45% menor)',
          'Isolamento completo de foco por teclado em diálogos empilhados e restauração exata ao botão de origem',
          'Bloqueio de eval()/new Function() arbitrários em CSP mantendo suporte WebAssembly ao VLibras',
          'Previews ricos e individuais no LinkedIn/WhatsApp/Slack para cada link /projects/<id> sem custo de servidor SSR',
        ],
        negative: [
          'Exige script pós-build determinístico integrado ao comando npm run build',
          'Requer sincronia entre o sinal allRawProjects e o idioma ativo ao carregar chunks assíncronos',
        ],
      },
      alternatives: [
        'Angular SSR completo na Vercel: Rejeitado para preservar hospedagem estática instantânea em CDN e orçamento zero de cold start.',
        'Manter os 3 idiomas no bundle principal de Projetos: Rejeitado por penalizar o visitante que consome apenas 1 idioma.',
      ],
    },
  ],
  en: [
    {
      id: 'adr-001',
      code: 'ADR-001',
      title: 'Pure Reactive State Architecture via Angular Signals and OnPush Strategy',
      status: 'Accepted',
      statusLabel: 'Accepted',
      date: '2026-02',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Architecture',
      context:
        'Angular applications historically depended on Zone.js to intercept asynchronous APIs and execute top-down change detection cycles across the component tree. In real-time interactive interfaces featuring Three.js WebGL scenes and rapid user interactions, top-down tree re-evaluation consumes valuable frame budget and creates micro-stutters.',
      decision:
        'Run Angular 22 natively zoneless (no zone.js in the bundle or polyfills), standardizing state on Angular Signals (signal, computed, effect) paired with ChangeDetectionStrategy.OnPush across 100% of components.',
      consequences: {
        positive: [
          'Zero unnecessary template change detection cycles during animation frames',
          'Deterministic unidirectional data flow with zero change-after-checked errors',
          'Complete removal of zone.js monkey-patching overhead and bundle footprint',
          'Automatic memoization of derived state via computed()',
        ],
        negative: [
          'Requires rigorous discipline to avoid state mutation outside of signal boundaries',
          'Precludes legacy two-way banana-in-a-box bindings in complex compound inputs',
        ],
      },
      alternatives: [
        'NgRx Store / ComponentStore: Rejected due to significant boilerplate and bundle overhead for a single-page application.',
        'RxJS Subject-driven services: Rejected in favor of Signals for lower cognitive load and seamless template ergonomics.',
      ],
    },
    {
      id: 'adr-002',
      code: 'ADR-002',
      title: 'Zero-Runtime CSS Design Tokens and BEM Modular Encapsulation',
      status: 'Accepted',
      statusLabel: 'Accepted',
      date: '2026-02',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Styling',
      context:
        'CSS-in-JS solutions and heavyweight utility layers add runtime script parsing costs, dynamic style tag injection, and tooling lock-in. The portfolio needs instant token switching, composable accessibility filters, and strict WCAG 2.1 AA/AAA contrast without JavaScript runtime styling overhead.',
      decision:
        'Adopt a dual-tier design token architecture: compile-time SCSS token maps generating native CSS custom properties (--bg-*, --text-*, --space-*), structured with BEM (Block Element Modifier) scoping and composable root filters on the html element.',
      consequences: {
        positive: [
          'Zero JavaScript runtime penalty for layout rendering and style resolution',
          'Instant contrast and color-vision adjustments via native CSS custom properties without component re-renders',
          'Composable accessibility filters on the root element without overriding sibling preferences',
          'Straightforward maintainability without CSS-in-JS runtime lock-in',
        ],
        negative: [
          'Requires diligent class naming hygiene to avoid semantic divergence',
          'Initial design token mapping requires thoughtful system-level curation',
        ],
      },
      alternatives: [
        'Tailwind CSS: Rejected to guarantee full vanilla CSS token control and zero utility abstraction lock-in.',
        'Emotion / Styled-Components: Rejected due to runtime DOM style injection latency and bundle tax.',
      ],
    },
    {
      id: 'adr-003',
      code: 'ADR-003',
      title: 'Deterministic Quality Engineering with Vitest and Property-Based Regressions',
      status: 'Accepted',
      statusLabel: 'Accepted',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Quality',
      context:
        'Traditional unit tests often assert trivial implementation details rather than mathematical invariants, error boundaries, and accessibility contracts. This creates deceptive coverage statistics while leaving user-facing workflows vulnerable to regressions.',
      decision:
        'Enforce Vitest with pure ESM execution, covering domain logic, reactive signal graphs, accessibility interactions (keyboard traps, ARIA live regions), and internationalization catalogs with zero flaky tests.',
      consequences: {
        positive: [
          'Fast feedback across 38 Vitest unit and property-based test suites (202 tests)',
          'Playwright E2E suites covering real user flows, Axe-core WCAG 2.1 AA audits, security, PWA, and visual regression',
          'Strict isolation of browser APIs (PerformanceObserver, WebGL, ServiceWorker)',
          'Deterministic checks enforced in GitHub Actions CI before any merge',
        ],
        negative: [
          'Demands mocking discipline for browser globals in Node test runners',
          'Higher upfront authoring rigor compared to trivial shallow rendering tests',
        ],
      },
      alternatives: [
        'Jest with ts-jest: Rejected due to sluggish ESM compilation times and polyfill fragility.',
        'Cypress Component Runner: Rejected for unit-level verification due to unnecessary browser launch overhead.',
      ],
    },
    {
      id: 'adr-004',
      code: 'ADR-004',
      title: 'Decoupled WebGL Render Pipeline with IntersectionObserver Gating and Frame Budgeting',
      status: 'Accepted',
      statusLabel: 'Accepted',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Performance',
      context:
        'Embedding 3D interactive canvases (Three.js Neural Canvas) alongside content-heavy sections can saturate the main thread and drain mobile battery if the requestAnimationFrame loop continues running when the canvas is outside the viewport.',
      decision:
        'Rely on Angular 22 native zoneless execution so requestAnimationFrame never triggers change detection, reuse pre-allocated raycasting scratch vectors (zero per-frame heap allocations), pause the loop via IntersectionObserver and portfolio:a11y-motion when off-screen or under reduced motion, and skip WebGL initialization on viewports below 768px.',
      consequences: {
        positive: [
          'Zero per-frame heap allocations during pointer raycasting, preventing GC stutter',
          'Zero GPU work when the canvas leaves the viewport or reduced motion is enabled',
          'Lighter mobile load by skipping WebGL initialization below 768px',
          'Explicit geometry, material, and renderer disposal on OnDestroy preventing VRAM leaks',
        ],
        negative: [
          'Requires managing two distinct visual presentation tiers (3D WebGL vs fallback)',
          'Demands manual hook management into component lifecycle destruction hooks',
        ],
      },
      alternatives: [
        'CSS 3D Transforms: Rejected because they cannot render dynamic mathematical particle node webs.',
        '2D HTML5 Canvas: Rejected due to inability to leverage GPU shader pipelines for depth effects.',
      ],
    },
    {
      id: 'adr-005',
      code: 'ADR-005',
      title: 'Offline-First Progressive Web Architecture with Byte-Budget and Silent Updates',
      status: 'Accepted',
      statusLabel: 'Accepted',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Resilience',
      context:
        'Modern web applications must provide instantaneous load times and complete resilience against network drops, spotty mobile connections, and CDN latencies.',
      decision:
        'Deploy the native Angular Service Worker (@angular/service-worker) with a dual caching model: Cache-First for content-hashed immutable static assets and Network-First for dynamic manifests, complemented by silent 5-minute update polling and window focus checks.',
      consequences: {
        positive: [
          'Sub-100ms repeat visits served directly from service worker cache',
          'Zero-downtime client version upgrades triggered seamlessly without user intervention',
          'Full PWA installability across desktop and mobile operating systems',
          'Complete offline functionality for portfolio browsing and case study review',
        ],
        negative: [
          'Cache invalidation requires strict hash-based asset naming in production builds',
          'Browser service worker lifecycles introduce asynchronous upgrade steps',
        ],
      },
      alternatives: [
        'Custom Workbox script: Rejected to eliminate unnecessary external dependencies and leverage native Angular CLI integration.',
        'Browser HTTP cache headers only: Rejected due to inability to function offline or support PWA installation.',
      ],
    },
    {
      id: 'adr-006',
      code: 'ADR-006',
      title: 'On-Demand i18n Chunk Splitting, LIFO Modal Focus Stack, and Static Open Graph Pre-Rendering',
      status: 'Accepted',
      statusLabel: 'Accepted',
      date: '2026-12',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Architecture & SEO',
      context:
        'Statically bundling all three case study dictionaries inflated the Projects chunk (~378 kB raw), stacked dialogs (CaseStudyModal + Lightbox) required strict Tab trap isolation, CSP headers needed to drop unsafe-eval without breaking WebAssembly widgets, and /projects/:id deep links lacked crawler-readable Open Graph cards on non-JS social bots.',
      decision:
        'Split projects.data.en and projects.data.es via on-demand dynamic import() while keeping default PT-BR synchronous (~45% raw size reduction), introduce a LIFO activeModalStack in ModalA11yDirective, tighten Vercel CSP script-src to wasm-unsafe-eval, and emit static /projects/<id>/index.html files post-build while keeping the root index.html untouched for PWA ngsw.json integrity.',
      consequences: {
        positive: [
          '~170 kB raw reduction on initial Projects section hydration (~45% smaller)',
          'Deterministic keyboard focus trapping across stacked modals with exact trigger focus restoration',
          'Blocks arbitrary eval()/new Function() XSS vectors while keeping WebAssembly enabled for VLibras',
          'Rich per-project social preview cards on LinkedIn/WhatsApp/Slack with zero SSR server runtime',
        ],
        negative: [
          'Adds a deterministic post-build TypeScript compilation step inside npm run build',
          'Requires reactive language effect coordination when switching into lazy-loaded locales',
        ],
      },
      alternatives: [
        'Full Angular SSR runtime on Vercel: Rejected to keep instant static edge caching with zero serverless cold starts.',
        'Static inline bundle of all 3 project locales: Rejected because 99% of sessions read a single language.',
      ],
    },
  ],
  es: [
    {
      id: 'adr-001',
      code: 'ADR-001',
      title: 'Arquitectura de Estado Reactivo Puro mediante Angular Signals y Estrategia OnPush',
      status: 'Accepted',
      statusLabel: 'Aceptado',
      date: '2026-02',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Arquitectura',
      context:
        'Las aplicaciones Angular dependían históricamente de Zone.js para interceptar APIs asíncronas y ejecutar ciclos de detección de cambios descendentes en el árbol de componentes. En interfaces interactivas en tiempo real con escenas Three.js WebGL, esto consume valioso presupuesto de frames y genera micro-pausas.',
      decision:
        'Ejecutar Angular 22 en modo nativamente zoneless (sin zone.js en el bundle ni en polyfills), estandarizando el estado con Angular Signals (signal, computed, effect) junto con ChangeDetectionStrategy.OnPush en el 100% de los componentes.',
      consequences: {
        positive: [
          'Cero ciclos innecesarios de detección de cambios durante frames de animación',
          'Flujo unidireccional determinista sin errores de change-after-checked',
          'Eliminación completa del overhead de monkey-patching y peso de bundle de zone.js',
          'Memoización automática de derivaciones computacionales mediante computed()',
        ],
        negative: [
          'Exige disciplina rigurosa para evitar mutación de estado fuera de signals',
          'Descarta bindings bidireccionales tradicionales (banana-in-a-box) en formularios complejos',
        ],
      },
      alternatives: [
        'NgRx Store / ComponentStore: Rechazado por boilerplate excesivo y sobrecarga de bundle para una SPA.',
        'Servicios basados en RxJS Subject: Rechazado en favor de Signals por menor costo cognitivo y mejor ergonomía.',
      ],
    },
    {
      id: 'adr-002',
      code: 'ADR-002',
      title: 'Tokens de Diseño CSS Zero-Runtime y Encapsulamiento Modular BEM',
      status: 'Accepted',
      statusLabel: 'Aceptado',
      date: '2026-02',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Estilización',
      context:
        'Las soluciones CSS-in-JS introducen costos de parsing de scripts en tiempo de ejecución e inyección dinámica de estilos. El portafolio necesita cambios inmediatos de tokens visuales, filtros de accesibilidad componibles y contraste WCAG 2.1 AA/AAA sin penalización de JavaScript en runtime.',
      decision:
        'Adoptar arquitectura de tokens en dos niveles: mapas SCSS en tiempo de compilación que generan variables CSS nativas (--bg-*, --text-*, --space-*), aplicadas bajo metodología BEM (Block Element Modifier) y filtros raíz compuestos en el elemento html.',
      consequences: {
        positive: [
          'Cero penalización de runtime JavaScript para renderizado de layout y estilos',
          'Ajustes instantáneos de contraste y daltonismo mediante variables CSS nativas sin re-renderizar componentes',
          'Composición limpia de filtros de accesibilidad en el elemento raíz sin sobrescribir preferencias',
          'Mantenibilidad directa sin dependencia de librerías CSS-in-JS',
        ],
        negative: [
          'Exige higiene diligente en nombres de clases para evitar divergencia semántica',
          'El mapeo inicial de tokens requiere planificación arquitectónica cuidadosa',
        ],
      },
      alternatives: [
        'Tailwind CSS: Rechazado para garantizar control total sobre tokens CSS puros sin utilidades externas.',
        'Emotion / Styled-Components: Rechazado por la latencia de inyección de estilos en el DOM y coste en bundle.',
      ],
    },
    {
      id: 'adr-003',
      code: 'ADR-003',
      title: 'Ingeniería de Calidad Determinista con Vitest y Regresiones Basadas en Propiedades',
      status: 'Accepted',
      statusLabel: 'Aceptado',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Calidad',
      context:
        'Las pruebas unitarias tradicionales a menudo verifican detalles triviales de implementación en lugar de invariantes matemáticas, límites de error y contratos de accesibilidad. Esto crea estadísticas engañosas de cobertura.',
      decision:
        'Aplicar Vitest con ejecución ESM pura, cubriendo lógica de dominio, grafos de signals reactivos, interacciones de accesibilidad (foco, regiones ARIA live) e internacionalización con cero pruebas inestables.',
      consequences: {
        positive: [
          'Ciclo rápido de ejecución en 38 suites unitarias y basadas en propiedades con Vitest (202 pruebas)',
          'Suites E2E en Playwright cubriendo flujos reales, auditoría Axe-core WCAG 2.1 AA, seguridad, PWA y regresión visual',
          'Aislamiento estricto de APIs de navegador (PerformanceObserver, WebGL, ServiceWorker)',
          'Validación determinista ejecutada en GitHub Actions CI antes de cada merge',
        ],
        negative: [
          'Demanda disciplina en mocks de objetos globales de navegador en entornos Node',
          'Mayor rigor inicial en la elaboración en comparación con pruebas superficiales',
        ],
      },
      alternatives: [
        'Jest con ts-jest: Rechazado por tiempos lentos de compilación ESM y fragilidad de polyfills.',
        'Cypress Component Runner: Rechazado para pruebas unitarias por la sobrecarga de navegadores completos.',
      ],
    },
    {
      id: 'adr-004',
      code: 'ADR-004',
      title: 'Pipeline de Renderizado WebGL Desacoplado con Gating por IntersectionObserver y Límite de Frames',
      status: 'Accepted',
      statusLabel: 'Aceptado',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Rendimiento',
      context:
        'Integrar canvas 3D interactivos (Three.js Neural Canvas) con secciones densas de contenido puede saturar el hilo principal y agotar la batería móvil si el bucle requestAnimationFrame sigue ejecutándose fuera de pantalla.',
      decision:
        'Aprovechar el runtime zoneless de Angular 22 para que requestAnimationFrame no dispare detección de cambios, reutilizar vectores preasignados en raycasting (cero asignaciones por frame), pausar el bucle mediante IntersectionObserver y portfolio:a11y-motion fuera de pantalla o con movimiento reducido, y omitir WebGL en móviles (<768px).',
      consequences: {
        positive: [
          'Cero asignaciones en heap por frame durante el raycasting, evitando pausas de Garbage Collector',
          'Cero consumo de GPU cuando el canvas sale de vista o se activa movimiento reducido',
          'Carga más ligera en dispositivos móviles al omitir la inicialización WebGL por debajo de 768px',
          'Liberación explícita de geometría, materiales y renderer en OnDestroy evitando fugas de VRAM',
        ],
        negative: [
          'Requiere gestionar dos niveles visuales distintos (3D WebGL vs fallback estático)',
          'Demanda gestión manual en los hooks de destrucción de ciclo de vida',
        ],
      },
      alternatives: [
        'CSS 3D Transforms: Rechazado por incapacidad para renderizar redes dinámicas de partículas matemáticas.',
        'Canvas 2D HTML5: Rechazado por no poder aprovechar shaders de GPU para efectos de profundidad.',
      ],
    },
    {
      id: 'adr-005',
      code: 'ADR-005',
      title: 'Arquitectura Web Progresiva Offline-First con Límite de Bytes y Actualizaciones Silenciosas',
      status: 'Accepted',
      statusLabel: 'Aceptado',
      date: '2026-03',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Resiliencia',
      context:
        'Las aplicaciones web modernas deben proporcionar tiempos de carga instantáneos y resiliencia completa contra caídas de red, conexiones móviles inestables y latencias de CDN.',
      decision:
        'Implementar el Service Worker nativo de Angular (@angular/service-worker) con modelo dual de caché: Cache-First para recursos inmutables con hash y Network-First para manifiestos dinámicos, con sondeo silencioso de actualizaciones cada 5 minutos.',
      consequences: {
        positive: [
          'Visitas recurrentes en menos de 100ms servidas directamente desde la caché',
          'Actualizaciones de versión del cliente sin tiempo de inactividad de forma transparente',
          'Instalabilidad PWA completa en sistemas operativos de escritorio y móviles',
          'Navegación y revisión de casos de estudio totalmente operativas sin conexión',
        ],
        negative: [
          'La invalidación de caché exige hashes estrictos en los nombres de archivos en producción',
          'El ciclo de vida del service worker introduce pasos asíncronos de actualización',
        ],
      },
      alternatives: [
        'Script Workbox personalizado: Rechazado para evitar dependencias externas y usar integración nativa de Angular CLI.',
        'Solo cabeceras HTTP de caché: Rechazado por incapacidad de funcionar offline o permitir instalación PWA.',
      ],
    },
    {
      id: 'adr-006',
      code: 'ADR-006',
      title: 'División de Diccionarios i18n Bajo Demanda, Pila LIFO de Foco y Pre-Renderizado Estático Open Graph',
      status: 'Accepted',
      statusLabel: 'Aceptado',
      date: '2026-12',
      deciders: 'Yuri Vieira Teixeira (Software Engineer)',
      category: 'Arquitectura & SEO',
      context:
        'Incluir estáticamente los 3 idiomas de casos de estudio inflaba el chunk de Proyectos (~378 kB), los diálogos apilados requerían aislamiento estricto de foco, la CSP debía eliminar unsafe-eval sin romper WebAssembly y las rutas /projects/:id necesitaban tarjetas Open Graph estáticas para bots sociales sin JavaScript.',
      decision:
        'Separar projects.data.en y projects.data.es mediante import() dinámico bajo demanda (~45% menos peso bruto), agregar una pila LIFO activeModalStack en ModalA11yDirective, endurecer script-src con wasm-unsafe-eval y generar /projects/<id>/index.html en post-build manteniendo intacto index.html raíz para PWA ngsw.json.',
      consequences: {
        positive: [
          'Reducción de ~170 kB brutos al hidratar la sección de Proyectos',
          'Aislamiento estricto de foco en modales apilados y restauración exacta del botón origen',
          'Bloqueo de eval() manteniendo soporte WebAssembly para VLibras',
          'Tarjetas sociales dedicadas por proyecto en LinkedIn y WhatsApp sin costo de servidor SSR',
        ],
        negative: [
          'Requiere ejecutar el paso post-build determinístico dentro de npm run build',
          'Exige sincronización reactiva entre idioma activo y carga asíncrona del catálogo',
        ],
      },
      alternatives: [
        'Angular SSR completo: Rechazado para preservar caché estático en edge con cero latencia de arranque.',
        'Empaquetar los 3 idiomas juntos: Rechazado por penalizar innecesariamente al visitante.',
      ],
    },
  ],
};

export const PORTFOLIO_ADRS: readonly AdrRecord[] = PORTFOLIO_ADRS_I18N['pt-BR'];
