<div align="center">

# Yuri Vieira · Software Engineer (Web & Full Stack)

![Angular](https://img.shields.io/badge/Angular-22.1.2-DD0031?style=for-the-badge&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.185-000000?style=for-the-badge&logo=three.js&logoColor=white)
![A11y](https://img.shields.io/badge/A11y-WCAG_AAA-00E5FF?style=for-the-badge&logo=w3c&logoColor=black)
![SCSS](https://img.shields.io/badge/SCSS-Design_System-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-254_Passed-10B981?style=for-the-badge&logo=vitest&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-200_Unit_Specs-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-1.62-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-15.20-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-Deployed-000000?style=for-the-badge&logo=vercel&logoColor=white)

**PT-BR:** Aplicação web frontend desenvolvida em Angular 22 com Signals, Command Palette (`Ctrl+K`), gráficos interativos Three.js (WebGL), Registros de Decisão de Arquitetura (ADRs), inspetor de métricas RUM e Core Web Vitals, motor avançado de acessibilidade (WCAG 2.2 AAA & VLibras com 21 ferramentas assistivas), suporte trilíngue com auto-detecção de idioma (PT-BR, EN, ES) e chunk splitting sob demanda, 20 estudos de caso (incluindo **LedgerPulse** AWS/Terraform, **Skybook** 3D, **GateSight** ONNX, **ParkMesh** Redis Lua, **FleetOps**, **FarmFlow** e **ZEISS** NDA) com deep links `/projects/:projectId` pré-renderizados em Open Graph e suíte de 254 testes automatizados (200 Vitest + 37 Playwright + 17 Cypress).  
*Slogan: Design system proprietário, acessibilidade universal com VLibras e 21 recursos assistivos, arquitetura documentada com 6 ADRs, Command Palette `Ctrl+K`, telemetria RUM nativa e suíte de testes automatizados.*

**EN:** Frontend web application built with Angular 22 Signals, Command Palette (`Ctrl+K`), Three.js (WebGL) interactive visuals, Architectural Decision Records (ADRs), live RUM & Core Web Vitals inspector, universal accessibility engine (WCAG 2.2 AAA & VLibras with 21 assistive features), auto-detected tri-lingual i18n (PT-BR, EN, ES) with on-demand chunk splitting, 20 engineering case studies (including **LedgerPulse** AWS/Terraform, **Skybook** 3D, **GateSight** ONNX, **ParkMesh** Redis Lua, **FleetOps**, **FarmFlow**, and **ZEISS** NDA) with static Open Graph `/projects/:projectId` deep links, and 254 automated tests (200 Vitest + 37 Playwright + 17 Cypress).  
*Slogan: Custom design system, universal accessibility with VLibras and 21 assistive features, documented architecture with ADRs, `Ctrl+K` Command Palette, native RUM telemetry, and automated testing pipeline.*

---

### 👤 Autor / Author

| Papel / Role | Nome / Name | GitHub Profile | Aplicação em Produção / Live Link |
| :--- | :--- | :--- | :--- |
| **Engenheiro de Software / Full Stack** | Yuri Vieira | [@DevYuriVieira](https://github.com/DevYuriVieira) | [devyurivieira.vercel.app](https://devyurivieira.vercel.app/) |

---

### 🌐 Aplicação em Produção / Live Demo

[https://devyurivieira.vercel.app/](https://devyurivieira.vercel.app/)

---

[🌐 Versão em Português](#versao-em-portugues) &nbsp;|&nbsp; [🌐 English Version](#english-version)

</div>

---

<a id="english-version"></a>
# 🇺🇸 English Version

## Table of Contents
- [Project Overview](#-project-overview)
- [Comprehensive Feature Breakdown](#-comprehensive-feature-breakdown)
  - [1. Modern Angular Signals & Architecture](#1-modern-angular-signals--architecture)
  - [2. WebGL 3D Particle Shaders & Neural Canvas](#2-webgl-3d-particle-shaders--neural-canvas)
  - [3. Case Studies, Track Filters & Shareable Deep Links](#3-case-studies-track-filters--shareable-deep-links)
  - [4. ZEISS Confidential Project Card & Legal NDA Disclaimer](#4-zeiss-confidential-project-card--legal-nda-disclaimer)
  - [5. Reactive i18n & Dynamic SEO Engine](#5-reactive-i18n--dynamic-seo-engine)
  - [6. Contact Flow & Asynchronous Clipboard Action](#6-contact-flow--asynchronous-clipboard-action)
  - [7. Universal Accessibility Engine & Assistive Tools (WCAG 2.2 AAA & VLibras)](#7-universal-accessibility-engine--assistive-tools-wcag-22-aaa--vlibras)
  - [8. Triple Testing Pipeline (Vitest + Playwright + Cypress)](#8-triple-testing-pipeline-vitest--playwright--cypress)
  - [9. Architectural Decision Records (ADRs) & Engineering Governance](#9-architectural-decision-records-adrs--engineering-governance)
  - [10. Native Real User Monitoring (RUM) & Enterprise Security Headers](#10-native-real-user-monitoring-rum--enterprise-security-headers)
- [System Architecture & Component Flow](#-system-architecture--component-flow)
- [Tech Stack & Ecosystem](#-tech-stack--ecosystem)
- [Project Directory Structure](#-project-directory-structure)
- [Data Models & Type Definitions](#-data-models--type-definitions)
- [Getting Started & Local Execution](#-getting-started--local-execution)
- [Available Test Commands](#-available-test-commands)
- [Troubleshooting & Future Roadmap](#-troubleshooting--future-roadmap)
- [License](#-license)

---

## 🚀 Project Overview

The **Yuri Vieira Portfolio** is a single-page frontend application built with **Angular 22** using standalone component architecture, fine-grained Signals, custom SCSS design tokens, interactive WebGL 3D particle animations (Three.js), a comprehensive universal accessibility engine (**WCAG AAA & VLibras**), and a complete multi-framework testing suite (**Vitest**, **Playwright**, and **Cypress**).

Key Engineering Highlights:
1. **Modern Angular Architecture**: Uses Angular Standalone Components, native Signals (`signal`, `computed`), and `ChangeDetectionStrategy.OnPush` across 100% of components for low memory footprint and fast rendering.
2. **Zero-Allocation GPU Visual FX**: Interactive 3D particle visuals powered by **Three.js** (`NeuralCanvasComponent`, `HeroParticlesVisual`, and `InteractiveParticles`), reusing pre-allocated vector/raycaster buffers per frame with automatic `IntersectionObserver` viewport pausing, `portfolio:a11y-motion` synchronization, and responsive fallbacks on mobile screens (<768px).
3. **Universal Accessibility (WCAG 2.2 AAA & VLibras)**: Built-in assistive features drawer with 21 assistive tools across 5 domains: Text-to-Speech (TTS), on-demand Brazilian Sign Language (VLibras v7), font scaling (+15%, +30%), dyslexia typography (OpenDyslexic), line height (2.2x), text spacing, left-alignment, reversible `TreeWalker` bionic reading, high contrast (WCAG AAA), composable root CSS visual filters (monochrome, color inversion, low saturation, and Protanopia/Deuteranopia/Tritanopia SVG matrices), media hiding, animation pausing, cursor reading guide, large cursor (36px), link highlighting, and heading highlighting.
4. **20 Engineering Case Studies with Flagship Priority & Track Filters**: Showcases 20 engineering projects prioritized by impact (**ZEISS** NDA 🔒, **FleetOps API** in .NET 10, **FarmFlow** Java 21 + Expo Offline-First, **Work-Fitness** 100/100 Lighthouse, **GateSight** .NET 10 Edge ANPR/ONNX, **ParkMesh** .NET 10 Redis Lua + A* Smart Parking, **Skybook** Full-Stack React 19 3D + Java 21 Spring Boot 4.1, and **LedgerPulse** Java 21 + Spring Boot 4.2 + AWS S3/SQS + Terraform OIDC) with WebP UI previews, track filters (`All`, `Full-Stack`, `Back-End`, `Front-End & Mobile`), progressive expansion (`5 → 8 → 20 → 5`), prev/next keyboard navigation, and shareable pre-rendered `/projects/:projectId` Open Graph deep links.
5. **Triple-Layer QA Architecture**: 254 automated tests (100% pass rate) combining unit & property-based tests (**Vitest** - 200 specs across 38 test suites), multi-browser/mobile E2E, performance, PWA, security, visual regression, static OG verification, and tri-lingual WCAG 2.1 AA accessibility tests (**Playwright + Axe-Core** - 37 specs across 5 suites), and user journey E2E verification (**Cypress** - 17 specs).
6. **Command Palette (`Ctrl+K`), 6 ADRs & Native RUM Telemetry**: Keyboard-driven `Ctrl+K` / `⌘K` quick navigation palette with LIFO stacked modal focus management (`appModalA11y`), 6 formal engineering records (ADR-001 through ADR-006) in PT-BR/EN/ES, browser-native Core Web Vitals & recruiter funnel inspector (`PerformanceObserver`), and hardened CSP security (`vercel.json`).

---

## ✨ Comprehensive Feature Breakdown

### 1. Modern Angular Signals & Architecture
- **State Management**: Built on native Angular Signals (`signal()`, `computed()`) without third-party state managers.
- **OnPush Strategy**: Every component enforces `changeDetection: ChangeDetectionStrategy.OnPush`.
- **Custom UI Library (`@ui`)**: Independent design system primitives including `Container`, `Section`, `Heading`, `Text`, `Button`, `Badge`, and `Link`.

### 2. WebGL 3D Particle Shaders & Neural Canvas
- **Three.js Particle System (`NeuralCanvasComponent`)**: Custom GPU particle shader rendering points connected by dynamic distance lines.
- **Zero-Allocation Raycasting**: Particles respond dynamically to cursor movement and touch events using pre-allocated scratch vectors to eliminate per-frame heap churn.
- **Control Toolbar**: Glassmorphic floating UI offering Zoom In (`+`), Zoom Out (`-`), Reset Camera, and Target Focus controls.
- **Mobile & Motion Fallbacks**: WebGL canvases pause automatically when scrolled out of view, when `Pause Animations` is toggled, or on viewports under `768px`.

### 3. Case Studies, Track Filters & Shareable Deep Links
- **20 Engineering Case Studies**: Prioritized by real-world impact, featuring custom WebP production previews + lightbox zoom, top impact metric pills, Challenge, Solution, Architecture Decisions, Results, interactive technical dossiers (ZEISS, FleetOps API, FarmFlow), prev/next modal navigation, and static Open Graph pre-rendered `/projects/:projectId` URLs.
- **Track Filters, On-Demand Locale Chunks & Progressive Expansion**: Filter directly by `All`, `Full-Stack` (including ZEISS, FarmFlow, and Skybook), `Back-End` (7 systems including FleetOps, GateSight, ParkMesh, and LedgerPulse), or `Front-End & Mobile`, with dynamic on-demand chunk splitting for English/Spanish catalogs and progressive expansion (`5 → 8 → 20 → 5`) with smooth scroll collapse.

### 4. ZEISS Confidential Project Card & Legal NDA Disclaimer
- **Residency Project Presentation**: Highlights enterprise software developed for **ZEISS** during the Serratec TIC Residency.
- **Visual Lock Badge 🔒**: Displays confidential status while showcasing technical accomplishments without exposing restricted source code.

### 5. Reactive i18n & Dynamic SEO Engine
- **Tri-Lingual Support (PT-BR / EN / ES)**: Reactive language switching across Portuguese, English, and Spanish powered by `I18nService` without page reloads, including localized `<html lang>` and skip-link text.
- **Dynamic Meta & Canonical Management (`SeoService`)**: Automatically updates `<title>`, `<link rel="canonical">`, `<meta name="description">`, Open Graph tags (`og:title`, `og:image`, `og:url`), and Twitter Cards (`twitter:card`), preserving active case-study SEO overrides across language switches.

### 6. Contact Flow & Asynchronous Clipboard Action
- **Fluid Typography Clamping**: E-mail string formatted with CSS `clamp()` and `word-break: break-word` to fit on 375px mobile viewports without horizontal overflow.
- **Resilient Clipboard Utility**: Asynchronous `navigator.clipboard` integration with off-screen `<textarea>` fallback and accurate visual state feedback (*"Copied!"* / *"Copiado!"*).
- **Direct Mail Composer**: Quick action links delegating to Gmail composer and system `mailto:`.

### 7. Universal Accessibility Engine & Assistive Tools (WCAG 2.2 AAA & VLibras)
- **Expandable Glassmorphic Floating Action Button (FAB)**: Discrete circular button in the bottom-right corner (`z-index: 9990`); smoothly expands on hover and keyboard `:focus-visible` to reveal the *"Assistive Features"* label.
- **Categorized Modal Drawer Dialog**: Fully accessible dialog (`role="dialog"`, `aria-modal="true"`, `appModalA11y` focus trap, ESC key dismissal, click-outside backdrop) organizing 21 assistive tools into 5 semantic domains:
  - **Inclusion & Speech**: Official **VLibras** (Brazilian Sign Language v7) translation widget lazy-loaded on-demand with jsdelivr fallback and bidirectional close synchronization, paired with native browser **Text-to-Speech (TTS)** (`Web Speech API`) reading any clicked element or paragraph aloud across PT-BR, EN, and ES.
  - **Typography Controls**: Font scaling cycle (+15% / +30%), on-demand `@font-face` **OpenDyslexic** typography, expanded letter/word spacing, line height spacing (2.2x), left-aligned text enforcement, and non-destructive `TreeWalker` **Bionic Reading** bolding initial letters while preserving child HTML tags and Angular reactive text bindings.
  - **Contrast & Colors**: High contrast mode (**WCAG AAA** yellow-on-black / cyan accent palette), composable CSS custom-property filters on `<html>` (Monochrome, color inversion with media protection, and low saturation visual comfort), and text-only mode hiding background visuals and Three.js canvases.
  - **Color Blindness Filters**: GPU-accelerated SVG matrix filters compensating for **Protanopia** (red-blindness), **Deuteranopia** (green-blindness), and **Tritanopia** (blue-blindness), composable alongside saturation/contrast modes.
  - **Focus & Navigation**: Live animation pausing (`prefers-reduced-motion` + WebGL loop stop), interactive reading guide focus ruler tracking cursor movement via `requestAnimationFrame`, high-visibility 36px custom cursor, link underline highlighting, and dashed heading structure highlights.
- **Reactive State & Storage Safety**: Signal-driven reactive architecture (`AccessibilityService`) synchronizing root HTML attributes and classes, persisting all 21 user preferences in `localStorage` with defensive `SecurityError` / `QuotaExceededError` guards.
- **Tri-Lingual Localization**: Declarative i18n configurations delivering localized labels across Portuguese, English, and Spanish.

#### ♿ Assistive Features & WCAG Compliance Matrix

| Feature | Technical Implementation | Target Audience / Accessibility Goal | WCAG 2.2 Criteria |
| :--- | :--- | :--- | :--- |
| **Tradutor de Libras (VLibras)** | On-demand script injection with jsdelivr fallback and v7 Shadow DOM lifecycle synchronization | Deaf and hard-of-hearing Brazilian Sign Language (Libras) users | **1.2.6 Sign Language** |
| **Leitura em Voz Alta (TTS)** | Native `window.speechSynthesis` screen reader reading clicked text in active language | Low vision, auditory learners, literacy challenges | **1.3.1 Info & Relationships & 1.2.1 Audio-only** |
| **Tamanho da Fonte (Font Scaling)** | Root `data-a11y-font` modifier scaling typography (+15% / +30%) without breaking layout integrity | Low-vision users, presbyopia, and elderly visitors | **1.4.4 Resize Text (Level AA)** |
| **Fonte Legível (Dyslexic Font)** | Lazy `@font-face` WOFF2 loading of **OpenDyslexic** (400/700) to prevent letter inversion | Dyslexia, reading fatigue, and visual processing disorders | **W3C COGA Cognitive A11y** |
| **Espaçamento de Texto (Spacing)** | Letter spacing (0.08em) and word spacing (0.14em) overrides | Dyslexia, cognitive tracking, and reading speed retention | **1.4.12 Text Spacing (Level AA)** |
| **Espaçamento de Linhas (Line Height)** | Line height (2.2) override preventing accidental line-skipping | Dyslexia, low vision, and visual tracking retention | **1.4.12 Text Spacing (Level AA)** |
| **Alinhar à Esquerda (Align Left)** | Universal `text-align: left !important` removing justified text gaps | Cognitive processing, dyslexia, tracking stability | **1.4.8 Visual Presentation (Level AAA)** |
| **Leitura Biônica (Bionic Reading)** | Reversible `TreeWalker` bolding the first 45% of word characters without breaking child DOM nodes | ADHD, cognitive tracking, reading acceleration | **Cognitive Assistive Technology** |
| **Alto Contraste (High Contrast)** | WCAG AAA black/pure yellow (`#ffff00`) palette with cyan accents (`#00e5ff`) | Severe visual impairment, cataracts, and outdoor glare | **1.4.6 Contrast Enhanced (Level AAA)** |
| **Monocromático (Monochrome)** | Composable root CSS `--a11y-f-mono: grayscale(100%)` | Photophobia, sensory overload, ADHD distraction reduction | **Visual Comfort & Focus** |
| **Inversão de Cores (Invert Colors)** | Composable root CSS `--a11y-f-invert: invert(100%) hue-rotate(180deg)` with media protection | Photophobia, night reading, severe glare sensitivity | **Visual Presentation (Level AAA)** |
| **Baixa Saturação (Low Saturation)** | Composable root CSS `--a11y-f-sat: saturate(35%) brightness(92%)` | Sensory overload, autism spectrum, light sensitivity | **Visual Ergonomics** |
| **Ocultar Mídias (Hide Media)** | Complete opacity suppression (0.04) of Three.js canvas, videos, and decorative images | Sensory overload, pure text focus, cognitive clarity | **1.4.5 Images of Text & Focus** |
| **Protanopia Filter** | Hardware-accelerated SVG ColorMatrix filter compensating red-weak color spectrum | Red-weak color blindness (Protanopia / Protanomaly) | **1.4.1 Use of Color (Level A)** |
| **Deuteranopia Filter** | Hardware-accelerated SVG ColorMatrix filter compensating green-weak color spectrum | Green-weak color blindness (Deuteranopia) | **1.4.1 Use of Color (Level A)** |
| **Tritanopia Filter** | Hardware-accelerated SVG ColorMatrix filter compensating blue-weak color spectrum | Blue-weak color blindness (Tritanopia / Tritanomaly) | **1.4.1 Use of Color (Level A)** |
| **Pausar Animações (Pause Motion)** | CSS duration override (`0.001ms`) + immediate WebGL `requestAnimationFrame` cancellation | Vestibular dysfunction, motion-triggered nausea, ADHD | **2.2.2 Pause, Stop, Hide & 2.3.3 (Level AAA)** |
| **Guia de Leitura (Reading Guide)** | Interactive focus ruler following cursor Y position via `requestAnimationFrame` | Visual tracking difficulties, dyslexia, line-skipping | **Cognitive Assistive Aid** |
| **Cursor Ampliado (Large Cursor)** | High-contrast 36px custom SVG pointer cursor | Motor impairments, low vision, pointer tracking | **2.4.7 Focus Visible & Motor A11y** |
| **Destacar Links (Highlight Links)** | High-contrast `#ffff00` 3px underline with 5px offset on all anchor tags | Color-blind users unable to distinguish color-only links | **1.4.1 Use of Color (Level A)** |
| **Destacar Títulos (Highlight Headings)** | High-contrast cyan dashed outline (`outline: 2px dashed #00e5ff`) on all H1-H6 tags | Screen scanning, reading comprehension, cognitive navigation | **2.4.6 Headings & Labels** |

### 8. Triple Testing Pipeline (Vitest + Playwright + Cypress)
- **Unit, Component & Property-Based Testing (Vitest)**: 200 automated tests across 38 test suites validating components, LIFO stacked modal focus-trapping directives, visibility-aware clock timers, storage guards, and lazy dictionary loading with 100% pass rate.
- **End-to-End, NFR & WCAG 2.1 AA Accessibility Testing (Playwright + Axe-Core)**: 37 E2E specs across 5 suites (`portfolio`, `performance`, `pwa-offline`, `security`, `visual-regression`), including automated zero-violation WCAG 2.1 Level A & AA audits across PT-BR, EN, and ES plus pre-rendered route Open Graph checks.
- **End-to-End User Journey Verification (Cypress)**: 17 E2E specs validating user journeys in the headless Cypress Test Runner.

### 9. Architectural Decision Records (ADRs) & Engineering Governance
- **Formal Decision Dossier**: Interactive accessible modal documenting technical trade-offs, architecture invariants, and non-negotiable design principles of the portfolio.
- **6 Standardized Records (PT-BR / EN / ES)**:
  - **ADR-001**: Pure Reactive State Architecture via Angular Signals and OnPush Strategy.
  - **ADR-002**: Zero-Runtime CSS Design Tokens and BEM Modular Encapsulation.
  - **ADR-003**: Deterministic Quality Engineering with Vitest and Property-Based Regressions.
  - **ADR-004**: Decoupled WebGL Render Pipeline with IntersectionObserver Gating and Frame Budgeting.
  - **ADR-005**: Offline-First Progressive Web Architecture with Byte-Budget and Silent Updates.
  - **ADR-006**: On-Demand i18n Chunk Splitting, LIFO Modal Focus Stack, and Static Open Graph Pre-Rendering.
- **Governance & Verification**: Standardized RFC format (Context, Decision, Positive Invariants, Trade-offs & Constraints, Alternatives Considered), keyboard navigable with instant Markdown export.

### 10. Native Real User Monitoring (RUM) & Enterprise Security Headers
- **Browser-Native RUM & Event Telemetry Engine (`TelemetryService`)**: Zero-dependency, privacy-first performance and conversion observability utilizing browser-native `PerformanceObserver` API. Tracks Core Web Vitals in real-time (LCP, CLS, INP, TTFB, JS Heap Memory, and Long Tasks >50ms) paired with reactive conversion tracking for role-tailored resume downloads (Full-Stack, Back-End, Front-End), direct WhatsApp outreach, LinkedIn fast-track clicks, and Case Study opens with 0 KB external bundle tax.
- **Interactive Live Telemetry & Observability HUD Modal**: Accessible from both the Header action bar and Footer interactive pills. Features a 4-tab glassmorphic HUD (`Overview`, `Core Web Vitals`, `Event Tracking`, `Console & Simulator`).
- **Enterprise HTTP Security Hardening (`vercel.json`)**: Configured with Strict Transport Security (`HSTS` max-age 63072000 with preload), hardened Content-Security-Policy (`'wasm-unsafe-eval'` replacing `'unsafe-eval'`, self-hosted Geist fonts + VLibras & jsDelivr allowlist), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

---

## 🏗️ System Architecture & Component Flow

```mermaid
flowchart TD
    A["Client Browser (Desktop / Mobile)"] --> B["Angular 22 Core App Component (OnPush)"]
    
    B --> C["Layout Shell: Header, Footer & CommandPalette"]
    B --> D["Page Shell: Home Container (@defer viewport)"]
    
    C --> C1["TelemetryModal (Live RUM & Events HUD)"]
    C --> C2["AdrModal (6 Engineering RFC Records)"]
    C --> C3["CommandPalette (Ctrl+K Quick Navigation)"]
    C --> E["I18nService - Reactive Signal State"]
    E -- "Lang Change (PT / EN / ES)" --> F["SeoService - Canonical, Meta & JSON-LD"]
    E -- "Data Update" --> G["Section Controllers"]
    
    D --> H1["HeroSection & Particles Visual"]
    D --> H2["AboutSection & Engineering Principles"]
    D --> H3["SkillsSection & Cluster Cloud"]
    D --> H4["ExperienceSection & Timeline"]
    D --> H5["AIExperienceSection & WebGL Neural Canvas"]
    D --> H6["ProjectsSection & Progressive Grid"]
    D --> H7["ContactSection & Clipboard Flow"]
    
    H5 --> I["Three.js WebGL Particle Engine"]
    H6 --> H6A["CaseStudyModal (20 Project Deep Dives)"]
    H6 --> H6B["Dossier Modals: FleetOps, FarmFlow & Zeiss Arch"]
    H6 --> J["ZEISS NDA Confidential Project Card"]
    B --> A11y["AccessibilityWidget & ReadingGuide"]
    A11y --> VLibras["VLibras Official Service & SDK"]
    
    subgraph "QA & Test Execution Pipeline (254 Total)"
        K1["Vitest (200 Unit Specs across 38 Suites)"]
        K2["Playwright (37 E2E, Perf, PWA, Sec & Visual Specs)"]
        K3["Cypress (17 E2E Specs)"]
    end
```

---

## 🛠 Tech Stack & Ecosystem

| Layer / Technology | Version | Purpose |
| :--- | :--- | :--- |
| **Core Framework** | Angular `^22.1.2` | Standalone UI architecture, Signals, `@defer`, and OnPush change detection |
| **Language** | TypeScript `~6.0.2` | Static typing, interfaces, and strict domain models |
| **Accessibility Engine** | Custom + VLibras | WCAG 2.2 AAA with 21 assistive tools, TTS, composable filters, and VLibras |
| **3D Engine & Shaders** | Three.js `^0.185.1` | Zero-allocation GPU particle shader visual system and raycasting |
| **Design System** | SCSS / SASS | Custom CSS variables, glassmorphism, and responsive mixins (No UI Libraries) |
| **Telemetry & RUM** | Browser Native | Native `PerformanceObserver` tracking Core Web Vitals (LCP, CLS, INP, TTFB) |
| **Security Hardening** | Enterprise Headers | Scoped CSP, HSTS Preload, Permissions-Policy, X-Frame-Options |
| **Unit Testing** | Vitest `^4.1.12` | Component, directive, and property-based test engine (200 specs across 38 suites) |
| **E2E Testing (Multi-Browser)**| Playwright `^1.62.1` | E2E, Axe-Core WCAG AA, Performance, PWA, Security & Visual Regression (37 specs) |
| **E2E Testing (Visual Runner)** | Cypress `^15.20.0` | Interactive E2E assertions and headless journey runner (17 specs) |
| **Code Formatter** | Prettier `^3.8.1` | Automated code formatting and style consistency |

---

## 📁 Project Directory Structure

```text
src/
├── app/
│   ├── core/                  # Core services, SEO engine, i18n, clipboard util, and accessibility state
│   │   ├── accessibility/     # AccessibilityService, VlibrasService, models, and i18n data
│   │   ├── i18n/              # I18nService, supported languages, and dictionary loaders
│   │   ├── services/          # SeoService, TelemetryService (RUM), PwaUpdateService, LocalClockService
│   │   └── utils/             # Resilient copyTextToClipboard utility
│   ├── layout/                # Global layout shell components
│   │   ├── components/        # CommandPalette, AdrModal & TelemetryModal
│   │   ├── header/            # Navigation header, brand logo, and flag language switcher
│   │   ├── footer/            # Footer social links, quality badges, live RUM pill & ADR action
│   │   └── main-layout/       # App layout shell host integrating AccessibilityWidget
│   ├── pages/                 # Main application view pages
│   │   └── home/              # Main portfolio home view controller
│   │       ├── home.ts        # Home controller managing @defer section hydration
│   │       └── sections/      # Section view modules
│   │           ├── about/         # About me, career journey, and engineering principles
│   │           ├── ai-experience/ # AI RAG projects & WebGL Neural Canvas component
│   │           ├── contact/       # Contact card, email composer, and clipboard copy action
│   │           ├── experience/    # Career timeline milestones and focus cards
│   │           ├── hero/          # Hero section, CTA actions, and particle visual background
│   │           ├── projects/      # 20 projects, CaseStudyModal, FleetOpsModal, FarmFlowModal & ArchModal
│   │           ├── tech-marquee/  # Production stack marquee ribbon
│   │           └── skills/        # 4 technical clusters & tag cloud badges
│   ├── shared/                # Shared directives and components
│   │   ├── components/        # AccessibilityWidget, ReadingGuide & InteractiveParticles
│   │   └── directives/        # RevealDirective, SpotlightDirective & ModalA11yDirective
│   └── ui/                    # Standalone UI Design System primitives (@ui)
│       ├── badge/             # Tech stack tag badges
│       ├── button/            # Standardized button component
│       ├── container/         # Grid container wrapper
│       ├── link/              # Accessible anchor links
│       ├── scroll-indicator/  # Scroll cue indicator
│       ├── section/           # Section container wrapper
│       └── typography/        # Heading (H1-H6) & Text primitives
├── assets/                    # Self-hosted Geist fonts and 6 role-tailored PDF resumes
├── styles/                    # SCSS design system tokens, CSS variables, and mixins
│   └── base/_a11y.scss        # Global WCAG AAA contrast, OpenDyslexic, composable filters & VLibras rules
└── index.html                 # Main HTML entry point, canonical meta tags & JSON-LD @graph
```

---

## 📊 Data Models & Type Definitions

### Project Model (`src/app/pages/home/sections/projects/project.model.ts`)

```typescript
export interface ProjectLinks {
  readonly github?: string;
  readonly backendGithub?: string;
  readonly demo?: string;
  readonly demoLabel?: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly featured?: boolean;
  readonly contextTag?: string;
  readonly year?: string;
  readonly collaboration?: string;
  readonly client?: string;
  readonly confidential?: boolean;
  readonly description: string;
  readonly context?: string;
  readonly problem?: string;
  readonly solution?: string;
  readonly architectureDecisions?: readonly string[];
  readonly development?: string;
  readonly highlights?: readonly string[];
  readonly results?: string;
  readonly summaryProblem?: string;
  readonly summarySolution?: string;
  readonly summaryArch?: string;
  readonly summaryResults?: string;
  readonly technologies: readonly string[];
  readonly links: ProjectLinks;
}
```

### SEO Configuration Interface (`src/app/core/services/seo.service.ts`)

```typescript
export interface SeoConfig {
  readonly title?: string;
  readonly description?: string;
  readonly keywords?: string;
  readonly url?: string;
  readonly image?: string;
}
```

### Accessibility State Model (`src/app/core/accessibility/accessibility.model.ts`)

```typescript
export type FontScale = 'normal' | 'large' | 'x-large';

export interface AccessibilityState {
  readonly fontScale: FontScale;
  readonly dyslexicFont: boolean;
  readonly textSpacing: boolean;
  readonly lineHeight: boolean;
  readonly alignLeft: boolean;
  readonly bionicReading: boolean;
  readonly highContrast: boolean;
  readonly monochrome: boolean;
  readonly invertColors: boolean;
  readonly lowSaturation: boolean;
  readonly hideMedia: boolean;
  readonly protanopia: boolean;
  readonly deuteranopia: boolean;
  readonly tritanopia: boolean;
  readonly highlightLinks: boolean;
  readonly highlightHeadings: boolean;
  readonly pauseAnimations: boolean;
  readonly readingGuide: boolean;
  readonly largeCursor: boolean;
  readonly screenReader: boolean;
  readonly vlibrasActive: boolean;
}
```

---

## ⚡ Getting Started & Local Execution

### Prerequisites
- Node.js `v20.x` or higher (`v22+` recommended)
- npm `v10.x` or higher

### Local Setup
```bash
# Clone the repository
git clone https://github.com/DevYuriVieira/portfolio.git
cd portfolio

# Install dependencies
npm install

# Launch local dev server
npm start
```

Access in your browser at `http://localhost:4200`.

---

## 📜 Available Test Commands

| Script | Tool | Action Description |
| :--- | :--- | :--- |
| `npm start` | **Angular CLI** | Starts local dev server at `http://localhost:4200` |
| `npm run build` | **Angular Build + OG Pre-Render** | Compiles production bundle into `/dist/portfolio` and generates static Open Graph HTML for all 20 `/projects/<id>` routes |
| `npm test` | **Vitest** | Executes 200 unit, component & property-based tests in watch mode |
| `npm run test:run` | **Vitest** | Single-run headless execution of all 38 Vitest suites |
| `npm run test:coverage` | **Vitest + V8** | Generates detailed code coverage report with branch, statement & line metrics |
| `npm run test:e2e` | **Playwright + Axe-Core** | Executes full 37-spec E2E, static OG & tri-lingual WCAG 2.1 AA accessibility suite across configured browsers/viewports |
| `npm run test:perf` | **Playwright** | Non-functional testing: Core Web Vitals (FCP, CLS), TTFB & DOM complexity benchmarks |
| `npm run test:pwa` | **Playwright** | Resilience testing: PWA manifest, icons, offline navigation & network reconnection |
| `npm run test:security` | **Playwright** | Security testing: Reverse tabnabbing defense (`target="_blank"`), XSS reflection & secret leak audit |
| `npm run test:visual` | **Playwright** | Visual regression testing: Pixel-accurate screenshot comparison with dynamic canvas masking |
| `npm run test:visual:update` | **Playwright** | Updates reference golden images for visual regression testing |
| `npm run test:cypress` | **Cypress** | Executes 17 E2E functional user journeys in headless runner |
| `npm run cypress:open` | **Cypress UI** | Opens interactive Cypress Test Runner GUI |
| `npm run test:all` | **Vitest + Playwright** | Runs complete test pipeline across unit and E2E |
| `npm run generate:cv` | **Playwright Chromium** | Generates 6 official PDF resumes (Full-Stack, Backend, Frontend in PT/EN) into `/src/assets` |
| `npm run generate:og` | **Playwright Chromium** | Generates the `1200x630` studio portrait Open Graph social card into `/public/og-image.png` |

---

## 📝 Troubleshooting & Future Roadmap

> [!IMPORTANT]
> **Mobile Canvas Fallback**: The 3D WebGL Neural Canvas is intentionally hidden on viewports smaller than `768px` via SCSS media queries (`@include respond-to('md')`) to prevent battery drain and maintain 60 FPS scrolling on mobile devices.

> [!NOTE]
> **PWA Service Worker & Production Cache**: The application features an offline-ready Progressive Web App (PWA) architecture powered by `@angular/service-worker`. When new production releases are deployed on Vercel, returning visitors may initially load the previous app shell from browser cache storage. To immediately invalidate cache and load the latest release, perform a hard reload (**`Ctrl + F5`** or **`Ctrl + Shift + R`**) or open in an incognito window (**`Ctrl + Shift + N`**).

> [!TIP]
> **Test Execution Note**: Before running Playwright (`npm run test:e2e`) or Cypress (`npm run test:cypress`), ensure the dev server is active on `http://localhost:4200` or allow Playwright's automatic `webServer` runner to launch it.

### Future Roadmap
- [x] PWA offline service worker caching for assets and app shell.
- [ ] Interactive 3D WebGL architecture diagram viewer for case studies.
- [ ] Automated Lighthouse CI audit integration in GitHub Actions pipeline.

---

## 📄 License

Developed by **Yuri Vieira**. All rights reserved.

---
---

<a id="versao-em-portugues"></a>
# 🇧🇷 Versão em Português

## Sumário
- [Visão Geral do Projeto](#-visão-geral-do-projeto)
- [Detalhamento Completo de Funcionalidades](#-detalhamento-completo-de-funcionalidades)
  - [1. Arquitetura Reativa Moderna com Angular Signals](#1-arquitetura-reativa-moderna-com-angular-signals)
  - [2. Neural Canvas 3D GPU com WebGL](#2-neural-canvas-3d-gpu-com-webgl)
  - [3. Casos de Estudo, Filtros & Deep Links](#3-casos-de-estudo-filtros--deep-links)
  - [4. Card de Projeto Confidencial ZEISS & Tratamento de NDA](#4-card-de-projeto-confidencial-zeiss--tratamento-de-nda)
  - [5. Suporte Trilíngue (i18n) & Motor Dinâmico de SEO](#5-suporte-trilíngue-i18n--motor-dinâmico-de-seo)
  - [6. Seção de Contato de Alta Conversão & Cópia no Clipboard](#6-seção-de-contato-de-alta-conversão--cópia-no-clipboard)
  - [7. Motor de Acessibilidade Universal & Recursos Assistivos (WCAG 2.2 AAA & VLibras)](#7-motor-de-acessibilidade-universal--recursos-assistivos-wcag-22-aaa--vlibras)
  - [8. Suíte Tripla de Testes (Vitest + Playwright + Cypress)](#8-suíte-tripla-de-testes-vitest--playwright--cypress)
  - [9. Registros de Decisão de Arquitetura (ADRs) & Governança Técnica](#9-registros-de-decisão-de-arquitetura-adrs--governança-técnica)
  - [10. Telemetria RUM Nativa & Cabeçalhos de Segurança HTTP Enterprise](#10-telemetria-rum-nativa--cabeçalhos-de-segurança-http-enterprise)
- [Arquitetura do Sistema & Fluxo de Componentes](#-arquitetura-do-sistema--fluxo-de-componentes)
- [Ecossistema & Tecnologias Utilizadas](#-ecossistema--tecnologias-utilizadas)
- [Estrutura Detalhada do Projeto](#-estrutura-detalhada-do-projeto)
- [Modelos de Dados & Definições de Tipos](#-modelos-de-dados--definições-de-tipos)
- [Como Executar o Projeto](#-como-executar-o-projeto)
- [Comandos de Scripts & Testes Disponíveis](#-comandos-de-scripts--testes-disponíveis)
- [Solução de Problemas & Roadmap Futuro](#-solução-de-problemas--roadmap-futuro)
- [Licença](#-licença)

---

## 🚀 Visão Geral do Projeto

O **Portfólio de Yuri Vieira** é uma aplicação web frontend desenvolvida em **Angular 22** utilizando arquitetura de componentes standalone, Signals nativos, design system próprio em SCSS, animações GPU 3D com Three.js, motor universal de acessibilidade (**WCAG AAA & VLibras**) e uma suíte completa de testes automatizados (**Vitest**, **Playwright** e **Cypress**).

Destaques de Engenharia:
1. **Arquitetura Angular Moderna**: Componentes Standalone, Signals nativos (`signal`, `computed`) e `ChangeDetectionStrategy.OnPush` em 100% dos componentes para alta velocidade de renderização e baixo uso de memória.
2. **Efeitos Visuais GPU com Alocação Zero**: Shaders de partículas WebGL 3D em **Three.js** (`NeuralCanvasComponent`, `HeroParticlesVisual` e `InteractiveParticles`), reutilizando vetores pré-alocados por frame com pausa automática via `IntersectionObserver`, sincronia com `portfolio:a11y-motion` e fallback automático para telas móveis (<768px).
3. **Acessibilidade Universal (WCAG 2.2 AAA & VLibras)**: Gaveta modal assistiva nativa com 21 ferramentas em 5 domínios: Leitura em Voz Alta (TTS), tradução oficial em Libras (VLibras v7), escala de fonte (+15%, +30%), fonte sob demanda para dislexia (OpenDyslexic), espaçamento de linhas (2.2x), espaçamento de texto, alinhamento à esquerda, leitura biônica reversível via `TreeWalker`, alto contraste (WCAG AAA), filtros visuais componíveis na raiz `<html>` (monocromático, inversão de cores, baixa saturação e Protanopia/Deuteranopia/Tritanopia), ocultar mídias, pausa de animações, régua de leitura, cursor ampliado (36px), destaque de links e títulos.
4. **20 Casos de Estudo Priorizados & Filtros por Trilha**: Apresentação dos 20 projetos ordenados por impacto (**ZEISS** NDA 🔒, **FleetOps API** .NET 10, **FarmFlow** Java 21 + Mobile Offline-First, **Work-Fitness** 100/100 Lighthouse, **GateSight** .NET 10 Edge ANPR/ONNX, **ParkMesh** .NET 10 Redis Lua + A* Smart Parking, **Skybook** Full-Stack React 19 3D + Java 21 Spring Boot 4.1 e **LedgerPulse** Java 21 + Spring Boot 4.2 + AWS S3/SQS + Terraform OIDC) com previews WebP em produção + lightbox, filtros por especialidade (`Todos`, `Full-Stack`, `Back-End`, `Front-End & Mobile`), expansão progressiva (`5 → 8 → 20 → 5`), navegação anterior/próximo por teclado e links diretos `/projects/:projectId` pré-renderizados em Open Graph.
5. **Garantia de Qualidade em 3 Camadas**: 254 testes automatizados (100% de aprovação) unindo testes unitários e baseados em propriedades (**Vitest** - 200 specs em 38 suítes), testes E2E, performance, PWA, segurança, regressão visual, validação de OG estático e acessibilidade WCAG 2.1 AA nos 3 idiomas (**Playwright + Axe-Core** - 37 specs em 5 suítes) e validação de fluxos E2E (**Cypress** - 17 specs).
6. **Command Palette (`Ctrl+K`), 6 ADRs & Telemetria RUM**: Paleta rápida `Ctrl+K` / `⌘K` com gerenciamento de foco LIFO em modais empilhados (`appModalA11y`), 6 registros formais (ADR-001 a ADR-006) em PT-BR/EN/ES, inspetor nativo de Core Web Vitals & funil de recrutamento (`PerformanceObserver`) e CSP endurecido (`'wasm-unsafe-eval'` em `vercel.json`).

---

## ✨ Detalhamento Completo de Funcionalidades

### 1. Arquitetura Reativa Moderna com Angular Signals
- **Gerenciamento de Estado**: Baseado 100% em Signals nativos do Angular (`signal()`, `computed()`), sem bibliotecas externas de estado.
- **Estratégia OnPush**: Todos os componentes da interface utilizam `changeDetection: ChangeDetectionStrategy.OnPush`.
- **Biblioteca de Componentes Modulares (`@ui`)**: Primitivas do design system contendo `Container`, `Section`, `Heading`, `Text`, `Button`, `Badge` e `Link`.

### 2. Neural Canvas 3D GPU com WebGL
- **Shader de Partículas em Three.js (`NeuralCanvasComponent`)**: Renderiza pontos de partículas na GPU conectados por linhas dinâmicas de proximidade.
- **Raycasting sem Alocação por Frame**: As partículas reagem em tempo real ao movimento do mouse ou toque reutilizando instâncias pré-alocadas de `Raycaster` e `Vector3`.
- **Barra Flutuante de Controle de Zoom**: Toolbar com efeito de vidro (glassmorphism) com botões de Zoom In (`+`), Zoom Out (`-`), Reset de Câmera e Foco Centralizado.
- **Desempenho Adaptativo**: Os loops WebGL pausam automaticamente fora da viewport, ao ativar *Pausar Animações* ou em telas menores que `768px`.

### 3. Casos de Estudo, Filtros & Deep Links
- **20 Casos de Estudo de Engenharia**: Priorizados por impacto real, com previews WebP em produção + zoom em lightbox, pílulas de métricas de impacto no topo do modal, Desafio, Solução, Decisões de Arquitetura, Resultados, dossiês técnicos interativos (ZEISS, FleetOps API, FarmFlow), navegação Anterior/Próximo e links diretos `/projects/:projectId` pré-renderizados em Open Graph.
- **Filtros por Trilha, Chunks i18n Sob Demanda & Grade Progressiva**: Filtre por `Todos`, `Full-Stack` (incluindo ZEISS, FarmFlow e Skybook), `Back-End` (7 sistemas incluindo FleetOps, GateSight, ParkMesh e LedgerPulse) ou `Front-End & Mobile`, com carregamento dinâmico sob demanda dos catálogos em inglês/espanhol e expansão progressiva (`5 → 8 → 20 → 5`) com recolhimento suave.

### 4. Card de Projeto Confidencial ZEISS & Tratamento de NDA
- **Apresentação de Projeto de Residência**: Exibe a aplicação desenvolvida para a **ZEISS** dentro do programa de Residência Tecnológica Serratec TIC.
- **Selo de Bloqueio 🔒**: Destaca o status confidencial do projeto e apresenta as conquistas técnicas sem expor código-fonte restrito.

### 5. Suporte Trilíngue (i18n) & Motor Dinâmico de SEO
- **Alternância Instantânea de Idioma (PT-BR / EN / ES)**: Troca reativa entre Português, Inglês e Espanhol via `I18nService` sem recarregamento da página, incluindo sincronização do atributo `<html lang>` e do `skip-link`.
- **Motor Dinâmico de SEO (`SeoService`)**: Atualiza automaticamente `<title>`, `<link rel="canonical">`, `<meta name="description">`, Open Graph (`og:title`, `og:image`, `og:url`) e Twitter Cards (`twitter:card`), preservando o contexto de `/projects/:projectId` ao alternar idiomas.

### 6. Seção de Contato de Alta Conversão & Cópia no Clipboard
- **Tipografia Fluida com Clamping**: Formatação do e-mail com `clamp()` do CSS e `word-break: break-word` para caber em telas de 375px sem rolagem horizontal.
- **Utilitário Resiliente de Clipboard**: Integração assíncrona com `navigator.clipboard`, fallback seguro via `<textarea>` off-screen e feedback visual fiel (*"Copiado!"* / *"Copied!"*).
- **Envio Direto de E-mail**: Links de ação rápida direcionando para o editor do Gmail e `mailto:` do sistema.

### 7. Motor de Acessibilidade Universal & Recursos Assistivos (WCAG 2.2 AAA & VLibras)
- **Gatilho Flutuante Expansível (FAB)**: Botão circular no canto inferior direito em *glassmorphism* (`z-index: 9990`) que se expande suavemente em hover ou foco de teclado (`Tab`) revelando o rótulo *"Recursos Assistivos"*.
- **Painel Modal Organizado em Categorias**: Diálogo acessível (`role="dialog"`, `aria-modal="true"`, trap de foco `appModalA11y`, tecla ESC e backdrop blur) com 21 ferramentas distribuídas em 5 domínios semânticos:
  - **Inclusão & Fala**: Integração oficial do **VLibras v7** (Tradutor de Libras) com fallback para CDN jsdelivr e sincronização bidirecional de fechamento, integrado com **Leitura em Voz Alta (TTS)** nativa (`Web Speech API`) nos 3 idiomas.
  - **Controle de Fonte & Leitura**: Ciclo de ampliação tipográfica (+15% / +30%), `@font-face` sob demanda da fonte **OpenDyslexic**, espaçamento de texto, entrelinha 2.2x, alinhamento à esquerda e **Leitura Biônica** não destrutiva via `TreeWalker` (preservando links/elementos filhos e bindings reativos do Angular).
  - **Contraste & Cores**: Modo de Alto Contraste (**WCAG AAA** amarelo sobre preto com realce ciano), filtros componíveis via Custom Properties na raiz `<html>` (Monocromático, Inversão de Cores com proteção de mídias e Baixa Saturação) e Ocultação de Mídias.
  - **Filtros de Daltonismo**: Filtros acelerados por GPU via SVG ColorMatrix para **Protanopia**, **Deuteranopia** e **Tritanopia**, combináveis com os demais filtros visuais.
  - **Foco & Navegação**: Pausa imediata de animações CSS e loops WebGL, Guia de Leitura via `requestAnimationFrame`, Cursor Ampliado de 36px, destaque de links e destaque estrutural de títulos H1-H6.
- **Gerenciamento Reativo & Persistência Defensiva**: Arquitetura orientada a Angular Signals (`AccessibilityService`) com proteção `try/catch` contra bloqueios de `localStorage` em navegação restrita.

#### ♿ Matriz de Recursos Assistivos & Conformidade WCAG

| Recurso | Implementação Técnica | Público-Alvo / Necessidade Atendida | Critério WCAG 2.2 |
| :--- | :--- | :--- | :--- |
| **Tradutor de Libras (VLibras)** | Injeção sob demanda com fallback jsdelivr e sincronização de ciclo de vida Shadow DOM v7 | Pessoas surdas ou com deficiência auditiva usuárias de Libras | **1.2.6 Língua de Sinais** |
| **Leitura em Voz Alta (TTS)** | Leitor de tela nativo via `window.speechSynthesis` lendo elementos clicados no idioma ativo | Baixa visão, analfabetismo funcional, aprendizes auditivos | **1.3.1 Info & Relações & 1.2.1 Áudio-only** |
| **Tamanho da Fonte (Font Scaling)** | Modificador raiz `data-a11y-font` escalonando tipografia (+15% / +30%) sem quebra de layout | Baixa visão, presbiopia e idosos | **1.4.4 Redimensionamento de Texto (Nível AA)** |
| **Fonte Legível (OpenDyslexic)** | `@font-face` WOFF2 sob demanda da **OpenDyslexic** (400/700) para prevenir inversão de letras | Pessoas com dislexia, fadiga ocular e distúrbios de leitura | **W3C COGA Acessibilidade Cognitiva** |
| **Espaçamento de Texto** | Espaçamento de letras (0.08em) e palavras (0.14em) | Dislexia, retenção visual e leitura em blocos densos | **1.4.12 Espaçamento de Texto (Nível AA)** |
| **Espaçamento de Linhas (Line Height)** | Entrelinha ampliada para 2.2 prevenindo perda de foco ou salto acidental de linhas | Dislexia, baixa visão e rastreamento ocular | **1.4.12 Espaçamento de Texto (Nível AA)** |
| **Alinhar à Esquerda (Align Left)** | Universal `text-align: left !important` eliminando espaçamentos irregulares do texto justificado | Processamento cognitivo, dislexia e varredura visual | **1.4.8 Apresentação Visual (Nível AAA)** |
| **Leitura Biônica (Bionic Reading)** | `TreeWalker` reversível destacando os primeiros 45% das letras sem destruir nós HTML filhos | TDAH, leitura dinâmica e retenção cognitiva | **Tecnologia Assistiva Cognitiva** |
| **Alto Contraste (High Contrast)** | Paleta WCAG AAA preto puro com amarelo elétrico (`#ffff00`) e realce ciano (`#00e5ff`) | Baixa visão severa, fotofobia e ambientes com forte reflexo | **1.4.6 Contraste Aprimorado (Nível AAA)** |
| **Monocromático (Monochrome)** | Variável raiz componível `--a11y-f-mono: grayscale(100%)` | Fotofobia, sensibilidade a cores, TDAH e redução de estímulos | **Conforto Visual & Foco** |
| **Inversão de Cores (Invert Colors)** | Variável raiz componível `--a11y-f-invert: invert(100%) hue-rotate(180deg)` com proteção para mídias | Fotofobia, leitura noturna e sensibilidade extrema a brilho | **Apresentação Visual (Nível AAA)** |
| **Baixa Saturação (Low Saturation)** | Variável raiz componível `--a11y-f-sat: saturate(35%) brightness(92%)` | Sobrecarga sensorial, espectro autista e fadiga visual | **Ergonomia Visual** |
| **Ocultar Mídias (Hide Media)** | Supressão de opacidade (0.04) em Three.js canvas, vídeos e imagens decorativas | Sobrecarga sensorial, modo foco em texto e hiperfoco | **1.4.5 Imagens de Texto & Foco** |
| **Filtro Protanopia** | Filtro acelerado por GPU SVG ColorMatrix corrigindo o espectro vermelho | Daltonismo para tons vermelhos (Protanopia / Protanomalia) | **1.4.1 Uso de Cores (Nível A)** |
| **Filtro Deuteranopia** | Filtro acelerado por GPU SVG ColorMatrix corrigindo o espectro verde | Daltonismo para tons verdes (Deuteranopia) | **1.4.1 Uso de Cores (Nível A)** |
| **Filtro Tritanopia** | Filtro acelerado por GPU SVG ColorMatrix corrigindo o espectro azul/amarelo | Daltonismo para tons azuis (Tritanopia / Tritanomalia) | **1.4.1 Uso de Cores (Nível A)** |
| **Pausar Animações (Pause Motion)** | Desativação CSS (`0.001ms`) + parada imediata dos loops WebGL/Canvas | Labirintite, distúrbios vestibulares, epilepsia e TDAH | **2.2.2 Pausar, Parar, Ocultar & 2.3.3 (Nível AAA)** |
| **Guia de Leitura (Reading Guide)** | Régua de foco horizontal que acompanha a coordenada Y do mouse via `requestAnimationFrame` | Dificuldade de rastreamento visual, dislexia e perda de linha | **Tecnologia Assistiva Cognitiva** |
| **Cursor Ampliado (Large Cursor)** | Cursor customizado SVG de 36px com borda branca de alto contraste | Dificuldades motoras, baixa visão e rastreamento de ponteiro | **2.4.7 Foco Visível & A11y Motora** |
| **Destacar Links (Highlight Links)** | Sublinhado persistente de 3px com cor de contraste `#ffff00` e deslocamento de 5px | Usuários daltônicos que não distinguem links apenas por cor | **1.4.1 Uso de Cores (Nível A)** |
| **Destacar Títulos (Highlight Headings)** | Contorno pontilhado ciano (`outline: 2px dashed #00e5ff`) em todas as tags H1-H6 | Escaneabilidade, compreensão textual e navegação estrutural | **2.4.6 Cabeçalhos e Rótulos** |

### 8. Suíte Tripla de Testes (Vitest + Playwright + Cypress)
- **Testes Unitários, de Componente & Propriedades (Vitest)**: 200 testes automatizados em 38 suítes validando componentes, diretivas de trap de foco LIFO em modais, relógio ciente de visibilidade, guardas de armazenamento e carregamento lazy de dicionários com 100% de aprovação.
- **Testes Ponta a Ponta, NFR & Acessibilidade WCAG 2.1 AA (Playwright + Axe-Core)**: 37 especificações E2E distribuídas em 5 suítes (`portfolio`, `performance`, `pwa-offline`, `security`, `visual-regression`), incluindo auditoria automatizada WCAG 2.1 Nível A e AA em PT-BR, EN e ES e verificação de HTML Open Graph pré-renderizado.
- **Validação Visual & Fluxos E2E (Cypress)**: 17 especificações E2E validando os fluxos completos no Cypress Test Runner.

### 9. Registros de Decisão de Arquitetura (ADRs) & Governança Técnica
- **Dossiê Formal de Decisões**: Modal interativo e acessível documentando trade-offs técnicos, invariantes e princípios de design do portfólio.
- **6 Registros Padronizados (PT-BR / EN / ES)**:
  - **ADR-001**: Pure Reactive State Architecture via Angular Signals and OnPush Strategy.
  - **ADR-002**: Zero-Runtime CSS Design Tokens and BEM Modular Encapsulation.
  - **ADR-003**: Deterministic Quality Engineering with Vitest and Property-Based Regressions.
  - **ADR-004**: Decoupled WebGL Render Pipeline with IntersectionObserver Gating and Frame Budgeting.
  - **ADR-005**: Offline-First Progressive Web Architecture with Byte-Budget and Silent Updates.
  - **ADR-006**: Code-Splitting de Dicionários i18n Sob Demanda, Pilha de Foco LIFO e Pré-Renderização Estática de Open Graph.
- **Governança & Rigor**: Formato padrão RFC (Contexto, Decisão, Invariantes Positivas, Trade-offs & Restrições, Alternativas Consideradas), navegável por teclado com cópia instantânea para Markdown.

### 10. Telemetria RUM Nativa & Cabeçalhos de Segurança HTTP Enterprise
- **Motor Nativo de Telemetria RUM & Rastreamento de Eventos (`TelemetryService`)**: Monitoramento de performance em tempo real com foco em privacidade sem dependências externas via API `PerformanceObserver` do navegador. Rastreia Core Web Vitals (LCP, CLS, INP, TTFB, Heap de Memória e Tarefas Longas >50ms) integrado a rastreamento reativo de downloads de currículo por especialidade, contatos no WhatsApp, cliques Fast-Track no LinkedIn e visualizações de Case Studies com 0 KB de impacto no bundle.
- **Console HUD Interativo de Telemetria & Observabilidade**: Acessível tanto no cabeçalho de navegação quanto nas pílulas interativas do rodapé, com 4 abas (`Visão Geral`, `Core Web Vitals`, `Rastreamento de Eventos`, `Console & Simulador`).
- **Segurança HTTP Enterprise (`vercel.json`)**: Configurado com Strict Transport Security (`HSTS` max-age 63072000 com preload), Content-Security-Policy endurecido (`'wasm-unsafe-eval'` substituindo `'unsafe-eval'`, fontes Geist self-hosted + allowlist estrita para VLibras e jsDelivr), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` e `Permissions-Policy`.

---

## 🏗️ Arquitetura do Sistema & Fluxo de Componentes

```mermaid
flowchart TD
    A["Navegador do Cliente (Desktop / Mobile)"] --> B["Componente Principal Angular 22 (OnPush)"]
    
    B --> C["Estrutura de Layout: Header, Footer & CommandPalette"]
    B --> D["Estrutura de Página: Home Container (@defer viewport)"]
    
    C --> C1["TelemetryModal (Console HUD de RUM & Eventos)"]
    C --> C2["AdrModal (6 Registros RFC de Engenharia)"]
    C --> C3["CommandPalette (Navegação Rápida Ctrl+K)"]
    C --> E["I18nService - Estado Reativo por Signals"]
    E -- "Troca de Idioma (PT / EN / ES)" --> F["SeoService - Canonical, Meta Tags & JSON-LD"]
    E -- "Atualização de Dados" --> G["Controladores de Seção"]
    
    D --> H1["HeroSection & Visual de Partículas"]
    D --> H2["AboutSection & Princípios de Engenharia"]
    D --> H3["SkillsSection & Nuvem de Tecnologias"]
    D --> H4["ExperienceSection & Linha do Tempo"]
    D --> H5["AIExperienceSection & Neural Canvas WebGL"]
    D --> H6["ProjectsSection & Grade Progressiva"]
    D --> H7["ContactSection & Cópia de E-mail"]
    
    H5 --> I["Motor de Partículas Three.js WebGL"]
    H6 --> H6A["CaseStudyModal (20 Estudos de Caso Detalhados)"]
    H6 --> H6B["Modais de Dossiê: FleetOps, FarmFlow & Arquitetura Zeiss"]
    H6 --> J["Card Confidencial ZEISS (NDA)"]
    B --> A11y["AccessibilityWidget & ReadingGuide"]
    A11y --> VLibras["Serviço & SDK Oficial VLibras"]
    
    subgraph "Pipeline de Garantia de Qualidade e Testes (254 Total)"
        K1["Vitest (200 Testes Unitários em 38 Suítes)"]
        K2["Playwright (37 Specs E2E, Perf, PWA, Sec & Visual)"]
        K3["Cypress (17 Especificações E2E)"]
    end
```

---

## 🛠 Ecossistema & Tecnologias Utilizadas

| Camada / Tecnologia | Versão | Função no Projeto |
| :--- | :--- | :--- |
| **Framework Principal** | Angular `^22.1.2` | Arquitetura Standalone, Signals, `@defer` e detecção OnPush |
| **Linguagem** | TypeScript `~6.0.2` | Tipagem estática rigorosa e modelos de domínio DTO |
| **Motor de Acessibilidade** | Próprio + VLibras | WCAG 2.2 AAA com 21 ferramentas assistivas, TTS, filtros componíveis e VLibras |
| **Motor 3D & Shaders** | Three.js `^0.185.1` | Sistema visual de partículas GPU WebGL com alocação zero por frame |
| **Design System** | SCSS / SASS | Variáveis CSS nativas, glassmorphism e utilitários (Sem bibliotecas de UI) |
| **Telemetria & RUM** | Nativo do Navegador | `PerformanceObserver` nativo rastreando Core Web Vitals (LCP, CLS, INP, TTFB) |
| **Segurança & Hardening** | Headers Enterprise | CSP enxuto, HSTS Preload, Permissions-Policy, X-Frame-Options |
| **Testes Unitários** | Vitest `^4.1.12` | Motor de testes unitários e de propriedades (200 specs em 38 suítes) |
| **Testes E2E (Multi-Browser)**| Playwright `^1.62.1` | Testes E2E, Axe-Core WCAG AA, Performance, PWA, Segurança & Visual (37 specs) |
| **Testes E2E (Visual Runner)** | Cypress `^15.20.0` | Execução interativa e validação headless de fluxos E2E (17 specs) |
| **Formatador de Código** | Prettier `^3.8.1` | Padronização e formatação de estilo de código |

---

## 📁 Estrutura Detalhada do Projeto

```text
src/
├── app/
│   ├── core/                  # Serviços centrais, motor de SEO, i18n, clipboard e acessibilidade
│   │   ├── accessibility/     # AccessibilityService, VlibrasService, modelos e dicionários i18n
│   │   ├── i18n/              # I18nService, idiomas suportados e dicionários
│   │   ├── services/          # SeoService, TelemetryService (RUM), PwaUpdateService, LocalClockService
│   │   └── utils/             # Utilitário resiliente copyTextToClipboard
│   ├── layout/                # Componentes da estrutura global de layout
│   │   ├── components/        # CommandPalette, AdrModal & TelemetryModal
│   │   ├── header/            # Cabeçalho, logotipo e seletor de idiomas
│   │   ├── footer/            # Rodapé, links sociais, pílula de RUM em tempo real e botão ADR
│   │   └── main-layout/       # Invólucro de layout que integra o AccessibilityWidget
│   ├── pages/                 # Páginas principais da aplicação
│   │   └── home/              # Controlador da página Home do portfólio
│   │       ├── home.ts        # Controlador principal com hidratação @defer
│   │       └── sections/      # Módulos visuais de cada seção
│   │           ├── about/         # Sobre mim, trajetória e princípios de engenharia
│   │           ├── ai-experience/ # Projetos de IA e componente Neural Canvas WebGL
│   │           ├── contact/       # Card de contato, compositor de e-mail e cópia
│   │           ├── experience/    # Linha do tempo profissional e cards de foco
│   │           ├── hero/          # Seção Hero, botões de ação e partículas de fundo
│   │           ├── projects/      # 20 projetos, CaseStudyModal, FleetOpsModal, FarmFlowModal & ArchModal
│   │           ├── tech-marquee/  # Faixa animada com a stack de produção
│   │           └── skills/        # 4 grupos de habilidades e badges em nuvem
│   ├── shared/                # Diretivas e componentes compartilhados
│   │   ├── components/        # AccessibilityWidget, ReadingGuide & InteractiveParticles
│   │   └── directives/        # RevealDirective, SpotlightDirective & ModalA11yDirective
│   └── ui/                    # Componentes primitivos do Design System (@ui)
│       ├── badge/             # Badges e etiquetas de tecnologia
│       ├── button/            # Botão padronizado
│       ├── container/         # Grid container
│       ├── link/              # Anchor links acessíveis
│       ├── scroll-indicator/  # Indicador de rolagem
│       ├── section/           # Invólucro de seção
│       └── typography/        # Primitivas Heading (H1-H6) & Text
├── assets/                    # Fontes Geist self-hosted e 6 currículos PDF por especialidade
├── styles/                    # Tokens, variáveis CSS e mixins do Design System SCSS
│   └── base/_a11y.scss        # Modificadores globais WCAG AAA, OpenDyslexic, filtros componíveis e VLibras
└── index.html                 # Ponto de entrada HTML, canonical meta tags e JSON-LD @graph
```

---

## 📊 Modelos de Dados & Definições de Tipos

### Modelo de Projeto (`src/app/pages/home/sections/projects/project.model.ts`)

```typescript
export interface ProjectLinks {
  readonly github?: string;
  readonly backendGithub?: string;
  readonly demo?: string;
  readonly demoLabel?: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly featured?: boolean;
  readonly contextTag?: string;
  readonly year?: string;
  readonly collaboration?: string;
  readonly client?: string;
  readonly confidential?: boolean;
  readonly description: string;
  readonly context?: string;
  readonly problem?: string;
  readonly solution?: string;
  readonly architectureDecisions?: readonly string[];
  readonly development?: string;
  readonly highlights?: readonly string[];
  readonly results?: string;
  readonly summaryProblem?: string;
  readonly summarySolution?: string;
  readonly summaryArch?: string;
  readonly summaryResults?: string;
  readonly technologies: readonly string[];
  readonly links: ProjectLinks;
}
```

### Configuração Dinâmica de SEO (`src/app/core/services/seo.service.ts`)

```typescript
export interface SeoConfig {
  readonly title?: string;
  readonly description?: string;
  readonly keywords?: string;
  readonly url?: string;
  readonly image?: string;
}
```

### Modelo de Estado de Acessibilidade (`src/app/core/accessibility/accessibility.model.ts`)

```typescript
export type FontScale = 'normal' | 'large' | 'x-large';

export interface AccessibilityState {
  readonly fontScale: FontScale;
  readonly dyslexicFont: boolean;
  readonly textSpacing: boolean;
  readonly lineHeight: boolean;
  readonly alignLeft: boolean;
  readonly bionicReading: boolean;
  readonly highContrast: boolean;
  readonly monochrome: boolean;
  readonly invertColors: boolean;
  readonly lowSaturation: boolean;
  readonly hideMedia: boolean;
  readonly protanopia: boolean;
  readonly deuteranopia: boolean;
  readonly tritanopia: boolean;
  readonly highlightLinks: boolean;
  readonly highlightHeadings: boolean;
  readonly pauseAnimations: boolean;
  readonly readingGuide: boolean;
  readonly largeCursor: boolean;
  readonly screenReader: boolean;
  readonly vlibrasActive: boolean;
}
```

---

## ⚡ Como Executar o Projeto

### Pré-requisitos
- Node.js `v20.x` ou superior (recomendado `v22+`)
- npm `v10.x` ou superior

### Execução Local
```bash
# Clonar o repositório
git clone https://github.com/DevYuriVieira/portfolio.git
cd portfolio

# Instalar dependências
npm install

# Iniciar servidor local
npm start
```

Acesse no navegador pelo endereço `http://localhost:4200`.

---

## 📜 Comandos de Scripts & Testes Disponíveis

| Script | Ferramenta | Descrição da Ação |
| :--- | :--- | :--- |
| `npm start` | **Angular CLI** | Inicia o servidor de desenvolvimento em `http://localhost:4200` |
| `npm run build` | **Angular Build + OG Pre-Render** | Compila os arquivos de produção em `/dist/portfolio` e gera HTML Open Graph estático para as 20 rotas `/projects/<id>` |
| `npm test` | **Vitest** | Executa 200 testes unitários, de componente e baseados em propriedades em modo watch |
| `npm run test:run` | **Vitest** | Execução única headless de todas as 38 suítes do Vitest |
| `npm run test:coverage` | **Vitest + V8** | Gera relatório completo de cobertura de código com métricas de statements, branches e funções |
| `npm run test:e2e` | **Playwright + Axe-Core** | Executa suíte completa de 37 specs E2E, OG estático e acessibilidade WCAG 2.1 AA nos 3 idiomas |
| `npm run test:perf` | **Playwright** | Testes não-funcionais: Core Web Vitals (FCP, CLS), TTFB e complexidade da árvore DOM |
| `npm run test:pwa` | **Playwright** | Testes de resiliência: Manifesto PWA, ícones, navegação offline e reconexão de rede |
| `npm run test:security` | **Playwright** | Testes de segurança: Proteção contra Reverse Tabnabbing (`target="_blank"`), injeção XSS e auditoria de segredos |
| `npm run test:visual` | **Playwright** | Teste de regressão visual: Comparação pixel-a-pixel com mascaramento de canvas dinâmico |
| `npm run test:visual:update` | **Playwright** | Atualiza os snapshots de imagem de referência da suíte visual |
| `npm run test:cypress` | **Cypress** | Executa 17 jornadas de usuário ponta a ponta no executor headless do Cypress |
| `npm run cypress:open` | **Cypress UI** | Abre a interface gráfica interativa do Cypress Test Runner |
| `npm run test:all` | **Vitest + Playwright** | Executa o pipeline completo de testes (unidade + E2E) |
| `npm run generate:cv` | **Playwright Chromium** | Compila e gera os 6 currículos oficiais em PDF (Full-Stack, Backend, Frontend em PT/EN) em `/src/assets` |
| `npm run generate:og` | **Playwright Chromium** | Gera o card social Open Graph `1200x630` com retrato de estúdio em `/public/og-image.png` |

---

## 📝 Solução de Problemas & Roadmap Futuro

> [!IMPORTANT]
> **Nota de Desempenho Mobile**: O canvas 3D WebGL Neural Canvas é ocultado automaticamente em telas menores que `768px` via CSS (`@include respond-to('md')`) para evitar consumo excessivo de bateria e manter a fluidez de 60 FPS em celulares.

> [!NOTE]
> **PWA Service Worker & Cache de Produção**: A aplicação opera com arquitetura Progressive Web App (PWA) offline-first via `@angular/service-worker`. Ao publicar novas versões na Vercel, navegadores de visitantes recorrentes podem inicialmente carregar a versão salva no cache local. Para forçar a busca imediata do novo bundle da Vercel, realize uma recarga forçada (**`Ctrl + F5`** ou **`Ctrl + Shift + R`**) ou abra em aba anônima (**`Ctrl + Shift + N`**).

> [!TIP]
> **Execução de Testes E2E**: Antes de rodar os comandos do Playwright (`npm run test:e2e`) ou Cypress (`npm run test:cypress`), certifique-se de que o servidor local está ativo em `http://localhost:4200` ou permita que a inicialização automática ocorra.

### Roadmap Futuro
- [x] Suporte a PWA com cache offline de ativos e app shell via Service Worker.
- [ ] Visualizador de diagramas de arquitetura 3D interativo para os casos de estudo.
- [ ] Automação de auditoria do Lighthouse CI nas GitHub Actions.

---

## 📄 Licença

Desenvolvido por **Yuri Vieira**. Todos os direitos reservados.

<div align="center">
  <sub>Portfólio de Engenharia de Software • Software Engineering Portfolio</sub>
</div>
